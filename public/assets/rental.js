const rental = document.querySelector('.rental');
const machines = [...rental.querySelectorAll('[data-machine]')];
const typeButtons = [...rental.querySelectorAll('[data-rental-type]')];
const taskButtons = [...rental.querySelectorAll('[data-rental-task]')];
const resultStatus = rental.querySelector('#rental-results-status');
const empty = rental.querySelector('.rental-empty');
const emptyMessage = empty.querySelector('span');

function applyFilters() {
  const type = typeButtons.find((button) => button.ariaPressed === 'true').dataset.rentalType;
  const task = taskButtons.find((button) => button.ariaPressed === 'true').dataset.rentalTask;
  let visible = 0;
  for (const machine of machines) {
    const matchesType = type === 'all' || machine.dataset.type === type;
    const matchesTask = task === 'all' || machine.dataset.tasks.split(' ').includes(task);
    machine.hidden = !(matchesType && matchesTask);
    if (!machine.hidden) visible += 1;
  }
  empty.hidden = visible > 0;
  emptyMessage.textContent = ['recycling', 'demolition'].includes(task)
    ? 'Назначение техники для этой задачи уточняется. Оставьте запрос на подбор.'
    : 'В этой категории нет техники для выбранной задачи.';
  resultStatus.textContent = visible ? 'Моделей в каталоге: ' + visible : emptyMessage.textContent;
}

function press(buttons, active) {
  for (const button of buttons) button.ariaPressed = String(button === active);
}
for (const buttons of [typeButtons, taskButtons]) {
  for (const button of buttons) {
    button.addEventListener('click', () => {
      press(buttons, button);
      applyFilters();
    });
  }
}
rental.querySelector('[data-rental-reset]').addEventListener('click', () => {
  press(typeButtons, typeButtons[0]);
  press(taskButtons, taskButtons.at(-1));
  applyFilters();
  typeButtons[0].focus();
});

const { rows, specs } = JSON.parse(rental.querySelector('#rental-specs').textContent);
const bySlug = new Map(specs.map((model) => [model.slug, model]));
const choices = [...rental.querySelectorAll('[data-compare]')];
const chosen = new Set();
const openCompare = rental.querySelector('#rental-compare-open');
const comparison = rental.querySelector('#rental-comparison');
const compareClose = comparison.querySelector('button');
const tableRegion = comparison.querySelector('.rental-table-scroll');
const compareStatus = rental.querySelector('#rental-compare-status');
const compareCount = rental.querySelector('[data-compare-count]');
const clearButtons = [...rental.querySelectorAll('[data-compare-clear]')];

function cell(row, tag, content, scope) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (scope) node.scope = scope;
  row.append(node);
  return node;
}

function renderTable() {
  const models = [...chosen].map((slug) => bySlug.get(slug));
  const table = document.createElement('table');
  const heading = table.createTHead().insertRow();
  cell(heading, 'th', 'Параметр', 'col');
  for (const model of models) {
    const column = cell(heading, 'th', model.name, 'col');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'text-button rental-remove';
    remove.textContent = 'Убрать';
    remove.setAttribute('aria-label', 'Убрать ' + model.name + ' из сравнения');
    remove.addEventListener('click', () => {
      chosen.delete(model.slug);
      syncComparison();
      (tableRegion.querySelector('.rental-remove') ?? compareClose).focus();
    });
    column.append(remove);
  }
  const body = table.createTBody();
  rows.forEach((title, index) => {
    if (models.every((model) => model.values[index] === 'Уточнить')) return;
    const row = body.insertRow();
    cell(row, 'th', title, 'row');
    for (const model of models) cell(row, 'td', model.values[index]);
  });
  tableRegion.replaceChildren(table);
}

function syncComparison() {
  for (const choice of choices) {
    choice.checked = chosen.has(choice.value);
    choice.disabled = chosen.size === 3 && !choice.checked;
  }
  compareCount.textContent = chosen.size;
  openCompare.disabled = chosen.size < 2;
  for (const clear of clearButtons) clear.hidden = chosen.size === 0;
  compareStatus.textContent = chosen.size === 3
    ? 'Выбрано 3 из 3. Снимите выбор с одной модели, чтобы добавить другую.'
    : 'Выбрано моделей: ' + chosen.size + ' из 3. Для сравнения нужны хотя бы две модели.';

  if (comparison.open) {
    tableRegion.hidden = chosen.size === 0;
    comparison.querySelector('.rental-comparison-empty').hidden = chosen.size !== 0;
    comparison.querySelector('.rental-compare-hint').hidden = chosen.size === 0;
    renderTable();
  }
}

for (const choice of choices) {
  choice.closest('label').hidden = false;
  choice.addEventListener('change', () => {
    if (choice.checked) chosen.add(choice.value);
    else chosen.delete(choice.value);
    syncComparison();
  });
}

