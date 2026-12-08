import assert from 'node:assert/strict';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { components } from './components.mjs';
import { equipmentApplicationIcons } from './equipment-application-icons.mjs';
import { catalog } from './rental.mjs';
import { legal } from './legal.mjs';
import * as pages from './pages.mjs';

const equipment = JSON.parse(await readFile(new URL('./equipment.json', import.meta.url), 'utf8'));
const rentalRecords = JSON.parse(await readFile(new URL('./equipment-rental.json', import.meta.url), 'utf8'));
const rentalBySlug = new Map(rentalRecords.map((record) => [record.slug, record]));
assert.equal(rentalBySlug.size, rentalRecords.length, 'Повторяющийся slug в данных аренды');
assert.deepEqual([...rentalBySlug.keys()].sort(), equipment.map((machine) => machine.slug).sort(), 'Набор тарифов не соответствует моделям');
for (const { slug, hourRub, shiftRub, applications } of rentalRecords) {
  assert(Number.isSafeInteger(hourRub) && hourRub > 0 && shiftRub === hourRub * 8, 'Некорректный тариф: ' + slug);
  assert(Array.isArray(applications) && applications.length === 4, 'Нужны четыре назначения: ' + slug);
  assert.equal(new Set(applications.map(([label]) => label)).size, 4, 'Повторяющиеся назначения: ' + slug);
  for (const [label, icon] of applications) {
    assert(typeof label === 'string' && label.trim() && Object.hasOwn(equipmentApplicationIcons, icon), 'Некорректное назначение: ' + slug);
  }
}
const output = new URL('../dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await cp(new URL('../public/', import.meta.url), output, { recursive: true });
await writeFile(new URL('.nojekyll', output), '');

const routes = [
  ['', '', 'От стройплощадки к новому ресурсу', pages.home],
  ['waste/', '', 'Приём и вывоз отходов и грунта', pages.waste],
  ['gravel/', '', 'Вторичный щебень самовывозом', pages.gravel],
  ['equipment/', '', 'Аренда спецтехники', (c) => catalog(c, equipment), ['rental']],
  ['about/', 'about/', 'О компании', pages.about],
  ['documents/', 'documents/', 'Документы', pages.documentPage],
  ['contacts/', 'contacts/', 'Контакты', pages.contactsPage],
  ...equipment.map((m) => ['equipment/' + m.slug + '/', '', m.model, (c) => pages.model(c, m, rentalBySlug.get(m.slug))]),
  ...Object.entries(legal).map(([route, [title, body]]) =>
    [route, null, title, () => `<article class="wrap prose"><h1>${title}</h1>${body}</article>`]),
];
for (const [route, active, title, render, assets] of routes) {
  const base = '../'.repeat(route.split('/').filter(Boolean).length) || './';
  const c = components(base, active);
  const target = new URL(join(route, 'index.html'), output);
  await mkdir(dirname(target.pathname), { recursive: true });
  await writeFile(target, c.layout(title, render(c), assets));
}
// GitHub Pages can render this document at any missing URL under the project.
const notFound = components('/Website_EcoStar/', null);
const notFoundBody = `<section class="wrap page-heading">
  <h1>Страница не найдена</h1>
  <p>${notFound.link('', 'Перейти на главную ЭкоСтар')}</p>
</section>`;
await writeFile(new URL('404.html', output), notFound.layout('Страница не найдена', notFoundBody));
console.log(`Собрано страниц: ${routes.length} + 404`);
