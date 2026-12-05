import { business, documents, documentCategories, fractions, services } from './data.mjs';
import { escape } from './components.mjs';

const section = (title, body, id = '') => `<section class="section" ${id ? `id="${id}"` : ''}><h2>${title}</h2>${body}</section>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const select = (name, label, options) => `<label>${label}<select name="${name}">${options.map((option) => `<option>${escape(option)}</option>`).join('')}</select></label>`;
const input = (name, label) => `<label>${label}<input name="${name}" maxlength="160"></label>`;
const region = 'Москва и Московская область';
const request = 'contacts/#request';
const filter = (categories, label) => `<div class="filters" aria-label="${label}" role="group" hidden>
  <button type="button" data-filter="all" aria-pressed="true">${label}</button>${categories.map(([id, name]) =>
  `<button type="button" data-filter="${id}" aria-pressed="false">${name}</button>`).join('')}
</div><p class="filter-empty" hidden>В этой категории пока нет карточек.</p>`;

function hero(c, title, detail, photo, alt, actions = '') {
  return `<section class="hero"><div class="wrap hero-grid">
    <div class="hero-content">${actions ? `<p class="region">${region}</p>` : ''}<h1>${title}</h1>
    <p class="intro">${detail}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>
    ${c.picture(photo, alt, 'hero-photo', true)}</div></section>`;
}

const benefits = (items) => `<ul class="benefits">${items.map(([title, detail], index) =>
  `<li><span class="benefit-icon" aria-hidden="true">${['◷', '◇', '⚙', '✓'][index]}</span><div><strong>${title}</strong><small>${detail}</small></div></li>`).join('')}</ul>`;
const sharedBenefits = [
  ['Более 10 лет', 'Опыт работы в отрасли'], ['Собственная площадка', 'Приём и обработка материалов'],
  ['Своя техника', 'Дробление и сортировка'], ['Работаем по договору', 'АИС «ОССиГ» и «Тринити»'],
];
const wrap = (body) => `<div class="wrap">${body}</div>`;

const homeTrustIcons = [
  '<rect x="4" y="7" width="24" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 7h18a3 3 0 0 1 3 3v4H4v-4a3 3 0 0 1 3-3Z"/><path d="M10 4v6M22 4v6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="10" cy="18" r="1.2"/><circle cx="16" cy="18" r="1.2"/><circle cx="22" cy="18" r="1.2"/><circle cx="10" cy="23" r="1.2"/><circle cx="16" cy="23" r="1.2"/><circle cx="22" cy="23" r="1.2"/>',
  '<path d="M2 28V18l4-3v13H2Zm5 0V15l9-6 10 6v13h-4V18l-6-4-6 4v10H7Zm6 0v-8h6v8h-2v-6h-2v6h-2ZM20 5V2l7 5v8l-3-2V8l-4-3Zm7 12 3 2v9h-3Z"/>',
  '<path d="M2 8h19l-3 10H5L2 8Zm18 5h5l5 6v6h-3a4.5 4.5 0 0 0-9 0h-4a4.5 4.5 0 0 0-9 0H3v-4h16l1-8Zm2 2-1 5h6l-4-5h-1Z" fill-rule="evenodd"/><circle cx="9.5" cy="25" r="3.3"/><circle cx="22.5" cy="25" r="3.3"/>',
  '<path d="M7 3h12l7 7v19H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm12 0v7h7M10 14h11m-11 5h9m-9 6 3-3 3 2 4-2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
];
const homeTrustItems = [
  ['<span class="trust-v2-number">10+</span> лет', 'Опыт работы в сфере приёма, вывоза и переработки строительных отходов', 'Опыт на рынке'],
  ['Собственная<br>площадка', 'Приём, обработка и размещение материалов на собственной инфраструктуре', 'Москва и МО'],
  ['Своя техника', 'Собственный парк техники для вывоза, дробления и сортировки материалов', 'Собственный автопарк'],
  ['Работаем<br>по договору', 'Официальное сопровождение и соответствие требованиям отраслевых систем', 'АИС «ОССиГ» · «Тринити»'],
];
const homeTrust = () => `<section class="trust-v2" aria-labelledby="home-trust-heading">
  <div class="trust-v2-inner">
    <p class="trust-v2-kicker">Преимущества</p>
    <h2 id="home-trust-heading">Почему ЭКОСТАР выбирают <span>в Москве и Московской области</span></h2>
    <ul class="trust-v2-grid">${homeTrustItems.map(([title, detail, note], i) => `
      <li class="trust-v2-card">
        <div class="trust-v2-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">${homeTrustIcons[i]}</svg></div>
        <h3>${title}</h3><p>${detail}</p>
        <span class="trust-v2-note"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7.5 12 3 3 6-6"/></svg><span>${note}</span></span>
      </li>`).join('')}</ul>
  </div></section>`;

const homeServices = (c) => `<section class="home-services" id="services" aria-labelledby="home-services-heading">
  <h2 id="home-services-heading">Услуги <span>и материалы</span></h2>
  <div class="home-services-grid">${services.map(([route, title, detail, photo, alt], index) => `
    <a class="home-service-card" href="${c.path(route)}" aria-labelledby="home-service-title-${index}" aria-describedby="home-service-detail-${index}">
      <div class="home-service-photo">${c.picture(photo, alt)}</div>
      <div class="home-service-content">
        <h3 id="home-service-title-${index}">${escape(title)}</h3>
        <p id="home-service-detail-${index}">${escape(detail)}</p>
      </div>
    </a>`).join('')}</div>
