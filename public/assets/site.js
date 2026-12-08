const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
const mobile = matchMedia('(max-width: 860px)');
const servicesDisclosure = nav.querySelector('.services-disclosure');
const servicesToggle = servicesDisclosure.querySelector('.services-toggle');
const servicesHomeLink = servicesDisclosure.querySelector('.services-home-link');
const servicesSubmenu = servicesDisclosure.querySelector('.services-submenu');
const hover = matchMedia('(hover: hover)');

function setServices(open) {
  servicesSubmenu.hidden = !open;
  servicesToggle.setAttribute('aria-expanded', String(open));
  servicesToggle.setAttribute('aria-label', open ? 'Закрыть список услуг' : 'Открыть список услуг');
}

servicesToggle.addEventListener('click', () => setServices(servicesSubmenu.hidden));
servicesHomeLink.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    setServices(true);
    servicesSubmenu.querySelector('a').focus();
  }
});
servicesDisclosure.addEventListener('pointerenter', (event) => {
  if (hover.matches && !mobile.matches && event.pointerType === 'mouse') setServices(true);
});
servicesDisclosure.addEventListener('pointerleave', (event) => {
  if (hover.matches && !mobile.matches && event.pointerType === 'mouse' && !servicesSubmenu.contains(document.activeElement)) {
    setServices(false);
  }
});
servicesDisclosure.addEventListener('focusout', (event) => {
  if (!servicesDisclosure.contains(event.relatedTarget)) setServices(false);
});
document.addEventListener('click', (event) => {
  if (!servicesDisclosure.contains(event.target)) setServices(false);
});

function setMenu(open) {
  setServices(false);
  menu.hidden = !mobile.matches;
  nav.hidden = mobile.matches && !open;
  menu.setAttribute('aria-expanded', String(mobile.matches && open));
}
setMenu(false);
mobile.addEventListener('change', () => setMenu(false));
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));

for (const group of document.querySelectorAll('[data-filter-group]')) {
  const controls = group.querySelector('.filters');
  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    for (const option of controls.children) option.setAttribute('aria-pressed', String(option === button));
    let visible = 0;
    for (const card of group.querySelectorAll('[data-category]')) {
      card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter);
      if (!card.hidden) visible += 1;
    }
    group.querySelector('.filter-empty').hidden = visible > 0;
  });
}

for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const thumbs = gallery.querySelector('.gallery-thumbs');
  const main = gallery.querySelector('.gallery-main');
  const options = [...thumbs.querySelectorAll('[data-photo]')];
  const toolbar = gallery.querySelector('[data-gallery-toolbar]');
  const prev = gallery.querySelector('[data-gallery-prev]');
  const next = gallery.querySelector('[data-gallery-next]');
  let current = Math.max(0, options.findIndex(option => option.getAttribute('aria-pressed') === 'true'));
  function show(index) {
    if (index < 0 || index >= options.length) return;
    current = index;
    const photo = options[index].querySelector('img');
    main.src = photo.src;
    main.alt = photo.alt;
    for (const [i, option] of options.entries()) option.setAttribute('aria-pressed', String(i === current));
    if (prev) prev.disabled = current === 0;
    if (next) next.disabled = current === options.length - 1;
  }
  thumbs.hidden = false;
  if (toolbar) toolbar.hidden = false;
  thumbs.addEventListener('click', event => {
    const button = event.target.closest('[data-photo]');
    if (button) show(options.indexOf(button));
  });
  prev?.addEventListener('click', () => show(current - 1));
  next?.addEventListener('click', () => show(current + 1));
  if (toolbar) gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
      options[current].focus();
    }
  });
  if (toolbar) show(current);
}

for (const link of document.querySelectorAll('[data-fraction]')) {
  link.addEventListener('click', () => {
    document.querySelector('select[name="fraction"]').value = link.dataset.fraction;
  });
}

const labels = {
  name: 'Имя', phone: 'Телефон', email: 'Электронная почта', message: 'Вопрос',
  topic: 'Направление', waste: 'Вид отходов', volume: 'Объём', address: 'Адрес',
  transport: 'Нужен ли вывоз', fkko: 'Код ФККО', fraction: 'Фракция',
  date: 'Желаемые сроки', task: 'Задача', period: 'Срок аренды', model: 'Модель', shifts: 'Количество смен',
};
for (const form of document.querySelectorAll('.request-form')) {
  form.querySelector('button').disabled = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (form.dataset.endpoint) {
      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      status.hidden = false;
      status.textContent = 'Отправляем заявку…';
      try {
        const response = await fetch(form.dataset.endpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({fields: Object.fromEntries(new FormData(form)), page: location.pathname, consent: form.querySelector('.consent input').checked})
        });
        if (!response.ok || (await response.json()).ok !== true) throw new Error('Request not accepted');
        status.textContent = 'Заявка принята. Спасибо за обращение!';
      } catch {
        status.textContent = 'Не удалось отправить заявку. Повторите попытку или позвоните менеджеру.';
      } finally {
        submit.disabled = false;
      }
      return;
    }
    const lines = [...new FormData(form)].filter(([, value]) => value.trim()).map(([key, value]) => (key === 'message' && form.dataset.messageLabel === 'Описание' ? 'Описание' : labels[key]) + ': ' + value.trim());
    const href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent('Заявка для ЭкоСтар') +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    status.textContent = 'Для завершения отправки подтвердите письмо в почтовом приложении. При необходимости позвоните менеджеру.';
    status.hidden = false;
    location.href = href;
  });
}

