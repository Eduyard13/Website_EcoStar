import { business, documents, documentCategories, fractions, machineCategories, services } from './data.mjs';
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

function hero(c, title, detail, photo, alt, actions = '', home = false) {
  return `<section class="hero ${home ? 'hero-home' : ''}"><div class="wrap hero-grid">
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

export function home(c) {
  return hero(c, 'Строительные отходы —<br>в переработку', 'Приём и вывоз отходов, продажа щебня и аренда спецтехники.',
    '05_recycling_equipment', 'Экскаватор и дробильно-сортировочное оборудование',
    c.button('#services', 'Смотреть услуги') + c.link(request, 'Обсудить задачу ↗', 'outline'), true) +
    wrap(benefits(sharedBenefits) + section('Услуги и материалы', c.cards(), 'services') +
      `<div class="grid two pale"><article><h2>О компании</h2><p>Принимаем строительные отходы и обрабатываем материалы для повторного применения.</p>${c.link('about/', 'Подробнее о компании ↗', 'more')}</article>
      <article><h2>Документы</h2><p>Перечни, договоры и формы заявок для работы с ЭкоСтар.</p>${c.link('documents/', 'Смотреть документы ↗', 'more')}</article></div>` + c.cta('Обсудим ваш объект'));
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

export function catalog(c, equipment) {
  return wrap(`<div class="page-heading"><h1>Аренда спецтехники</h1><p class="intro">Подберите технику по типу работ. Наличие, комплектацию и условия аренды уточняйте при заявке.</p></div>
    <section data-filter-group>${filter(machineCategories, 'Вся техника')}<div class="grid three">${equipment.map((m) =>
    `<article class="card" data-category="${m.category}">${c.picture(m.slug + '-1', m.model)}<div class="card-body">
    <p class="eyebrow">${m.kind}</p><h2>${c.link('equipment/' + m.slug + '/', m.model)}</h2><p>${m.purpose}</p>
    ${c.link('equipment/' + m.slug + '/', 'Характеристики и фото ↗', 'more')}</div></article>`).join('')}</div></section>
    <p class="notice">Измельчитель DH-20 и троммель Dunalex 14.50 — наличие и параметры уточняются.</p>` +
    c.cta('Подберём технику под объект', 'Для оценки укажите модель или вид работ, количество смен, адрес объекта и сроки.'));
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
