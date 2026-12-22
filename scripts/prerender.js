import { readFile, writeFile } from 'node:fs/promises';

import { render } from '../node_modules/.prerender/prerender.js';

const PLACEHOLDER = '<!--app-->';
const page = new URL('../dist/index.html', import.meta.url);
const html = await readFile(page, 'utf8');

if (!html.includes(PLACEHOLDER)) throw new Error(`Missing ${PLACEHOLDER} in dist/index.html`);

await writeFile(
  page,
  html.replace(PLACEHOLDER, () => render()),
);
