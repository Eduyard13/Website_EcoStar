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

const homeTrustItems = [
  ['01-experience', '<span class="trust-v2-number">10+</span> лет', 'Опыт работы в сфере приёма, вывоза и переработки строительных отходов', 'Опыт на рынке'],
  ['02-site', 'Собственная площадка', 'Приём, обработка и размещение материалов на собственной инфраструктуре', 'Москва и МО'],
  ['03-fleet', 'Своя техника', 'Собственный парк техники для вывоза, дробления и сортировки материалов', 'Собственный автопарк'],
  ['04-contract', 'Работаем по договору', 'Официальное сопровождение и соответствие требованиям отраслевых систем', 'АИС «ОССиГ» · «Тринити»'],
];
const homeTrust = (c) => `<section class="trust-v2" aria-labelledby="home-trust-heading">
  <div class="trust-v2-inner">
    <p class="trust-v2-kicker">Преимущества</p>
    <h2 id="home-trust-heading">Почему ЭКОСТАР выбирают <span>в Москве и Московской области</span></h2>
    <ul class="trust-v2-grid">${homeTrustItems.map(([photo, title, detail, note]) => `
      <li class="trust-v2-card">
        ${c.picture('advantages/' + photo, '', 'trust-v2-photo')}
        <h3>${title}</h3><p>${detail}</p>
        <span class="trust-v2-note"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7.5 12 3 3 6-6"/></svg><span>${note}</span></span>
      </li>`).join('')}</ul>
  </div></section>`;

const homeServicePhotos = {
  'waste/': ['home-services/01-waste-truck', 'Самосвал со строительными отходами'],
  'gravel/': ['home-services/02-gravel-conveyor', 'Щебень, поступающий с конвейера'],
  'equipment/': ['home-services/03-equipment-loader', 'Фронтальный погрузчик с ковшом щебня'],
};

const homeServices = (c, heading = 'Услуги <span>и материалы</span>', sectionId = 'services') => `<section class="home-services" id="${sectionId}" aria-labelledby="home-services-heading">
  <h2 id="home-services-heading">${heading}</h2>
  <div class="home-services-grid">${services.map(([route, title, detail], index) => `
    <a class="home-service-card" href="${c.path(route)}" aria-labelledby="home-service-title-${index}" aria-describedby="home-service-detail-${index}">
      <div class="home-service-photo">${c.picture(...homeServicePhotos[route])}</div>
      <div class="home-service-content">
        <h3 id="home-service-title-${index}">${escape(route === 'waste/' ? 'Приём и вывоз отходов' : title)}</h3>
        <p id="home-service-detail-${index}">${escape(route === 'equipment/' ? 'Экскаваторы, фронтальные погрузчики, бульдозеры и дробильно-сортировочное оборудование.' : detail)}</p>
        <span class="home-service-arrow" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
      </div>
    </a>`).join('')}</div>
</section>`;

const homeCorporate = (c, contacts = false) => `<section class="home-corporate" id="company-documents" aria-label="${contacts ? 'Контакты и документы' : 'О компании и документы'}">
  <a class="corporate-card corporate-about" href="${c.path(contacts ? 'contacts/' : 'about/')}" aria-labelledby="corporate-about-title" aria-describedby="corporate-about-detail">
    <span class="corporate-arrow" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
    <h2 id="corporate-about-title">${contacts ? 'Связаться с нами' : 'О компании'}</h2>
    <p id="corporate-about-detail">${contacts ? 'Свяжитесь с нами, чтобы обсудить условия сотрудничества и получить консультацию.' : 'Наш опыт, собственная инфраструктура и подход к переработке строительных отходов.'}</p>
    <div class="corporate-bottom">${contacts ? 'Консультации и заявки' : '10+ лет на рынке'}</div>
  </a>
  <a class="corporate-card corporate-docs" href="${c.path('documents/')}" aria-labelledby="corporate-docs-title" aria-describedby="corporate-docs-detail">
    <span class="corporate-arrow" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M8 5h11v11"/></svg></span>
    <h2 id="corporate-docs-title">Документы</h2>
    <p id="corporate-docs-detail">Реквизиты компании, полный список кодов ФККО и лицензии.</p>
    <div class="corporate-bottom"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 8 3v6c0 5-5 8-8 9-3-1-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/></svg>Официальное сотрудничество</div>
  </a>
</section>`;

