const assert = require('node:assert/strict');
const { mkdir } = require('node:fs/promises');
const { chromium } = require('playwright-core');

const base = new URL(process.env.PUBLISHED_URL || 'https://eduyard13.github.io/Website_EcoStar/');
const version = process.env.GITHUB_SHA?.slice(0, 7) || 'footer-check';
const output = process.env.FOOTER_SCREENSHOTS || 'footer-screenshots';

async function open(page, route, expectedStatus = 200) {
  const url = new URL(route, base);
  url.searchParams.set('v', version);
  const response = await page.goto(url.href);
  assert.equal(response?.status(), expectedStatus, url.href);
  const footer = page.locator('#site-footer');
  assert.equal(await footer.count(), 1, url.href);
  await footer.locator('img').evaluateAll((images) => Promise.all(images.map((image) => {
    image.loading = 'eager';
    return image.decode();
  })));
  const cookie = page.locator('.cookie-banner [data-choice=necessary]');
  if (await cookie.isVisible()) await cookie.click();
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url.href);
  return footer;
}

async function main() {
  await mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const footer = await open(desktop, '');
    const about = footer.getByRole('navigation', { name: 'Навигация' }).getByRole('link', { name: 'О компании' });
    await desktop.mouse.move(0, 0);
    assert(await about.evaluate((link) => getComputedStyle(link, '::after').opacity === '0'));
    await footer.screenshot({ path: output + '/pages-desktop.png' });
    await about.hover();
    await desktop.waitForFunction(() => {
      const aboutLink = document.querySelector('.footer-links a:hover');
      return aboutLink && getComputedStyle(aboutLink, '::after').opacity === '1' &&
        getComputedStyle(aboutLink).textDecorationLine === 'none';
    });
    await footer.screenshot({ path: output + '/pages-hover.png' });
    await open(desktop, 'equipment/');
    await open(desktop, 'equipment/hitachi-zx240-lc3/');
    await open(desktop, '404.html');
    const notFound = await open(desktop, 'missing/footer-check/deep/', 404);
    assert.equal(await notFound.getByRole('link', { name: 'ЭКОСТАР — главная' }).getAttribute('href'), base.pathname);
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mobileFooter = await open(mobile, '');
    await mobileFooter.screenshot({ path: output + '/pages-mobile.png' });
    console.log('Published footer verified in Chromium, including hover and a nested 404.');
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
