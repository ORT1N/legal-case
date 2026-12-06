import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('ADMIN quick search uses Ctrl/Command+K and only activates after permissions load', () => {
  const script = read('admin.js');
  assert.match(script, /function handleAdminQuickSearch\(event\)/);
  assert.match(script, /byId\('dashboardView'\)\.hidden \|\| !activeModules\.length/);
  assert.match(script, /event\.ctrlKey \|\| event\.metaKey/);
  assert.match(script, /event\.key\.toLowerCase\(\) !== 'k'/);
  assert.match(script, /event\.preventDefault\(\);\s*search\.focus\(\{ preventScroll: true \}\);\s*search\.select\(\)/);
  assert.match(script, /document\.addEventListener\('keydown', handleAdminQuickSearch\)/);
  assert.ok(script.includes("event.target !== search && event.target?.closest?.('input, textarea, select, [contenteditable=\"true\"]')"));
});

test('quick-search hint is localized, described by the field, and cache-busted', () => {
  const page = read('admin.html');
  const script = read('admin.js');
  const css = read('admin.css');
  assert.match(page, /aria-describedby="moduleSearchShortcut"/);
  assert.match(page, /id="moduleSearchShortcut" class="module-search-shortcut" data-copy="moduleSearchShortcut"/);
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{[^}]*moduleSearchShortcut:'[^']+'`), `Missing ${locale} quick-search text`);
  }
  assert.match(page, /admin\.js\?[^"']*quick-search=1/);
  assert.match(page, /admin\.css\?[^"']*quick-search=1/);
  assert.match(css, /\.module-search-shortcut \{[^}]*color: var\(--muted\)/);
});
