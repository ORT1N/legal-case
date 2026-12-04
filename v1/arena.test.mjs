import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('LEGAL ARENA demo is localized, responsive, and clearly not a real competition service', () => {
  const html = read('arena.html');
  const js = read('arena.js');
  const css = read('arena.css');
  for (const lang of ['kk:', 'ru:', 'en:']) assert.ok(js.includes(lang));
  for (const phrase of ['Реальные участники', 'Real participants', 'нақты қатысушылар']) assert.ok(js.includes(phrase));
  assert.match(html, /id="arenaFormats"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(css, /@media \(max-width: 700px\)/);
  assert.match(css, /min-height: 44px/);
  assert.match(js, /textContent =/);
  assert.doesNotMatch(js, /fetch\s*\(|XMLHttpRequest|\.submit\s*\(/);
  assert.doesNotMatch(js, /localStorage\.setItem\((?!'lc_lang')/);
});

test('LEGAL ARENA is available from search, site navigation preferences, footer, and offline shell', () => {
  assert.match(read('site-search.js'), /paths: \['arena\.html'\]/);
  assert.match(read('navigation-preferences.js'), /\['arena\.html', 'arena'\]/);
  assert.match(read('navigation-preferences-core.mjs'), /'arena'/);
  assert.match(read('site-footer.js'), /\['arena', linkHref\('arena\.html'\)\]/);
  assert.match(read('visual.js'), /arenaLink\.href = `arena\.html\?lang=\$\{language\}`/);
  assert.match(read('visual.js'), /if \(!hasNavPath\('arena\.html'\) && !arenaLink\.isConnected\) nav\.append\(arenaLink\)/);
  const sw = read('sw.js');
  for (const resource of ['arena.html', 'arena.css?v=1', 'arena.js?v=1', 'visual.js?v=design-system-8', 'v117']) assert.ok(sw.includes(resource));
});
