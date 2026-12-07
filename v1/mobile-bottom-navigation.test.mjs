import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('all public pages load the four-route localized mobile navigation', () => {
  const pages = [
    'index.html', 'en.html', 'goals.html', 'methodology.html', 'cases.html', 'faq.html',
    'team.html', 'project.html', 'legal-code.html', 'academy-preview.html', 'cloud-auth.html',
    'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html'
  ];
  for (const pageName of pages) assert.match(read(pageName), /mobile-navigation\.js\?v=2/, pageName);
  assert.doesNotMatch(read('admin.html'), /mobile-navigation\.js/);

  const nav = read('mobile-navigation.js');
  for (const route of ['index.html', 'cases.html', 'academy-preview.html', 'legal-code.html']) assert.ok(nav.includes(`'${route}'`));
  for (const label of ['Негізгі навигация', 'Основная навигация', 'Main navigation', 'Құқық', 'Право', 'Legal']) assert.ok(nav.includes(label));
  assert.match(nav, /setAttribute\('aria-current', 'page'\)/);
  assert.match(nav, /localStorage\.setItem\('lc_lang', locale\)/);
  assert.match(nav, /lc_academy_lang_v1/);
});

test('mobile navigation respects tablet widths, touch targets, and device safe areas', () => {
  const css = read('visual.css');
  assert.match(css, /\.lc-mobile-nav\{display:none/);
  assert.match(css, /@media\(max-width:1000px\)[\s\S]*\.lc-mobile-nav\{display:grid/);
  assert.match(css, /min-height:48px/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /has-mobile-bottom-nav\{padding-bottom:calc\(70px \+ env\(safe-area-inset-bottom\)\)\}/);
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v139/);
  assert.ok(worker.includes('./mobile-navigation.js?v=2'));
});
