// Keep the GitHub Pages language directories in sync with the main landing page.
// Run with: node scripts/sync-language-pages.mjs
import { readFile, mkdir, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const html = await readFile(new URL('index.html', root), 'utf8');
for (const lang of ['en', 'es', 'pt', 'pl']) {
  await mkdir(new URL(lang + '/', root), {recursive: true});
  await writeFile(new URL(lang + '/index.html', root), html, 'utf8');
}
