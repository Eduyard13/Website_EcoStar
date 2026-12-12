import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const origin = 'https://example.test';
const prefix = '/Website_EcoStar/';
const pages = new Map();

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) await collect(file);
    else if (file.endsWith('.html')) {
      const route = prefix + file.slice(root.length).replace(/index\.html$/, '');
      const html = await readFile(file, 'utf8');
      pages.set(route, html);
    }
  }
}

await collect(root);
assert(pages.has(prefix), 'Нет главной страницы');
const homepage = pages.get(prefix);
const aboutPage = pages.get(prefix + 'about/');
const aboutHero = aboutPage?.match(/<section class="about-hero"[\s\S]*?<\/section>/)?.[0];
assert(aboutHero && aboutPage.includes('id="about-hero-style"'));
const aboutProcessing = aboutPage.match(/<section class="about-processing"[\s\S]*?<\/section>/)?.[0];
assert(aboutProcessing && aboutPage.includes('id="about-processing-style"'));
assert(aboutPage.includes('aspect-ratio: 818 / 478; max-width:100%; object-fit:cover; object-position:50% 48%'), 'Утверждённое горизонтальное кадрирование блока переработки нарушено');
assert(aboutProcessing.includes('<h2 id="about-processing-heading">От приёма до переработки</h2>'));
assert(aboutProcessing.includes('«ЭкоСтар» работает со строительными отходами и грунтом'));
assert.match(aboutProcessing, /<img class="about-processing-photo" src="[^"]*\/05_recycling_equipment\.webp"/);
assert.equal((aboutProcessing.match(/<p>/g)||[]).length,2);
assert(aboutPage.indexOf('class="about-processing"') < aboutPage.indexOf('Площадка и порядок работы'));
const aboutYard = aboutPage.match(/<section class="about-yard"[\s\S]*?<\/section>/)?.[0];
assert(aboutYard && aboutPage.includes('id="about-yard-style"'));
assert(aboutYard.includes('<h2 id="about-yard-heading">Площадка и порядок работы</h2>'));
assert.match(aboutYard, /<img class="about-yard-photo" src="[^"]*\/ecostar-about-yard\.webp"/);
assert.equal((aboutYard.match(/class="about-yard-item"/g)||[]).length,3);
for (const label of ['Площадка и оборудование','Работаем по договору','АИС «ОССиГ» и «Тринити»']) assert(aboutYard.includes('<h3>'+label+'</h3>'));
assert(aboutPage.indexOf('class="about-yard"') < aboutPage.indexOf('id="about-directions"'));
for (const [route, html] of pages) if (route !== prefix + 'about/') assert(!html.includes('id="about-yard-style"') && !html.includes('class="about-yard"'));

for (const [route, html] of pages) if (route !== prefix + 'about/') assert(!html.includes('id="about-processing-style"') && !html.includes('class="about-processing"'));

assert(!aboutPage.includes('<ul class="benefits">'), 'Удалённый блок преимуществ остался на странице о компании');
assert(aboutHero.includes('<h1 id="about-hero-heading">О КОМПАНИИ <span>«ЭКОСТАР»</span></h1>'));
assert(aboutHero.includes('<p>Принимаем строительные отходы, реализуем обработанный щебень и предлагаем спецтехнику в аренду.</p>'));
assert.match(aboutHero, /<img class="about-hero-photo" src="[^"]*\/04_site_panorama\.webp"/);
for (const [route, html] of pages) if (route !== prefix + 'about/') assert(!html.includes('id="about-hero-style"') && !html.includes('class="about-hero"'));

const contactsPage = pages.get(prefix + 'contacts/');
assert(contactsPage && contactsPage.includes('id="contacts-layout-style"'));
const contactsHero = contactsPage.match(/<section class="contacts-hero"[\s\S]*?<\/section>/)?.[0];
assert(contactsHero && contactsPage.includes('id="contacts-hero-style"'));
assert(contactsHero.includes('<h1 id="contacts-hero-heading">Контакты</h1>'));
assert(contactsHero.includes('<p>Свяжитесь с нами удобным способом.</p>'));
assert.match(contactsHero, /<img class="contacts-hero-photo" src="[^"]*\/contacts-hero-approved\.webp"/);
for (const [route, html] of pages) if (route !== prefix + 'contacts/') assert(!html.includes('id="contacts-hero-style"') && !html.includes('class="contacts-hero"'));

