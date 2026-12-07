import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Academy cloud panel keeps its heading full width on desktop and mobile', () => {
  const html = read('academy-preview.html');
  const css = read('academy-preview.css');
  assert.match(html, /id="academyCloudTitle"/);
  assert.match(css, /\.academy-cloud-progress\{display:grid;grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css, /\.academy-cloud-progress>div:first-child,\.academy-cloud-progress>\.academy-empty\{grid-column:1\/-1/);
  assert.match(css, /\.academy-cloud-progress>div:first-child h2,\.academy-cloud-progress>div:first-child p\{[^}]*word-break:normal/);
  assert.ok(css.includes('.academy-cloud-progress{grid-template-columns:1fr;padding:15px}'));
});

test('Academy hidden controls stay hidden despite the shared button display rule', () => {
  const html = read('academy-preview.html');
  const css = read('academy-preview.css');
  const script = read('academy-preview.js');
  assert.match(html, /id="nextLesson"[^>]*\bhidden\b/);
  assert.match(css, /\.academy-page \[hidden\]\{display:none!important\}/);
  assert.match(script, /\$\('nextLesson'\)\.hidden=!lessonAnswered/);
});
