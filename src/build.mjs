import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { components } from './components.mjs';
import { catalog } from './rental.mjs';
import { legal } from './legal.mjs';
import * as pages from './pages.mjs';

const equipment = JSON.parse(await readFile(new URL('./equipment.json', import.meta.url), 'utf8'));
const output = new URL('../dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await cp(new URL('../public/', import.meta.url), output, { recursive: true });
await writeFile(new URL('.nojekyll', output), '');

const routes = [
  ['', '', 'Строительные отходы — в переработку', pages.home],
  ['waste/', '', 'Приём и вывоз отходов и грунта', pages.waste],
  ['gravel/', '', 'Вторичный щебень с доставкой', pages.gravel],
  ['equipment/', '', 'Аренда спецтехники', (c) => catalog(c, equipment), ['rental']],
  ['about/', 'about/', 'О компании', pages.about],
  ['documents/', 'documents/', 'Документы', pages.documentPage],
  ['contacts/', 'contacts/', 'Контакты', pages.contactsPage],
  ...equipment.map((m) => ['equipment/' + m.slug + '/', '', m.model, (c) => pages.model(c, m)]),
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
// GitHub Pages serves the same error file even for deeply nested unknown URLs.
await writeFile(new URL('404.html', output), '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Страница не найдена — ЭкоСтар</title><h1>Страница не найдена</h1><p><a href="/Website_EcoStar/">Перейти на главную ЭкоСтар</a></p></html>');
console.log(`Собрано страниц: ${routes.length} + 404`);