</section>`;

const homeCorporate = (c) => `<section class="home-corporate" id="company-documents" aria-label="О компании и документы">
  <a class="corporate-card corporate-about" href="${c.path('about/')}" aria-labelledby="corporate-about-title" aria-describedby="corporate-about-detail">
    <div class="corporate-top"><span>ЭКОСТАР / 01</span><span class="corporate-arrow" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M8 5h11v11"/></svg></span></div>
    <div class="corporate-visual" aria-hidden="true"><svg width="440" height="145" viewBox="0 0 440 145" fill="none">
      <g stroke="#86b997" stroke-width=".8" opacity=".3"><path d="M4 140 140 4M54 140 190 4M104 140 240 4M154 140 290 4M204 140 340 4M254 140 390 4M304 140 440 4M354 140 490 4M0 112h440M0 78h440M0 44h440"/></g>
      <g class="corporate-art" stroke="#9bcfa9" stroke-width="1.35" stroke-linejoin="round"><path d="M123 130V60l91-46 93 46v70M123 60l91 46 93-46M214 106v24M149 130V88l36 18v24M240 130v-24l39-20v44M107 130h244M307 60l44-23v93M329 49V22l22-12v27M214 14V3M130 67l84 42 86-42" opacity=".95"/><path d="M142 49l91-45M166 38l94 46M190 26l94 46M123 78l91 46 93-46M320 84l20-10v20l-20 10Z" opacity=".55"/><g fill="#c6ec91" stroke="none"><circle cx="214" cy="14" r="3.5"/><circle cx="123" cy="60" r="3.5"/><circle cx="307" cy="60" r="3.5"/><circle cx="214" cy="106" r="2.8"/></g></g>
      <text x="5" y="23" fill="#b9d8c0" font-size="10" letter-spacing="2">ИНФРАСТРУКТУРА</text>
    </svg></div>
    <h2 id="corporate-about-title">О компании</h2>
    <p id="corporate-about-detail">Наш опыт, собственная инфраструктура и подход к переработке строительных отходов.</p>
    <div class="corporate-bottom">10+ лет на рынке</div>
  </a>
  <a class="corporate-card corporate-docs" href="${c.path('documents/')}" aria-labelledby="corporate-docs-title" aria-describedby="corporate-docs-detail">
    <div class="corporate-top"><span>ЭКОСТАР / 02</span><span class="corporate-arrow" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M8 5h11v11"/></svg></span></div>
    <div class="corporate-visual" aria-hidden="true"><svg width="440" height="145" viewBox="0 0 440 145" fill="none">
      <defs><linearGradient id="corp-paper" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dcefe1"/></linearGradient><linearGradient id="corp-check" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#409555"/><stop offset="1" stop-color="#1b6338"/></linearGradient></defs>
      <ellipse cx="227" cy="131" rx="117" ry="10" fill="#91b49b" opacity=".13"/>
      <g class="corporate-art"><g transform="translate(207 13) rotate(12 55 55)"><rect width="110" height="110" rx="10" fill="#c4ddc9" stroke="#b3d2bc"/><path d="M18 25h75M18 41h75M18 57h56" stroke="#98b9a2" stroke-width="2.5" stroke-linecap="round"/></g>
      <g transform="translate(145 7) rotate(-8 55 60)"><rect x="3" y="5" width="112" height="122" rx="10" fill="#bfd6c3" opacity=".4"/><rect width="112" height="122" rx="10" fill="url(#corp-paper)" stroke="#b5d3b9"/><path d="M17 19h42" stroke="#35794c" stroke-width="5" stroke-linecap="round"/><path d="M17 38h78M17 52h78M17 66h78M17 80h58" stroke="#a1bda6" stroke-width="3" stroke-linecap="round"/><path d="M18 105l14-10 9 6 13-8" stroke="#568962" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
      <circle cx="276" cy="108" r="26" fill="#d2e8d5"/><circle cx="276" cy="105" r="24" fill="url(#corp-check)"/><path d="m265 105 8 8 14-16" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
    </svg></div>
    <h2 id="corporate-docs-title">Документы</h2>
    <p id="corporate-docs-detail">Перечни, договоры и формы заявок для работы с компанией ЭКОСТАР.</p>
    <div class="corporate-bottom"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 8 3v6c0 5-5 8-8 9-3-1-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/></svg>Официальное сотрудничество</div>
  </a>
