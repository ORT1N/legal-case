import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('public learning pages load the client-side site search', () => {
  const pages = ['academy-preview.html', 'cases.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-code.html', 'methodology.html', 'project.html', 'team.html'];
  for (const page of pages) assert.match(read(page), /site-search\.js\?v=1/, `${page} must load site search`);
  assert.match(read('global-design.css'), /\.lc-search-dialog/);
  assert.match(read('global-design.css'), /\.lc-search-trigger/);
});

test('site search is local, keyboard accessible, translated, and covers public destinations', () => {
  const search = read('site-search.js');
  for (const lang of ['kk', 'ru', 'en']) assert.match(search, new RegExp(`\\b${lang}: \\{`));
  for (const path of ['cases.html', 'academy-preview.html', 'legal-code.html', 'goals.html', 'methodology.html', 'faq.html', 'team.html', 'cloud-auth.html']) {
    assert.ok(search.includes(path), `${path} must be discoverable`);
  }
  assert.match(search, /Control\+K Meta\+K/);
  assert.match(search, /aria-live/);
  assert.match(search, /showModal\(\)/);
  assert.match(search, /event\.key\.toLowerCase\(\) === 'k'/);
  assert.match(search, /event\.key === 'Escape'/);
  assert.match(search, /stopImmediatePropagation\(\)/);
  assert.match(search, /if \(!nav\) return/);
  assert.doesNotMatch(search, /fetch\(|XMLHttpRequest|\.innerHTML/);
});
