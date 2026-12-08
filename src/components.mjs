import { footerEmeraldCss } from './footer-emerald-style.mjs';
import { homeCorporateCss } from './home-corporate-style.mjs';
import { homeServicesCss } from './home-services-style.mjs';
import { homeTrustCss } from './home-trust-style.mjs';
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
  const form = ({ fields = '', compact = false, messageLabel = 'Ваш вопрос' } = {}) => `<form class="request-form" method="post" data-email="${business.email}" data-endpoint="${escape(business.requestEndpoint || '')}" data-message-label="${escape(messageLabel)}">
    <div class="fields">
    <label>Имя <span aria-hidden="true">*</span><input name="name" autocomplete="name" required maxlength="100"></label>
    <label>Телефон <span aria-hidden="true">*</span><input name="phone" type="tel" autocomplete="tel" required pattern="[+0-9 \\(\\)\\-]{7,25}" maxlength="25"></label>
    ${compact ? '' : '<label>Электронная почта<input name="email" type="email" autocomplete="email" maxlength="160"></label>'}
    ${fields}
    <label class="wide">${escape(messageLabel)} <span aria-hidden="true">*</span><textarea name="message" rows="3" required maxlength="1000"></textarea></label>
    </div>
    <label class="consent"><input type="checkbox" required><span>Я даю ${link('consent/', 'согласие на обработку персональных данных')} для рассмотрения обращения.</span></label>
    <p class="form-note">${link('privacy/', 'Политика обработки персональных данных')}</p>
    <noscript><p>Для отправки заявки включите JavaScript или напишите на ${email}.</p></noscript>
    <button class="button" type="submit" disabled>Отправить заявку</button>
    <p class="form-status" role="status" hidden></p>
  </form>`;
  const cta = (title = 'Обсудим вашу задачу', detail = 'Уточним условия вывоза, поставки или аренды.') =>
    `<aside class="cta"><div><h2>${title}</h2><p>${detail}</p></div>${button(contactRoute, 'Связаться с нами')}</aside>`;
  const cards = () => `<div class="grid three">${services.map(([route, title, detail, photo, alt]) =>
    `<article class="card">${picture(photo, alt)}<div class="card-body"><h3>${link(route, title)}</h3><p>${detail}</p>${link(route, 'Подробнее ↗', 'more')}</div></article>`).join('')}</div>`;
  const headerNav = menu.map(([route, label]) => {
    if (route) return `<a class="primary-nav-item" href="${path(route)}" ${route === active ? 'aria-current="page"' : ''}>${label}</a>`;
    return `<div class="services-disclosure">
      <a class="primary-nav-item services-home-link" href="${path('')}"${active === '' ? ' aria-current="location"' : ''}>${label}</a>
      <button class="services-toggle" type="button" aria-label="Открыть список услуг" aria-controls="services-submenu" aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <ul class="services-submenu" id="services-submenu" hidden>
        <li>${link('waste/', 'Сдать отходы')}</li>
        <li>${link('gravel/', 'Купить щебень')}</li>
        <li>${link('equipment/', 'Арендовать технику')}</li>
      </ul>
    </div>`;
  }).join('');
  const headerPhoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.6 2.8c.7-.3 1.4 0 1.8.6l2.4 4c.4.7.3 1.4-.3 2l-1.6 1.5a15.7 15.7 0 0 0 4.2 4.2l1.5-1.6c.6-.6 1.3-.7 2-.3l4 2.4c.6.4.9 1.1.6 1.8l-1.1 3c-.3.8-1 1.2-1.8 1.1C9.7 20.9 3.1 14.3 2.5 5.7c-.1-.8.3-1.5 1.1-1.8z"/></svg>';
  const headerPhones = business.phones.map(([, number, tel]) => `<a class="header-phone" href="tel:${escape(tel)}"><span class="header-phone-icon">${headerPhoneIcon}</span><span>${escape(number)}</span></a>`).join('');
  const headerMessengerIcons = [
    ['telegram', 'Telegram', '<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M27.7 5.1 3.8 14.3c-1.6.6-1.6 1.5-.3 1.9l6.1 1.9 14.2-9c.7-.4 1.3-.2.8.3L13.1 20l-.4 6.1c.6 0 .9-.3 1.2-.6l3-2.9 6.3 4.7c1.2.7 2 .3 2.3-1.1l4-19.1c.4-1.6-.6-2.3-1.8-2z"/></svg>'],
    ['whatsapp', 'WhatsApp', '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none"><path d="M5.2 23.7 3.5 29l5.5-1.6a13 13 0 1 0-3.8-3.7Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M11.5 8.5c-.7-.5-2.1-.2-2.8 1.2-1.7 3.6 1.5 8.3 5.3 10.8 3.1 2.1 6.3 2.6 7.8.9.7-.8.9-2.3.4-2.6l-3.9-2c-.5-.2-.9-.1-1.2.4l-1 1.2c-2.4-1.1-4-2.6-5-4.9l1.2-1.1c.4-.4.5-.8.3-1.2z" fill="currentColor"/></svg>'],
    ['max', 'MAX', '<svg viewBox="0 0 32 38" aria-hidden="true"><path d="M16 3C8.6 3 3 8.6 3 15.8c0 3.2 1.2 5.9 1.7 9.1.2 1.1 1 1.4 2 .9l4.3-1.6a13 13 0 1 0 5-21.2Zm0 5.2a7.7 7.7 0 1 1-3.1 14.7l-3.2 1 .5-3.4a7.7 7.7 0 0 1 5.8-12.3Z" fill="currentColor" fill-rule="evenodd"/><text x="16" y="35" text-anchor="middle" fill="currentColor" font-family="Arial,sans-serif" font-size="9.5" font-weight="700">Max</text></svg>'],
  ];
  const headerMessengers = headerMessengerIcons.map(([key, name, icon]) => {
    const url = business.messengers?.[key];
    const cls = 'header-messenger header-messenger-' + key;
    return url ? `<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="${name}" title="${name}">${icon}</a>` : `<span class="${cls}" role="link" aria-disabled="true" aria-label="${name} — ссылка пока не подключена" title="${name}">${icon}</span>`;
  }).join('');
  const header = `<a class="skip" href="#main">К содержанию</a><header class="site-header"><div class="wrap header-inner">
    ${logo}<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" hidden>Меню</button>
    <nav id="primary-nav" aria-label="Главное меню">${headerNav}</nav>
    <div class="header-actions"><div class="header-phones" aria-label="Телефоны">${headerPhones}</div><div class="header-messengers" aria-label="Мессенджеры">${headerMessengers}</div></div>
  </div></header>`;
  const footerIcon = (shape) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shape}"/></svg>`;
  const phoneIcon = footerIcon('M7 3 4 5c-1 1-1 3 0 5 2 4 6 8 10 10 2 1 4 1 5 0l2-3-5-3-2 2c-3-1-5-3-6-6l2-2-3-5Z');
  const footerContacts = business.phones.map(([label, number, tel]) => `<li><a href="tel:${tel}">${phoneIcon}<span><span class="footer-contact-role">${label}</span>${number}</span></a></li>`).join('');
  const messengers = [
    ['telegram', 'Telegram', '<path d="M3 9.8 21 3 17.4 21l-5.8-4.8-3.1 3-.1-5.2 9.7-8-11.4 6.6L3 11.4c-1.1-.4-1.1-1.1 0-1.6Z" fill="currentColor" stroke="none"/>'],
    ['whatsapp', 'WhatsApp', '<path d="M4 20l1-4a8 8 0 1 1 4 3l-5 1Z"/><path d="M9 8c0 3 3 6 6 6l1-2-2-1-1 1-2-2 1-1-1-2Z"/>'],
    ['max', 'MAX', '<path d="M12 2.5a9.5 9.5 0 0 0-9.5 9.7c0 3.2 1.4 6 1.5 8.6.1.7.7.9 1.3.6l3.3-1.2a9.5 9.5 0 1 0 3.4-17.7Z" fill="currentColor" stroke="none"/><path d="M12 6.6a5.4 5.4 0 0 0-5.3 5.5c0 1.7.6 3.1.8 4.7l2.4-.8a5.5 5.5 0 1 0 2.1-9.4Z" fill="#192b4d" stroke="none"/>'],
  ];
  const messengerPills = messengers.map(([key, name, shape]) => {
    const url = business.messengers?.[key];
    const icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg>`;
    const content = `${icon}<span>${name}</span>`;
    const cls = `footer-messenger-pill messenger-${key}`;
    return `<li>${url ? `<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${content}</a>` : `<span class="${cls}" role="link" aria-disabled="true" aria-label="${name} — ссылка пока не подключена">${content}</span>`}</li>`;
  }).join('');
  const footerDirectionNames = { 'waste/': 'Приём и вывоз отходов', 'gravel/': 'Щебень и отсев' };
  const footer = `<footer class="footer footer-emerald" id="site-footer">
    <div class="footer-top"><img class="footer-panel-art" src="${asset('brand/footer-panel.svg')}?v=3" alt="" aria-hidden="true">
      <div class="wrap footer-grid">
      <div class="footer-brand"><a class="brand" href="${path('')}" aria-label="ЭКОСТАР — главная"><img src="${asset('brand/footer-logo-emerald.webp')}?v=2" alt="ЭКОСТАР" width="1172" height="485" loading="lazy"></a>
        <p>Строительные отходы · Щебень · Спецтехника</p></div>
      <a class="button footer-cta" href="${path(contactRoute)}">Оставить заявку <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15m-7-7 7 7-7 7"/></svg></a>
      <div class="footer-columns">
        <nav class="footer-column" aria-labelledby="footer-navigation"><h2 id="footer-navigation">Навигация</h2><div class="footer-links">${nav}</div></nav>
        <nav class="footer-column" aria-labelledby="footer-directions"><h2 id="footer-directions">Направления</h2><div class="footer-links">
          ${services.map(([route, title]) => link(route, footerDirectionNames[route] ?? title)).join('')}</div></nav>
        <section class="footer-column"><h2>Контакты</h2><ul class="footer-contacts">${footerContacts}
          <li><a href="mailto:${business.email}">${footerIcon('M3 5h18v14H3Zm0 1 9 7 9-7')}<span>${business.email}</span></a></li></ul></section>
        <section class="footer-column"><h2>Связь</h2><ul class="footer-messengers">${messengerPills}</ul></section>
      </div>
    </div></div>
    <div class="wrap legal"><span>© ЭКОСТАР</span>${policies}${link('contacts/#details', 'Реквизиты')}${link('cookies/', 'Политика cookies')}<button class="text-button cookie-open" type="button" hidden>Настройки cookies</button></div>
  </footer>`;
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
    <dialog id="phone-copy-dialog" class="phone-copy-dialog" aria-labelledby="phone-copy-title" aria-describedby="phone-copy-description">
      <div class="phone-copy-top">
        <span class="phone-copy-icon">${headerPhoneIcon}</span>
        <div><h2 id="phone-copy-title">Связаться с нами</h2><p class="phone-copy-company">ООО «ЭКОСТАР»</p></div>
        <form method="dialog" class="phone-copy-close-form"><button type="submit" class="phone-copy-close" aria-label="Закрыть окно">×</button></form>
      </div>
      <p id="phone-copy-description">Скопируйте номер и позвоните с телефона.</p>
      <input id="phone-copy-number" type="text" readonly aria-label="Номер телефона" dir="ltr">
      <button type="button" class="button phone-copy-button" id="phone-copy-button" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><span>Скопировать номер</span></button>
      <p id="phone-copy-status" role="status" aria-live="polite"></p>
      <div class="phone-copy-footer">${link('contacts/', 'Все контакты ↗')}</div>
    </dialog>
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
<link rel="stylesheet" href="${asset('site.css')}?v=services-home-link-header-contacts-v1-phone-copy-v1"><script src="${asset('site.js')}?v=services-home-link${body.includes('class="machine-pilot"') ? '-pilot-gallery-1' : ''}-phone-copy-v1" defer></script>
${body.includes('class="trust-v2"') ? `<style id="home-trust-style">${homeTrustCss}</style>` : ''}
${body.includes('class="machine-pilot"') ? `<style id="machine-pilot-style">
/* Approved pilot detail: gallery + applications and specifications share the same grid row. */
.machine-pilot { width:min(94%,1840px); margin:0 auto; container-type:inline-size; color:#14291f; font-family:Georgia,'Liberation Serif','Times New Roman',serif; }
.machine-pilot h1,.machine-pilot h2,.machine-pilot h3 { font-family:inherit; }
.machine-pilot-heading { margin:clamp(16px,1.3cqw,26px) 0 clamp(20px,2.1cqw,42px); }
.machine-pilot-heading .more { display:inline-block; margin-bottom:12px; text-decoration:none; font-size:clamp(1rem,1.1cqw,1.35rem); }
.machine-pilot-heading h1 { font-size:clamp(1.7rem,3.35cqw,4rem); line-height:1.13; letter-spacing:-.035em; margin:0; color:#10291e; }
.machine-pilot-heading h1::after,.machine-pilot-uses h2::after { content:''; display:inline-block; width:.9em; height:3px; margin-inline-start:.35em; vertical-align:.26em; border-radius:3px; background:#b99a39; }
.machine-pilot-grid { display:grid; grid-template-columns:minmax(0,.91fr) minmax(0,1fr); align-items:stretch; gap:clamp(14px,1.25cqw,26px); }
.machine-pilot-left { display:flex; flex-direction:column; gap:clamp(12px,1cqw,20px); min-width:0; }
.machine-pilot-gallery,.machine-pilot-uses,.machine-pilot-specs { border:1px solid #dfe7df; border-radius:clamp(15px,1.45cqw,28px); background:#fff; box-shadow:0 6px 18px rgba(18,60,37,.08); overflow:hidden; min-width:0; }
.machine-pilot-gallery { padding:5px; }
.machine-pilot-gallery .gallery-main { width:100%; aspect-ratio:1.88; height:auto; object-fit:cover; border-radius:clamp(12px,1.12cqw,22px); }
.machine-pilot-toolbar { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:clamp(10px,1cqw,20px); }
.machine-pilot-gallery .gallery-thumbs { margin:0; display:flex; gap:10px; min-width:0; }
.machine-pilot-gallery .gallery-thumbs button { width:clamp(66px,8.5cqw,154px); padding:3px; background:#fff; border:2px solid transparent; border-radius:12px; }
.machine-pilot-gallery .gallery-thumbs img { width:100%; aspect-ratio:1.8; object-fit:cover; border-radius:8px; }
.machine-pilot-gallery .gallery-thumbs button[aria-pressed="true"] { border-color:#176342; }
.machine-pilot-gallery .gallery-thumbs button:hover { border-color:#87b26b; }
.machine-pilot-arrows { display:flex; gap:10px; flex-shrink:0; }
.machine-pilot-arrows button { display:grid; place-items:center; padding:0; width:clamp(34px,3cqw,52px); aspect-ratio:1; border-radius:50%; border:1px solid #176342; color:white; background:#176342; transition:background .18s ease; }
.machine-pilot-arrows button:hover:not(:disabled) { background:#23844a; }
.machine-pilot-arrows button:disabled { background:#f7faf6; color:#9bbf97; border-color:#e1e9df; cursor:default; }
.machine-pilot-arrows svg { width:55%; height:55%; }
.machine-pilot button:focus-visible { outline:2px solid #237849; outline-offset:3px; }
.machine-pilot-fallback { width:100%; height:auto; border-radius:14px; margin-top:10px; }
.machine-pilot-uses { flex:1; display:flex; flex-direction:column; position:relative; isolation:isolate; padding:clamp(14px,1.55cqw,30px); background:linear-gradient(145deg,#fff 40%,#f0f7ed); }
.machine-pilot-uses::after { content:''; position:absolute; z-index:-1; inset:auto 0 0; height:clamp(24px,3.15cqw,58px); background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20720%2060%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20stop-color%3D%22%23e7f2e4%22%2F%3E%3Cstop%20offset%3D%22.52%22%20stop-color%3D%22%23f0f7ed%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23dfeedd%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22b%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20stop-color%3D%22%23dcebd7%22%2F%3E%3Cstop%20offset%3D%22.55%22%20stop-color%3D%22%23eaf3e6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c5dfbd%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23a)%22%20d%3D%22M0%2013%20C95%2013%20146%2042%20238%2048%20C355%2059%20469%2038%20563%2025%20C624%2016%20671%2018%20720%200%20V60%20H0Z%22%2F%3E%3Cpath%20fill%3D%22url(%23b)%22%20d%3D%22M0%2032%20C79%2028%20151%2052%20263%2057%20C396%2063%20480%2054%20570%2043%20C634%2035%20679%2015%20720%2011%20V60%20H0Z%22%2F%3E%3C%2Fsvg%3E"); background-size:100% 100%; background-repeat:no-repeat; pointer-events:none; }
.machine-pilot-uses h2 { font-size:clamp(1.22rem,2.05cqw,2.45rem); line-height:1.15; letter-spacing:-.035em; margin:0 0 .65em; color:#10291e; }
.machine-pilot-uses ul { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); flex:1; align-items:stretch; list-style:none; margin:0; padding:0; }
.machine-pilot-uses li { display:flex; flex-direction:column; align-items:center; text-align:center; gap:9px; padding:0 8px; font-size:clamp(.93rem,1.2cqw,1.45rem); line-height:1.2; }
.machine-pilot-uses li+li { border-inline-start:1px solid #d7e1d6; }
.machine-use-icon { width:clamp(44px,4.2cqw,72px); height:clamp(34px,2.9cqw,50px); display:grid; place-items:center; border-radius:12px; background:linear-gradient(140deg,#e9f7e4,#d6edce); color:#125c35; }
.machine-use-icon svg { width:68%; height:75%; }
.machine-pilot-specs { display:flex; flex-direction:column; position:relative; isolation:isolate; padding:clamp(16px,1.8cqw,34px); background:linear-gradient(160deg,#fff 58%,#f5f8f4); }
.machine-pilot-specs::before { content:''; position:absolute; z-index:-1; top:0; right:0; width:34%; height:clamp(32px,4.7cqw,86px); background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20360%2092%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%221%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20stop-color%3D%22%23eff7eb%22%20stop-opacity%3D%220%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23e8f3e5%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23dcebd7%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22b%22%20x1%3D%220%22%20y1%3D%221%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20stop-color%3D%22%23edf6e9%22%20stop-opacity%3D%220%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23dcecd8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c9e2c2%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23a)%22%20d%3D%22M0%2087%20C83%2076%20129%2023%20207%208%20C237%202%20263%200%20288%200%20H360%20V30%20C280%2031%20210%2063%20137%2078%20C83%2089%2038%2092%200%2087Z%22%2F%3E%3Cpath%20fill%3D%22url(%23b)%22%20d%3D%22M58%2091%20C143%2074%20219%2052%20271%2022%20C298%207%20324%200%20360%200%20V25%20C321%2037%20268%2057%20210%2071%20C149%2086%20103%2091%2058%2091Z%22%2F%3E%3C%2Fsvg%3E"); background-size:100% 100%; background-repeat:no-repeat; pointer-events:none; }
.machine-pilot-specs h2 { font-size:clamp(1.4rem,2.4cqw,2.8rem); line-height:1.12; color:#10291e; letter-spacing:-.035em; margin:0 0 .8em; }
.machine-pilot-specs h2::after { content:''; display:block; width:1.45em; height:3px; border-radius:2px; margin-top:.4em; background:#b99a39; }
.machine-pilot-specs table { width:100%; flex:1; height:100%; border-collapse:collapse; table-layout:fixed; font-size:clamp(.98rem,1.25cqw,1.5rem); line-height:1.32; }
.machine-pilot-specs th,.machine-pilot-specs td { border-top:1px solid #dbe3da; text-align:left; vertical-align:middle; padding:clamp(8px,.85cqw,16px) 0; overflow-wrap:break-word; }
.machine-pilot-specs th { width:40%; font-weight:700; padding-right:clamp(12px,1.1cqw,24px); color:#11271b; }
.machine-pilot-specs td { font-weight:400; }
.machine-pilot > .wrap { width:100%; }

/* Approved rental rate and request layout, scoped to the ZX240 pilot. */
body:has(.machine-pilot), body:has(.machine-pilot) :is(header,main,footer) :is(h1,h2,h3,h4,p,a,span,li,button,input,textarea,select,label,small,strong,dt,dd,th,td) { font-family:Georgia,'Liberation Serif','Times New Roman',serif; }
.machine-rent-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:clamp(20px,1.9cqw,38px); margin:clamp(38px,3.8cqw,74px) 0 clamp(38px,4cqw,80px); align-items:stretch; }
.machine-rent-info,.machine-rent-request { min-width:0; display:grid; grid-template-rows:auto 1fr; gap:clamp(15px,1.4cqw,28px); }
.machine-rent-heading { font-family:inherit; font-weight:700; font-size:clamp(1.75rem,2.95cqw,3.6rem); line-height:1.13; letter-spacing:-.025em; color:#10291e; margin:0; padding-inline:clamp(0px,.8cqw,16px); }
.machine-rent-heading::after { content:''; display:inline-block; width:.82em; height:3px; margin-inline-start:.45em; background:#83b74d; border-radius:3px; vertical-align:.26em; }
.machine-rent-info-content { display:flex; flex-direction:column; gap:clamp(18px,1.65cqw,32px); padding-bottom:clamp(12px,1.6cqw,30px); border-bottom:1px solid #e6ece5; }
.machine-rent-price { position:relative; isolation:isolate; overflow:hidden; background:linear-gradient(140deg,#fbfcfa,#f1f7ee); border:1px solid #dfe7df; box-shadow:0 6px 18px rgba(18,60,37,.08); border-radius:clamp(14px,1.15cqw,23px); padding:clamp(18px,2.15cqw,42px) clamp(14px,1.9cqw,36px) clamp(40px,4.2cqw,80px); }
.machine-rent-price::after { content:''; position:absolute; z-index:-1; inset:auto 0 0; height:clamp(35px,4.8cqw,90px); background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20720%2060%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22a%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20stop-color%3D%22%23e7f2e4%22%2F%3E%3Cstop%20offset%3D%22.52%22%20stop-color%3D%22%23f0f7ed%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23dfeedd%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22b%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%3Cstop%20stop-color%3D%22%23dcebd7%22%2F%3E%3Cstop%20offset%3D%22.55%22%20stop-color%3D%22%23eaf3e6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c5dfbd%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23a)%22%20d%3D%22M0%2013%20C95%2013%20146%2042%20238%2048%20C355%2059%20469%2038%20563%2025%20C624%2016%20671%2018%20720%200%20V60%20H0Z%22%2F%3E%3Cpath%20fill%3D%22url(%23b)%22%20d%3D%22M0%2032%20C79%2028%20151%2052%20263%2057%20C396%2063%20480%2054%20570%2043%20C634%2035%20679%2015%20720%2011%20V60%20H0Z%22%2F%3E%3C%2Fsvg%3E"); background-size:100% 100%; background-repeat:no-repeat; pointer-events:none; }
.machine-rent-rates { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:0; padding:0; }
.machine-rent-rates > div { min-width:0; display:flex; flex-direction:column; padding-inline:clamp(9px,1.15cqw,22px); }
.machine-rent-rates > div:first-child { padding-left:0; }
.machine-rent-rates > div:last-child { padding-right:0; }
.machine-rent-rates > div+div { border-left:1px solid #d5e0d5; }
.machine-rent-rates dt { min-height:2.45em; display:flex; align-items:center; font-size:clamp(.95rem,1.23cqw,1.5rem); font-weight:700; line-height:1.2; color:#102f20; }
.machine-rent-rates dd { font-size:clamp(1.45rem,2.47cqw,3rem); color:#103c2b; font-weight:700; line-height:1.16; letter-spacing:-.04em; margin:.2em 0 0; white-space:nowrap; }
.machine-rent-rates small { font-size:clamp(1.05rem,1.7cqw,2rem); line-height:1.25; color:#617166; font-weight:700; margin-top:.12em; }
.machine-rent-delivery { border-top:1px solid #d5e0d5; padding-top:.7em; margin:clamp(16px,1.45cqw,28px) 0 0; font-size:clamp(.98rem,1.24cqw,1.5rem); line-height:1.35; font-style:italic; }
.machine-rent-note { font-size:clamp(1rem,1.25cqw,1.5rem); line-height:1.45; margin:0; padding-inline:clamp(0px,.8cqw,16px); }
.machine-rent-actions { margin-top:auto; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:14px; padding-inline:clamp(0px,.8cqw,16px); }
.machine-rent-phone { display:inline-flex; align-items:center; gap:clamp(8px,.7cqw,14px); color:#103b2a; font-size:clamp(1.25rem,2.1cqw,2.6rem); line-height:1.15; font-weight:700; text-decoration:none; white-space:nowrap; }
.machine-rent-phone svg { width:1.08em; height:1.08em; flex:0 0 1.08em; color:#176342; }
.machine-rent-phone:hover { color:#2c8349; }
.machine-rent-grid .button { background:linear-gradient(150deg,#155b3c,#103e2b); border:1px solid #174e34; color:white; border-radius:clamp(9px,.8cqw,16px); font-family:inherit; font-size:clamp(1rem,1.28cqw,1.55rem); padding:.75em 1.25em; min-height:44px; text-decoration:none; }
.machine-rent-grid .button:hover:not(:disabled) { background:#103c28; }
.machine-rent-form { background:linear-gradient(145deg,#eff5ed,#eaf2e8); border-radius:clamp(14px,1.15cqw,23px); padding:clamp(18px,1.75cqw,34px); box-shadow:0 6px 18px rgba(18,60,37,.07); display:flex; min-width:0; }
.machine-rent-form .request-form { display:flex; flex-direction:column; width:100%; min-width:0; }
.machine-rent-form .fields { grid-template-columns:repeat(2,minmax(0,1fr)); gap:clamp(10px,.8cqw,16px) clamp(10px,1cqw,20px); }
.machine-rent-form .fields label { display:block; min-width:0; font-size:clamp(1rem,1.18cqw,1.4rem); line-height:1.22; font-weight:700; }
.machine-rent-form .fields label > span { display:inline; }
.machine-rent-form .fields :is(input:not([type=hidden]),textarea) { display:block; margin-top:6px; min-height:44px; font-size:clamp(1rem,1.05cqw,1.2rem); font-weight:400; border-color:#bccbc0; }
.machine-rent-form .fields textarea { min-height:clamp(88px,5.4cqw,114px); }
.machine-rent-form :is(input,textarea):focus-visible { outline:2px solid #80ba92; outline-offset:1px; }
.machine-rent-form .consent,.machine-rent-form .form-note { font-size:clamp(.85rem,1.03cqw,1.2rem); line-height:1.4; }
.machine-rent-form .consent input { flex:0 0 auto; }
.machine-rent-form .form-note { margin:8px 0 16px; }
.machine-rent-form button[type=submit] { align-self:flex-start; margin-top:auto; min-width:min(100%,240px); }
.machine-rent-request { scroll-margin-top:110px; }
@media(max-width:1100px) { .machine-rent-grid { grid-template-columns:minmax(0,1fr); gap:32px; } .machine-rent-rates dd { font-size:clamp(1.5rem,4cqw,2.75rem); } .machine-rent-rates dt { font-size:clamp(1rem,2cqw,1.4rem); } .machine-rent-note,.machine-rent-delivery { font-size:clamp(1rem,2.1cqw,1.35rem); } .machine-rent-heading { font-size:clamp(1.75rem,4cqw,3rem); } }
@media(max-width:480px) { .machine-rent-rates { grid-template-columns:1fr; gap:12px; } .machine-rent-rates > div { padding:0; } .machine-rent-rates > div+div { border-left:0; border-top:1px solid #d5e0d5; padding-top:12px; } .machine-rent-rates dt { min-height:0; } .machine-rent-form .fields { grid-template-columns:minmax(0,1fr); } .machine-rent-phone { font-size:1.55rem; } }

@media (min-width:1101px) { .machine-pilot-heading h1 { white-space:nowrap; } }
@media (max-width:1100px) { .machine-pilot-heading h1 { font-size:clamp(1.7rem,3.4cqw,3rem); } .machine-pilot-grid { grid-template-columns:minmax(0,1fr); } .machine-pilot-uses li { font-size:clamp(1rem,2.1cqw,1.4rem); } .machine-pilot-specs table { height:auto; font-size:clamp(1rem,2.1cqw,1.35rem); } .machine-pilot-uses h2,.machine-pilot-specs h2 { font-size:clamp(1.45rem,3.4cqw,2.4rem); } }
@media (max-width:540px) { .machine-pilot { width:calc(100% - 32px); } .machine-pilot-uses ul { grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px 0; } .machine-pilot-uses li:nth-child(3) { border-inline-start:0; } .machine-pilot-specs th { width:43%; } .machine-pilot-specs th,.machine-pilot-specs td { font-size:.94rem; } }
</style>` : ''}
${body.includes('class="about-yard"') ? `<style id="about-yard-style">
/* Approved About yard section: independent scope, native Georgia typography. */
.about-yard { width:min(93.5%,1840px); margin:clamp(30px,3vw,60px) auto clamp(35px,4vw,80px); background:#fff; container-type:inline-size; color:#14291f; font-family:Georgia,'Liberation Serif','Times New Roman',serif; }
.about-yard h2 { font-family:inherit; font-size:clamp(1.9rem,3.35cqw,4rem); line-height:1.12; font-weight:700; letter-spacing:-.025em; color:#10291e; margin:0 0 .86em; }
.about-yard h2::after { content:''; display:inline-block; width:.86em; height:4px; background:#8ab64e; border-radius:3px; margin-inline-start:.43em; vertical-align:.27em; }
.about-yard-grid { display:grid; grid-template-columns:minmax(0,1.08fr) minmax(0,1fr); gap:clamp(20px,1.7cqw,34px); align-items:center; }
.about-yard-photo { display:block; width:100%; max-width:100%; height:auto; aspect-ratio:942 / 562; object-fit:cover; object-position:center; border-radius:clamp(14px,1.35cqw,26px); }
.about-yard-copy { min-width:0; display:flex; flex-direction:column; gap:clamp(22px,2.4cqw,46px); padding:0; }
.about-yard-item h3 { font-family:inherit; font-size:clamp(1.35rem,2.19cqw,2.7rem); line-height:1.16; font-weight:700; letter-spacing:-.025em; color:#10291e; margin:0 0 .43em; }
.about-yard-item h3::after { content:''; display:block; width:1.35em; height:4px; background:#8ab64e; border-radius:3px; margin-top:.4em; }
.about-yard-item p { font-family:inherit; font-size:clamp(1.02rem,1.43cqw,1.75rem); line-height:1.32; color:#17251e; letter-spacing:-.01em; margin:0; }
@media(max-width:900px) { .about-yard { width:calc(100% - 40px); margin-block:32px; } .about-yard-grid { grid-template-columns:minmax(0,1fr); gap:24px; } .about-yard h2 { font-size:clamp(1.8rem,5.4cqw,3rem); } .about-yard-item h3 { font-size:clamp(1.4rem,4cqw,2.1rem); } .about-yard-item p { font-size:clamp(1.05rem,3.1cqw,1.4rem); } .about-yard-copy { gap:24px; } }
@media(max-width:480px) { .about-yard { width:calc(100% - 32px); } }
</style>` : ''}
${body.includes('class="about-processing"') ? `<style id="about-processing-style">
/* Approved About processing layout: white background, original photo, Georgia. */
.about-processing { width: min(90.6%, 1840px); margin: clamp(32px,5.6vw,112px) auto clamp(28px,4.3vw,86px); display:grid; grid-template-columns: minmax(0,1.21fr) minmax(0,1fr); align-items:start; gap:clamp(22px,2.4vw,50px); container-type:inline-size; background:#fff; }
.about-processing-copy { min-width:0; color:#152b20; font-family:Georgia,'Liberation Serif','Times New Roman',serif; }
.about-processing-copy h2 { font-family:inherit; font-weight:700; font-size:clamp(1.65rem,3.55cqw,4.4rem); line-height:1.12; letter-spacing:-.035em; color:#10291d; margin:0 0 .72em; }
.about-processing-copy h2::after { content:''; display:inline-block; width:.82em; height:3px; border-radius:2px; margin-inline-start:.34em; vertical-align:.28em; background:#81af4c; }
.about-processing-copy p { font-family:inherit; font-size:clamp(1.1rem,2.06cqw,2.65rem); line-height:1.31; letter-spacing:-.01em; margin:0 0 1em; }
.about-processing-copy p:last-child { margin-bottom:0; }
.about-processing-photo { display:block; width:100%; height:auto; aspect-ratio: 818 / 478; max-width:100%; object-fit:cover; object-position:50% 48%; border-radius:clamp(12px,1.25vw,26px); }
@media(max-width:900px) { .about-processing { grid-template-columns:minmax(0,1fr); width:calc(100% - 40px); gap:22px; margin-block:32px; } .about-processing-copy h2 { font-size:clamp(1.8rem,5.5cqw,3rem); margin-bottom:.65em; } .about-processing-copy p { font-size:clamp(1.1rem,3.4cqw,1.55rem); } }
@media(max-width:480px) { .about-processing { width:calc(100% - 32px); } }
</style>` : ''}
${body.includes('class="about-hero"') ? `<style id="about-hero-style">
/* Approved about hero. Keep the existing source photograph and native text. */
.about-hero { position: relative; display: flex; align-items: center; isolation: isolate; overflow: hidden; width: 100%; min-height: 0; aspect-ratio: 2048 / 575; background: linear-gradient(110deg,#e7f0e2,#e3eedb 54%,#dcebd4); border-radius: 16px; }
.about-hero-photo { position: absolute; z-index: -1; inset: 0 0 0 auto; width: 64%; height: 100%; max-width: none; object-fit: cover; object-position: center center; -webkit-mask-image: linear-gradient(to right,transparent 0%,#000 18%); mask-image: linear-gradient(to right,transparent 0%,#000 18%); }
.about-hero-content { box-sizing: border-box; width: 40%; padding: 24px 0 24px 5.6vw; color: #142f21; font-family: Georgia,'Liberation Serif','Times New Roman',serif; }
.about-hero h1 { font-family: inherit; font-size: clamp(2rem,4.7vw,7.2rem); font-weight: 400; line-height: 1.02; letter-spacing: -.025em; margin: 0 0 .4em; color: inherit; }
.about-hero h1 span { display:block; white-space:nowrap; }
.about-hero p { font-family: inherit; font-size: clamp(1rem,1.95vw,2.7rem); line-height: 1.3; letter-spacing: -.012em; margin: 0; }
@media (max-width: 1000px) and (min-width: 761px) { .about-hero { min-height: 290px; } .about-hero-content { width: 43%; padding-inline-start: 4vw; } }
@media (max-width: 760px) {
  .about-hero { flex-direction: column; aspect-ratio: auto; align-items: stretch; border-radius: 0; }
  .about-hero-content { width: 100%; padding: 28px 20px 10px; order: -1; }
  .about-hero h1 { font-size: clamp(1.9rem,7.1vw,3.8rem); }
  .about-hero p { font-size: clamp(1.05rem,3.8vw,1.45rem); max-width: 48ch; }
  .about-hero-photo { position: static; width: 100%; height: auto; aspect-ratio: 2 / 1; object-fit: cover; -webkit-mask-image: linear-gradient(to bottom,transparent 0%,#000 15%); mask-image: linear-gradient(to bottom,transparent 0%,#000 15%); }
}
</style>` : ''}
${body.includes('class="contacts-hero"') ? `<style id="contacts-hero-style">
/* Approved compact contacts panorama; native text, exact reference proportions. */
.contacts-hero { position: relative; display: flex; align-items: center; isolation: isolate; overflow: hidden; width: 100%; min-height: 0; aspect-ratio: 2048 / 682; background: linear-gradient(110deg,#e4f0dc,#e4f1d8 40%,#dcebd4); }
.contacts-hero-photo { position: absolute; z-index: -1; inset: 0 0 0 auto; width: 70.21484375%; height: 100%; max-width: none; object-fit: cover; object-position: center center; -webkit-mask-image: linear-gradient(to right,transparent 0%,#000 7%); mask-image: linear-gradient(to right,transparent 0%,#000 7%); }
.contacts-hero-content { box-sizing: border-box; width: 30.5%; padding: 22px 0 22px 3.65vw; font-family: Georgia,'Liberation Serif','Times New Roman',serif; color: #183c20; }
.contacts-hero h1 { font-family: inherit; font-size: clamp(2.4rem,5.25vw,7.6rem); font-weight: 400; line-height: 1.03; letter-spacing: -.025em; margin: 0 0 .36em; color: inherit; }
.contacts-hero p { font-family: inherit; font-size: clamp(1.05rem,2.02vw,2.8rem); line-height: 1.18; letter-spacing: -.012em; margin: 0; }
@media (max-width: 760px) {
  .contacts-hero { display: flex; flex-direction: column; aspect-ratio: auto; align-items: stretch; }
  .contacts-hero-content { width: 100%; padding: 28px 20px 10px; order: -1; }
  .contacts-hero h1 { font-size: clamp(2.4rem,8vw,3.8rem); }
  .contacts-hero p { font-size: clamp(1.05rem,4vw,1.45rem); }
  .contacts-hero-photo { position: static; width: 100%; height: auto; aspect-ratio: 1438 / 682; object-fit: cover; -webkit-mask-image: linear-gradient(to bottom,transparent 0%,#000 12%); mask-image: linear-gradient(to bottom,transparent 0%,#000 12%); }
}
</style>` : ''}
${body.includes('class="grid contact-grid section contacts-layout"') ? `<style id="contacts-layout-style">
/* Contacts only: address, company details and full-width map. */
.contacts-layout { align-items: stretch; }
.contacts-layout .contact-box { display: flex; flex-direction: column; min-width: 0; gap: 0; }
.contacts-layout .contact-item { padding-block: 14px; border-bottom: 1px solid #d3dfd1; }
.contacts-layout .contact-item:first-child { padding-top: 0; }
.contacts-layout .contact-item a { text-decoration: none; }
.contacts-layout .contact-item a:hover { color: #397c43; }
.contacts-layout .contacts-address a { display: flex; align-items: flex-start; gap: 10px; font-weight: 400; line-height: 1.5; margin-top: 8px; }
.contacts-address svg,.contacts-map-header svg { width: 23px; height: 23px; color: #76a850; flex: 0 0 23px; }
.contacts-details { padding-top: 20px; scroll-margin-top: 110px; }
.contacts-details h3,.contacts-layout h2,.contacts-map-section h2,.contacts-map-section h3 { font-family: Georgia,'Liberation Serif','Times New Roman',serif; color: #12392a; }
.contacts-details h3 { margin: 0 0 12px; font-size: clamp(1.45rem,2vw,2rem); }
.contacts-details strong { font-size: 1.05rem; }
.contacts-details dl { margin: 12px 0 0; display: grid; gap: 8px; }
.contacts-details dl div { display: grid; grid-template-columns: 65px minmax(0,1fr); gap: 12px; }
.contacts-details dt { color: #53665a; }
.contacts-details dd { margin: 0; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.contacts-map-section { width: 100%; padding: 0 0 clamp(28px,3vw,56px); background: #fff; }
.contacts-map-header { width: min(calc(100% - clamp(32px,8vw,140px)),1840px); margin: 0 auto 20px; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.contacts-map-header h2 { font-size: clamp(1.9rem,3vw,3.4rem); margin: 0 0 10px; }
.contacts-map-header p { display:flex; align-items:center; gap:9px; margin:0; }
.contacts-map-section .contacts-map { border-radius: 0; border-block: 1px solid #dce5d8; width:100%; min-height: clamp(340px,31vw,560px); padding: 0; gap: 0; background: linear-gradient(125deg,#edf4e9,#f7f9f4); }
.contacts-map-section .contacts-map iframe { display:block; width:100%; height:clamp(340px,31vw,560px); border:0; }
.contacts-map-section .contacts-map > a { margin:10px; }
.contacts-map-prompt { padding:24px; display:grid; justify-items:center; gap:12px; }
.contacts-map-prompt > svg { width:46px; height:46px; color:#649d48; }
.contacts-map-prompt h3 { font-size:1.75rem; margin:0; }
.contacts-map-prompt p { margin:0; }
.contacts-map-prompt small { color:#52665a; max-width:45ch; }
@media(max-width:760px){.contacts-map-header { align-items:flex-start; } .contacts-layout .contact-item { padding-block:12px; }}
</style>` : ''}
${body.includes('class="documents-catalog"') ? `<style id="documents-catalog-style">
/* Approved document catalogue. Scoped to this page; global header and footer unchanged. */
.documents-catalog { width: min(calc(100% - clamp(32px,10vw,160px)),1840px); margin-inline: auto; font-family: Georgia,'Liberation Serif','Times New Roman',serif; }
.documents-catalog .page-heading { margin: clamp(24px,3vw,52px) 0 clamp(20px,2vw,34px); padding: clamp(20px,2.1vw,38px); border-radius: 20px; background: linear-gradient(110deg,#e3eedb,#f3f6ef); }
.documents-catalog :is(h1,h2,.intro,.filters button) { font-family: Georgia,'Liberation Serif','Times New Roman',serif; }
.documents-catalog h1 { font-size: clamp(2.6rem,4.7vw,5.4rem); line-height: 1.05; color: #142e20; margin: 0 0 .18em; letter-spacing: -.025em; }
.documents-catalog .intro { font-size: clamp(1.05rem,1.7vw,1.9rem); color: #172a21; margin: 0; }
.documents-catalog .filters { margin-bottom: clamp(18px,1.6vw,28px); gap: 10px; }
.documents-catalog .filters button { font-size: clamp(1rem,1.25vw,1.35rem); }
.documents-catalog .filters button:hover { border-color: #79a979; }
.documents-grid { margin-bottom: clamp(24px,3vw,52px); display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: clamp(16px,1.15vw,24px); align-items: stretch; }
.documents-catalog .doc-card { display: flex; flex-direction: column; min-width: 0; text-align: left; border: 1px solid #dce5d8; border-radius: 18px; box-shadow: 0 10px 24px -19px #23492a45; transition: border-color .2s,box-shadow .2s,background-color .2s; }
.documents-catalog .doc-card[hidden] { display: none; }
.documents-catalog .doc-card:hover { border-color: #83b28a; box-shadow: 0 12px 25px -14px #2b623b45; background: #f8fbf6; }
.document-preview { position: relative; display: flex; justify-content: center; align-items: flex-start; aspect-ratio: 1.75; overflow: hidden; background: linear-gradient(135deg,#e4eddd,#f0f5eb); padding-top: 5.5%; container-type: inline-size; }
.document-paper { width: 77%; min-height: 130%; background: #fff; padding: 3.5% 5%; color: #222; font-family: Arial,sans-serif; position: relative; border: 1px solid #e0e6dc; box-shadow: -7px 7px 0 -2px #f4f6f1,7px 7px 0 -3px #f9faf7,0 5px 16px #324b3340; font-size: 2.15cqw; }
.document-mock-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; border-bottom: 1px solid #4d883c; padding-bottom: 5%; margin-bottom: 5%; font-weight: 700; }
.document-mock-header img { width: 34%; height: auto; }
.document-mock-title { display: block; font-size: 2.65cqw; text-align: center; margin-bottom: 4%; }
.document-mock-table { width: 100%; border-collapse: collapse; font-size: 2.05cqw; text-align: left; }
.document-mock-table :is(th,td) { border: 1px solid #c8d0c6; padding: .5em .35em; }
.document-mock-table th { font-weight: 400; }
.document-mock-table thead th { font-weight: 700; background: #edf2eb; text-align: center; }
.document-mock-line { display: block; width: 78%; height: .42em; background: #d7dfd4; border-radius: 2px; margin-block: .2em; }
.document-paper--license { text-align: center; background: #f6f9ee; outline: 1px solid #92b39a; outline-offset: -9px; border: 4px double #6f9e79; font-family: Georgia,serif; padding: 6% 4%; }
.document-license-ornament { width: 17%; aspect-ratio: 1; margin: 0 auto 3%; border: 3px double #87a78b; border-radius: 50%; background: repeating-linear-gradient(45deg,transparent 0 3px,#cbdcc8 3px 4px); }
.document-mock-license-title { display: block; font-size: 4.9cqw; color: #24452f; }
.document-paper--license p { font-size: 2.7cqw; line-height: 1.4; margin: .65em 0; }
.document-paper--license .document-mock-license-note { font-size: 2.2cqw; color: #5d725e; }
.document-preview-label { position: absolute; right: 9px; bottom: 9px; font: 11px/1.3 Arial,sans-serif; padding: 4px 8px; background: #fff; border: 1px solid #d9e3d5; border-radius: 5px; color: #47634b; }
.document-original { width: 78%; height: auto; display: block; box-shadow: 0 5px 16px #324b3340; }
.documents-catalog .card-body { display: flex; flex-direction: column; flex: 1; padding: clamp(18px,1.65vw,32px); }
.documents-catalog .card-body h2 { font-size: clamp(1.18rem,1.65vw,2rem); color: #15291c; line-height: 1.12; letter-spacing: -.025em; margin: 0 0 18px; }
.documents-catalog .doc-card:last-child .card-body h2 { font-size: clamp(1.12rem,1.47vw,1.85rem); }
.document-meta { display: flex; justify-content: space-between; gap: 10px; align-items: center; margin-top: auto; }
.document-file-label { display: flex; align-items: center; gap: 10px; color: #546651; font: clamp(.78rem,1vw,1.05rem)/1.4 Arial,sans-serif; }
.document-pdf-icon { width: 28px; height: 36px; flex: 0 0 28px; color: #337640; }
.document-download { display: grid; place-items: center; width: 44px; height: 44px; flex: 0 0 44px; border-radius: 50%; color: #236331; background: #e8f1e2; }
.document-download svg { width: 24px; height: 24px; }
a.document-download:hover { background: #174e34; color: #fff; }
.document-download-pending { cursor: default; opacity: .65; }
@media(max-width:900px) { .documents-grid { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media(max-width:580px) { .documents-grid { grid-template-columns: minmax(0,1fr); } .documents-catalog .card-body h2,.documents-catalog .doc-card:last-child .card-body h2 { font-size: 1.45rem; } .documents-catalog .filters button { font-size: .95rem; padding-inline: 12px; } }
@media(prefers-reduced-motion:reduce) { .documents-catalog .doc-card { transition: none; } }
</style>` : ''}
${body.includes('class="waste-request-section"') ? `<style id="waste-request-style">
/* Approved two-column waste request: native controls, no raster UI. */
.waste-request-section { padding: clamp(28px,3vw,56px) 0 clamp(32px,3.2vw,60px); background: #fff; color: #172a21; }
.waste-request-grid { width: min(calc(100% - clamp(32px,7vw,128px)),1840px); margin-inline: auto; display: grid; grid-template-columns: minmax(0,.86fr) minmax(0,1.14fr); gap: clamp(24px,2.4vw,46px); align-items: stretch; container-type: inline-size; }
.waste-request-info, .waste-request-panel { min-width: 0; display: flex; flex-direction: column; }
.waste-request-section :is(h2,h3,.waste-request-docs-copy strong,.fields label) { font-family: Georgia,'Liberation Serif','Times New Roman',serif; color: #12392a; }
.waste-request-heading { font-size: clamp(1.7rem,2.8cqw,3.2rem); line-height: 1.12; letter-spacing: -.035em; margin: 0 0 clamp(16px,1.4cqw,26px); }
.waste-request-heading::after { content: ''; display: inline-block; vertical-align: .28em; width: clamp(22px,2.8cqw,52px); height: 3px; border-radius: 2px; margin-inline-start: .45em; background: #83b74d; }
.waste-request-info > h2 { padding-inline: clamp(4px,.9cqw,16px); }
.waste-request-options { display: grid; gap: clamp(12px,1cqw,20px); }
.waste-request-option { display: grid; grid-template-columns: clamp(52px,5.5cqw,100px) minmax(0,1fr); align-items: center; gap: clamp(16px,1.6cqw,30px); background: linear-gradient(120deg,#f6f8f2,#f3f7ef); border-radius: 16px; padding: clamp(14px,1.15cqw,22px); }
.waste-request-icon { display: grid; place-items: center; width: clamp(44px,5.1cqw,92px); aspect-ratio: 1; background: #edf4df; color: #174e34; border-radius: clamp(12px,1.3cqw,22px); flex-shrink: 0; }
.waste-request-icon svg { width: 65%; height: 65%; }
.waste-request-option > div { padding-inline-start: clamp(12px,1.4cqw,26px); border-left: 1px solid #d0dfbd; }
.waste-request-info h3 { font-size: clamp(1.2rem,1.83cqw,2.15rem); line-height: 1.12; letter-spacing: -.025em; margin: 0 0 7px; }
.waste-request-info p { font-size: clamp(.95rem,1.17cqw,1.35rem); line-height: 1.42; margin: 0; }
.waste-request-location { display: flex; align-items: center; gap: clamp(16px,1.7cqw,30px); padding: clamp(18px,1.4cqw,28px) clamp(10px,1.15cqw,22px); margin-top: clamp(18px,1.75cqw,32px); border-block: 1px solid #dce5d8; }
.waste-request-contact { padding: clamp(18px,1.5cqw,28px) clamp(8px,.7cqw,14px); }
.waste-request-contact h3 { font-size: clamp(1.2rem,1.8cqw,2.05rem); }
.waste-request-contact .waste-request-heading::after { width: clamp(18px,1.7cqw,32px); }
.waste-request-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: clamp(12px,1.1cqw,22px); }
.waste-request-phone { display: inline-flex; align-items: center; gap: 9px; color: #12392a; font-weight: 750; font-size: clamp(1.12rem,1.6cqw,1.85rem); text-decoration: none; white-space: nowrap; }
.waste-request-phone svg { width: 28px; height: 28px; color: #72a94b; flex: 0 0 28px; }
.waste-request-phone:hover { color: #297643; }
.waste-request-section .button { background: linear-gradient(155deg,#17603d,#10452d); border-color: #174e34; border-radius: 10px; color: #fff; font-size: clamp(.9rem,1.12cqw,1.25rem); padding: .7em 1.2em; text-decoration: none; }
.waste-request-section .button:hover { background: #103c28; }
.waste-request-docs { display: flex; align-items: center; gap: clamp(12px,1cqw,20px); position: relative; overflow: hidden; background: radial-gradient(ellipse at 115% 150%,#d1e8c4 0 26%,transparent 26.3%), linear-gradient(120deg,#f5f8f1,#eef5e9); padding: clamp(14px,1.15cqw,22px); border-radius: 16px; margin-top: auto; color: #12392a; text-decoration: none; border: 1px solid transparent; transition: background-color .18s,border-color .18s; }
.waste-request-docs:hover,.waste-request-docs:focus-visible { background: #e7f2e3; border-color: #82b28a; text-decoration: none; }
.waste-request-docs .waste-request-icon { width: clamp(42px,4cqw,72px); }
.waste-request-docs-copy { display: flex; flex-direction: column; gap: 5px; padding-inline-start: clamp(12px,1cqw,18px); border-left: 1px solid #d0dfbd; min-width: 0; }
.waste-request-docs-copy strong { font-size: clamp(1.05rem,1.46cqw,1.7rem); line-height: 1.18; letter-spacing: -.025em; }
.waste-request-docs-copy small { font-size: clamp(.8rem,.98cqw,1.12rem); line-height: 1.4; }
.waste-request-docs-arrow { width: 22px; height: 22px; flex: 0 0 22px; margin-inline-start: auto; }
.waste-request-panel { background: linear-gradient(145deg,#f1f5ed,#ebf2e9); padding: clamp(18px,1.65cqw,32px); border-radius: 18px; box-shadow: 0 12px 32px -20px #163b242e; scroll-margin-top: 110px; }
.waste-request-panel .request-form { display: flex; flex-direction: column; flex: 1; }
.waste-request-panel .fields { grid-template-columns: repeat(2,minmax(0,1fr)); gap: clamp(12px,1cqw,18px) clamp(12px,1.2cqw,22px); }
.waste-request-panel .fields label { display: block; min-width: 0; font-size: clamp(.95rem,1.23cqw,1.4rem); line-height: 1.22; font-weight: 700; }
.waste-request-panel .fields :is(input,select,textarea) { display: block; margin-top: 6px; min-height: 44px; font-family: inherit; font-size: 1rem; font-weight: 400; border-color: #bccbc0; }
.waste-request-panel .fields select { font-weight: 600; }
.waste-request-panel .fields textarea { min-height: clamp(88px,7cqw,132px); }
.waste-request-panel .consent,.waste-request-panel .form-note { font-size: clamp(.8rem,1.02cqw,1.1rem); line-height: 1.45; }
.waste-request-panel .consent { margin-top: clamp(12px,1.05cqw,20px); }
.waste-request-panel .consent input { flex: 0 0 auto; }
.waste-request-panel .form-note { margin: 6px 0 16px; }
.waste-request-panel button[type="submit"] { align-self: flex-start; width: min(100%,300px); min-height: 46px; margin-top: auto; }
.waste-request-panel :is(input,select,textarea):focus-visible { outline: 2px solid #80ba92; outline-offset: 1px; }
@media (max-width: 950px) {
  .waste-request-grid { grid-template-columns: minmax(0,1fr); gap: 28px; }
  .waste-request-heading { font-size: clamp(1.8rem,4vw,2.6rem); }
  .waste-request-info h3 { font-size: clamp(1.25rem,2.7vw,1.75rem); }
  .waste-request-docs-copy strong { font-size: 1.2rem; }
  .waste-request-address-break { display: none; }
}
@media (max-width: 520px) {
  .waste-request-panel .fields { grid-template-columns: minmax(0,1fr); }
  .waste-request-option { grid-template-columns: 44px minmax(0,1fr); gap: 10px; }
  .waste-request-option > div { padding-inline-start: 10px; }
  .waste-request-docs { gap: 8px; }
  .waste-request-docs-copy { padding-inline-start: 8px; }
  .waste-request-actions { justify-content: flex-start; }
}
@media (prefers-reduced-motion: reduce) { .waste-request-docs { transition: none; } }
</style>` : ''}
${body.includes('class="waste-acceptance"') ? `<style id="waste-acceptance-style">
/* Approved acceptance cards: scoped typography and aligned check rows. */
.waste-acceptance { padding: clamp(24px, 2.3vw, 46px) 0 clamp(32px, 3vw, 60px); background: linear-gradient(135deg,#faf9f4,#f6f7ed); }
.waste-acceptance-inner { width: min(calc(100% - clamp(32px, 6.2vw, 120px)), 1840px); margin-inline: auto; container-type: inline-size; }
.waste-acceptance, .waste-acceptance h2, .waste-acceptance h3 { font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif; }
.waste-acceptance h2 { font-size: clamp(2rem, 3.65vw, 4.25rem); color: #12392a; line-height: 1.08; margin: 0 0 clamp(24px, 2.5vw, 48px); }
.waste-acceptance h2::after { content: ''; display: inline-block; vertical-align: .28em; margin-inline-start: .45em; width: clamp(30px, 4vw, 76px); height: 3px; border-radius: 2px; background: #748e35; }
.waste-acceptance-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: clamp(16px, 1.4vw, 28px); align-items: stretch; }
.waste-acceptance-card { display: grid; grid-template-rows: subgrid; grid-row: span 5; min-width: 0; overflow: hidden; border-radius: clamp(18px, 1.7vw, 30px); background: linear-gradient(145deg,#faf9f5,#f4f6ed); border: 1px solid #e0e5d7; box-shadow: 0 14px 28px -17px rgba(37,76,37,.32); }
.waste-acceptance-photo { display: block; width: 100%; aspect-ratio: 2.16; object-fit: cover; border-radius: clamp(18px, 1.7vw, 30px); }
.waste-acceptance-content { display: grid; grid-template-rows: subgrid; grid-row: span 4; min-width: 0; padding: 0 clamp(20px, 2.6cqw, 48px) clamp(18px, 1.65cqw, 30px); }
.waste-acceptance-content h3 { color: #12392a; font-size: clamp(1.65rem, 2.95cqw, 3.4rem); line-height: 1.12; margin: 0; letter-spacing: -.025em; }
.waste-acceptance-items { grid-row: span 2; list-style: none; padding: 0; margin: 0; display: grid; grid-template-rows: repeat(3,minmax(0,1fr)); }
.waste-acceptance-items li { display: grid; grid-template-columns: clamp(24px,2.4cqw,44px) minmax(0,1fr); align-items: center; gap: clamp(15px,2.1cqw,38px); padding: clamp(10px,1.05cqw,20px) 0; font-size: clamp(1rem,1.7cqw,1.95rem); line-height: 1.16; color: #1b2b23; }
.waste-acceptance-items li + li { border-top: 1px solid #d5deca; }
.waste-acceptance-items svg { width: 100%; color: #21662f; }
.waste-acceptance-note { color: #526d28; font-style: italic; font-size: clamp(.85rem,1.39cqw,1.6rem); line-height: 1.25; margin: 0; }
@media (min-width: 1100px) { .waste-acceptance-note { white-space: nowrap; } }
@media (min-width: 801px) { .waste-acceptance-grid { row-gap: clamp(14px,1.25vw,24px); } }
@media (max-width: 800px) {
  .waste-acceptance-grid { grid-template-columns: minmax(0,1fr); gap: 24px; }
  .waste-acceptance-card, .waste-acceptance-content { display: flex; flex-direction: column; grid-row: auto; }
  .waste-acceptance-content { gap: 14px; padding: 20px; }
  .waste-acceptance-content h3 { font-size: clamp(1.65rem,5vw,2.4rem); }
  .waste-acceptance-items { grid-template-rows: auto; }
  .waste-acceptance-items li { font-size: clamp(1rem,3.8vw,1.25rem); padding-block: 14px; }
  .waste-acceptance-note { font-size: 1rem; }
}
</style>` : ''}
${body.includes('class="home-hero waste-hero"') ? `<style id="waste-hero-style">
/* Approved waste hero: full-bleed layout and native Georgia text. */
.waste-hero { min-height: clamp(440px, 42.85vw, 980px); background: radial-gradient(ellipse at 57% 110%, #d2e6cc 0 29%, transparent 29.3%), linear-gradient(120deg,#e9f2e5,#dcebd7 64%); }
.waste-hero .home-hero-content { width: 49%; padding-inline-start: clamp(22px, 4.85vw, 110px); font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif; }
.waste-hero .region { font-family: inherit; color: #12392a; font-size: clamp(.95rem, 1.3vw, 1.5rem); margin-bottom: clamp(18px, 3.2vw, 64px); }
.waste-hero h1 { font-family: inherit; font-size: clamp(2.2rem, 4.95vw, 6.1rem); line-height: .98; font-weight: 400; letter-spacing: -.038em; margin-bottom: .48em; }
.waste-hero .home-hero-intro { font-family: inherit; font-size: clamp(1.05rem, 1.72vw, 2rem); max-width: 46ch; margin-bottom: clamp(20px, 2.25vw, 44px); }
.waste-hero .button { font-family: inherit; font-size: clamp(1rem, 1.5vw, 1.8rem); font-weight: 400; }
.waste-hero .home-hero-photo { width: 56%; object-position: center center; --photo-fade: linear-gradient(to right,transparent 0%,#000 15%); }
@media (max-width: 860px) {
  .waste-hero { min-height: 390px; }
  .waste-hero .home-hero-content { width: 51%; padding-inline-start: clamp(22px, 4vw, 36px); }
  .waste-hero h1 { font-size: clamp(1.85rem, 4.9vw, 3rem); }
  .waste-hero .home-hero-photo { width: 55%; }
}
@media (max-width: 640px) {
  .waste-hero { min-height: 0; }
  .waste-hero .home-hero-content { width: 100%; padding: 28px 20px 12px; }
  .waste-hero h1 { font-size: clamp(1.95rem, 7.6vw, 3.2rem); }
  .waste-hero .region { margin-bottom: 18px; }
  .waste-hero .home-hero-intro { margin-bottom: 18px; }
  .waste-hero .home-hero-photo { width: 100%; object-position: right center; aspect-ratio: 1.45; --photo-fade: linear-gradient(to bottom,transparent,#000 20%); }
}
</style>` : ''}
${body.includes('class="home-hero gravel-hero"') ? `<style id="gravel-hero-style">
/* Reuse the approved homepage hero and its responsive image mask. Only the gravel page has these refinements. */
.gravel-hero { min-height: clamp(440px, 42vw, 980px); }
.gravel-hero .region { font-size: clamp(.88rem, 1.25vw, 1.15rem); margin-bottom: clamp(18px, 2.2vw, 36px); }
.gravel-hero h1 { line-height: 1.06; margin-bottom: .42em; }
.gravel-hero .home-hero-intro { max-width: 42ch; margin-bottom: clamp(20px, 2.4vw, 42px); }
.gravel-hero .home-hero-photo { object-position: center 45%; }
@media (max-width: 860px) {
  .gravel-hero { min-height: 390px; }
}
@media (max-width: 640px) {
  .gravel-hero { min-height: 0; }
  .gravel-hero .region { margin-bottom: 14px; }
  .gravel-hero .home-hero-intro { margin-bottom: 18px; }
}
</style>` : ''}

${body.includes('class="home-hero gravel-hero"') ? `<style id="gravel-heading-font">
/* Same heading family as the homepage and rental catalogue; preserve UI typography. */
main#main :is(h1, h2, h3, h4, h5, h6) {
  font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif;
}
</style>` : ''}
${body.includes('class="gravel-applications"') ? `<style id="gravel-applications-style">
/* Approved application cards: native text, balanced image and text rows. */
.gravel-applications { padding: clamp(28px, 3.5vw, 66px) 0 clamp(38px, 4vw, 74px); background: #fff; }
.gravel-applications-inner { width: min(calc(100% - clamp(40px, 9.2vw, 180px)), 1740px); margin-inline: auto; container-type: inline-size; }
.gravel-applications h2 { color: #142d22; font-size: clamp(2rem, 3.5vw, 4rem); line-height: 1.08; letter-spacing: -.038em; margin: 0 0 clamp(28px, 3.1vw, 58px); }
.gravel-applications h2::after { content: ''; display: inline-block; vertical-align: .28em; margin-inline-start: .4em; width: clamp(28px, 2.8vw, 48px); height: 3px; border-radius: 2px; background: #83b74d; }
.gravel-applications-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: clamp(14px, 1.45vw, 28px); align-items: stretch; }
.gravel-application-card { display: flex; flex-direction: column; min-width: 0; border-radius: clamp(16px,1.5vw,28px); overflow: hidden; background: #f1f6ef; }
.gravel-application-photo { display: block; width: 100%; aspect-ratio: 1.875; object-fit: cover; border-radius: clamp(16px,1.5vw,28px); }
.gravel-application-content { font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif; display: flex; flex: 1; flex-direction: column; min-width: 0; padding: clamp(18px, 2.05cqw, 36px); }
.gravel-application-content h3 { font-size: clamp(1.25rem, 2.22cqw, 2.5rem); font-weight: 700; line-height: 1.13; letter-spacing: -.035em; color: #142d22; margin: 0 0 .65em; min-height: 2.26em; }
.gravel-application-description { font-size: clamp(1rem, 1.54cqw, 1.75rem); line-height: 1.25; color: #202b23; margin: 0 0 1.05em; min-height: 3.75em; }
.gravel-application-audience { font-size: clamp(.85rem, 1.38cqw, 1.6rem); font-weight: 700; color: #174b28; line-height: 1.25; border-top: 1px solid #c8daba; padding-top: .85em; margin: auto 0 0; }
@media (min-width: 1100px) {
  .gravel-application-content h3 span, .gravel-application-description span { display: block; }
}
@media (max-width: 1099px) and (min-width: 761px) {
  .gravel-applications-inner { width: calc(100% - 48px); }
  .gravel-application-content { padding: 16px; }
  .gravel-application-content h3 { min-height: 3.39em; }
  .gravel-application-description { min-height: 5em; }
}
@media (max-width: 760px) {
  .gravel-applications-inner { width: calc(100% - 32px); }
  .gravel-applications-grid { grid-template-columns: minmax(0,1fr); gap: 20px; }
  .gravel-application-content { padding: 20px; }
  .gravel-application-content h3 { font-size: clamp(1.45rem, 4.5vw, 2rem); min-height: 0; }
  .gravel-application-description { font-size: 1.1rem; min-height: 0; }
  .gravel-application-audience { font-size: 1rem; }
}
</style>` : ''}
${body.includes('class="gravel-pickup"') ? `<style id="gravel-pickup-style">
/* Approved pickup and request composition; page-local styles. */
.gravel-pickup { position: relative; isolation: isolate; overflow: hidden; padding: clamp(24px, 3.2vw, 58px) 0 clamp(26px, 3vw, 54px); }
.gravel-pickup-decor { position: absolute; z-index: -1; pointer-events: none; left: 0; bottom: 0; width: 100%; max-width: none; height: clamp(65px, 8vw, 140px); object-fit: cover; object-position: center bottom; opacity: .16; filter: saturate(.35); -webkit-mask-image: linear-gradient(0deg,#000,transparent); mask-image: linear-gradient(0deg,#000,transparent); }
.gravel-pickup-grid { display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); gap: clamp(24px, 2.5vw, 48px); align-items: start; }
.gravel-pickup-info, .gravel-pickup-request { min-width: 0; }
.gravel-pickup h2 { font-size: clamp(1.5rem, 2.35vw, 2.55rem); line-height: 1.12; color: #12392a; letter-spacing: -.038em; margin: 0 0 clamp(18px, 2vw, 32px); }
.gravel-pickup h2::after { content: ''; display: inline-block; vertical-align: .28em; margin-inline-start: .4em; width: clamp(22px, 2.4vw, 44px); height: 3px; border-radius: 2px; background: #83b74d; }
.gravel-pickup-photo { width: 100%; aspect-ratio: 1.94; object-fit: cover; object-position: center 63%; border-radius: 12px; }
.gravel-pickup-address { display: flex; gap: 12px; align-items: flex-start; margin: clamp(16px, 1.6vw, 26px) 0; line-height: 1.4; }
.gravel-pickup-address svg, .gravel-pickup-phone svg { color: #72a94b; width: 27px; height: 27px; flex: 0 0 27px; }
.gravel-pickup-self { border-top: 1px solid #d5e4d3; padding-top: clamp(20px, 2vw, 34px); }
.gravel-pickup-self h2 { margin-bottom: 12px; }
.gravel-pickup-self p { margin-bottom: 18px; }
.gravel-pickup-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px clamp(16px, 2vw, 28px); }
.gravel-pickup-phone { display: inline-flex; gap: 9px; align-items: center; white-space: nowrap; font-size: clamp(1rem, 1.45vw, 1.45rem); font-weight: 750; color: #12392a; text-decoration: none; }
.gravel-pickup-phone:hover { color: #297643; }
.gravel-pickup .button { background: linear-gradient(155deg, #17603d, #10452d); border-color: #174e34; color: white; border-radius: 10px; text-decoration: none; }
.gravel-pickup .button:hover { background: #103c28; }
.gravel-pickup-request { scroll-margin-top: 110px; }
.gravel-request-panel { background: #ebf2e9; padding: clamp(18px, 2vw, 30px); border-radius: 14px; }
.gravel-request-panel > p { margin: 0 0 16px; }
.gravel-request-panel .fields { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 16px; }
.gravel-request-panel .fields label { display: block; min-width: 0; font-size: .9rem; }
.gravel-request-panel .fields input, .gravel-request-panel .fields select, .gravel-request-panel .fields textarea { display: block; margin-top: 5px; font-size: 1rem; font-weight: 400; border-color: #bccbc0; }
.gravel-request-panel .fields select { font-weight: 600; }
.gravel-request-panel .fields textarea { min-height: 76px; }
.gravel-request-panel .consent, .gravel-request-panel .form-note { font-size: .79rem; line-height: 1.45; }
.gravel-request-panel .consent input { flex: 0 0 auto; }
.gravel-request-panel .form-note { margin: 6px 0 9px; }
.gravel-request-panel button[type="submit"] { width: min(100%, 300px); margin-top: 6px; min-height: 46px; }
.gravel-request-panel :is(input, select, textarea):focus-visible { outline: 2px solid #80ba92; outline-offset: 1px; }
@media (min-width: 951px) {
  .gravel-pickup-grid { align-items: stretch; }
  .gravel-pickup-info, .gravel-pickup-request { display: flex; flex-direction: column; }
  .gravel-pickup-info { padding-bottom: clamp(18px, 2vw, 30px); }
  .gravel-pickup-self { margin-top: auto; }
  .gravel-request-panel { flex: 1; display: flex; flex-direction: column; }
  .gravel-request-panel .request-form { flex: 1; display: flex; flex-direction: column; }
  .gravel-request-panel .form-note { margin-bottom: 12px; }
  .gravel-request-panel button[type="submit"] { margin-top: auto; align-self: flex-start; }
}
@media (max-width: 950px) {
  .gravel-pickup-grid { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .gravel-pickup h2 { font-size: clamp(1.65rem, 4vw, 2.3rem); }
}
@media (max-width: 520px) {
  .gravel-pickup-grid { width: calc(100% - 32px); }
  .gravel-request-panel .fields { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .gravel-address-break { display: none; }
  .gravel-pickup-photo { aspect-ratio: 1.65; }
}
</style>` : ''}
${body.includes('class="gravel-fractions"') ? `<style id="gravel-fractions-style">
/* Approved gravel fraction block. Scope every rule to this section. */
.gravel-fractions {
  position: relative; isolation: isolate; overflow: hidden;
  padding: clamp(32px, 4.1vw, 82px) 0 clamp(30px, 3.2vw, 64px);
  background: linear-gradient(180deg, #f8faf7 0%, #fff 62%);
  color: #12392a;
}
.gravel-fractions-quarry {
  position: absolute; z-index: -1; pointer-events: none;
  top: 0; right: 0; width: min(52%, 1060px); height: auto;
  aspect-ratio: 928 / 256; object-fit: cover; object-position: right top;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 24%);
  mask-image: linear-gradient(90deg, transparent, #000 24%);
}
.gravel-fractions-inner { position: relative; }
.gravel-fractions h2 {
  display: flex; align-items: center; gap: .45em;
  font-size: clamp(2rem, 3.25vw, 4rem); font-weight: 700;
  letter-spacing: -.038em; line-height: 1.08; color: #12392a;
  margin: 0 0 clamp(30px, 4.1vw, 76px);
}
.gravel-fractions h2::after { content: ''; width: clamp(30px, 3.3vw, 65px); height: 3px; border-radius: 2px; background: #6a9c46; flex: 0 0 auto; }
.gravel-fractions-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 1.35vw, 26px); align-items: stretch; }
.gravel-fraction-card {
  min-width: 0; display: flex; flex-direction: column;
  padding: clamp(5px, .42vw, 9px);
  border: 1px solid #e8eee8; border-radius: clamp(16px, 1.6vw, 30px);
  background: #fff; box-shadow: 0 12px 26px rgba(20, 52, 33, .075);
  transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease, background-color .2s ease;
}
.gravel-fraction-media { position: relative; overflow: hidden; border-radius: clamp(11px, 1.05vw, 20px); aspect-ratio: 1.52; background: #e7eee3; }
.gravel-fraction-photo { width: 100%; height: 100%; object-fit: cover; object-position: center; }
.gravel-fraction-content { display: flex; flex: 1; flex-direction: column; align-items: stretch; text-align: center; padding: clamp(17px, 1.7vw, 32px) clamp(9px, 2.15vw, 42px) clamp(16px, 1.7vw, 34px); }
.gravel-fraction-content h3 { font-size: clamp(1.15rem, 2vw, 2.35rem); font-weight: 700; color: #12392a; line-height: 1.14; letter-spacing: -.035em; margin: 0 0 clamp(15px, 1.5vw, 28px); }
.gravel-fraction-content .button { display: flex; align-items: center; justify-content: center; gap: .45em; margin-top: auto; width: 100%; min-height: clamp(44px, 3.85vw, 74px); padding: .65em .5em; border-radius: clamp(9px, .9vw, 17px); font-size: clamp(.85rem, 1.22vw, 1.4rem); font-weight: 700; white-space: normal; background: linear-gradient(160deg, #1d603f, #10452d); border-color: #174e34; color: #fff; text-decoration: none; }
.gravel-fraction-content .button svg { flex: 0 0 1em; width: 1em; height: 1em; }
.gravel-fraction-content .button:is(:hover, :focus-visible) { background: #0e3927; text-decoration: none; }
.gravel-fraction-card:has(:focus-visible) { background: #eff7ee; border-color: #80ba92; box-shadow: 0 12px 28px rgba(40, 125, 70, .16); }
@media (hover: hover) {
  .gravel-fraction-card:hover { border-color: #80ba92; box-shadow: 0 14px 30px rgba(40,125,70,.17); transform: translateY(-2px); background: #eff7ee; }
}
@media (max-width: 950px) {
  .gravel-fractions-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .gravel-fractions-quarry { width: 58%; opacity: .8; }
  .gravel-fraction-content h3 { font-size: clamp(1.2rem, 2.6vw, 1.8rem); }
}
@media (max-width: 520px) {
  .gravel-fractions-inner { width: calc(100% - 32px); }
  .gravel-fractions h2 { font-size: clamp(1.7rem, 7vw, 2.1rem); gap: .35em; margin-bottom: 24px; }
  .gravel-fractions-quarry { width: 66%; opacity: .45; }
  .gravel-fractions-grid { gap: 10px; }
  .gravel-fraction-card { padding: 5px; }
  .gravel-fraction-content { padding: 13px 3px 8px; }
  .gravel-fraction-content h3 { font-size: clamp(.98rem, 4vw, 1.25rem); }
  .gravel-fraction-content .button { font-size: .75rem; min-height: 44px; }
}
@media (max-width: 345px) {
  .gravel-fractions-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .gravel-fraction-card { transition: none; }
  .gravel-fraction-card:hover { transform: none; }
}
</style>` : ''}
${body.includes('class="home-services"') ? `<style id="home-services-style">${homeServicesCss}</style>` : ''}
${body.includes('class="home-corporate"') ? `<style id="home-corporate-style">${homeCorporateCss}</style>` : ''}
${body.includes('class="home-services"') ? `<style id="home-heading-font">/* Match the rental catalogue heading font; retain all other typography and layout. */
main .home-hero h1,
main .trust-v2 h2,
main .trust-v2 h3,
main .home-services h2,
main .home-service-card h3,
main .home-corporate h2 {
  font-family: Georgia, 'Liberation Serif', 'Times New Roman', serif;
}
</style>` : ''}
${assets.map((name) => `<link rel="stylesheet" href="${asset(name + '.css')}${name === 'rental' ? '?v=rental-cards-v3' : ''}"><script src="${asset(name + '.js')}${name === 'rental' ? '?v=catalog-return-v1' : ''}" defer></script>`).join('')}
<style id="footer-emerald-style">${footerEmeraldCss}</style>
</head><body>${header}<main id="main">${body}</main>${footer}${overlays}</body></html>`;
  return { path, asset, link, button, picture, contacts, form, cta, cards, layout };
}
