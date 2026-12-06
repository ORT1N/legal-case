import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const source = read('home-question-core.mjs');
const sandbox = { exports: {} };
vm.runInNewContext(source.replace('export function selectDailyQuestion', 'function selectDailyQuestion') + '\nexports.selectDailyQuestion = selectDailyQuestion;', sandbox);
const select = sandbox.exports.selectDailyQuestion;
const glossarySource = read('glossary.js');
const glossaryMatch = glossarySource.match(/const LC_GLOSSARY\s*=\s*(\[[\s\S]*?\]);/);
const glossary = JSON.parse(glossaryMatch[1]);

test('daily question selects one glossary term and three distinct definitions deterministically', () => {
  const first = select(glossary, 20700, 'ru');
  const again = select(glossary, 20700, 'ru');
  assert.deepEqual(first, again);
  assert.equal(first.options.length, 4);
  assert.equal(new Set(first.options).size, 4);
  assert.equal(first.options[first.correctIndex], first.definition);
  assert.ok(first.term);
});

test('daily question supports only complete KZ/RU/EN glossary entries and validates inputs', () => {
  for (const locale of ['kk', 'ru', 'en']) {
    const question = select(glossary, 20701, locale);
    assert.equal(question.options.length, 4);
    assert.equal(question.options[question.correctIndex], question.definition);
  }
  assert.equal(select(glossary, 1.5, 'kk'), null);
  assert.equal(select(glossary, 20700, 'de'), null);
  assert.equal(select([], 20700, 'kk'), null);
  assert.equal(select(glossary.slice(0, 3), 20700, 'kk'), null);
});

test('home question is a configurable, localized, privacy-preserving home block', () => {
  for (const page of ['index.html', 'en.html']) {
    const html = read(page);
    assert.match(html, /id="homeQuestionOfDay"/);
    assert.match(html, /data-home-block="question-day"/);
    assert.match(html, /home-question-of-day\.mjs\?v=1/);
    assert.match(html, /home-question\.css\?v=1/);
  }
  const layout = read('home-layout-core.mjs');
  assert.match(layout, /'case-day', 'question-day'/);
  const controls = read('home-layout-controls.mjs');
  for (const label of ['Күн сұрағы', 'Вопрос дня', 'Question of the day']) assert.ok(controls.includes(label));
  assert.match(read('glossary.js'), /window\.LEGAL_CASE_GLOSSARY = LC_GLOSSARY/);
  const renderer = read('home-question-of-day.mjs');
  assert.match(renderer, /role="status"|data-question-feedback/);
  assert.match(read('index.html'), /href="legal-code\.html"/);
  assert.doesNotMatch(renderer, /localStorage|sessionStorage|fetch\(|supabase|email|iin/i);
});

test('question assets are cached with the current offline shell and main tests stay versioned', () => {
  const sw = read('sw.js');
  assert.match(sw, /legal-case-learning-shell-v138/);
  for (const asset of ['home-question.css?v=1', 'home-question-core.mjs', 'home-question-of-day.mjs?v=1']) {
    assert.ok(sw.includes(asset), `offline shell is missing ${asset}`);
  }
  for (const file of ['index.html', 'en.html']) assert.match(read(file), /home-question\.css\?v=1/);
});