</section>`;

export function home(c) {
  return `<section class="wrap home-hero" aria-labelledby="home-hero-heading">
    <div class="home-hero-content">
      <h1 id="home-hero-heading">От отходов —<br>к новым<br>материалам</h1>
      <p class="home-hero-intro">Принимаем строительные отходы, производим вторичный щебень и помогаем с техникой</p>
      <p class="home-hero-region"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 4 4 9 7 13 3-4 7-9 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>${region}</p>
      <a class="button" href="${c.path(request)}">Обсудить проект <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
    </div>
    ${c.picture('05_recycling_equipment', 'Экскаватор и дробильно-сортировочное оборудование', 'home-hero-photo', true)}
  </section>` +
    homeTrust() + homeServices(c) + homeCorporate(c);
}

export function waste(c) {
  const fields = input('waste', 'Вид отходов или грунта') + input('volume', 'Примерный объём и единица') +
    input('address', 'Адрес объекта') + select('transport', 'Нужен ли вывоз?', ['Уточнить', 'Да', 'Нет']) + input('fkko', 'Код ФККО, если известен');
  return hero(c, 'Приём и вывоз строительных отходов и грунта', 'Привезите отходы на площадку или согласуйте вывоз с объекта.',
    '01_camion', 'Самосвал на весовой платформе', c.button('waste/#request', 'Обсудить задачу')) +
    wrap(benefits([sharedBenefits[0], sharedBenefits[1], sharedBenefits[3]]) +
    section('Что принимаем', `<div class="grid two">
      <article class="card">${c.picture('04_site_panorama', 'Строительные обломки и техника')}<div class="card-body"><h3>Строительные отходы</h3>${list(['Бетон и железобетон', 'Кирпич, асфальт и керамика', 'Отходы песка, щебня и песчано-гравийной смеси'])}
      <details><summary>Другие виды по согласованию</summary><p>Ветки, пни, древесина, гипсокартон, кровельные и изоляционные материалы, стекло и пластик.</p></details></div></article>
      <article class="card">${c.picture('03_excavator', 'Экскаватор у насыпи')}<div class="card-body"><h3>Грунт</h3>${list(['Грунт с котлованов и других земляных работ', 'Насыпной грунт с примесью строительных материалов', 'Отходы торфа и буровые шламы — после согласования состава и кода ФККО'])}</div></article>
    </div><p class="notice">Смешанные и другие отходы — по согласованию.</p>`) +
    section('Два варианта приёма', `<div class="grid two"><article class="pale"><h3>Привезти на площадку</h3><p>Самостоятельная доставка после согласования состава и условий.</p></article>
    <article class="pale"><h3>Согласовать вывоз с объекта</h3><p>Обсудим адрес, объём, транспортирование, сроки и стоимость.</p></article></div>`) +
    c.cta('Работаем официально', 'Договор, АИС «ОССиГ» и платформа «Тринити». При необходимости уточняем код ФККО.') +
    section('Оставьте заявку', `<div class="pale">${c.form({fields})}</div>`, 'request'));
}

export function gravel(c) {
  const fields = select('fraction', 'Фракция', fractions) + input('volume', 'Объём, м³') +
    input('address', 'Адрес доставки') + input('date', 'Желаемые сроки');
  return hero(c, 'Вторичный щебень с доставкой', 'Бетонный щебень и отсев. Поможем подобрать фракцию и согласовать доставку.',
    '02_gravel', 'Насыпь щебня без указания фракции', c.button('gravel/#request', 'Запросить расчёт')) +
    wrap(benefits([sharedBenefits[0], ['Собственное производство', 'Дробление и сортировка'], ['Доставка на объект', 'По согласованию']]) +
    section('Выберите фракцию', `<div class="grid four">${fractions.map((f) =>
      `<article class="card fraction"><div class="fraction-placeholder">Фото уточняется</div><div class="card-body"><h3>${f}</h3>
      <a class="button fraction-link" href="#request" data-fraction="${f}">Запросить цену ↗</a></div></article>`).join('')}</div>`) +
    section('Рассчитаем стоимость поставки', `<div class="pale"><p>Стоимость партии менее 16 м³ уточняется отдельно.</p>${c.form({fields})}</div>`, 'request') +
    section('Где применяют', `<div class="grid three">${['Дорожное строительство', 'Подъездные дороги', 'Подготовка площадок'].map((name) =>
      `<article class="pale"><h3>${name}</h3></article>`).join('')}</div>`) +
    section('Как происходит доставка', '<ol class="steps"><li>Заявка и расчёт</li><li>Согласование сроков</li><li>Доставка на объект</li><li>Выгрузка в согласованном месте</li></ol>'));
}

export function model(c, m) {
  const fields = input('shifts', 'Количество смен') + input('address', 'Адрес объекта') + input('date', 'Желаемые сроки');
  return wrap(`<div class="page-heading">${c.link('equipment/', '← Назад в каталог', 'more')}<h1>${m.kind} ${m.model}</h1></div>
    <div class="grid two model-grid"><div class="gallery" data-gallery>
    ${c.picture(m.slug + '-1', m.model + ' — фото 1', 'gallery-main', true)}
    <div class="gallery-thumbs" hidden>${[1,2].map((n) => `<button type="button" aria-pressed="${n === 1}" data-photo="${n}" aria-label="Фото ${n}">
    ${c.picture(m.slug + '-' + n, m.model + ' — фото ' + n)}</button>`).join('')}</div>
    <noscript>${c.picture(m.slug + '-2', m.model + ' — фото 2')}</noscript></div>
    <section><h2>Технические характеристики</h2>
    <p>Каталожные сведения. Комплектацию конкретной машины уточняйте перед арендой.</p>
    <dl class="specs">${m.specs.map(([name, value]) => `<div><dt>${escape(name)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>
    <details><summary>Что уточнить и источники</summary><p>${escape(m.confirm)}</p>${list(m.sources.map(([label, url]) => `<a href="${escape(url)}">${escape(label)}</a>`))}</details>
    </section></div>` +
    section('Для каких работ подходит', `<p>${m.purpose}</p>`) +
    section('Условия аренды', '<div class="pale"><p>Ставки за час или смену, длительность смены, подача техники, оператор и доставка уточняются при расчёте.</p></div>') +
    section('Запросить аренду', `<div class="pale">${c.form({fields: `<input type="hidden" name="model" value="${m.model}">` + fields})}</div>`, 'request'));
}

