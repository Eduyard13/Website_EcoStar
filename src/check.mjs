import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const origin = 'https://example.test';
const prefix = '/Website_EcoStar/';
const pages = new Map();

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) await collect(file);
    else if (file.endsWith('.html')) {
      const route = prefix + file.slice(root.length).replace(/index\.html$/, '');
      const html = await readFile(file, 'utf8');
      pages.set(route, html);
    }
  }
}

await collect(root);
assert(pages.has(prefix), 'Нет главной страницы');
const homepage = pages.get(prefix);
assert.match(homepage, /<style id="home-trust-style">[\s\S]*?\.trust-v2-grid[\s\S]*?<\/style>/, 'Нет встроенных стилей преимуществ');
assert.match(homepage, /Почему ЭКОСТАР выбирают <span>в Москве и Московской области<\/span>/);
assert.equal((homepage.match(/class="trust-v2-card"/g) || []).length, 4);
assert.equal((homepage.match(/class="trust-v2-icon" aria-hidden="true"><svg width="48" height="48"/g) || []).length, 4);
for (const [route, html] of pages) if (route !== prefix) assert(!html.includes('id="home-trust-style"'), 'Стили преимуществ попали на другую страницу');

assert(pages.has(prefix + '404.html'), 'Нет страницы 404');
assert.equal([...pages.keys()].filter((route) => /^\/Website_EcoStar\/equipment\/[^/]+\/$/.test(route)).length, 6);
let checked = 0;
for (const [route, html] of pages) {
  assert.match(html, /<h1(?:\s|>)/, route);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), origin + route);
    if (url.origin !== origin) continue;
    assert(url.pathname.startsWith(prefix), `Путь выходит за пределы сайта: ${route} → ${url}`);
    const target = resolve(root, decodeURIComponent(url.pathname.slice(prefix.length)));
    assert(target === root.slice(0, -1) || target.startsWith(root.slice(0, -1) + sep));
    const file = url.pathname.endsWith('/') ? resolve(target, 'index.html') : target;
    assert((await stat(file)).isFile(), `Нет файла: ${route} → ${url}`);
    if (url.hash) assert(pages.get(url.pathname)?.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Нет якоря: ${url}`);
    checked += 1;
  }
}
console.log(`Проверено страниц: ${pages.size}, ссылок и ресурсов: ${checked}`);
