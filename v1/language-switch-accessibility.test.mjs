import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

test('shared language switch accessible name follows the selected KZ/RU/EN locale', () => {
  const app = read('app.js');
  const start = app.indexOf('function applyTranslations()');
  const end = app.indexOf('\n  function ', start + 1);
  const translator = app.slice(start, end);

  assert.match(app, /language_label: 'Тіл'/);
  assert.match(app, /language_label: 'Язык'/);
  assert.match(app, /language_label: 'Language'/);
  assert.match(translator, /document\.querySelectorAll\('\.lang-switch'\)\.forEach\(\(group\) => group\.setAttribute\('aria-label', t\('language_label'\)\)\)/);
  assert.match(app, /document\.querySelectorAll\('\.lang-btn\[data-lang\]'\)\.forEach\(\(btn\) => \{[\s\S]*?applyTranslations\(\);/);

  for (const page of ['index.html', 'cases.html', 'goals.html', 'faq.html', 'en.html', 'methodology.html', 'legal-code.html', 'project.html', 'team.html']) {
    assert.match(read(page), /app\.js\?v=global-redesign-41-language-labels/);
    assert.match(read(page), /class="lang-switch"/);
  }
  assert.match(read('sw.js'), /app\.js\?v=global-redesign-41-language-labels/);
});
