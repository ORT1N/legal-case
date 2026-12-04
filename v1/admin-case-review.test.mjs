import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { summarizeCaseCatalog } from '../admin-case-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const sample = (id, category, status = 'published') => ({
  id, category, status,
  title: { kk: 'KZ', ru: 'RU' },
  desc: { kk: 'KZ desc', ru: 'RU desc' },
  explanation: { kk: 'KZ explanation', ru: 'RU explanation' },
  options: { kk: ['one', 'two', 'three', 'four'], ru: ['one', 'two', 'three', 'four'] }
});

test('case catalog review counts only published cases and reports structural gaps', () => {
  const categories = [{ id: 'labor', kk: 'Еңбек', ru: 'Труд', en: 'Employment' }];
  const report = summarizeCaseCatalog([
    sample('one', 'labor'), sample('one', 'missing'), sample('draft', 'labor', 'draft'), { ...sample('', 'lost'), id: '' }
  ], categories, item => item.id === 'one', 'ru');
  assert.equal(report.published, 3);
  assert.equal(report.completeKk, 3);
  assert.equal(report.completeRu, 3);
  assert.equal(report.completeEn, 2);
  assert.equal(report.duplicateIds, 1);
  assert.equal(report.missingIds, 1);
  assert.equal(report.uncategorized, 2);
  assert.deepEqual(report.tracks.map(track => track.name), ['Труд']);
  assert.equal(summarizeCaseCatalog([], categories, () => false, 'en', 'not found').tracks.length, 0);
});

test('published case catalog report agrees with the live public dataset', () => {
  const sandbox = { window: {} };
  runInNewContext(read('cases.js'), sandbox);
  runInNewContext(read('case-translations.en.js'), sandbox);
  const report = summarizeCaseCatalog(sandbox.window.INITIAL_CASES, sandbox.window.LEGAL_CASE_PUBLIC_CATEGORIES, sandbox.window.hasCompleteLegalCaseEnglishTranslation);
  assert.equal(report.published, 150);
  assert.equal(report.completeEn, 150);
  assert.equal(report.duplicateIds, 0);
  assert.equal(report.missingIds, 0);
  assert.equal(report.uncategorized, 0);
});

test('case management review rechecks the server permission and reads public catalog only', () => {
  const script = read('admin.js');
  const block = script.slice(script.indexOf('let caseReviewBackFocus'), script.indexOf('function openSystemHealth', script.indexOf('let caseReviewBackFocus')));
  assert.match(script, /module\.slug === 'case-management'/);
  assert.match(block, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(block, /module\.slug === 'case-management'/);
  assert.match(block, /window\.INITIAL_CASES/);
  assert.match(block, /summarizeCaseCatalog/);
  assert.match(block, /textContent/);
  assert.doesNotMatch(block, /\.from\(|localStorage|sessionStorage|academy-preview|progress|iin|email/i);
  assert.match(read('admin.html'), /id="caseReviewPanel"[^>]*hidden/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ caseReviewTitle:`));
});