const key = 'ecostar-cookie-choice-v1';
const banner = document.querySelector('.cookie-banner');
const settings = document.querySelector('#cookie-settings');
const optional = document.querySelector('#optional-cookies');
const widget = document.querySelector('.widget');
const panel = document.querySelector('#contact-panel');
const toggle = document.querySelector('.widget-toggle');
let choice;
try { choice = localStorage.getItem(key); } catch { choice = null; }
banner.hidden = choice === 'necessary' || choice === 'all';
widget.hidden = false;

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--cookie-space', banner.hidden ? '0px' : banner.offsetHeight + 'px');
}).observe(banner);

function setWidget(open) {
  panel.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Закрыть панель связи' : 'Открыть панель связи');
  if (open) panel.querySelector('a').focus();
  else toggle.focus();
}
toggle.addEventListener('click', () => setWidget(panel.hidden));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || settings.open || document.querySelector('#phone-copy-dialog')?.open) return;
  if (!servicesSubmenu.hidden) {
    setServices(false);
    if (mobile.matches || !hover.matches) servicesToggle.focus();
    else servicesHomeLink.focus();
  } else if (!panel.hidden) setWidget(false);
  else if (!nav.hidden && mobile.matches) {
    setMenu(false);
    menu.focus();
  }
});

for (const trigger of document.querySelectorAll('.cookie-open')) {
  trigger.hidden = false;
  trigger.addEventListener('click', () => {
    optional.checked = choice === 'all';
    settings.showModal();
  });
}
for (const button of document.querySelectorAll('[data-choice]')) {
  button.addEventListener('click', () => {
    choice = button.dataset.choice === 'save' ? (optional.checked ? 'all' : 'necessary') : button.dataset.choice;
    try { localStorage.setItem(key, choice); } catch { /* The choice applies to this page. */ }
    if (settings.open) settings.close();
    banner.hidden = true;
  });
}

for (const map of document.querySelectorAll('[data-map]')) {
  map.querySelector('button').addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = 'Яндекс Карта площадки';
    frame.src = map.dataset.map;
    const link = document.createElement('a');
    link.href = frame.src;
    link.textContent = 'Открыть карту';
    map.replaceChildren(frame, link);
  });
}


// Keep native telephone dialing on smartphones; avoid desktop external protocol handlers.
const phoneDialog = document.querySelector('#phone-copy-dialog');
const phoneNumber = document.querySelector('#phone-copy-number');
const phoneCopyButton = document.querySelector('#phone-copy-button');
const phoneCopyStatus = document.querySelector('#phone-copy-status');
let phoneDialogTrigger = null;
let phoneDialogGeneration = 0;
function isPhoneDevice() {
  return navigator.userAgentData?.mobile === true ||
    /iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|Opera Mini/i.test(navigator.userAgent);
}
function formatPhoneNumber(number) {
  return number.replace(/^(\+7)(\d{3})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3-$4-$5');
}
if (phoneDialog && typeof phoneDialog.showModal === 'function') {
  document.addEventListener('click', event => {
    const trigger = event.target.closest('a[href^="tel:"]');
    if (!trigger || event.defaultPrevented || isPhoneDevice()) return;
    event.preventDefault();
    phoneDialogGeneration++;
    phoneDialogTrigger = trigger;
    phoneNumber.value = formatPhoneNumber(trigger.getAttribute('href').slice(4).trim());
    phoneCopyStatus.textContent = '';
    if (!phoneDialog.open) phoneDialog.showModal();
  });
  phoneCopyButton.addEventListener('click', async () => {
    const generation = phoneDialogGeneration;
    const value = phoneNumber.value;
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch { /* Older browsers or denied clipboard access: try manual selection. */ }
    if (!phoneDialog.open || generation !== phoneDialogGeneration) return;
    if (!copied) {
      phoneNumber.focus();
      phoneNumber.select();
      try { copied = document.execCommand('copy'); } catch { /* Manual copying remains available. */ }
    }
    phoneCopyStatus.textContent = copied ? 'Номер скопирован' : 'Номер выделен. Нажмите Ctrl+C или ⌘C, чтобы скопировать.';
  });
  phoneDialog.addEventListener('close', () => {
    phoneDialogGeneration++;
    if (phoneDialogTrigger?.isConnected) phoneDialogTrigger.focus({preventScroll:true});
    phoneDialogTrigger = null;
    phoneCopyStatus.textContent = '';
  });
  phoneDialog.addEventListener('click', event => {
    if (event.target !== phoneDialog) return;
    const bounds = phoneDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) phoneDialog.close();
  });
}
