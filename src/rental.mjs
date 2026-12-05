import { escape } from './components.mjs';
import { machineCategories } from './data.mjs';

const tasks = [
  ['recycling', 'Переработка отходов', 'M2 17l6-9 5 7 3-4 6 6H2z'],
  ['demolition', 'Демонтаж', 'M2 19h8m-7-2 2-4 4 2v3M7 13l6-9 7 5-2 3-5-4-3 6'],
  ['grading', 'Планировка территории', 'M2 18h20M3 15h18M5 11h14l2 4H3zm3-1 4-5 4 5'],
  ['earthworks', 'Земляные работы', 'M2 18 11 6l5 8 2-3 4 7H2z'],
  ['loading', 'Погрузка и перемещение', 'M2 15h20v5H2zm4-5h12v5H6zm4-5h4v5h-4z'],
];

const jobsByModel = {
  'hitachi-zx240-lc3': ['earthworks', 'loading'],
  'hitachi-zx270-3': ['earthworks', 'loading'],
  'jcb-js260lc': ['earthworks', 'loading'],
  'john-deere-850j': ['grading', 'loading'],
  'hitachi-zw140': ['loading'],
  'shantui-l55-b5': ['loading'],
};

const order = ['hitachi-zx240-lc3', 'john-deere-850j', 'hitachi-zw140', 'hitachi-zx270-3', 'jcb-js260lc', 'shantui-l55-b5'];
const comparisonRows = [
  ['Ходовая часть', ['Ходовая часть']],
  ['Эксплуатационная масса', ['Эксплуатационная масса']],
  ['Мощность двигателя', ['Мощность двигателя', 'Мощность двигателя, нетто']],
  ['Объём ковша', ['Объём ковша']],
  ['Объём отвала', ['Объём отвала']],
  ['Высота разгрузки', ['Высота разгрузки']],
  ['Глубина копания', ['Максимальная глубина копания']],
  ['Радиус копания', ['Максимальный радиус копания']],
];

const icon = (path) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const recycle = icon('M8 5l2-3a2 2 0 0 1 4 0l4 7m-5-1 5 1 1-5M20 12l2 4a2 2 0 0 1-2 3h-8m3-4-3 4 3 4M8 19H4a2 2 0 0 1-2-3l4-7m1 5L6 9l-5 1');
const calculator = icon('M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 5h8m-8 5h1m6 0h1m-8 5h1m6 0h1');

function card(c, m, eager) {
  const title = `${m.kind} ${m.model}`;
  const route = 'equipment/' + m.slug + '/';
  const purpose = m.purpose[0].toUpperCase() + m.purpose.slice(1);
  return `<article class="rental-card" data-machine="${m.slug}" data-type="${m.category}" data-tasks="${(jobsByModel[m.slug] ?? []).join(' ')}">
    <a class="rental-photo-link" href="${c.path(route)}">${c.picture(m.slug + '-1', title, 'rental-photo', eager)}</a>
    <div class="rental-card-body"><div class="rental-card-heading">
      <h2>${c.link(route, m.model)}</h2>
      <label class="rental-choice" hidden><input type="checkbox" data-compare value="${m.slug}" aria-label="Сравнить ${escape(m.model)}">Сравнить</label>
    </div><p><strong class="rental-model-kind">${escape(m.kind)}</strong> ${escape(purpose)}</p><div class="rental-card-actions">
      <a class="outline" href="${c.path(route)}" aria-label="Подробнее о ${escape(m.model)}">Подробнее <span aria-hidden="true">→</span></a>
      <a class="button" href="${c.path(route)}#request" data-rental-request="${m.slug}" aria-label="Оставить заявку на ${escape(m.model)}">Оставить заявку</a>
    </div></div>
  </article>`;
}

function estimate(equipment) {
  return `<form class="rental-estimate" id="rental-estimate" hidden>
    <div class="rental-estimate-heading">${calculator}<h2>Предварительный<br> расчёт аренды</h2></div>
    <label>Техника<select name="model" required><option value="">Выберите технику</option>
      ${equipment.map((m) => `<option value="${m.slug}">${escape(m.model)}</option>`).join('')}</select></label>
    <label>Задача<select name="task" required><option value="">Выберите задачу</option>
      ${tasks.map(([id, name]) => `<option value="${id}">${name}</option>`).join('')}
      <option value="other">Другая задача</option></select></label>
    <label>Срок аренды<select name="period" required><option value="">Укажите период</option>
      <option>1 смена</option><option>2–3 смены</option><option>4 и более смен</option><option>Срок уточняется</option></select></label>
    <div class="rental-estimate-action"><button class="button" type="submit">${calculator} Запросить расчёт</button><small>Стоимость уточняется</small></div>
  </form>`;
}