export function about(c) {
  return hero(c, 'О компании ЭкоСтар', 'Принимаем и вывозим строительные отходы и грунт в Москве и Московской области.', '04_site_panorama', 'Техника на площадке с минеральными материалами') +
    wrap(section('От приёма до переработки', `<div class="grid two story"><div><p>ЭкоСтар работает со строительными отходами и грунтом: согласовываем состав, организуем приём или вывоз и обрабатываем материалы на площадке.</p>
    <p>Работаем с физическими лицами, ИП и организациями. Условия и стоимость обсуждаем до начала работ.</p></div>
    ${c.picture('05_recycling_equipment', 'Дробильно-сортировочное оборудование и экскаватор')}</div>`) +
    benefits(sharedBenefits) + section('Площадка и порядок работы', `<div class="grid two story">
    ${c.picture('02_gravel', 'Щебень на площадке')}<div><h3>Площадка и оборудование</h3><p>Приём и обработка материалов на собственной площадке с применением спецтехники и дробильно-сортировочного оборудования.</p>
    <h3>Работаем по договору</h3><p>Заранее согласовываем условия и стоимость.</p>
    <h3>АИС «ОССиГ» и «Тринити»</h3><p>Работаем в АИС «ОССиГ» и со связанной платформой «Тринити». При необходимости уточняем код ФККО.</p></div></div>`) +
    section('Наши направления', c.cards()) + section('Документы компании', c.link('documents/', 'Смотреть документы ↗', 'outline')) + c.cta());
}

