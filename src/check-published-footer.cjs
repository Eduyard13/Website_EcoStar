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

async function checkHomeServices(page, mobile) {
  const services = page.locator('#services');
  const photos = services.locator('.home-service-photo img');
  assert.deepEqual(await photos.evaluateAll(async (images) => Promise.all(images.map(async (image) => {
    image.loading = 'eager';
    await image.decode();
    return new URL(image.src).pathname.split('/').pop();
  }))), ['01-waste-truck.webp', '02-gravel-conveyor.webp', '03-equipment-loader.webp']);
  if (!mobile) await services.screenshot({ path: output + '/pages-services.png' });
  await page.evaluate(() => scrollTo(0, 0));
  const homeLink = page.locator('#primary-nav .services-home-link');
  assert.equal(new URL(await homeLink.getAttribute('href'), base).pathname, base.pathname);
  if (mobile) {
    await page.locator('.menu-toggle').tap();
    await page.locator('#primary-nav .services-toggle').tap();
  } else {
    await homeLink.hover();
  }
  const submenu = page.locator('#services-submenu');
  await submenu.waitFor();
  const links = submenu.locator('a');
  const destinations = await links.evaluateAll((items) => items.map((item) => new URL(item.href).pathname));
  assert.deepEqual(destinations, ['waste/', 'gravel/', 'equipment/'].map((route) => new URL(route, base).pathname));
  if (!mobile) {
    await links.nth(1).hover();
    assert.equal(await links.nth(1).evaluate((link) => getComputedStyle(link).backgroundColor), 'rgb(233, 243, 231)');
  }
  await page.screenshot({ path: output + (mobile ? '/pages-menu-mobile.png' : '/pages-menu-hover.png') });
  await page.keyboard.press('Escape');
  await submenu.waitFor({ state: 'hidden' });
  await open(page, 'gravel/');
  if (mobile) await page.locator('.menu-toggle').tap();
  const link = page.locator('#primary-nav .services-home-link');
  if (mobile) await link.tap();
  else {
    await link.hover();
    await submenu.waitFor();
    await link.click();
  }
  await page.waitForURL(url => url.pathname === base.pathname);
  await page.locator('#services').waitFor();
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
    await checkHomeServices(desktop, false);
    await open(desktop, 'equipment/');
    await open(desktop, 'equipment/hitachi-zx240-lc3/');
    await open(desktop, '404.html');
    const notFound = await open(desktop, 'missing/footer-check/deep/', 404);
    assert.equal(await notFound.getByRole('link', { name: 'ЭКОСТАР — главная' }).getAttribute('href'), base.pathname);
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mobileFooter = await open(mobile, '');
    await mobileFooter.screenshot({ path: output + '/pages-mobile.png' });
    await checkHomeServices(mobile, true);
    console.log('Published footer, home service cards and navigation verified in Chromium, including hover and a nested 404.');
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