const contactAside = contactsPage.match(/<aside class="pale contact-box">[\s\S]*?<\/aside>/)?.[0];
assert(contactAside && contactAside.includes('Бухгалтерия') && !contactAside.includes('<span>Менеджер</span>'));
assert.match(contactAside, /Центр консультационного сопровождения[\s\S]*?\+7 902 840-55-55[\s\S]*?Бухгалтерия[\s\S]*?\+7 926 994-59-99/);
assert(contactAside.includes('Московская область, городской округ Чехов, в районе д. Кулаково'));
for (const value of ['7720499234','772001001','1207700124026']) assert(contactAside.includes(value));
assert(!contactAside.includes('Юридический') && !contactsPage.includes('Юридический и фактический адрес:'));
assert.equal((contactsPage.match(/id="details"/g)||[]).length,1);
assert(contactsPage.includes('id="request"') && contactsPage.includes('Расскажите о вашей задаче'));
assert(contactsPage.indexOf('id="request"') < contactsPage.indexOf('class="contacts-map-section"'));
assert.match(contactsPage, /<iframe src="https:\/\/yandex\.ru\/map-widget\/v1\/\?um=constructor%3Ad4f311ddcbf51138b21d504bf95bb723093098992300585f892a4c1a90fddd4a&amp;source=constructor"/);
assert(!contactsPage.includes('Загрузить карту'));
assert(contactsPage.includes('pt=37.45054067538385,55.10220228895567'));
assert(contactsPage.includes('href="https://yandex.ru/maps/?rtext=~55.10220228895567,37.45054067538385&amp;rtt=auto" target="_blank" rel="noopener noreferrer">Построить маршрут ↗</a>'));
for(const [route, html] of pages) if(route !== prefix + 'contacts/') assert(!html.includes('id="contacts-layout-style"'));

const documentsPage = pages.get(prefix + 'documents/');
assert(documentsPage && documentsPage.includes('id="documents-catalog-style"'));
assert(!documentsPage.includes('data-filter-group') && !documentsPage.includes('data-filter='), 'Фильтры документов должны быть удалены');
assert(!documentsPage.includes('Нужна помощь с документами?'), 'Удалённая плашка документов осталась');
const docCards = [...documentsPage.matchAll(/<article class="card doc-card" id="([^"]+)"[\s\S]*?<\/article>/g)];
assert.deepEqual(docCards.map(m => m[1]), ['company-card','fkko','waste-license']);
assert(docCards[0][0].includes('Карточка предприятия'));
assert(docCards[1][0].includes('Прайс-лист и коды ФККО'));
assert(docCards[2][0].includes('Выписка из реестра лицензий'));
for (const [index, card] of docCards.entries()) {
  const file = ['company-card', 'waste-fkko-price', 'license-extract'][index];
  assert(card[0].includes(`documents/${file}.pdf`) && card[0].includes(`documents/previews/${file}.webp`));
  assert(card[0].includes('target="_blank"') && card[0].includes(' download '));
  assert(!card[0].includes('ожидается загрузка') && !card[0].includes('Образец превью'));
}
for (const [route, html] of pages) if (route !== prefix + 'documents/') assert(!html.includes('id="documents-catalog-style"'));

