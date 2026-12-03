import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { summarizeAcademyCatalog } from '../admin-academy-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

const caseItem = (id, category, status = 'published') => ({
  id, category, status,
  title: { kk: 'KZ', ru: 'RU' },
  desc: { kk: 'KZ desc', ru: 'RU desc' },
  explanation: { kk: 'KZ explanation', ru: 'RU explanation' },
  options: { kk: ['one', 'two'], ru: ['one', 'two'] }
});

test('Academy summary includes only published cases and filters public course names safely', () => {
  const categories = [
    { id: 'labor', kk: 'Еңбек', ru: 'Труд', en: 'Employment' },
    { id: 'family', kk: 'Отбасы', ru: 'Семья', en: 'Family' }
  ];
  const report = summarizeAcademyCatalog(
    [caseItem('one', 'labor'), caseItem('two', 'labor'), caseItem('draft', 'family', 'draft')],
    categories,
    item => item.id === 'one',
    'ru'
  );
  assert.equal(report.totalTracks, 2);
  assert.equal(report.representedTracks, 1);
  assert.equal(report.publishedLessons, 2);
  assert.equal(report.completeKk, 2);
  assert.equal(report.completeRu, 2);
  assert.equal(report.completeEn, 1);
  assert.equal(report.tracks[0].publishedLessons, 2);
  assert.deepEqual(summarizeAcademyCatalog([], categories, () => false, 'en', 'family').tracks.map(track => track.name), ['Family']);
});

test('published Academy catalog uses the same public dataset and verified English translations', () => {
  const sandbox = { window: {} };
  runInNewContext(read('cases.js'), sandbox);
  runInNewContext(read('case-translations.en.js'), sandbox);
  const report = summarizeAcademyCatalog(
    sandbox.window.INITIAL_CASES,
    sandbox.window.LEGAL_CASE_PUBLIC_CATEGORIES,
    sandbox.window.hasCompleteLegalCaseEnglishTranslation
  );
  assert.equal(report.publishedLessons, 150);
  assert.equal(report.completeEn, 150);
  assert.equal(report.totalTracks, sandbox.window.LEGAL_CASE_PUBLIC_CATEGORIES.length);
  assert.equal(report.representedTracks, report.totalTracks);
});

test('Academy review is permission gated and does not read private learner records', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const css = read('admin.css');
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const code = script.slice(script.indexOf('let academyReviewBackFocus'), script.indexOf('function openSystemHealth'));
  assert.match(migration, /'academy-management'/);
  assert.match(script, /activeModules\.some\(module => module\.slug === 'academy-management'\)/);
  assert.match(code, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(code, /module\.slug === 'academy-management'/);
  assert.match(code, /window\.INITIAL_CASES/);
  assert.match(code, /window\.LEGAL_CASE_PUBLIC_CATEGORIES/);
  assert.match(code, /hasCompleteLegalCaseEnglishTranslation/);
  assert.match(code, /textContent/);
  assert.doesNotMatch(code, /\.from\(|localStorage|sessionStorage|academy-preview|progress|iin|email/i);
  assert.match(html, /id="academyReviewPanel"[^>]*hidden/);
  assert.match(html, /id="academyReviewTracks"[^>]*aria-live="polite"/);
  assert.match(css, /\.academy-review-track/);
  assert.match(script, /academyReviewOpen/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ academyReviewTitle:`));
});
