import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';

const base = new URL(process.env.PUBLISHED_URL);
assert.equal(base.protocol, 'https:');
assert.equal(base.hostname.toLowerCase(), 'eduyard13.github.io');
assert.equal(base.pathname, '/Website_EcoStar/');
const dist = new URL('../dist/', import.meta.url);

const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name !== '.nojekyll')
  .map((entry) => new URL(entry.name, new URL(entry.parentPath + '/', 'file:')))
  .sort((a, b) => a.href.localeCompare(b.href));

async function verify(file) {
  const relative = file.href.slice(dist.href.length);
  const route = relative.replace(/(^|\/)index\.html$/, '$1');
  const url = new URL(route, base);
  const expected = await readFile(file);
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' });
  assert.equal(response.status, 200, url.href);
  assert(Buffer.from(await response.arrayBuffer()).equals(expected), `Published content differs at ${url.href}`);
}

for (let attempt = 1; ; attempt += 1) {
  try {
    await verify(new URL('index.html', dist));
    break;
  } catch (error) {
    if (attempt === 5) throw error;
    console.log(`Waiting for Pages (attempt ${attempt}): ${error.message}`);
    await setTimeout(10000);
  }
}

for (const file of files) await verify(file);
console.log(`Verified ${files.length} published HTML pages and assets at ${base.href}`);
