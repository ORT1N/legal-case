import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('header navigation routes resolve to their own icons, including language query strings', () => {
  const context = { window: {}, URL };
  vm.runInNewContext(read('legal-icons.js'), context);
  const iconFor = context.window.LEGAL_CASE_ICONS.navigationIconForHref;

  assert.equal(iconFor('index.html?lang=ru', 'https://ort1n.github.io/legal-case/academy-preview.html'), 'home');
  assert.equal(iconFor('university.html?lang=en', 'https://ort1n.github.io/legal-case/academy-preview.html'), 'university');
  assert.equal(iconFor('academy-preview.html', 'https://ort1n.github.io/legal-case/'), 'academy');
  assert.equal(iconFor('legal-code.html', 'https://ort1n.github.io/legal-case/'), 'book');
  assert.equal(iconFor('unknown-page.html', 'https://ort1n.github.io/legal-case/'), null);
});

test('header icons are added only for recognized routes', () => {
  const visual = read('visual.js');
  assert.match(visual, /navigationIconForHref\(a\.href,location\.href\)/);
  assert.match(visual, /if\(icon\)a\.prepend\(svg\(icon,'lc-nav-icon'\)\)/);
  assert.doesNotMatch(visual, /keys\[a\.getAttribute\('href'\)\]/);
});

test('Academy locale updates preserve the shared navigation SVG instead of replacing the link contents', () => {
  const academy = read('academy-preview-v1.5.3.mjs');
  const page = read('academy-preview.html');
  const worker = read('sw.js');

  assert.match(academy, /function setUiLabel\(el,value\)\{const icon=el\.querySelector\('svg\.lc-nav-icon'\);if\(icon\)el\.replaceChildren\(icon,document\.createTextNode\(value\)\);else el\.textContent=value\}/);
  assert.match(academy, /document\.querySelectorAll\('\[data-ui\]'\)\.forEach\(el=>setUiLabel\(el,t\(el\.dataset\.ui\)\)\)/);
  assert.match(page, /academy-preview-v1\.5\.3\.mjs\?v=v1\.5\.4/);
  assert.match(worker, /legal-case-learning-shell-v179/);
  assert.match(worker, /academy-preview-v1\.5\.3\.mjs\?v=v1\.5\.4/);
});
