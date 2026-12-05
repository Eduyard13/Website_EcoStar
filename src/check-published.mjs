import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout } from 'node:timers/promises';

const base = new URL('https://eduyard13.github.io/Website_EcoStar/');
const dist = fileURLToPath(new URL('../dist/', import.meta.url));

const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name !== '.nojekyll')
  .map((entry) => join(entry.parentPath, entry.name))
  .sort();

async function verify(file) {
  const relativePath = relative(dist, file).split(sep).map(encodeURIComponent).join('/');
  const route = relativePath.replace(/(^|\/)index\.html$/, '$1');
  const url = new URL(route, base);
  const expected = await readFile(file);
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' });
  } catch (error) {
    throw new Error(`Request failed at ${url.href}`, { cause: error.cause ?? error });
  }
  assert.equal(response.status, 200, url.href);
  assert(Buffer.from(await response.arrayBuffer()).equals(expected), `Published content differs at ${url.href}`);
}

async function checkPublishedSite() {
  for (let attempt = 1; ; attempt += 1) {
    try {
      await verify(join(dist, 'index.html'));
      break;
    } catch (error) {
      if (attempt === 5) throw error;
      console.log(`Waiting for Pages (attempt ${attempt}): ${error.message}`);
      await setTimeout(10000);
    }
  }

  for (const file of files) await verify(file);
  console.log(`Verified ${files.length} published HTML pages and assets at ${base.href}`);
}

try {
  await checkPublishedSite();
} catch (error) {
  const message = [error.message, error.cause?.message].filter(Boolean).join(' — ');
  console.error('::error::' + message.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A'));
  process.exitCode = 1;
}
