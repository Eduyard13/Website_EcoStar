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
  const headerNav = menu.map(([route, label]) => {
    if (route) return `<a class="primary-nav-item" href="${path(route)}" ${route === active ? 'aria-current="page"' : ''}>${label}</a>`;
    return `<details class="services-disclosure">
      <summary class="primary-nav-item" aria-controls="services-submenu"${active === '' ? ' aria-current="location"' : ''}>${label}</summary>
      <ul class="services-submenu" id="services-submenu">
        <li>${link('waste/', 'Сдать отходы')}</li>
        <li>${link('gravel/', 'Купить щебень')}</li>
        <li>${link('equipment/', 'Арендовать технику')}</li>
      </ul>
    </details>`;
  }).join('');
  const header = `<a class="skip" href="#main">К содержанию</a><header class="site-header"><div class="wrap header-inner">
    ${logo}<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" hidden>Меню</button>
    <nav id="primary-nav" aria-label="Главное меню">${headerNav}</nav>
    <div class="header-actions"><a class="header-phone" href="tel:${business.phones[0][2]}">${business.phones[0][1]}</a>${button(contactRoute)}</div>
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
<link rel="stylesheet" href="${asset('site.css')}?v=services-dropdown"><script src="${asset('site.js')}?v=services-dropdown" defer></script>
${body.includes('class="trust-v2"') ? `<style id="home-trust-style">${homeTrustCss}</style>` : ''}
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
${assets.map((name) => `<link rel="stylesheet" href="${asset(name + '.css')}${name === 'rental' ? '?v=rental-cards-v3' : ''}"><script src="${asset(name + '.js')}" defer></script>`).join('')}
<style id="footer-emerald-style">${footerEmeraldCss}</style>
</head><body>${header}<main id="main">${body}</main>${footer}${overlays}</body></html>`;
  return { path, asset, link, button, picture, contacts, form, cta, cards, layout };
}
