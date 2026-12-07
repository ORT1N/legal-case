import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('both homepages expose one customizable, localized continue-learning card', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /data-home-block="quick-actions"[\s\S]*id="homeContinueLink"/);
    assert.match(html, /id="homeContinueTitle"/);
    assert.match(html, /id="homeContinueDescription"/);
    const accountSummary = html.match(/<section id="edPersonalHome"[\s\S]*?<\/section>/)?.[0] || '';
    assert.doesNotMatch(accountSummary, /href="cases\.html"/);
  }

  const layout = read('home-layout-core.mjs');
  assert.match(layout, /'quick-actions', 'favorites', 'recommendations', 'case-day', 'question-day'/);
  const controller = read('home-layout-controls.mjs');
  assert.match(controller, /continue: 'Оқуды жалғастыру'/);
  assert.match(controller, /continue: 'Продолжить обучение'/);
  assert.match(controller, /continue: 'Continue learning'/);
});

test('last case is remembered per tab only and direct resume accepts published cases', () => {
  const app = read('app.js');
  const home = read('ed-home.js');
  assert.match(app, /current\.status === 'published'[\s\S]{0,180}sessionStorage\.setItem\('lc_last_opened_case_v1', current\.id\)/);
  assert.match(home, /sessionStorage\.getItem\('lc_last_opened_case_v1'\)/);
  assert.match(home, /publishedCases\.find\(\(item\) => item\.id === lastCaseId\)/);
  assert.match(home, /cases\.html\?view=trainer&case=\$\{encodeURIComponent\(lastCase\.id\)\}/);
  assert.match(app, /params\.get\('case'\)/);
  assert.doesNotMatch(home, /localStorage\.setItem|supabase|iin|email/i);
  assert.match(read('cases.html'), /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
});

test('case-of-the-day receives the source cases without duplicating or rewriting the catalog', () => {
  const cases = read('cases.js');
  const home = read('ed-home.js');
  assert.match(cases, /const publicExports = \{\s*INITIAL_CASES/);
  assert.match(cases, /hasOwnProperty\.call\(window, name\)/);
  assert.match(home, /window\.INITIAL_CASES\.filter\(\(item\) => item\.status === 'published'\)/);
  assert.match(home, /options\.forEach\(\(option, index\) =>/);
  assert.match(home, /window\.getLegalCaseEnglishTranslation\?\.\(caseOfTheDay\)/);
  assert.match(read('index.html'), /cases\.js\?v=5\.2\.4/);
});

test('continue card is responsive, keyboard visible, and uses all three languages', () => {
  const css = read('ed-home.css');
  const home = read('ed-home.js');
  assert.match(css, /\.ed-continue:focus-visible\s*\{\s*outline:\s*3px solid var\(--focus-ring\)/);
  assert.match(css, /\.ed-continue\s*\{\s*display:\s*grid;\s*gap:\s*8px/);
  assert.match(home, /'Последний открытый кейс'/);
  assert.match(home, /'Соңғы ашылған кейс'/);
  assert.match(home, /'Your recent practice'/);
  assert.match(read('sw.js'), /legal-case-learning-shell-v163/);
  assert.match(read('sw.js'), /home-layout-controls\.mjs\?v=12/);
});