export function home(c) {
  return `<section class="home-hero" aria-labelledby="home-hero-heading">
    <div class="home-hero-content">
      <h1 id="home-hero-heading">От стройплощадки <span>к новому ресурсу</span></h1>
      <p class="home-hero-intro">Принимаем строительные отходы, производим вторичный щебень и помогаем с техникой</p>
      <p class="home-hero-region"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 4 4 9 7 13 3-4 7-9 7-13a7 7 0 0 0-7-7Zm0 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>${region}</p>
      <a class="button" href="${c.path(request)}">Обсудить проект <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
    </div>
    ${c.picture('hero-approved', 'Самосвал и дробилка с конвейером на площадке у леса', 'home-hero-photo', true)}
  </section>` +
    homeTrust(c) + homeServices(c) + homeCorporate(c);
}

export function waste(c) {
  const fields = input('waste', 'Вид отходов или грунта') + input('volume', 'Примерный объём и единица') +
    input('address', 'Адрес объекта') + select('transport', 'Нужен ли вывоз?', ['Уточнить', 'Да', 'Нет']) + input('fkko', 'Код ФККО, если известен');
  return `<section class="home-hero waste-hero" aria-labelledby="waste-hero-heading">
    <div class="home-hero-content">
      <p class="region">${region}</p>
      <h1 id="waste-hero-heading">Приём и вывоз <span>строительных</span> <span>отходов и грунта</span></h1>
      <p class="home-hero-intro">Привезите отходы на площадку или согласуйте вывоз с объекта.</p>
      <a class="button" href="${c.path('waste/#request')}">Обсудить задачу <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
    </div>
    ${c.picture('waste-hero-approved', 'Экскаватор и строительные отходы на площадке', 'home-hero-photo', true)}
  </section>` +
    `<section class="waste-acceptance" aria-labelledby="waste-acceptance-heading">
      <div class="waste-acceptance-inner">
        <h2 id="waste-acceptance-heading">Что принимаем</h2>
        <div class="waste-acceptance-grid">
          ${[
            ['waste-acceptance/construction', 'Строительные отходы: бетон, кирпич и другие материалы', 'Строительные отходы', ['Бетон и железобетон', 'Кирпич, асфальт и керамика', 'Песок, щебень и песчано-гравийная смесь']],
            ['waste-acceptance/soil', 'Насыпи грунта на площадке', 'Грунт', ['Грунт с котлованов и других земляных работ', 'Насыпной грунт с примесью строительных материалов', 'Торф и буровые шламы']]
          ].map(([photo, alt, heading, items]) => `<article class="waste-acceptance-card">
            ${c.picture(photo, alt, 'waste-acceptance-photo')}
            <div class="waste-acceptance-content">
              <h3>${escape(heading)}</h3>
              <ul class="waste-acceptance-items">${items.map(item => `<li><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 17 7 8L28 6"/></svg><span>${escape(item)}</span></li>`).join('')}</ul>
              <p class="waste-acceptance-note"><span>Другие виды — по согласованию состава и кода&nbsp;ФККО</span></p>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>` +
    `<section class="waste-request-section" aria-label="Приём и вывоз отходов — условия и заявка">
      <div class="waste-request-grid">
        <div class="waste-request-info">
          <h2 class="waste-request-heading">Два варианта приёма</h2>
          <div class="waste-request-options">
            <article class="waste-request-option">
              <span class="waste-request-icon"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h17l-2 14H5L3 5Z M20 11h5l4 5v8h-4 M3 19v5h3m8 0h8M23 12v5h6M2 5h-1"/><circle cx="10" cy="24" r="3"/><circle cx="23" cy="24" r="3"/></svg></span>
              <div><h3>Привезти на площадку</h3><p>Самостоятельная доставка после согласования состава и условий.</p></div>
            </article>
            <article class="waste-request-option">
              <span class="waste-request-icon"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 8 6 2-3 12-4-2 1-12Zm28 0-6 2 3 12 4-2-1-12ZM8 12l5-3 4 2m7 1-5-3-7 6c-1 2 1 4 3 3l4-3 7 6-7 7-3-1-8-7m8 2 5 5m-2-8 5 5m-12 0 4 4"/></svg></span>
              <div><h3>Согласовать вывоз с объекта</h3><p>Обсудим адрес, объём, транспортирование, сроки и стоимость.</p></div>
            </article>
          </div>
          <div class="waste-request-location">
            <span class="waste-request-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
            <div><h3>Собственный полигон</h3><p>Московская область, городской округ Чехов,<br class="waste-request-address-break"> в районе деревни Кулаково</p></div>
          </div>
          <div class="waste-request-contact">
            <h3 class="waste-request-heading">Оформить приём или согласовать вывоз</h3>
            <p>Свяжитесь с нами по телефону или оставьте заявку на сайте.</p>
            <div class="waste-request-actions">
              <a class="waste-request-phone" href="tel:${business.phones[0][2]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3 4 5c-1 1-1 3 0 5 2 4 6 8 10 10 2 1 4 1 5 0l2-3-5-3-2 2c-3-1-5-3-6-6l2-2-3-5Z"/></svg>${escape(business.phones[0][1])}</a>
              ${c.button('contacts/', 'Связаться с нами')}
            </div>
          </div>
          <a class="waste-request-docs" href="${c.path('documents/')}">
            <span class="waste-request-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 2h10l4 4v16H5V2Zm10 0v5h4M8 11h8m-8 4h8m-8 4h5"/></svg></span>
            <span class="waste-request-docs-copy"><strong>Ознакомиться с полным списком ФККО</strong><small>Все принимаемые коды и виды отходов — в документе.</small></span>
            <svg class="waste-request-docs-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg>
          </a>
        </div>
        <section class="waste-request-panel" id="request" aria-labelledby="waste-request-heading">
          <h2 class="waste-request-heading" id="waste-request-heading">Оставьте заявку</h2>
          ${c.form({fields, messageLabel: 'Описание'})}
        </section>
      </div>
    </section>`;
}

export function gravel(c) {
  const fields = select('fraction', 'Фракция', fractions) + '<label class="wide">Объём, м³<input name="volume" maxlength="160" inputmode="decimal"></label>';
  return `<section class="home-hero gravel-hero" aria-labelledby="gravel-hero-heading">
    <div class="home-hero-content">
      <p class="region">${region}</p>
      <h1 id="gravel-hero-heading">Вторичный <span>щебень</span> <span>самовывозом</span></h1>
      <p class="home-hero-intro">Бетонный щебень и отсев. Поможем подобрать фракцию и согласовать самовывоз.</p>
      <a class="button" href="${c.path('gravel/#request')}">Запросить расчёт <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
    </div>
    ${c.picture('02_gravel', 'Насыпь щебня без указания фракции', 'home-hero-photo', true)}
  </section>` +
    `<section class="gravel-fractions" aria-labelledby="gravel-fractions-heading">
      ${c.picture('gravel-fractions/quarry', '', 'gravel-fractions-quarry')}
      <div class="wrap gravel-fractions-inner">
        <h2 id="gravel-fractions-heading">Выберите фракцию</h2>
        <div class="gravel-fractions-grid">${fractions.map((f, index) => {
          const photo = ['fraction-5-20', 'fraction-20-40', 'fraction-40-70', 'fraction-0-5'][index];
          return `<article class="gravel-fraction-card" data-photo-status="confirmed">
            <div class="gravel-fraction-media">
              ${c.picture('gravel-fractions/' + photo, 'Фотография вторичного щебня, фракция ' + f, 'gravel-fraction-photo')}
            </div>
            <div class="gravel-fraction-content"><h3>${escape(f)}</h3>
              <a class="button fraction-link" href="#request" data-fraction="${escape(f)}">Запросить цену <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
            </div>
          </article>`;
        }).join('')}</div>
      </div>
    </section>` +
    `<section class="gravel-pickup" aria-label="Самовывоз щебня и расчёт поставки">
      ${c.picture('02_gravel', '', 'gravel-pickup-decor')}
      <div class="wrap gravel-pickup-grid">
        <div class="gravel-pickup-info">
          <h2>Собственный полигон</h2>
          ${c.picture('01_camion', 'Самосвал у автомобильных весов на площадке', 'gravel-pickup-photo')}
          <p class="gravel-pickup-address"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg><span>Московская область, городской округ Чехов,<br class="gravel-address-break"> в районе деревни Кулаково</span></p>
          <div class="gravel-pickup-self">
            <h2>Самовывоз щебня</h2>
            <p>Самовывоз осуществляется по предварительной заявке через сайт или по телефону.</p>
            <div class="gravel-pickup-actions">
              <a class="gravel-pickup-phone" href="tel:${business.phones[0][2]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3 4 5c-1 1-1 3 0 5 2 4 6 8 10 10 2 1 4 1 5 0l2-3-5-3-2 2c-3-1-5-3-6-6l2-2-3-5Z"/></svg>${escape(business.phones[0][1])}</a>
              ${c.button('contacts/', 'Связаться с нами')}
            </div>
          </div>
        </div>
        <section class="gravel-pickup-request" id="request" aria-labelledby="gravel-request-heading">
          <h2 id="gravel-request-heading">Рассчитаем стоимость поставки</h2>
          <div class="pale gravel-request-panel"><p>Стоимость партии менее 16 м³ уточняется отдельно.</p>${c.form({fields, messageLabel: 'Описание'})}</div>
        </section>
      </div>
    </section>` +
    `<section class="gravel-applications" aria-labelledby="gravel-applications-heading">
      <div class="gravel-applications-inner">
        <h2 id="gravel-applications-heading">Области применения</h2>
        <div class="gravel-applications-grid">
          ${[
            ['road-construction', 'Дорожный каток уплотняет щебёночное основание', ['Дорожное', 'строительство'], ['Устройство дорожных оснований,', 'временных дорог и подъездных', 'путей.'], 'Дорожно-строительные компании'],
            ['site-preparation', 'Бульдозер подготавливает основание промышленного объекта', ['Подготовка', 'строительных площадок'], ['Отсыпка территорий, подготовка', 'оснований под строительные', 'и промышленные объекты.'], 'Застройщики и генподрядчики'],
            ['landscaping', 'Подготовка щебёночного основания пешеходной дорожки', ['Благоустройство', 'территорий'], ['Подготовка парковок,', 'пешеходных дорожек и оснований', 'под тротуарные покрытия.'], 'Подрядчики по благоустройству']
          ].map(([photo, alt, heading, description, audience]) => `<article class="gravel-application-card">
            ${c.picture('gravel-applications/' + photo, alt, 'gravel-application-photo')}
            <div class="gravel-application-content">
              <h3>${heading.map(line => '<span>' + escape(line) + '</span>').join(' ')}</h3>
              <p class="gravel-application-description">${description.map(line => '<span>' + escape(line) + '</span>').join(' ')}</p>
              <p class="gravel-application-audience">${escape(audience)}</p>
            </div>
          </article>`).join('')}
        </div>
      </div>
    </section>`;
}

function pilotModel(c, m, fields) {
  const arrow = (direction) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${direction === 'prev' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'}"/></svg>`;
  const uses = [
    ['Разработка котлованов и траншей', '<path d="M3 19h12a2 2 0 0 1 0 4H3a2 2 0 0 1 0-4Zm3 0v-7h5l4 4v3M11 12l5-8 9-2 2 3-8 5-4 6M25 5l5 8-2 5h-5l-2-3 5-2"/>'],
    ['Погрузка грунта', '<path d="m2 23 10-13 5 5 4-6 9 14H2Z"/><path d="M9 19h.1m5-3h.1m4 5h.1m5-5h.1m2 5h.1"/>'],
    ['Перемещение и погрузка сыпучих материалов', '<path d="m3 17 6-5 7 4 1 7-8 3-6-4Zm16 1 5-4 5 4-1 6-7 2-3-4ZM12 5l6-3 5 5-3 5-7-1Z"/><path d="m7 18 3-2m13 4 2-1"/>'],
    ['Планировка и подготовка площадок', '<path d="m3 10 5-5 6 4 5-3 5 4 5-2M3 15h26M3 20h26M3 25h26"/>']
  ];
  return `<div class="machine-pilot">
    <div class="machine-pilot-heading">${c.link('equipment/', '← Назад в каталог', 'more')}<h1>${escape(m.kind)} ${escape(m.model)}</h1></div>
    <div class="machine-pilot-grid">
      <div class="machine-pilot-left">
        <div class="gallery machine-pilot-gallery" data-gallery>
          ${c.picture(m.slug + '-1', m.model + ' — фото 1', 'gallery-main', true)}
          <div class="machine-pilot-toolbar" data-gallery-toolbar hidden>
            <div class="gallery-thumbs" hidden>${[1,2].map(n => `<button type="button" aria-pressed="${n === 1}" data-photo="${n}" aria-label="Фото ${n}">${c.picture(m.slug + '-' + n, m.model + ' — фото ' + n)}</button>`).join('')}</div>
            <div class="machine-pilot-arrows"><button type="button" data-gallery-prev aria-label="Предыдущая фотография" disabled>${arrow('prev')}</button><button type="button" data-gallery-next aria-label="Следующая фотография">${arrow('next')}</button></div>
          </div>
          <noscript>${c.picture(m.slug + '-2', m.model + ' — фото 2', 'machine-pilot-fallback')}</noscript>
        </div>
        <section class="machine-pilot-uses" aria-labelledby="machine-uses-heading">
          <h2 id="machine-uses-heading">Для каких видов работ подходит</h2>
          <ul>${uses.map(([label, svg]) => `<li><span class="machine-use-icon"><svg viewBox="0 0 32 28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg}</svg></span><span>${escape(label)}</span></li>`).join('')}</ul>
        </section>
      </div>
      <section class="machine-pilot-specs" aria-labelledby="machine-specs-heading">
        <h2 id="machine-specs-heading">Технические характеристики</h2>
        <table aria-labelledby="machine-specs-heading"><tbody>${m.specs.map(([name,value]) => `<tr><th scope="row">${escape(name)}</th><td>${escape(value)}</td></tr>`).join('')}</tbody></table>
      </section>
    </div>
    <section class="machine-rent-grid" aria-label="Условия аренды и заявка">
      <div class="machine-rent-info">
        <h2 class="machine-rent-heading">Условия аренды</h2>
        <div class="machine-rent-info-content">
          <div class="machine-rent-price">
            <dl class="machine-rent-rates">
              <div><dt>Продолжительность смены</dt><dd>8 часов</dd><small>7 ч + 1 ч</small></div>
              <div><dt>Стоимость часа</dt><dd>≈ 3 000 ₽</dd></div>
              <div><dt>Стоимость смены</dt><dd>≈ 24 000 ₽</dd></div>
            </dl>
            <p class="machine-rent-delivery">Доставка техники на объект оплачивается отдельно.</p>
          </div>
          <p class="machine-rent-note">Стоимость аренды зависит от загруженности техники и продолжительности аренды. Цены указаны ориентировочно. Наличие техники и актуальную стоимость на интересующую дату просим уточнять по телефону.</p>
          <div class="machine-rent-actions">
            <a class="machine-rent-phone" href="tel:${business.phones[0][2]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3 4 5c-1 1-1 3 0 5 2 4 6 8 10 10 2 1 4 1 5 0l2-3-5-3-2 2c-3-1-5-3-6-6l2-2-3-5Z"/></svg><span>${escape(business.phones[0][1])}</span></a>
            ${c.button('contacts/', 'Связаться с нами')}
          </div>
        </div>
      </div>
      <div class="machine-rent-request" id="request">
        <h2 class="machine-rent-heading">Запросить аренду</h2>
        <div class="machine-rent-form">${c.form({fields: `<input type="hidden" name="model" value="${escape(m.model)}">` + fields})}</div>
      </div>
    </section>
  </div>`;
}

export function model(c, m) {
  const fields = input('shifts', 'Количество смен') + input('address', 'Адрес объекта') + input('date', 'Желаемые сроки');
  if (m.slug === 'hitachi-zx240-lc3') return pilotModel(c, m, fields);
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
  return `<section class="about-hero" aria-labelledby="about-hero-heading">
    ${c.picture('04_site_panorama', 'Техника на площадке с минеральными материалами', 'about-hero-photo', true)}
    <div class="about-hero-content"><h1 id="about-hero-heading">О КОМПАНИИ <span>«ЭКОСТАР»</span></h1><p>Принимаем строительные отходы, реализуем обработанный щебень и предлагаем спецтехнику в аренду.</p></div>
  </section>` +
    `<section class="about-processing" aria-labelledby="about-processing-heading">
      <div class="about-processing-copy">
        <h2 id="about-processing-heading">От приёма до переработки</h2>
        <p>«ЭкоСтар» работает со строительными отходами и грунтом: согласовываем состав, организуем приём или вывоз и обрабатываем материалы на площадке.</p>
        <p>Работаем с физическими лицами, ИП и организациями. Условия и стоимость обсуждаем до начала работ.</p>
      </div>
      ${c.picture('05_recycling_equipment', 'Дробильно-сортировочное оборудование и экскаватор', 'about-processing-photo')}
    </section>` +
    `<section class="about-yard" aria-labelledby="about-yard-heading">
      <h2 id="about-yard-heading">Площадка и порядок работы</h2>
      <div class="about-yard-grid">
        ${c.picture('ecostar-about-yard', 'Иллюстрация площадки для строительных материалов: щебень, грунт и зоны хранения', 'about-yard-photo')}
        <div class="about-yard-copy">
          <div class="about-yard-item"><h3>Площадка и оборудование</h3><p>Приём и обработка материалов на собственной площадке с применением спецтехники и дробильно-сортировочного оборудования.</p></div>
          <div class="about-yard-item"><h3>Работаем по договору</h3><p>Заранее согласовываем условия и стоимость.</p></div>
          <div class="about-yard-item"><h3>АИС «ОССиГ» и «Тринити»</h3><p>Работаем в АИС «ОССиГ» и со связанной платформой «Тринити». При необходимости уточняем код ФККО.</p></div>
        </div>
      </div>
    </section>` +
    homeServices(c, 'Наши направления', 'about-directions') + homeCorporate(c, true);
}

function documentPreview(c, doc) {
  if (doc.preview) return `<div class="document-preview"><img class="document-original" loading="lazy" src="${c.asset(doc.preview)}" alt="Первая страница: ${escape(doc.title)}"></div>`;
  const line = '<span class="document-mock-line"></span>';
  const companyTable = ['Полное наименование','Сокращённое наименование','ИНН','КПП','ОГРН'].map(label => `<tr><th>${label}</th><td>${line}</td></tr>`).join('');
  const fkkoTable = Array.from({length: 4}, () => `<tr><td>${line}</td><td>${line}</td><td>${line}</td></tr>`).join('');
  const content = doc.kind === 'license'
    ? `<div class="document-license-ornament"></div><strong class="document-mock-license-title">ЛИЦЕНЗИЯ</strong><p>на сбор, транспортировку, обработку<br>и утилизацию отходов III–IV класса опасности</p><p class="document-mock-license-note">Демонстрационное превью</p>`
    : `<div class="document-mock-header"><img src="${c.asset('brand/logo.webp')}" alt=""><span>ООО «ЭКОСТАР»</span></div><strong class="document-mock-title">${doc.kind === 'company' ? 'КАРТОЧКА ПРЕДПРИЯТИЯ' : 'ПЕРЕЧЕНЬ ОТХОДОВ И КОДОВ ФККО'}</strong><table class="document-mock-table">${doc.kind === 'company' ? companyTable : '<thead><tr><th>Код ФККО</th><th>Наименование отхода</th><th>Класс опасности</th></tr></thead><tbody>' + fkkoTable + '</tbody>'}</table>`;
  return `<div class="document-preview" aria-label="Демонстрационное превью; оригинал пока не загружен"><div class="document-paper document-paper--${doc.kind}" aria-hidden="true">${content}</div><span class="document-preview-label">Образец превью</span></div>`;
}

export function documentPage(c) {
  const pdfIcon = '<svg class="document-pdf-icon" viewBox="0 0 32 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M4 2h15l9 9v27H4zM19 2v10h9"/><text x="16" y="28" fill="currentColor" stroke="none" font-family="Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle">PDF</text></svg>';
  const downloadIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v13m-6-6 6 6 6-6M5 21h14"/></svg>';
  return `<div class="documents-catalog">
    <div class="page-heading heading-pale"><h1>Документы</h1><p class="intro">Реквизиты, ФККО и лицензии</p></div>
    <section aria-label="Документы компании"><div class="documents-grid">${documents.map(doc =>
    `<article class="card doc-card" id="${escape(doc.id)}" data-category="${doc.categories.join(' ')}">
      ${documentPreview(c, doc)}
      <div class="card-body"><h2>${escape(doc.title)}</h2>
      <div class="document-meta"><span class="document-file-label">${pdfIcon}<span>${doc.file ? 'PDF-документ' + (doc.sizeLabel ? ' · ' + escape(doc.sizeLabel) : '') : 'PDF-документ · ожидается загрузка'}</span></span>
      ${doc.file ? `<a class="document-download" href="${c.asset(doc.file)}" download aria-label="Скачать: ${escape(doc.title)}">${downloadIcon}</a>` : `<span class="document-download document-download-pending" aria-label="Скачивание пока недоступно" title="Документ ещё не загружен">${downloadIcon}</span>`}</div></div></article>`).join('')}</div></section>
  </div>`;
}

export function contactsPage(c) {
  const fields = select('topic', 'Направление', ['Общий вопрос', ...services.map((service) => service[1])]);
  const address = 'Московская область, городской округ Чехов, д. Кулаково, Ланская ул., 2';
  const mapQuery = encodeURIComponent('Россия, Московская область, Чехов, деревня Кулаково, Ланская улица, 2');
  const mapUrl = 'https://yandex.ru/maps/?text=' + mapQuery;
  const widgetUrl = 'https://yandex.ru/map-widget/v1/?mode=search&text=' + mapQuery + '&z=16';
  const pin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
  return `<section class="contacts-hero" aria-labelledby="contacts-hero-heading">
    ${c.picture('contacts-hero-approved', 'Иллюстрация перерабатывающего комплекса: вид сверху', 'contacts-hero-photo', true)}
    <div class="contacts-hero-content"><h1 id="contacts-hero-heading">Контакты</h1><p>Свяжитесь с нами удобным способом.</p></div>
  </section>` +
    wrap(`<div class="grid contact-grid section contacts-layout">
      <aside class="pale contact-box">
        ${c.contacts.replace('<span>Менеджер</span>', '<span>Бухгалтерия</span>')}
        <div class="contact-item contacts-address"><span>Собственный полигон</span><a href="${escape(mapUrl)}" target="_blank" rel="noopener noreferrer">${pin}<span>${escape(address)}</span></a></div>
        <div class="contacts-details" id="details"><h3>Реквизиты</h3><strong>ООО «ЭКОСТАР»</strong><dl><div><dt>ИНН</dt><dd>7720499234</dd></div><div><dt>КПП</dt><dd>772001001</dd></div><div><dt>ОГРН</dt><dd>1207700124026</dd></div></dl></div>
      </aside>
      <section class="pale" id="request"><h2>Расскажите о вашей задаче</h2>${c.form({fields})}</section>
    </div>`) +
    `<section class="contacts-map-section" aria-labelledby="contacts-map-heading">
      <div class="contacts-map-header"><div><h2 id="contacts-map-heading">Как нас найти</h2><p>${pin}<span>${escape(address)}</span></p></div><a class="button" href="${escape(mapUrl)}" target="_blank" rel="noopener noreferrer">Открыть в Яндекс Картах ↗</a></div>
      <div class="map-placeholder contacts-map" data-map="${escape(widgetUrl)}"><div class="contacts-map-prompt">${pin}<h3>Собственный полигон</h3><p>Загрузите интерактивную карту с указанным адресом.</p><button class="button" type="button">Загрузить карту</button><small>При загрузке Яндекс Карт сторонний сервис может получить технические данные.</small></div></div>
    </section>`;
}
