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

async function checkCatalogueReturn(page) {
  await open(page, 'equipment/');
  await page.locator('[data-rental-type="excavator"]').click();
  await page.locator('[data-rental-task="loading"]').click();
  await page.locator('[data-machine="hitachi-zx240-lc3"] [data-compare]').check();
  const link = page.locator('[data-machine="jcb-js260lc"] .rental-card-link');
  await link.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const before = await page.evaluate(() => scrollY);
  assert(before > 0, 'Catalogue test must start below the top');
  await link.click();
  await page.waitForURL(url => url.pathname.endsWith('/equipment/jcb-js260lc/'));
  const saved = await page.evaluate((path) => JSON.parse(sessionStorage.getItem('ecostar-catalogue-return-v1:' + path)), new URL('equipment/', base).pathname);
  assert(saved && saved.y > 0);
  await page.getByRole('link', {name:'← Назад в каталог'}).click();
  await page.waitForURL(url => url.pathname === new URL('equipment/', base).pathname && !url.searchParams.has('resume'));
  await page.waitForFunction(y => Math.abs(scrollY - y) <= 3, saved.y);
  assert.equal(await page.locator('[data-rental-type="excavator"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('[data-rental-task="loading"]').getAttribute('aria-pressed'), 'true');
  assert(await page.locator('[data-machine="hitachi-zx240-lc3"] [data-compare]').isChecked());
  assert.equal(await page.locator('[data-machine]:visible').count(), 3);
  // A normal new catalogue visit still opens at the top with default filters.
  await open(page, 'equipment/');
  assert.equal(await page.locator('[data-rental-type="all"]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.evaluate(() => scrollY), 0);
}

async function checkHeader(page, route) {
  const header = page.locator('.site-header');
  assert.deepEqual(await header.locator('.header-phone').evaluateAll(links => links.map(a=>a.getAttribute('href'))), ['tel:+79269945999','tel:+79028405555']);
  assert.equal(await header.locator('.header-messenger:visible').count(),3);
  assert.equal(await header.getByText('Оставить заявку', {exact:false}).count(),0);
  assert(await header.locator('.header-phone,.header-messenger').evaluateAll(items=>items.every(el=>{
    const r=el.getBoundingClientRect();
    return r.width>0 && r.left>=-1 && r.right<=innerWidth+1;
  })), 'Header contact overflow: '+route);
  await header.screenshot({path:output+'/header-'+route+'.png'});
}

async function checkPhoneCopy(page) {
  await page.context().grantPermissions(['clipboard-read','clipboard-write'], { origin: base.origin });
  for (const [route, selector] of [
    ['', '.header-phone'],
    ['contacts/', 'main a[href^="tel:"]'],
    ['gravel/', 'main a[href^="tel:"]'],
    ['waste/', 'main a[href^="tel:"]'],
    ['equipment/hitachi-zx240-lc3/', 'main a[href^="tel:"]'],
    ['', '#site-footer a[href^="tel:"]']
  ]) {
    await open(page, route);
    const trigger = page.locator(selector).first();
    const href = await trigger.getAttribute('href');
    const expected = href.slice(4).replace(/^(\+7)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3-$4-$5');
    const before = page.url();
    await trigger.click();
    const dialog = page.locator('#phone-copy-dialog');
    await dialog.waitFor({state:'visible'});
    assert.equal(await dialog.locator('#phone-copy-number').inputValue(), expected);
    await dialog.locator('#phone-copy-button').click();
    await page.waitForFunction(() => document.querySelector('#phone-copy-status').textContent === 'Номер скопирован');
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), expected);
    assert.equal(page.url(), before);
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
    assert(await trigger.evaluate(el=>document.activeElement===el), 'Phone link must regain focus');
  }
  await open(page, '');
  await page.locator('.header-phone').nth(1).click();
  assert.equal(await page.locator('#phone-copy-number').inputValue(), '+7 902 840-55-55');
  await page.locator('#phone-copy-dialog').screenshot({path:output+'/phone-copy-desktop.png'});
  await page.locator('.phone-copy-close').click();
}

async function checkPhoneDial(browser) {
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'});
  try {
    await open(page, '');
    const native = await page.locator('.header-phone').first().evaluate(link => {
      // Observe after application click handlers, then stop OS protocol navigation in CI.
      let allowed = false;
      document.addEventListener('click', event => {
        allowed = !event.defaultPrevented;
        event.preventDefault();
      }, {once:true});
      link.click();
      return allowed && link.getAttribute('href') === 'tel:+79269945999' && !document.querySelector('#phone-copy-dialog').open;
    });
    assert(native, 'Smartphones must retain native tel navigation');
  } finally { await page.context().close(); }
}

async function main() {
  await mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const footer = await open(desktop, '');
    await checkHeader(desktop, 'desktop');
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
    await checkCatalogueReturn(desktop);
    await open(desktop, 'equipment/hitachi-zx240-lc3/');
    await open(desktop, '404.html');
    const notFound = await open(desktop, 'missing/footer-check/deep/', 404);
    assert.equal(await notFound.getByRole('link', { name: 'ЭКОСТАР — главная' }).getAttribute('href'), base.pathname);
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const mobileFooter = await open(mobile, '');
    await checkHeader(mobile, 'mobile');
    await mobileFooter.screenshot({ path: output + '/pages-mobile.png' });
    await checkHomeServices(mobile, true);
    await checkCatalogueReturn(mobile);
    await checkPhoneCopy(desktop);
    await checkPhoneDial(browser);
    console.log('Published footer, home service cards and navigation verified in Chromium, including hover and a nested 404.');
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