const wastePage = pages.get(prefix + 'waste/');
assert(wastePage, 'Нет страницы отходов');
const wasteHero = wastePage.match(/<section class="home-hero waste-hero"[\s\S]*?<\/section>/)?.[0];
assert(wasteHero, 'Нет утверждённого первого экрана отходов');
assert.match(wasteHero, /<h1 id="waste-hero-heading">Приём и вывоз <span>строительных<\/span> <span>отходов и грунта<\/span><\/h1>/);
assert.match(wasteHero, /<img class="home-hero-photo" src="[^"]*\/waste-hero-approved\.webp"/);
assert(wasteHero.includes('Привезите отходы на площадку или согласуйте вывоз с объекта.'));
assert.match(wasteHero, /href="[^"]*waste\/#request"/);
assert(wasteHero.includes('Обсудить задачу'));
assert(wastePage.includes('id="waste-hero-style"'));
for (const [route, html] of pages) if (route !== prefix + 'waste/') assert(!html.includes('id="waste-hero-style"') && !html.includes('class="home-hero waste-hero"'));
const gravelPage = pages.get(prefix + 'gravel/');
assert(gravelPage, 'Нет страницы щебня');
const gravelHero = gravelPage.match(/<section class="home-hero gravel-hero"[\s\S]*?<\/section>/)?.[0];
assert(gravelHero, 'Нет обновлённого первого экрана щебня');
assert.match(gravelHero, /<h1 id="gravel-hero-heading">Вторичный <span>щебень<\/span> <span>самовывозом<\/span><\/h1>/);
assert.match(gravelHero, /<img class="home-hero-photo" src="[^"]*\/02_gravel\.webp"/);
assert(gravelHero.includes('Бетонный щебень и отсев. Поможем подобрать фракцию и согласовать самовывоз.'));
assert(gravelHero.includes('Запросить расчёт'));
assert.match(gravelHero, /href="[^"]*gravel\/#request"/);
assert(gravelPage.includes('id="gravel-hero-style"'));
assert.match(gravelPage, /<style id="gravel-heading-font">[\s\S]*?main#main :is\(h1, h2, h3, h4, h5, h6\)\s*\{[\s\S]*?font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif;[\s\S]*?<\/style>/);
for (const [route, html] of pages) if (route !== prefix + 'gravel/') assert(!html.includes('id="gravel-heading-font"'), 'Типографика щебня попала на другую страницу: ' + route);
assert(!gravelPage.includes('<ul class="benefits">'), 'Удалённый блок преимуществ остался на странице щебня');
assert(gravelPage.includes('Выберите фракцию'), 'Нет выбора фракции');
assert(!gravelPage.includes('Как происходит доставка'), 'Удалённый блок доставки остался');
assert(gravelPage.includes('Рассчитаем стоимость поставки'), 'Затронута форма расчёта');
assert(!gravelPage.includes('Где применяют'));
const applications = gravelPage.match(/<section class="gravel-applications"[\s\S]*?<\/section>/)?.[0];
assert(applications, 'Нет утверждённого блока областей применения');
assert(gravelPage.includes('id="gravel-applications-style"'));
assert(gravelPage.indexOf('class="gravel-pickup"') < gravelPage.indexOf('class="gravel-applications"'));
assert(applications.includes('Области применения'));
const applicationCards = [...applications.matchAll(/<article class="gravel-application-card"[\s\S]*?<\/article>/g)].map(m=>m[0]);
assert.equal(applicationCards.length,3);
for (const [i, [photo, audience]] of [['road-construction','Дорожно-строительные компании'], ['site-preparation','Застройщики и генподрядчики'], ['landscaping','Подрядчики по благоустройству']].entries()) {
  const card = applicationCards[i];
  assert(card.includes('/gravel-applications/' + photo + '.webp'));
  assert(card.includes('class="gravel-application-audience">' + audience));
  assert.equal((card.match(/<h3>([\s\S]*?)<\/h3>/)?.[1].match(/<span>/g)||[]).length,2);
  assert.equal((card.match(/<p class="gravel-application-description">([\s\S]*?)<\/p>/)?.[1].match(/<span>/g)||[]).length,3);
  assert(!card.includes('<a '));
}
for (const [route, html] of pages) if (route !== prefix + 'gravel/') assert(!html.includes('id="gravel-applications-style"') && !html.includes('class="gravel-applications"'));
assert(gravelPage.includes('id="gravel-pickup-style"'));
const pickupDecorRule = gravelPage.match(/\.gravel-pickup-decor\s*\{([^}]+)\}/)?.[1];
assert(pickupDecorRule, 'Нет декоративной полосы щебня');
assert.match(pickupDecorRule, /(?:^|;\s*)width:\s*100%;/);
assert.match(pickupDecorRule, /mask-image:\s*linear-gradient\(0deg,#000,transparent\);/);
assert(!pickupDecorRule.includes('linear-gradient(90deg') && !pickupDecorRule.includes('mask-composite'), 'Полоса не должна затухать по горизонтали');
assert(gravelPage.indexOf('class="gravel-fractions"') < gravelPage.indexOf('class="gravel-pickup"'));
assert.match(gravelPage, /<img class="gravel-pickup-photo" src="[^"]*\/01_camion\.webp"/);
assert(gravelPage.includes('Собственный полигон') && gravelPage.includes('Самовывоз щебня') && gravelPage.includes('в районе деревни Кулаково'));
assert.match(gravelPage, /<a class="gravel-pickup-phone" href="tel:\+79028405555"/);
assert.match(gravelPage, /<a class="button" href="[^"]*\/contacts\/">Связаться с нами/);
assert.match(gravelPage, /<section class="gravel-pickup-request" id="request"/);
assert.equal((gravelPage.match(/id="request"/g)||[]).length,1);
const gravelRequest = gravelPage.match(/<section class="gravel-pickup-request"[\s\S]*?<\/section>/)?.[0];
assert(gravelRequest);
for (const name of ['name','phone','email','fraction','volume','message']) assert.match(gravelRequest, new RegExp('name="' + name + '"'));
assert(!/name="(?:address|date)"|Адрес доставки|Желаемые сроки|Ваш вопрос/.test(gravelRequest));
assert.match(gravelRequest, /<label class="wide">Объём, м³<input name="volume"/);
assert.match(gravelRequest, /<label class="wide">Описание <span/);
assert(gravelRequest.includes('data-message-label="Описание"'));
for (const [route, html] of pages) {
  if (route !== prefix + 'gravel/') assert(!html.includes('id="gravel-pickup-style"'));
  if (html.includes('class="request-form"')) {
    assert(!html.includes('Открыть черновик письма') && !html.includes('Форма откроет черновик письма'));
    assert(html.includes('data-endpoint="'));
    assert(html.includes('>Отправить заявку</button>'));
  }
}
const fractionBlock = gravelPage.match(/<section class="gravel-fractions"[\s\S]*?<\/section>/)?.[0];
assert(fractionBlock, 'Нет нового блока фракций');
assert(gravelPage.includes('id="gravel-fractions-style"'));
assert.match(fractionBlock, /<img class="gravel-fractions-quarry" src="[^"]*\/gravel-fractions\/quarry\.webp" alt=""/);
const fractionCards = [...fractionBlock.matchAll(/<article class="gravel-fraction-card"[\s\S]*?<\/article>/g)].map(match=>match[0]);
assert.equal(fractionCards.length, 4);
for (const [index, label] of ['5–20 мм','20–40 мм','40–70 мм','0–5 мм · отсев'].entries()) {
  const card = fractionCards[index];
  assert(card.includes('<h3>' + label + '</h3>'));
  assert(card.includes('href="#request" data-fraction="' + label + '"'));
  assert(card.includes('data-photo-status="confirmed"'));
  assert(card.includes('/gravel-fractions/' + ['fraction-5-20','fraction-20-40','fraction-40-70','fraction-0-5'][index] + '.webp'));
}
assert(!fractionBlock.includes('fraction-placeholder'));
assert(!fractionBlock.includes('Иллюстрация') && !fractionBlock.includes('preview-'));
assert(!gravelPage.includes('.gravel-fraction-card[data-photo-status='));
assert(gravelPage.includes('.gravel-fraction-card:hover { border-color: #80ba92;'));
assert(gravelPage.includes('background: #eff7ee;'));
for (const [route, html] of pages) if (route !== prefix + 'gravel/') assert(!html.includes('id="gravel-fractions-style"') && !html.includes('class="gravel-fractions"'), 'Блок фракций на чужой странице: ' + route);
assert(!wastePage.includes('<ul class="benefits">'), 'Удалённый блок преимуществ остался на странице отходов');
assert(wastePage.includes('Что принимаем') && wastePage.includes('Два варианта приёма'), 'Затронуты соседние блоки страницы отходов');
const acceptance = wastePage.match(/<section class="waste-acceptance"[\s\S]*?<\/section>/)?.[0];
assert(acceptance && wastePage.includes('id="waste-acceptance-style"'));
assert(wastePage.indexOf('class="home-hero waste-hero"') < wastePage.indexOf('class="waste-acceptance"'));
assert(wastePage.indexOf('class="waste-acceptance"') < wastePage.indexOf('Два варианта приёма'));
const acceptanceCards = [...acceptance.matchAll(/<article class="waste-acceptance-card"[\s\S]*?<\/article>/g)].map(m=>m[0]);
assert.equal(acceptanceCards.length,2);
for (const [i,photo] of ['construction','soil'].entries()) {
  const card = acceptanceCards[i];
  assert(card.includes('/waste-acceptance/' + photo + '.webp'));
  assert.equal((card.match(/<li>/g)||[]).length,3);
  assert.equal((card.match(/<svg /g)||[]).length,3);
  assert(card.includes('Другие виды — по согласованию состава и кода&nbsp;ФККО'));
  assert(!card.includes('<details>'));
}
assert(acceptanceCards[1].includes('<span>Торф и буровые шламы</span>'));
assert(!wastePage.includes('.waste-acceptance-note::after'), 'Лишняя декоративная полоска в подписи');
assert(!wastePage.includes('Работаем официально'), 'Удалённый CTA остался на странице отходов');
assert(wastePage.includes('Оставьте заявку'), 'Затронута форма заявки');
assert(wastePage.includes('id="waste-request-style"'));
assert(wastePage.indexOf('class="waste-acceptance"') < wastePage.indexOf('class="waste-request-section"'));
assert.equal((wastePage.match(/id="request"/g)||[]).length,1);
const wasteRequestInfo = wastePage.match(/<div class="waste-request-info">([\s\S]*?)<section class="waste-request-panel"/)?.[1];
assert(wasteRequestInfo, 'Нет утверждённой левой колонки');
assert.equal((wasteRequestInfo.match(/<article class="waste-request-option">/g)||[]).length,2);
assert(wasteRequestInfo.includes('Собственный полигон') && wasteRequestInfo.includes('в районе деревни Кулаково'));
assert.match(wasteRequestInfo, /href="tel:\+79028405555"/);
assert.match(wasteRequestInfo, /<a class="button" href="[^"]*\/contacts\/">Связаться с нами/);
assert.match(wasteRequestInfo, /<a class="waste-request-docs" href="[^"]*\/documents\/">/);
assert(!wasteRequestInfo.includes('<img'));
const wasteRequest = wastePage.match(/<section class="waste-request-panel"[\s\S]*?<\/section>/)?.[0];
assert(wasteRequest, 'Нет формы в правой колонке');
assert(wasteRequest.includes('data-message-label="Описание"'));
for (const name of ['name','phone','email','waste','volume','address','transport','fkko','message']) assert.match(wasteRequest, new RegExp('name="' + name + '"'));
assert.match(wasteRequest, /<label class="wide">Описание <span/);
assert.match(wasteRequest, /<label class="consent"><input type="checkbox" required>/);
for (const [route, html] of pages) if (route !== prefix + 'waste/') assert(!html.includes('id="waste-request-style"') && !html.includes('class="waste-request-section"'));
for (const [route, html] of pages) if (route !== prefix + 'waste/') assert(!html.includes('id="waste-acceptance-style"') && !html.includes('class="waste-acceptance"'));
for (const [route, html] of pages) if (route !== prefix + 'gravel/') {
  assert(!html.includes('class="home-hero gravel-hero"') && !html.includes('id="gravel-hero-style"'), 'Стили щебня попали на другую страницу: ' + route);
}
const rentalPage = pages.get(prefix + 'equipment/');
assert(rentalPage, 'Нет каталога аренды');
const rentalIntro = rentalPage.match(/<div class="rental-intro">([\s\S]*?)<\/div>/)?.[1];
assert(rentalIntro, 'Нет заголовка аренды');
assert.match(rentalIntro, /^<h1>Аренда спецтехники<\/h1>\s*<p>Спецтехника для земляных работ, планировки площадок, погрузки и перемещения материалов\. Условия аренды и подачу согласуем под ваш объект\.<\/p>\s*$/);
assert(!rentalIntro.includes('rental-mark') && !rentalIntro.includes('<svg'));
assert(rentalPage.includes('rental.css?v=rental-cards-v3'));
assert(rentalPage.includes('rental.js?v=catalog-return-v1'));
const catalogueScript = await readFile(new URL('../dist/assets/rental.js', import.meta.url), 'utf8');
for (const feature of ['captureCatalogue', 'sessionStorage.setItem(catalogueStateKey', 'history.replaceState', 'restoredCatalogue', 'window.scrollTo']) assert(catalogueScript.includes(feature), feature);
const rentalCards = [...rentalPage.matchAll(/<article class="rental-card" data-machine="([^"]+)"[\s\S]*?<\/article>/g)];
assert.equal(rentalCards.length, 6);
for (const [card, slug] of rentalCards) {
  const links = [...card.matchAll(/<a\b[^>]*href="([^"]+)"/g)];
  assert.equal(links.length, 2, slug);
  assert.match(card, /<h2><a class="rental-card-link"/);
  assert.equal(new URL(links[0][1], origin + prefix + 'equipment/').pathname, prefix + 'equipment/' + slug + '/');
  const request = new URL(links[1][1], origin + prefix + 'equipment/');
  assert.equal(request.pathname, prefix + 'equipment/' + slug + '/');
  assert.equal(request.hash, '#request');
  assert(card.includes('data-rental-request="' + slug + '"'));
  assert(card.includes('data-compare value="' + slug + '"'));
  assert(card.includes('class="rental-card-arrow" aria-hidden="true"'));
  assert(!card.includes('Подробнее') && !card.includes('rental-photo-link'));
}

assert.match(homepage, /<h1 id="home-hero-heading">От стройплощадки <span>к новому ресурсу<\/span><\/h1>/);
assert.match(homepage, /<title>От стройплощадки к новому ресурсу — ЭкоСтар<\/title>/);
assert(!homepage.includes('От отходов —'), 'Старый слоган остался на главной');

assert.match(homepage, /<style id="home-heading-font">[\s\S]*?font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif;[\s\S]*?<\/style>/);
for (const [route, html] of pages) if (route !== prefix && route !== prefix + 'about/') assert(!html.includes('id="home-heading-font"'), 'Шрифт карточек попал на постороннюю страницу');

assert.match(homepage, /<style id="home-trust-style">[\s\S]*?\.trust-v2-grid[\s\S]*?<\/style>/, 'Нет встроенных стилей преимуществ');
assert.match(homepage, /Почему ЭКОСТАР выбирают <span>в Москве и Московской области<\/span>/);
assert.equal((homepage.match(/class="trust-v2-card"/g) || []).length, 4);
assert(!homepage.includes('class="trust-v2-icon"'), 'Остались старые иконки преимуществ');
const trustPhotos = [...homepage.matchAll(/<img class="trust-v2-photo" src="[^"]*\/advantages\/([^"]+)\.webp"/g)].map((match) => match[1]);
assert.deepEqual(trustPhotos, ['01-experience', '02-site', '03-fleet', '04-contract']);
assert.match(homepage, /<img class="home-hero-photo" src="[^"]*\/hero-approved\.webp"/);
for (const [route, html] of pages) if (route !== prefix) assert(!html.includes('id="home-trust-style"'), 'Стили преимуществ попали на другую страницу');


assert.match(homepage, /<style id="home-services-style">[\s\S]*?\.home-services-grid[\s\S]*?<\/style>/, 'Нет встроенных стилей услуг');
const serviceSection = homepage.match(/<section class="home-services"[\s\S]*?<\/section>/)?.[0];
assert(serviceSection, 'Нет секции услуг');
assert.equal((serviceSection.match(/<a class="home-service-card"/g) || []).length, 3);
assert.equal((serviceSection.match(/<a\b/g) || []).length, 3, 'Лишние ссылки внутри карточек');
assert(!serviceSection.includes('Подробнее'), 'Осталась отдельная ссылка Подробнее');
assert.equal((serviceSection.match(/class="home-service-arrow"/g) || []).length, 3);
assert.match(serviceSection, /id="home-service-title-0">Приём и вывоз отходов<\/h3>/);
assert.match(serviceSection, /Экскаваторы, фронтальные погрузчики, бульдозеры и дробильно-сортировочное оборудование\./);

for (const [route, image] of [['waste/', '01-waste-truck'], ['gravel/', '02-gravel-conveyor'], ['equipment/', '03-equipment-loader']]) {
  assert(serviceSection.includes('href="./' + route + '"'));
  assert(serviceSection.includes('images/home-services/' + image + '.webp'));
}
const aboutDirections = aboutPage.match(/<section class="home-services" id="about-directions"[\s\S]*?<\/section>/)?.[0];
assert(aboutDirections && aboutDirections.includes('<h2 id="home-services-heading">Наши направления</h2>'));
const sharedCards = html => [...html.matchAll(/<a class="home-service-card"[\s\S]*?<\/a>/g)].map(m => m[0]);
const normalizeCards = (html, route) => sharedCards(html).map(card => card.replace(/(href|src)="([^"]+)"/g, (_, attr, url) => attr + '="' + new URL(url, 'https://example.test' + route).pathname + '"'));
assert.equal(sharedCards(aboutDirections).length, 3);
assert.deepEqual(normalizeCards(aboutDirections, prefix + 'about/'), normalizeCards(serviceSection, prefix), 'Карточки на главной и О компании должны совпадать');
for (const styleId of ['home-services-style','home-heading-font']) {
  const pattern = new RegExp('<style id="' + styleId + '">[\\s\\S]*?<\\/style>');
  assert(aboutPage.match(pattern));
  assert.equal(aboutPage.match(pattern)[0], homepage.match(pattern)[0]);
}
for (const [route, html] of pages) if (route !== prefix && route !== prefix + 'about/') {
  assert(!html.includes('id="home-services-style"'), 'Стили услуг попали на постороннюю страницу');
  assert(!html.includes('images/home-services/'), 'Фото карточек попали на постороннюю страницу: ' + route);
}


assert.match(homepage, /<style id="home-corporate-style">[\s\S]*?\.home-corporate[\s\S]*?<\/style>/);
const corporate = homepage.match(/<section class="home-corporate"[\s\S]*?<\/section>/)?.[0];
assert(corporate, 'Нет корпоративной навигации');
assert.equal((corporate.match(/<a class="corporate-card /g) || []).length, 2);
assert.equal((corporate.match(/<a\b/g) || []).length, 2);
assert(corporate.includes('href="./about/"') && corporate.includes('href="./documents/"'));
assert.equal((corporate.match(/class="corporate-arrow"/g) || []).length, 2);
assert(!corporate.includes('corporate-visual') && !corporate.includes('ЭКОСТАР /'), 'Остались удалённые иллюстрации или маркировка');
assert(!homepage.includes('Обсудим ваш объект'), 'Дублирующий CTA остался');
assert(homepage.includes('class="button footer-cta"'), 'CTA футера отсутствует');
const aboutCorporate = aboutPage.match(/<section class="home-corporate"[\s\S]*?<\/section>/)?.[0];
assert(aboutCorporate && aboutCorporate.includes('<h2 id="corporate-about-title">Связаться с нами</h2>'));
assert.equal((aboutCorporate.match(/<a class="corporate-card /g)||[]).length,2);
assert.equal((aboutCorporate.match(/class="corporate-arrow"/g)||[]).length,2);
const corporateLinks = [...aboutCorporate.matchAll(/<a class="corporate-card [^"]+" href="([^"]+)"/g)].map(m=>new URL(m[1], 'https://example.test' + prefix + 'about/').pathname);
assert.deepEqual(corporateLinks,[prefix+'contacts/',prefix+'documents/']);
const corporateDocs = html => html.match(/<a class="corporate-card corporate-docs"[\s\S]*?<\/a>/)?.[0];
assert.equal(corporateDocs(aboutCorporate).replace(/href="[^"]+"/,'href="documents/"'),corporateDocs(corporate).replace(/href="[^"]+"/,'href="documents/"'));
const corporateStyle = html => html.match(/<style id="home-corporate-style">[\s\S]*?<\/style>/)?.[0];
assert(corporateStyle(aboutPage));
assert.equal(corporateStyle(aboutPage),corporateStyle(homepage));
assert(!aboutPage.includes('Смотреть документы ↗') && !aboutPage.includes('Обсудим вашу задачу'));
for (const [route, html] of pages) if (route !== prefix && route !== prefix + 'about/') assert(!html.includes('id="home-corporate-style"'));

const notFoundPage = pages.get(prefix + '404.html');
assert(notFoundPage, 'Нет страницы 404');
assert.match(notFoundPage, /<a class="" href="\/Website_EcoStar\/">Перейти на главную ЭкоСтар<\/a>/);
for (const [, url] of notFoundPage.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  assert(!url.startsWith('.') && !url.startsWith('assets/'), 'Относительный путь на странице 404: ' + url);
}
assert.equal([...pages.keys()].filter((route) => /^\/Website_EcoStar\/equipment\/[^/]+\/$/.test(route)).length, 6);
const equipment = JSON.parse(await readFile(new URL('./equipment.json', import.meta.url), 'utf8'));
const modelRoutes = new Set(equipment.map(({slug}) => prefix + 'equipment/' + slug + '/'));
const smallRateModels = new Set(['hitachi-zw140', 'hitachi-zx240-lc3']);
const escapes = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
const escaped = (value) => value.replace(/[&<>"']/g, (character) => escapes[character]);
for (const {slug, kind, model, specs} of equipment) {
  const route = prefix + 'equipment/' + slug + '/';
  const page = pages.get(route);
  assert(page?.includes('class="machine-pilot"') && page.includes('id="machine-pilot-style"'), route);
  for (const selector of ['.machine-pilot-uses::after', '.machine-pilot-specs::before', '.machine-rent-price::after']) {
    const wave = page.split('\n').find((line) => line.startsWith(selector + ' {'));
    assert(wave && wave.includes('background-image:url("data:image/svg+xml,') &&
      wave.includes('background-size:100% 100%') && !wave.includes('border-radius:50%') &&
      !wave.includes('transform:rotate'), route + ' — ' + selector);
  }

  assert(page.includes('<h1>' + escaped(kind) + ' ' + escaped(model) + '</h1>'), route);
  const catalogBack = page.match(/<a class="more" href="([^"]+)">← Назад в каталог<\/a>/);
  assert(catalogBack, route);
  const catalogBackUrl = new URL(catalogBack[1], origin + route);
  assert.equal(catalogBackUrl.pathname, prefix + 'equipment/', route);
  assert.equal(catalogBackUrl.searchParams.get('resume'), slug, route);
  assert(page.includes('data-gallery-prev') && page.includes('data-gallery-next'), route);
  assert.equal((page.match(/data-photo="[12]"/g) || []).length, 2, route);
  const gallery = page.match(/<div class="gallery machine-pilot-gallery"[\s\S]*?<\/noscript>/)?.[0];
  const photoPaths = [...(gallery ?? '').matchAll(/src="[^"]*\/images\/([^/"]+\.webp)"/g)].map((match) => match[1]);
  assert.deepEqual([...new Set(photoPaths)].sort(), [slug + '-1.webp', slug + '-2.webp'], route);
  const rows = [...page.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><\/tr>/g)]
    .map((match) => match.slice(1));
  assert.equal(rows.length, 7, route);
  assert.deepEqual(rows, specs.map((row) => row.map(escaped)), route);
  assert.equal((page.match(/class="machine-use-icon"/g) || []).length, 4, route);
  assert(!page.includes('Что уточнить и источники') && !page.includes('Каталожные сведения.'), route);

  assert(page.includes('class="machine-rent-grid"'), route);
  assert(page.includes('<dd>8 часов</dd>') && page.includes('7 ч + 1 ч'), route);
  const rates = smallRateModels.has(slug) ? ['3 000', '24 000'] : ['3 500', '28 000'];
  assert.deepEqual([...page.matchAll(/<dd>≈ ([\d ]+) ₽<\/dd>/g)].map((match) => match[1]), rates, route);
  assert(page.includes('Доставка техники на объект оплачивается отдельно.'), route);
  assert(page.includes('Цены указаны ориентировочно.'), route);
  assert.match(page, /<a class="button" href="[^"]*\/contacts\/">Связаться с нами ↗<\/a>/, route);
  assert.match(page, /class="machine-rent-phone" href="tel:\+79028405555"/, route);
  assert.equal((page.match(/id="request"/g) || []).length, 1, route);
  const request = page.match(/id="request"[\s\S]*?<\/form>/)?.[0];
  assert(request?.includes('class="machine-rent-form"') &&
    request.includes('type="hidden" name="model" value="' + escaped(model) + '"'), route);
  for (const name of ['name', 'phone', 'email', 'shifts', 'address', 'date', 'message']) {
    assert(request.includes('name="' + name + '"'), route + ' — ' + name);
  }
  assert(!page.includes('Ставки за час или смену, длительность смены'), route);
  assert(page.includes('site.js?v=services-home-link-pilot-gallery-1'), route);
}
for (const [route, html] of pages) if (!modelRoutes.has(route)) {
  assert(!html.includes('class="machine-rent-grid"') && !html.includes('id="machine-pilot-style"') &&
    !html.includes('class="machine-pilot"'), route);
}
let checked = 0;
for (const [route, html] of pages) {
  assert.match(html, /<h1(?:\s|>)/, route);
  const widgetContacts = html.match(/<div class="widget-contacts">([\s\S]*?)<\/div>\s*<form class="request-form"/)?.[1];
  assert(widgetContacts && /Центр консультационного сопровождения[\s\S]*?\+7 902 840-55-55[\s\S]*?Бухгалтерия[\s\S]*?\+7 926 994-59-99/.test(widgetContacts), 'Порядок контактов в форме: ' + route);
  assert(!/telegram|телеграм/i.test(html), 'Telegram must not be visible: ' + route);
  const header = html.match(/<header class="site-header"[\s\S]*?<\/header>/)?.[0];
  assert(header, route);
  assert(!header.includes('Оставить заявку'), route);
  assert.deepEqual([...header.matchAll(/class="header-phone" href="tel:([^"]+)"/g)].map(m=>m[1]), ['+79028405555'], route);
  assert(!header.includes('+7 926 994-59-99') && header.includes('+7 902 840-55-55'), route);
  assert.equal((header.match(/class="header-messenger header-messenger-/g)||[]).length,2,route);
  for (const messenger of ['whatsapp','max']) assert(header.includes('header-messenger-' + messenger),route);
  assert.match(header, /class="header-messenger header-messenger-whatsapp" href="https:\/\/wa\.me\/79028405555"/);
  assert(header.includes('class="header-messenger header-messenger-max" href="https://max.ru/u/f9LHodD0cOKnU4AIK_x-NP142bc9HHT0ur8n4B7KerdNt_AX0rLaYvGfL8Y"'), route);
  assert(html.includes('site.css?v=services-home-link-header-contacts-v2-phone-copy-v1'), route);
  assert.match(html, /site\.js\?v=services-home-link(?:-pilot-gallery-1)?-phone-copy-v1/);
  assert.equal((html.match(/id="phone-copy-dialog"/g)||[]).length,1,route);
  const phoneDialog = html.match(/<dialog id="phone-copy-dialog"[\s\S]*?<\/dialog>/)?.[0];
  assert(phoneDialog?.includes('id="phone-copy-number"') && phoneDialog.includes('readonly') && phoneDialog.includes('Скопировать номер'), route);
  assert(!phoneDialog.includes('tel:') && !phoneDialog.includes('QR'), route);

  const primaryNav = html.match(/<nav id="primary-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert(primaryNav, 'Нет главного меню: ' + route);
  const submenu = primaryNav.match(/<ul class="services-submenu" id="services-submenu" hidden>([\s\S]*?)<\/ul>/);
  assert(submenu, 'Нет подменю услуг: ' + route);
  const primaryBar = primaryNav.replace(submenu[0], '');
  const primaryItems = [...primaryBar.matchAll(/<(a|summary)\b[^>]*>([^<]+)<\/\1>/g)].map((match) => match[2]);
  assert.deepEqual(primaryItems, ['Услуги', 'О компании', 'Документы', 'Контакты'], route);
  const servicesHome = primaryBar.match(/<a class="primary-nav-item services-home-link" href="([^"]*)"[^>]*>Услуги<\/a>/);
  assert(servicesHome, 'Услуги должны быть ссылкой на главную: ' + route);
  assert.equal(new URL(servicesHome[1], origin + route).pathname, prefix);
  assert.match(primaryBar, /<button class="services-toggle"[^>]*aria-controls="services-submenu" aria-expanded="false"/);
  const submenuItems = [...submenu[1].matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([^<]+)<\/a>/g)]
    .map((match) => [match[2], new URL(match[1], origin + route).pathname]);
  assert.deepEqual(submenuItems, [
    ['Сдать отходы', prefix + 'waste/'],
    ['Купить щебень', prefix + 'gravel/'],
    ['Арендовать технику', prefix + 'equipment/'],
  ], route);
  const expectedActive = route === prefix || /^\/Website_EcoStar\/(?:waste|gravel|equipment)\//.test(route) ? 'Услуги' :
    ({ [prefix + 'about/']: 'О компании', [prefix + 'documents/']: 'Документы', [prefix + 'contacts/']: 'Контакты' })[route];
  const activeItems = [...primaryBar.matchAll(/<(a|summary)\b[^>]*aria-current="(?:page|location)"[^>]*>([^<]+)<\/\1>/g)]
    .map((match) => match[2]);
  assert.deepEqual(activeItems, expectedActive ? [expectedActive] : [], route);
  assert(html.includes('site.css?v=services-home-link') && html.includes('site.js?v=services-home-link'), 'Старая версия ресурсов меню: ' + route);

  assert(html.includes('id="footer-emerald-style"'), 'Нет встроенных стилей футера');
  const footer = html.match(/<footer class="footer footer-emerald"[\s\S]*?<\/footer>/)?.[0];
  assert(footer, 'Нет обновлённого футера');
  assert.equal((html.match(/id="site-footer"/g) || []).length, 1, route);
  assert(!footer.includes('Адреса уточняются'));
  assert.match(footer, /<img src="[^"]*assets\/brand\/footer-logo-emerald\.webp\?v=2"/);
  assert.equal((footer.match(/class="footer-messenger-pill messenger-/g) || []).length, 2);
  for (const messenger of ['whatsapp','max']) assert(footer.includes('messenger-' + messenger));
  assert.match(footer, /class="footer-messenger-pill messenger-whatsapp" href="https:\/\/wa\.me\/79028405555"/);
  assert(footer.includes('class="footer-messenger-pill messenger-max" href="https://max.ru/u/f9LHodD0cOKnU4AIK_x-NP142bc9HHT0ur8n4B7KerdNt_AX0rLaYvGfL8Y"'), route);
  for (const contact of ['+7 926 994-59-99','+7 902 840-55-55','info@oooecostar.ru']) assert(footer.includes(contact));
  assert(footer.indexOf('+7 902 840-55-55') < footer.indexOf('+7 926 994-59-99'));
  assert(footer.includes('Центр консультационного сопровождения') && footer.includes('Бухгалтерия'));
  for (const icon of ['whatsapp.svg', 'max.svg']) assert(header.includes(icon) && footer.includes(icon));

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), origin + route);
    if (url.origin !== origin) continue;
    assert(url.pathname.startsWith(prefix), `Путь выходит за пределы сайта: ${route} → ${url}`);
    const target = resolve(root, decodeURIComponent(url.pathname.slice(prefix.length)));
    assert(target === root.slice(0, -1) || target.startsWith(root.slice(0, -1) + sep));
    const file = url.pathname.endsWith('/') ? resolve(target, 'index.html') : target;
    assert((await stat(file)).isFile(), `Нет файла: ${route} → ${url}`);
    if (url.hash) assert(pages.get(url.pathname)?.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Нет якоря: ${url}`);
    checked += 1;
  }
}
console.log(`Проверено страниц: ${pages.size}, ссылок и ресурсов: ${checked}`);
