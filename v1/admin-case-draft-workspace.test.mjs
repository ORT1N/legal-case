import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { caseToDraftPayload, compareCaseDraftPayloads, summarizeCaseDraftReadiness, validateCaseDraftPayload } from '../admin-case-draft-core.mjs';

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
  assert.deepEqual(draft, { ...sample, lawUrl:'', title: { kk: 'KZ', ru: 'RU' }, desc: { kk: 'Story', ru: 'Сюжет' }, options: { kk: ['a', 'b', 'c', 'd'], ru: ['а', 'б', 'в', 'г'] }, explanation: { kk: 'Жауап', ru: 'Ответ' } });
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
  assert.deepEqual(readiness.commonMissing, ['lawUrl']);
  assert.deepEqual(readiness.locales.kk, []);
  assert.deepEqual(readiness.locales.ru, []);
  assert.deepEqual(readiness.locales.en, ['title', 'desc', 'options', 'explanation']);

  const complete = structuredClone(draft);
  complete.title.en = 'Title';
  complete.lawUrl = 'https://adilet.zan.kz/rus/docs/K1500000414';
  complete.desc.en = 'Scenario';
  complete.explanation.en = 'Explanation';
  complete.options.en = ['A', 'B', 'C', 'D'];
  assert.equal(summarizeCaseDraftReadiness(complete).complete, true);
  assert.equal(validateCaseDraftPayload(complete), '');
  assert.equal(summarizeCaseDraftReadiness({}).completeLocales, 0);
  assert.deepEqual(summarizeCaseDraftReadiness({}).commonMissing, ['category', 'law', 'lawUrl', 'formats']);
});

test('draft revision comparison reports changed fields across locales without mutating drafts', () => {
  const previous = caseToDraftPayload(sample);
  const current = structuredClone(previous);
  current.title.ru = 'Изменённый заголовок';
  current.options.kk[2] = 'жаңа жауап';
  const before = structuredClone(current);
  assert.deepEqual(compareCaseDraftPayloads(previous, current), [
    { label: 'options.kk[2]', before: 'c', after: 'жаңа жауап' },
    { label: 'title.ru', before: 'RU', after: 'Изменённый заголовок' }
  ]);
  assert.deepEqual(current, before);
  assert.deepEqual(compareCaseDraftPayloads(previous, previous), []);
});

test('case draft and publication UI only use guarded RPC workflows', () => {
  const script = read('admin.js');
  const migration = read('supabase/migrations/20261205220728_case_draft_workspace.sql');
  const publication = read('supabase/migrations/20261207060045_case_publication_workflow.sql');
  const html = read('admin.html');
  for (const rpc of ['lc_admin_case_draft_list', 'lc_admin_case_draft_history', 'lc_admin_case_draft_save', 'lc_admin_case_draft_archive', 'lc_admin_case_draft_restore']) assert.match(script, new RegExp(`rpc\\('${rpc}'`));
  assert.match(migration, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(migration, /lc_admin\.require_case_draft_access\(\)/);
  assert.match(migration, /grant execute on function public\.lc_admin_case_draft_save[\s\S]+to authenticated/);
  assert.match(migration, /revoke all on lc_admin\.case_draft_revisions from public, anon, authenticated/);
  assert.doesNotMatch(migration, /references auth\.users\(id\)/);
  assert.match(html, /id="caseDraftWorkspace"[^>]*hidden/);
  for (const field of ['caseDraftCategory','caseDraftLaw','caseDraftLawUrl','caseDraftPublishAt','caseDraftPublicationList','caseDraftLocaleTabs','caseDraftTitleText','caseDraftDescription','caseDraftOption0','caseDraftExplanation','caseDraftReadinessStatus','caseDraftReadinessLocales','caseDraftPreviewHeading']) assert.match(html, new RegExp(`id="${field}"`));
  assert.match(script, /summarizeCaseDraftReadiness/);
  assert.match(script, /compareCaseDraftPayloads/);
  assert.match(html, /id="caseDraftComparePanel"[^>]*hidden/);
  assert.match(html, /backup-center-1/);
  assert.doesNotMatch(html, /id="caseDraftPayload"/);
  const block = script.slice(script.indexOf('let caseDraftBackFocus'), script.indexOf('let caseProReviewBackFocus'));
  assert.doesNotMatch(block, /client\.from\(|localStorage|sessionStorage/);
  assert.match(block, /lc_admin_case_draft_publish/);
  assert.match(publication, /lc_admin_case_draft_publish/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ caseDraftOpen:`));
});
