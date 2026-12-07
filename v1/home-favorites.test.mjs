import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('Kazakh/Russian and English homepages expose a saved-cases block', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /id="homeFavorites" data-home-block="favorites"/);
    assert.match(html, /id="homeFavoriteItems"/);
    assert.match(html, /id="homeFavoritesEmpty"/);
    assert.match(html, /cases\.html\?status=bookmarked/);
  }
  const controls = read('home-layout-controls.mjs');
  assert.match(controls, /favorites: 'Таңдаулы кейстер'/);
  assert.match(controls, /favorites: 'Избранные кейсы'/);
  assert.match(controls, /favorites: 'Saved cases'/);
});

test('homepage favorites are limited to unique published cases and rendered as safe text links', () => {
  const app = read('app.js');
  const render = app.match(/function renderHomeFavorites\(\) \{[\s\S]*?\n  \}/)?.[0] || '';
  assert.ok(render);
  assert.match(render, /item\.status === 'published'/);
  assert.match(render, /\^\[a-zA-Z0-9_-\]\{1,80\}\$/);
  assert.match(render, /all\.indexOf\(id\) === index/);
  assert.match(render, /slice\(-3\)/);
  assert.match(render, /link\.textContent =/);
  assert.match(render, /encodeURIComponent\(item\.id\)/);
  assert.match(render, /L\(\s*'Избранное хранится в этом браузере\.'\s*,\s*'Таңдаулы кейстер осы браузерде сақталады\.'/);
  assert.match(app, /function renderPersonalHome\(\) \{\s*renderHomeFavorites\(\);/);
  assert.match(render, /English translations are available for all 150 published cases/);
  assert.doesNotMatch(render, /Case translations are being added gradually/);
  assert.match(app, /function saveBookmarks\(\) \{[^}]*renderPersonalHome\(\)/);
  assert.doesNotMatch(render, /supabase|fetch\(|iin|email/i);
});

test('saved-cases card follows the responsive and keyboard-focus design', () => {
  const css = read('ed-home.css');
  assert.match(css, /\.ed-favorites/);
  assert.match(css, /\.ed-favorites-all:focus-visible/);
  assert.match(css, /@media\s*\(max-width:\s*620px\)/);
  assert.match(read('sw.js'), /legal-case-learning-shell-v139/);
});

test('English exam notice reflects the published English case catalog', () => {
  const app = read('app.js');
  assert.match(app, /exam_content_notice: 'Practice exams use English translations for all 150 published cases\.'/);
  assert.doesNotMatch(app, /exam content is currently available in Kazakh and Russian/);
});
