import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { caseToDraftPayload, summarizeCaseDraftReadiness, validateCaseDraftPayload } from '../admin-case-draft-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const sample = {
  category: 'labor', law: 'Labor Code', title: { kk: 'KZ', ru: 'RU' }, desc: { kk: 'Story', ru: 'Сюжет' },
  options: { kk: ['a', 'b', 'c', 'd'], ru: ['а', 'б', 'в', 'г'] }, formats: ['multiple-choice'], correct: 2,
  explanation: { kk: 'Жауап', ru: 'Ответ' }
};

test('published case maps to a draft without changing its source', () => {
  const before = structuredClone(sample);
  const draft = caseToDraftPayload(sample);
  assert.deepEqual(draft, { ...sample, title: { kk: 'KZ', ru: 'RU' }, desc: { kk: 'Story', ru: 'Сюжет' }, options: { kk: ['a', 'b', 'c', 'd'], ru: ['а', 'б', 'в', 'г'] }, explanation: { kk: 'Жауап', ru: 'Ответ' } });
  assert.deepEqual(sample, before);
  assert.equal(validateCaseDraftPayload(draft), '');
});

test('all published catalog cases can be represented as safe drafts', () => {
  const sandbox = { window: {} };
  runInNewContext(read('cases.js'), sandbox);
  const cases = sandbox.window.INITIAL_CASES;
  assert.equal(cases.length, 150);
  for (const item of cases) assert.equal(validateCaseDraftPayload(caseToDraftPayload(item)), '', item.id);
});

test('draft validation rejects invalid options, unexpected keys, and IIN-like sequences', () => {
  const valid = caseToDraftPayload(sample);
  assert.equal(validateCaseDraftPayload({ ...valid, options: { ...valid.options, en: ['one'] } }), 'options');
  assert.equal(validateCaseDraftPayload({ ...valid, extra: true }), 'object');
  assert.equal(validateCaseDraftPayload({ ...valid, law: 'Person 123 456 789 012' }), 'personal-id');
});

test('draft readiness identifies missing shared and per-language fields without requiring publication', () => {
  const draft = caseToDraftPayload(sample);
  const readiness = summarizeCaseDraftReadiness(draft);
  assert.equal(readiness.complete, false);
  assert.equal(readiness.completeLocales, 2);
  assert.deepEqual(readiness.commonMissing, []);
  assert.deepEqual(readiness.locales.kk, []);
  assert.deepEqual(readiness.locales.ru, []);
  assert.deepEqual(readiness.locales.en, ['title', 'desc', 'options', 'explanation']);

  const complete = structuredClone(draft);
  complete.title.en = 'Title';
  complete.desc.en = 'Scenario';
  complete.explanation.en = 'Explanation';
  complete.options.en = ['A', 'B', 'C', 'D'];
  assert.equal(summarizeCaseDraftReadiness(complete).complete, true);
  assert.equal(validateCaseDraftPayload(complete), '');
  assert.equal(summarizeCaseDraftReadiness({}).completeLocales, 0);
  assert.deepEqual(summarizeCaseDraftReadiness({}).commonMissing, ['category', 'law', 'formats']);
});

test('case draft UI only uses guarded draft RPCs and has no publication path', () => {
  const script = read('admin.js');
  const migration = read('supabase/migrations/20261205220728_case_draft_workspace.sql');
  const html = read('admin.html');
  for (const rpc of ['lc_admin_case_draft_list', 'lc_admin_case_draft_history', 'lc_admin_case_draft_save', 'lc_admin_case_draft_archive', 'lc_admin_case_draft_restore']) assert.match(script, new RegExp(`rpc\\('${rpc}'`));
  assert.match(migration, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(migration, /lc_admin\.require_case_draft_access\(\)/);
  assert.match(migration, /grant execute on function public\.lc_admin_case_draft_save[\s\S]+to authenticated/);
  assert.match(migration, /revoke all on lc_admin\.case_draft_revisions from public, anon, authenticated/);
  assert.doesNotMatch(migration, /references auth\.users\(id\)/);
  assert.match(html, /id="caseDraftWorkspace"[^>]*hidden/);
  for (const field of ['caseDraftCategory','caseDraftLaw','caseDraftLocaleTabs','caseDraftTitleText','caseDraftDescription','caseDraftOption0','caseDraftExplanation','caseDraftReadinessStatus','caseDraftReadinessLocales','caseDraftPreviewHeading']) assert.match(html, new RegExp(`id="${field}"`));
  assert.match(script, /summarizeCaseDraftReadiness/);
  assert.match(html, /case-draft-readiness-1/);
  assert.doesNotMatch(html, /id="caseDraftPayload"/);
  const block = script.slice(script.indexOf('let caseDraftBackFocus'), script.indexOf('let caseProReviewBackFocus'));
  assert.doesNotMatch(block, /client\.from\(|localStorage|sessionStorage|lc_admin_case_draft_publish/i);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ caseDraftOpen:`));
});
