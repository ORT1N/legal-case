import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { availableAcademyImportTargets, availableImportTargets, mergeLocalLearningImport, parseLocalLearningImport } from '../local-learning-import.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
function storage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    get length() { return values.size; },
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
    key(index) { return [...values.keys()][index] ?? null; },
    dump() { return [...values.entries()]; }
  };
}
function archive(overrides = {}) {
  return {
    format: 'LEGAL CASE local learning data export', schemaVersion: 1, exportedAt: '2026-12-03T00:00:00.000Z', source: 'guest',
    learning: {
      caseProgress: [{ caseId: 'case-new', selectedOption: 2 }, { caseId: 'case-existing', selectedOption: 3 }],
      bookmarks: ['case-new', 'case-new'],
      caseDrafts: [{ caseId: 'case-new', text: 'Imported note' }, { caseId: 'case-existing', text: 'Replace existing note' }],
      academy: { courses: { labor: { done: ['lesson-1'], lastIndex: 3, attempts: 2, correct: 1 } }, exams: [] }
    }, ...overrides
  };
}

test('local restore accepts only the known export schema and bounds the file size', () => {
  assert.deepEqual(parseLocalLearningImport(JSON.stringify(archive())).bookmarks, ['case-new']);
  assert.throws(() => parseLocalLearningImport(JSON.stringify({ ...archive(), schemaVersion: 99 })));
  assert.throws(() => parseLocalLearningImport('x'.repeat(5 * 1024 * 1024 + 1)));
  const unsafe = archive();
  unsafe.learning.caseProgress.push({ caseId: '__proto__', selectedOption: 1 });
  unsafe.learning.caseProgress.push({ caseId: 'bad id', selectedOption: 1 });
  const parsed = parseLocalLearningImport(JSON.stringify(unsafe));
  assert.equal(Object.hasOwn(parsed.progress, '__proto__'), false);
  assert.equal(Object.hasOwn(parsed.progress, 'bad id'), false);
});

test('local restore merges into guest profile and keeps existing answers, bookmarks, Academy progress, and notes', () => {
  const target = storage({
    lc_guest_progress_v4_competition5: JSON.stringify({ 'case-existing': 1 }),
    'lc_bookmarks_v4_competition5:guest': JSON.stringify(['case-existing']),
    'lc_academy_progress_v2:guest': JSON.stringify({ courses: { labor: { done: ['lesson-0'], lastIndex: 5, attempts: 4, correct: 3 } }, exams: [] }),
    'lc_case_draft_v1:guest:case-existing': 'Keep my note',
    lc_current_user_v2_competition5: JSON.stringify({ iin: '123456789012', fio: 'Private Learner' })
  });
  const result = mergeLocalLearningImport({ localStorage: target, imported: archive(), now: 1 });
  assert.deepEqual(JSON.parse(target.getItem('lc_guest_progress_v4_competition5')), { 'case-existing': 1, 'case-new': 2 });
  assert.deepEqual(JSON.parse(target.getItem('lc_bookmarks_v4_competition5:guest')), ['case-existing', 'case-new']);
  assert.equal(target.getItem('lc_case_draft_v1:guest:case-existing'), 'Keep my note');
  assert.equal(target.getItem('lc_case_draft_v1:guest:case-new'), 'Imported note');
  assert.deepEqual(JSON.parse(target.getItem('lc_academy_progress_v2:guest')).courses.labor,
    { done: ['lesson-0', 'lesson-1'], lastIndex: 5, attempts: 4, correct: 3 });
  assert.deepEqual(result, { answers: 2, bookmarks: 1, notes: 1, courses: 1 });
  assert.equal(target.getItem('lc_current_user_v2_competition5'), JSON.stringify({ iin: '123456789012', fio: 'Private Learner' }));
});

test('local restore can target the selected local profile without changing other profiles', () => {
  const target = storage({
    lc_current_user_v2_competition5: JSON.stringify({ iin: '123456789012', fio: 'Private Learner', caseDraftScope: 'u_profile_scope_12345' }),
    lc_users_v2_competition5: JSON.stringify([{ iin: '123456789012', fio: 'Private Learner' }, { iin: '999999999999', fio: 'Other Learner' }]),
    lc_user_progress_map_v3_competition5: JSON.stringify({ '123456789012': { 'case-existing': 1 }, '999999999999': { secret: 4 } }),
    'lc_bookmarks_v4_competition5:123456789012': JSON.stringify(['case-existing']),
    'lc_case_draft_v1:u_profile_scope_12345:case-existing': 'Keep this profile note'
  });
  const session = storage();
  assert.deepEqual(availableImportTargets(target, session), ['guest', 'profile']);
  const result = mergeLocalLearningImport({ localStorage: target, sessionStorage: session, imported: archive(), target: 'profile', now: 1 });
  const progress = JSON.parse(target.getItem('lc_user_progress_map_v3_competition5'));
  assert.deepEqual(progress['123456789012'], { 'case-existing': 1, 'case-new': 2 });
  assert.deepEqual(progress['999999999999'], { secret: 4 });
  assert.deepEqual(JSON.parse(target.getItem('lc_bookmarks_v4_competition5:123456789012')), ['case-existing', 'case-new']);
  assert.equal(target.getItem('lc_case_draft_v1:u_profile_scope_12345:case-existing'), 'Keep this profile note');
  assert.equal(target.getItem('lc_case_draft_v1:u_profile_scope_12345:case-new'), 'Imported note');
  assert.deepEqual(result, { answers: 2, bookmarks: 1, notes: 1, courses: 1 });
  assert.doesNotMatch(JSON.stringify(parseLocalLearningImport(JSON.stringify(archive()))), /123456789012|Private Learner/);
});

