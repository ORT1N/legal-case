import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const pages = readdirSync(root).filter(name => name.endsWith('.html'));

test('public pages that use the shared redesign do not load the superseded Montserrat stylesheet', () => {
  const redesignedPages = pages
    .map(name => ({ name, html: readFileSync(new URL(`../${name}`, import.meta.url), 'utf8') }))
    .filter(({ html }) => html.includes('global-design.css'));
  assert.ok(redesignedPages.length >= 15, 'Expected the shared design system on all shared-design root pages');
  for (const { name, html } of redesignedPages) {
    assert.doesNotMatch(html, /fonts\.googleapis\.com\/css2\?family=Montserrat/i, `${name} still loads Montserrat`);
  }
  const globalCss = readFileSync(new URL('../global-design.css', import.meta.url), 'utf8');
  assert.match(globalCss, /family=Inter:[^&]+&family=Noto\+Serif/);
  assert.match(globalCss, /--font-body:\s*Inter/);
  assert.match(globalCss, /--font-display:\s*'Noto Serif'/);
});