export function documentPage(c) {
  return wrap(`<div class="page-heading heading-pale"><h1>Документы</h1><p class="intro">Прайсы, перечни и формы заявок</p></div>
    <section data-filter-group>${filter(documentCategories, 'Все документы')}<div class="grid three">${documents.map((doc) =>
    `<article class="card doc-card" data-category="${doc.categories.join(' ')}">
    ${doc.preview ? `<img class="doc-preview" loading="lazy" src="${c.asset(doc.preview)}" alt="Первая страница документа">` : '<div class="doc-placeholder" aria-hidden="true"><span>▤</span></div>'}
    <div class="card-body"><h2>${doc.title}</h2>${doc.file ? `<a class="button" href="${c.asset(doc.file)}" download>Скачать</a>` : '<p class="status-label">Документ готовится</p>'}</div></article>`).join('')}</div></section>` +
    c.cta('Нужна помощь с документами?', 'Уточните доступность документов у менеджера.'));
}

export function contactsPage(c) {
  const fields = select('topic', 'Направление', ['Общий вопрос', ...services.map((service) => service[1])]);
  const map = business.mapVerified
    ? `<div class="map-placeholder" data-map="${escape(business.map)}"><p>При загрузке Яндекс Карт сторонний сервис может получить технические данные.</p><button class="button" type="button">Загрузить карту</button></div>`
    : '<div class="map-placeholder"><p>Расположение метки уточняется. За схемой проезда обратитесь к менеджеру.</p></div>';
  return hero(c, 'Контакты', 'Свяжитесь с нами удобным способом.', '04_site_panorama', 'Работа техники со строительными материалами') +
    wrap(`<div class="grid contact-grid section"><aside class="pale contact-box">${c.contacts}</aside><section class="pale" id="request"><h2>Расскажите о вашей задаче</h2>${c.form({fields})}</section></div>` +
      section('Наша площадка', '<p>Схему проезда и условия приёма уточняйте заранее.</p>' + map) +
      section('Реквизиты', `<div class="pale"><p><strong>ООО «ЭКОСТАР»</strong><br>${business.tax}</p><p>Юридический и фактический адрес: ${business.address}.</p></div>`, 'details'));
}