openCompare.addEventListener('click', () => {
  comparison.showModal();
  syncComparison();
});
comparison.addEventListener('close', () => {
  if (openCompare.disabled) {
    (choices.find((choice) => !choice.closest('[data-machine]').hidden) ??
      typeButtons.find((button) => button.ariaPressed === 'true')).focus();
  }
});
for (const clear of clearButtons) {
  clear.addEventListener('click', () => {
    chosen.clear();
    syncComparison();
    if (comparison.open) compareClose.focus();
    else (choices.find((choice) => !choice.closest('[data-machine]').hidden) ?? typeButtons[0]).focus();
  });
}

const request = rental.querySelector('#rental-request');
const requestForm = request.querySelector('.request-form');
const message = requestForm.elements.message;
const summary = request.querySelector('#rental-request-summary');
let previousPrompt = '';

function requestRental(model, task = '', period = '') {
  requestForm.elements.model.value = model;
  requestForm.elements.task.value = task;
  requestForm.elements.period.value = period;
  summary.textContent = [model, task, period].filter(Boolean).join(' · ');
  const prompt = task ? 'Прошу уточнить стоимость и условия аренды.' : 'Прошу уточнить наличие и условия аренды.';
  if (!message.value.trim() || message.value === previousPrompt) message.value = prompt;
  previousPrompt = prompt;
  requestForm.querySelector('.consent input').checked = false;
  requestForm.querySelector('.form-status').hidden = true;
  request.showModal();
}

for (const link of rental.querySelectorAll('[data-rental-request]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    requestRental(bySlug.get(link.dataset.rentalRequest).name);
  });
}

const estimate = rental.querySelector('#rental-estimate');
estimate.addEventListener('submit', (event) => {
  event.preventDefault();
  const { model, task, period } = estimate.elements;
  requestRental(bySlug.get(model.value).name, task.selectedOptions[0].textContent, period.value);
});
estimate.hidden = false;
rental.querySelector('.rental-controls').hidden = false;


// Keep catalogue state for a trip to a model and back, scoped to this tab.
const catalogueStateKey = 'ecostar-catalogue-return-v1:' + location.pathname;
function captureCatalogue(machine) {
  return {
    slug: machine.dataset.machine,
    y: window.scrollY,
    width: window.innerWidth,
    offset: machine.getBoundingClientRect().top,
    type: typeButtons.find(button => button.ariaPressed === 'true').dataset.rentalType,
    task: taskButtons.find(button => button.ariaPressed === 'true').dataset.rentalTask,
    compare: [...chosen]
  };
}
function saveCatalogue(machine) {
  const snapshot = captureCatalogue(machine);
  try { sessionStorage.setItem(catalogueStateKey, JSON.stringify(snapshot)); } catch {}
  try { history.replaceState({ ...history.state, ecostarCatalogue: snapshot }, ''); } catch {}
}
for (const machine of machines) {
  machine.querySelector('.rental-card-link').addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    saveCatalogue(machine);
  });
}
function readCatalogue() {
  const url = new URL(location.href);
  const resume = url.searchParams.get('resume');
  let snapshot;
  if (resume) {
    try { snapshot = JSON.parse(sessionStorage.getItem(catalogueStateKey)); } catch {}
    if (snapshot?.slug !== resume) snapshot = undefined;
    url.searchParams.delete('resume');
    try { history.replaceState({ ...history.state, ecostarCatalogue: snapshot ?? null }, '', url); } catch {}
  } else if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
    snapshot = history.state?.ecostarCatalogue;
  }
  return snapshot;
}
const restoredCatalogue = readCatalogue();
if (restoredCatalogue && Number.isFinite(restoredCatalogue.y) && restoredCatalogue.y >= 0) {
  const machine = machines.find(item => item.dataset.machine === restoredCatalogue.slug);
  const type = typeButtons.find(button => button.dataset.rentalType === restoredCatalogue.type);
  const task = taskButtons.find(button => button.dataset.rentalTask === restoredCatalogue.task);
  if (machine && type && task) {
    press(typeButtons, type);
    press(taskButtons, task);
    applyFilters();
    if (Array.isArray(restoredCatalogue.compare)) {
      chosen.clear();
      for (const slug of restoredCatalogue.compare.filter(slug => bySlug.has(slug)).slice(0, 3)) chosen.add(slug);
      syncComparison();
    }
    const restoreScroll = () => {
      const target = Math.abs(innerWidth - restoredCatalogue.width) > 40 && !machine.hidden && Number.isFinite(restoredCatalogue.offset)
        ? window.scrollY + machine.getBoundingClientRect().top - restoredCatalogue.offset
        : restoredCatalogue.y;
      window.scrollTo({ top: Math.max(0, target), behavior: 'instant' });
    };
    // Controls are visible now; photo aspect ratios reserve the image space.
    // Wait two frames for layout before restoring, including history navigation.
    requestAnimationFrame(() => requestAnimationFrame(restoreScroll));
  }
}