export function catalog(c, equipment) {
  const models = [...equipment].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const specs = models.map((m) => ({
    slug: m.slug, name: m.model,
    values: comparisonRows.map(([, names]) => {
      const match = m.specs.find(([name]) => names.includes(name));
      if (!match || /^(уточнить|для конкретной машины)/i.test(match[1])) return 'Уточнить';
      return match[0].endsWith('нетто') ? match[1] + ' (нетто)' : match[1];
    }),
  }));
  const comparison = JSON.stringify({ rows: comparisonRows.map(([name]) => name), specs }).replaceAll('<', '\\u003c');

  return `<div class="wrap rental">
    <nav class="rental-breadcrumb" aria-label="Хлебные крошки">${c.link('', 'Главная')} <span aria-hidden="true">/</span> <span aria-current="page">Спецтехника в аренду</span></nav>
    <div class="rental-intro"><h1>Аренда спецтехники</h1>
      <p>Спецтехника для земляных работ, планировки площадок, погрузки и перемещения материалов. Условия аренды и подачу согласуем под ваш объект.</p>
      <div class="rental-mark">${recycle}<span>Техника<br> для строительных<br> и рециклинг-проектов</span></div>
    </div>
    <div class="rental-controls" hidden>
      <div class="rental-typebar">
        <div class="rental-types" role="group" aria-label="Тип техники">${[['all', 'Вся техника'], ...machineCategories].map(([id, name]) =>
          `<button type="button" data-rental-type="${id}" aria-pressed="${id === 'all'}">${name}</button>`).join('')}</div>
        <div class="rental-compare-tools"><button type="button" id="rental-compare-open" aria-haspopup="dialog" disabled>Сравнить технику (<span data-compare-count>0</span>)</button>
          <button type="button" class="text-button" data-compare-clear hidden>Очистить</button></div>
      </div>
      <div class="rental-taskbar"><span class="rental-task-label" id="rental-task-label">Подобрать по задаче:</span>
        <div class="rental-tasks" role="group" aria-labelledby="rental-task-label">${tasks.map(([id, name, path]) =>
          `<button type="button" data-rental-task="${id}" aria-pressed="false">${icon(path)}${name}</button>`).join('')}
          <button class="rental-task-reset" type="button" data-rental-task="all" aria-pressed="true">Все задачи</button>
        </div>
      </div>
      <p class="rental-visually-hidden" id="rental-results-status" role="status"></p>
      <p class="rental-visually-hidden" id="rental-compare-status" role="status"></p>
    </div>
    <p class="rental-empty" hidden><span></span> <button class="text-button" type="button" data-rental-reset>Сбросить фильтры</button></p>
    <div class="rental-grid">${models.map((m, index) => card(c, m, index === 0)).join('')}</div>
    ${estimate(models)}
    <p class="rental-note">Измельчитель DH-20 и троммель Dunalex 14.50 — наличие и параметры уточняются.</p>
    <script type="application/json" id="rental-specs">${comparison}</script>
    <dialog class="rental-dialog rental-comparison" id="rental-comparison" aria-labelledby="rental-comparison-title"><div class="rental-dialog-body">
      <div class="rental-dialog-heading"><h2 id="rental-comparison-title">Сравнение техники</h2><form method="dialog"><button class="outline" aria-label="Закрыть сравнение">Закрыть</button></form></div>
      <p>Каталожные характеристики. Параметры конкретной машины и комплектацию уточняйте перед арендой.</p>
      <p class="rental-compare-hint">Прокрутите таблицу, чтобы увидеть все модели.</p>
      <div class="rental-table-scroll" tabindex="0" role="region" aria-label="Таблица характеристик"></div>
      <p class="rental-comparison-empty" hidden>Выбор очищен. Добавьте технику в каталоге.</p>
      <button class="text-button" type="button" data-compare-clear>Очистить выбор</button>
    </div></dialog>
    <dialog class="rental-dialog" id="rental-request" aria-labelledby="rental-request-title"><div class="rental-dialog-body">
      <div class="rental-dialog-heading"><h2 id="rental-request-title">Заявка на аренду</h2><form method="dialog"><button class="outline" aria-label="Закрыть заявку">Закрыть</button></form></div>
      <p id="rental-request-summary"></p>
      ${c.form({ compact: true, fields: '<input type="hidden" name="model"><input type="hidden" name="task"><input type="hidden" name="period">' })}
    </div></dialog>
  </div>`;
}
