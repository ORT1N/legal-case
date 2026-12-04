import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const sandbox = {};
sandbox.globalThis = sandbox;
vm.runInNewContext(read('home-recommendation-core.js'), sandbox);
const select = sandbox.LEGAL_CASE_HOME_RECOMMENDATION.select;

const cases = [
  { id: 'labor-1', category: 'labor', status: 'published', correct: 1 },
  { id: 'civil-1', category: 'civil', status: 'published', correct: 0 },
  { id: 'labor-2', category: 'labor', status: 'published', correct: 1 },
  { id: 'draft-1', category: 'labor', status: 'draft', correct: 0 }
];

test('recommendation focuses on a new published case in the learner weak area', () => {
  const result = select(cases, { 'labor-1': 0 });
  assert.equal(result.kind, 'focus');
  assert.equal(result.item.id, 'labor-2');
  assert.equal(result.category, 'labor');
});

test('recommendation chooses the first unanswered published case when no mistake exists', () => {
  const result = select(cases, { 'labor-1': 1 });
  assert.equal(result.kind, 'next');
  assert.equal(result.item.id, 'civil-1');
  assert.equal(result.category, 'civil');
});

test('when all published cases are answered, recommendation offers an incorrect case for review', () => {
  const result = select(cases, { 'labor-1': 0, 'civil-1': 0, 'labor-2': 1 });
  assert.equal(result.kind, 'review');
  assert.equal(result.item.id, 'labor-1');
});

test('all correct answers and an empty catalog produce explicit completion states', () => {
  assert.equal(select(cases, { 'labor-1': 1, 'civil-1': 0, 'labor-2': 1 }).kind, 'complete');
  assert.equal(select([], {}).kind, 'empty');
  assert.equal(select([{ ...cases[0], status: 'draft' }], {}).kind, 'empty');
});

test('both homepages expose the localized, customizable recommendation card and shell asset', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /data-home-block="recommendations"/);
    assert.match(html, /id="homeRecommendationLink"/);
    assert.match(html, /home-recommendation-core\.js\?v=1/);
  }
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v110/);
  assert.match(worker, /home-recommendation-core\.js\?v=1/);
  assert.match(read('home-layout-core.mjs'), /'favorites', 'recommendations', 'daily'/);
});

test('recommendation renders published data as text and does not upload progress or use identifiers', () => {
  const app = read('app.js');
  const render = app.match(/function renderHomeRecommendation\(\) \{[\s\S]*?\n  \}/)?.[0] || '';
  assert.ok(render);
  assert.match(render, /select\(state\.cases, state\.progress\)/);
  assert.match(render, /title\.textContent = itemTitle/);
  assert.match(render, /getCategoryLabel\(item\.category\)/);
  assert.match(render, /encodeURIComponent\(item\.id\)/);
  assert.match(render, /state\.lang === 'en' && !window\.hasCompleteLegalCaseEnglishTranslation\?\.\(item\)/);
  assert.doesNotMatch(render, /'This suggestion uses answers saved in this browser\. Case content is in Kazakh and Russian\.'/);
  assert.doesNotMatch(render, /fetch\(|supabase|iin|email|localStorage|sessionStorage/i);
});

test('recommendation card has visible keyboard focus and responsive layout', () => {
  const css = read('ed-home.css');
  assert.match(css, /\.ed-recommendation-link:focus-visible/);
  assert.match(css, /\.ed-recommendation\s*\{/);
  assert.match(css, /@media\s*\(max-width:\s*620px\)/);
});
