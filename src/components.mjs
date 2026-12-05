import { business, menu, services } from './data.mjs';

export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

export function components(base, active) {
  const path = (route) => base + route;
  const asset = (file) => path('assets/' + file);
  const link = (route, label, cls = '') => `<a class="${cls}" href="${path(route)}">${escape(label)}</a>`;
  const button = (route, label = 'Оставить заявку') => link(route, label + ' ↗', 'button');
  const contactRoute = 'contacts/#request';
  const picture = (name, alt, cls = '', eager = false) => `<img class="${cls}" src="${asset('images/' + name + '.webp')}" alt="${escape(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const logo = `<a class="brand" href="${path('')}" aria-label="ЭкоСтар — главная"><img src="${asset('brand/logo.webp')}" alt="ЭкоСтар"></a>`;
  const nav = menu.map(([route, label]) => `<a href="${path(route)}" ${route === active ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  const phone = ([label, number, tel]) => `<div class="contact-item"><span>${label}</span><a href="tel:${tel}">${number}</a></div>`;
  const email = `<a href="mailto:${business.email}">${business.email}</a>`;
  const contacts = business.phones.map(phone).join('') + `<div class="contact-item"><span>Электронная почта</span>${email}</div>`;
  const policies = link('privacy/', 'Политика обработки персональных данных') + link('consent/', 'Согласие на обработку персональных данных');
  const form = ({ fields = '', compact = false } = {}) => `<form class="request-form" data-email="${business.email}">
    <div class="fields">
    <label>Имя <span aria-hidden="true">*</span><input name="name" autocomplete="name" required maxlength="100"></label>
    <label>Телефон <span aria-hidden="true">*</span><input name="phone" type="tel" autocomplete="tel" required pattern="[+0-9 \\(\\)\\-]{7,25}" maxlength="25"></label>
    ${compact ? '' : '<label>Электронная почта<input name="email" type="email" autocomplete="email" maxlength="160"></label>'}
    ${fields}
    <label class="wide">Ваш вопрос <span aria-hidden="true">*</span><textarea name="message" rows="3" required maxlength="1000"></textarea></label>
    </div>
    <label class="consent"><input type="checkbox" required><span>Я даю ${link('consent/', 'согласие на обработку персональных данных')} для рассмотрения обращения.</span></label>
    <p class="form-note">${link('privacy/', 'Политика обработки персональных данных')}</p>
    <p class="form-note">Форма откроет черновик письма. Отправьте его из почтового приложения или позвоните менеджеру.</p>
    <noscript><p>Для подготовки черновика включите JavaScript или напишите на ${email}.</p></noscript>
    <button class="button" type="submit" disabled>Открыть черновик письма ↗</button>
    <p class="form-status" role="status" hidden></p>
  </form>`;
  const cta = (title = 'Обсудим вашу задачу', detail = 'Уточним условия вывоза, поставки или аренды.') =>
    `<aside class="cta"><div><h2>${title}</h2><p>${detail}</p></div>${button(contactRoute, 'Связаться с нами')}</aside>`;
  const cards = () => `<div class="grid three">${services.map(([route, title, detail, photo, alt]) =>
    `<article class="card">${picture(photo, alt)}<div class="card-body"><h3>${link(route, title)}</h3><p>${detail}</p>${link(route, 'Подробнее ↗', 'more')}</div></article>`).join('')}</div>`;
  const header = `<a class="skip" href="#main">К содержанию</a><header class="site-header"><div class="wrap header-inner">
    ${logo}<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" hidden>Меню</button>
    <nav id="primary-nav" aria-label="Главное меню">${nav}</nav>
    <div class="header-actions"><a class="header-phone" href="tel:${business.phones[0][2]}">${business.phones[0][1]}</a>${button(contactRoute)}</div>
  </div></header>`;
  const footer = `<footer class="footer"><div class="wrap"><div class="footer-top"><div class="footer-brand">${logo}<p>Строительные отходы · Щебень · Спецтехника</p></div>
    <div><h2>Навигация</h2>${nav}</div>
    <div><h2>Направления</h2>${services.map(([route, title]) => link(route, title)).join('')}</div>
    <div><h2>Контакты</h2>${contacts}${button(contactRoute)}</div>
    </div><div class="legal"><span>© ЭкоСтар</span>${policies}${link('contacts/#details', 'Реквизиты')}${link('cookies/', 'Политика cookies')}<button class="text-button cookie-open" type="button" hidden>Настройки cookies</button></div></div></footer>`;
  const overlays = `<aside class="cookie-banner" aria-label="Выбор cookies" hidden>
      <p><strong>Настройки cookies</strong><br>Сохраняем ваш выбор в браузере. ${link('cookies/', 'Подробнее о cookies')}</p>
      <div class="cookie-actions"><button class="outline" type="button" data-choice="necessary">Только необходимые</button>
      <button class="outline cookie-open" type="button">Настроить</button><button class="button" type="button" data-choice="all">Разрешить все</button></div>
    </aside>
    <dialog id="cookie-settings" aria-labelledby="cookie-title"><div class="dialog-body"><h2 id="cookie-title">Настройки cookies</h2>
      <p>Необходимые настройки сохраняют ваш выбор в браузере. Аналитика и реклама сейчас не подключены.</p>
      <label class="consent"><input id="optional-cookies" type="checkbox"> Разрешить необязательные технологии</label>
      <div class="cookie-actions"><button class="outline" type="button" data-choice="necessary">Только необходимые</button>
      <button class="outline" type="button" data-choice="all">Разрешить все</button>
      <button class="button" type="button" data-choice="save">Сохранить выбор</button></div>
      <form method="dialog"><button class="text-button" type="submit">Закрыть</button></form>
    </div></dialog>
    <div class="widget" hidden><section id="contact-panel" class="widget-panel" aria-labelledby="widget-title" hidden>
      <h2 id="widget-title">Связаться с нами</h2><div class="widget-contacts">${contacts}</div>${form({ compact: true })}
    </section><button class="widget-toggle" type="button" aria-controls="contact-panel" aria-expanded="false" aria-label="Открыть панель связи">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 11a7 7 0 0 1-7 7H8l-4 3v-6a7 7 0 0 1 0-4 8 8 0 0 1 16 0Z"/><path d="M8 11h8m-8 3h5"/></svg><span aria-hidden="true">×</span>
    </button></div>`;
  const layout = (title, body, assets = []) => `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} — ЭкоСтар</title>
<link rel="icon" href="${asset('brand/favicon.ico')}" sizes="16x16 32x32">
<link rel="icon" href="${asset('brand/favicon-48.png')}" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${asset('brand/apple-touch-icon.png')}">
<link rel="stylesheet" href="${asset('site.css')}"><script src="${asset('site.js')}" defer></script>
${assets.map((name) => `<link rel="stylesheet" href="${asset(name + '.css')}"><script src="${asset(name + '.js')}" defer></script>`).join('')}
</head><body>${header}<main id="main">${body}</main>${footer}${overlays}</body></html>`;
  return { path, asset, link, button, picture, contacts, form, cta, cards, layout };
}
