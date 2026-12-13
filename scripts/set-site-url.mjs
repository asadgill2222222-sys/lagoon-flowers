import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const input = process.argv[2];
if (process.argv.length !== 3 || !/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(input)) {
  throw new Error('Usage: node scripts/set-site-url.mjs https://real-domain');
}
const next = new URL(input).origin;
const homePath = path.join(root, 'index.html');
const home = await readFile(homePath, 'utf8');
const previous = new URL(home.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;

const files = ['sitemap.xml', 'robots.txt', 'README.md'];
const privateDirs = new Set(['qa', 'scripts', 'node_modules', 'screenshots', 'lighthouse']);
async function collectPages(directory) {
  for (const entry of await readdir(path.join(root, directory), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || privateDirs.has(entry.name)) continue;
    const name = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectPages(name);
    } else if (entry.isFile() && name.endsWith('.html') && name !== 'index.html') {
      files.push(name);
    }
  }
}
await collectPages('');
for (const name of files) {
  const file = path.join(root, name);
  const original = await readFile(file, 'utf8');
  const updated = name === 'README.md'
    ? original.replaceAll('`' + previous + '`', '`' + next + '`').replaceAll(previous + '/', next + '/')
    : original.replaceAll(previous + '/', next + '/');
  if (updated !== original) await writeFile(file, updated);
}
// Write the source of the current origin last so an interrupted run can be retried.
if (previous !== next) await writeFile(homePath, home.replaceAll(previous + '/', next + '/'));
console.log('Site origin: ' + next);
