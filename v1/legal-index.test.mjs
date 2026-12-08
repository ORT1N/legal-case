import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { filterLegalSources, isOfficialLegalSource, listLegalSources } from '../legal-index-core.mjs';
import { buildAssessment, buildAssessmentByIds, clearAssessmentHistory, findComparableAssessmentResults, readAssessmentHistory, saveAssessmentHistory, scoreAssessment } from '../legal-index-assessment.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('official legal index filters the local allowlist and uses translated metadata', () => {
  assert.equal(listLegalSources().length, 5);
  assert.deepEqual(filterLegalSources('adilet', 'law', 'kk').map(item => item.id), ['adilet']);
  assert.equal(filterLegalSources('', 'unknown-category', 'xx').length, 5);
  assert.equal(filterLegalSources('', 'rights', 'en')[0].title.en, 'Consumer Protection Committee');
  assert.deepEqual(filterLegalSources('no-such-resource', 'all', 'ru'), []);
});

test('official-source link validation rejects non-HTTPS and lookalike domains', () => {
  assert.equal(isOfficialLegalSource('https://law.gov.kz/ru/'), true);
  assert.equal(isOfficialLegalSource('http://law.gov.kz/ru/'), false);
  assert.equal(isOfficialLegalSource('https://law.gov.kz.attacker.example/ru/'), false);
  assert.equal(isOfficialLegalSource('javascript:alert(1)'), false);
  assert.equal(isOfficialLegalSource('not-a-url'), false);
});

test('LEGAL INDEX assessment samples published translated cases and scores a transparent 0–100 snapshot', () => {
  const cases = [
    { id: 'a', status: 'published', category: 'labor', correct: 1, title: { ru: 'A' }, desc: { ru: 'Prompt A' }, options: { ru: ['x', 'y'] } },
    { id: 'b', status: 'published', category: 'civil', correct: 0, title: { ru: 'B' }, desc: { ru: 'Prompt B' }, options: { ru: ['x', 'y'] } },
    { id: 'draft', status: 'draft', category: 'labor', correct: 0, title: { ru: 'Draft' }, desc: { ru: 'Draft' }, options: { ru: ['x', 'y'] } }
  ];
  const sample = buildAssessment(cases, {}, 'ru', () => 0, 10);
  assert.deepEqual(sample.map(item => item.id), ['a', 'b']);
  assert.deepEqual(buildAssessmentByIds(cases, {}, 'ru', ['b', 'draft', 'a', 'a']).map(item => item.id), ['b', 'a']);
  assert.equal(buildAssessment(cases, {}, 'en').length, 0);
  const result = scoreAssessment(sample, [1, 1]);
  assert.equal(result.score, 50);
  assert.equal(result.correct, 1);
  assert.deepEqual(result.weakCategories, ['civil']);
});

test('LEGAL INDEX can build localized checks from the real published catalog', () => {
  const browser = { window: {} };
  vm.runInNewContext(read('cases.js'), browser);
  vm.runInNewContext(read('case-translations.en.js'), browser);
  for (const locale of ['kk', 'ru', 'en']) {
    const questions = buildAssessment(browser.window.INITIAL_CASES, browser.window.LEGAL_CASE_EN_TRANSLATIONS, locale, () => 0.5, 10);
    assert.equal(questions.length, 10);
    assert.equal(new Set(questions.map(question => question.id)).size, 10);
    assert.ok(questions.every(question => question.title && question.prompt && question.options.length >= 2));
  }
});

test('LEGAL INDEX history is opt-in, bounded, aggregate-only, and removable', () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
  assert.equal(readAssessmentHistory(storage).length, 0);
  for (let i = 0; i < 24; i += 1) assert.equal(saveAssessmentHistory(storage, { kind: i === 0 ? 'entry' : 'final', score: i, at: i + 1, language: 'en', questionIds: ['lc-1', 'lc-2'] }), true);
  const history = readAssessmentHistory(storage);
  assert.equal(history.length, 20);
  assert.deepEqual(Object.keys(history[0]).sort(), ['at', 'kind', 'language', 'questionIds', 'score']);
  assert.equal(JSON.stringify(history).includes('case-id'), false);
  assert.deepEqual(history[0].questionIds, ['lc-1', 'lc-2']);
  assert.equal(clearAssessmentHistory(storage), true);
  assert.equal(readAssessmentHistory(storage).length, 0);
  assert.equal(saveAssessmentHistory(storage, { kind: 'unknown', score: 10 }), false);
});

test('LEGAL INDEX compares results only when both attempts used the same ten published cases', () => {
  const entry = { kind: 'entry', score: 30, at: 1, questionIds: ['1','2','3','4','5','6','7','8','9','10'] };
  const final = { kind: 'final', score: 70, at: 2, questionIds: [...entry.questionIds] };
  assert.equal(findComparableAssessmentResults([entry]), null);
  assert.equal(findComparableAssessmentResults([entry, { ...final, questionIds: ['10','9','8','7','6','5','4','3','2','1'] }]), null);
  assert.equal(findComparableAssessmentResults([entry, final]).change, 40);
});

test('LEGAL INDEX is three-language, local-only, accessible, and clearly external', () => {
  const html = read('legal-index.html');
  const script = read('legal-index.js');
  const worker = read('sw.js');
  const search = read('site-search.js');
  const footer = read('site-footer.js');
  const breadcrumbs = read('breadcrumbs-v2.js');
  const prefs = read('navigation-preferences.js');
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`\\b${language}: \\{`));
  for (const key of ['title', 'notice', 'searchPlaceholder', 'empty', 'sourceNote']) assert.equal((script.match(new RegExp(`${key}:`, 'g')) || []).length, 3);
  assert.match(html, /id="mainContent" tabindex="-1"/);
  assert.match(html, /id="legalIndexSearch" type="search" autocomplete="off"/);
  assert.match(html, /role="status" aria-live="polite"/);
  assert.match(script, /link\.target = '_blank'/);
  assert.match(script, /noopener noreferrer/);
  assert.match(script, /textContent = entry\.(?:title|description)/);
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|sendBeacon|sessionStorage|innerHTML|supabase/i);
  assert.match(script, /assessmentHistoryConsent/);
  assert.match(script, /window\.localStorage/);
  assert.match(html, /id="assessmentHistoryConsent"/);
  assert.match(script, /buildAssessmentByIds/);
  assert.match(script, /startFirst/);
  for (const category of ['business', 'environment', 'family', 'international', 'ip', 'land', 'procedure', 'tax']) {
    assert.equal((script.match(new RegExp(`\\b${category}:`, 'g')) || []).length, 3);
  }
  assert.match(script, /cases\.html\?category=/);
  assert.match(search, /paths: \['legal-index\.html'\]/);
  assert.match(footer, /linkHref\('legal-index\.html'\)/);
  assert.match(breadcrumbs, /'legal-index\.html': 'index'/);
  assert.match(prefs, /'legal-index\.html', 'index'/);
  for (const asset of ['./legal-index.html', './legal-index.css?v=legal-index-2', './legal-index.js?v=legal-index-3', './legal-index-core.mjs', './legal-index-assessment.mjs']) assert.ok(worker.includes(asset));
  assert.match(worker, /legal-case-learning-shell-v171/);
});