test('local restore initializes a profile note scope and persists it for the active profile', () => {
  const target = storage({
    lc_current_user_v2_competition5: JSON.stringify({ iin: '123456789012', fio: 'Private Learner' }),
    lc_users_v2_competition5: JSON.stringify([{ iin: '123456789012', fio: 'Private Learner' }])
  });
  mergeLocalLearningImport({ localStorage: target, imported: archive(), target: 'profile', now: 123 });
  const user = JSON.parse(target.getItem('lc_current_user_v2_competition5'));
  const users = JSON.parse(target.getItem('lc_users_v2_competition5'));
  assert.match(user.caseDraftScope, /^u_[a-zA-Z0-9_-]{12,60}$/);
  assert.equal(users[0].caseDraftScope, user.caseDraftScope);
  assert.equal(target.getItem(`lc_case_draft_v1:${user.caseDraftScope}:case-new`), 'Imported note');
});

test('local restore targets only an active demo session and keeps its records separate', () => {
  const target = storage({
    lc_guest_progress_v4_competition5: JSON.stringify({ guestOnly: 3 }),
    'lc_bookmarks_v4_competition5:guest': JSON.stringify(['guest-only'])
  });
  const session = storage({ lc_demo5: 'active', lc_demo_progress5: JSON.stringify({ 'case-existing': 1 }) });
  assert.deepEqual(availableImportTargets(target, session), ['guest', 'demo']);
  mergeLocalLearningImport({ localStorage: target, sessionStorage: session, imported: archive(), target: 'demo', now: 1 });
  assert.deepEqual(JSON.parse(session.getItem('lc_demo_progress5')), { 'case-existing': 1, 'case-new': 2 });
  assert.deepEqual(JSON.parse(target.getItem('lc_bookmarks_v4_competition5:demo')), ['case-new']);
  assert.equal(target.getItem('lc_case_draft_v1:demo:case-new'), 'Imported note');
  assert.deepEqual(JSON.parse(target.getItem('lc_guest_progress_v4_competition5')), { guestOnly: 3 });
  assert.deepEqual(JSON.parse(target.getItem('lc_bookmarks_v4_competition5:guest')), ['guest-only']);
  assert.throws(() => mergeLocalLearningImport({ localStorage: target, sessionStorage: storage(), imported: archive(), target: 'demo' }));
});

test('failed local storage write rolls back prior guest data', () => {
  const target = storage({ lc_guest_progress_v4_competition5: JSON.stringify({ old: 0 }) });
  const setItem = target.setItem;
  let calls = 0;
  target.setItem = (key, value) => { calls++; if (calls === 2) throw new Error('quota'); setItem(key, value); };
  assert.throws(() => mergeLocalLearningImport({ localStorage: target, imported: archive() }));
  assert.deepEqual(JSON.parse(target.getItem('lc_guest_progress_v4_competition5')), { old: 0 });
  assert.equal(target.getItem('lc_bookmarks_v4_competition5:guest'), null);
});

test('Academy import may target the locally active cloud profile independently from case data', () => {
  const target = storage({
    'legal-case-cloud-production-v1': JSON.stringify({ user: { id: 'cloud-account-1' } }),
    'lc_academy_progress_v2:cloud_cloud-account-1': JSON.stringify({ courses: { labor: { done: ['old'], lastIndex: 1, attempts: 1, correct: 1 } }, exams: [] })
  });
  assert.deepEqual(availableAcademyImportTargets(target), ['same', 'cloud']);
  mergeLocalLearningImport({ localStorage: target, imported: archive(), target: 'guest', academyTarget: 'cloud' });
  assert.equal(target.getItem('lc_academy_progress_v2:guest'), null);
  assert.deepEqual(JSON.parse(target.getItem('lc_academy_progress_v2:cloud_cloud-account-1')).courses.labor.done, ['old', 'lesson-1']);
  assert.deepEqual(JSON.parse(target.getItem('lc_guest_progress_v4_competition5')), { 'case-new': 2, 'case-existing': 3 });
});

test('restore UI is localized, confirmation-gated, and has no network or Supabase path', () => {
  const html = read('cloud-auth.html');
  const module = read('local-learning-import.mjs');
  const worker = read('sw.js');
  assert.match(html, /id="localDataImport"/);
  assert.match(html, /data-local-import-transfer-note/);
  assert.match(html, /id="importLocalTarget"/);
  assert.match(html, /id="importLocalFile"[^>]*type="file"/);
  assert.match(module, /mergeLocalLearningImport\(\{ localStorage, sessionStorage, imported: pending, target: target\.value, academyTarget: academyTarget\.value \}\)/);
  assert.match(module, /availableImportTargets\(localStorage, sessionStorage\)/);
  assert.match(module, /window\.confirm\(confirmation\)/);
  assert.match(module, /button\.disabled = !pending/);
  assert.match(module, /data-local-import-transfer-note.*textContent = copy\.transferNote/);
  assert.match(module, /только на этом устройстве/);
  assert.match(module, /осы құрылғыда ғана/);
  assert.match(module, /on this device only/);
  assert.match(module, /Академия прогресінің профилін бөлек таңдауға болады/);
  assert.match(module, /для прогресса Академии можно выбрать отдельный профиль/);
  assert.match(module, /Academy progress can use a separate profile/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(module, new RegExp(`${locale}: \\{`));
  assert.doesNotMatch(module, /supabase|fetch\(|XMLHttpRequest|navigator\.sendBeacon|service_role|secret_key/i);
  assert.match(worker, /local-learning-import\.mjs\?v=4/);
  assert.match(worker, /legal-case-learning-shell-v174/);
});
