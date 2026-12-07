import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  academyProgressKey, academyScopeFor, hasLegacyAcademyProgress, hasMigratedLegacyAcademyProgress,
  legacyAcademyProgress, mergeAcademyProgress, migrateLegacyAcademyProgress, readAcademyProgress, storedCloudUserId
} from '../academy-local-progress-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
function storage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
    dump() { return Object.fromEntries(values); }
  };
}

test('Academy storage namespace separates cloud accounts, local profiles, demos, and guests', () => {
  assert.equal(academyScopeFor({ cloudUserId: 'cloud-user-a' }), 'cloud_cloud-user-a');
  assert.equal(academyScopeFor({ cloudUserId: 'cloud-user-b' }), 'cloud_cloud-user-b');
  assert.equal(academyScopeFor({ profileIin: '123456789012' }), 'profile_123456789012');
  assert.equal(academyScopeFor({ demoActive: true, profileIin: '123456789012' }), 'demo');
  assert.equal(academyScopeFor(), 'guest');
  assert.equal(academyProgressKey('guest'), 'lc_academy_progress_v2:guest');
  assert.throws(() => academyProgressKey('../private'), TypeError);
});

test('stored cloud user ID is used only to select a local namespace', () => {
  const store = storage({ 'legal-case-cloud-production-v1': JSON.stringify({ user: { id: 'account-a' } }) });
  assert.equal(storedCloudUserId(store, 'legal-case-cloud-production-v1'), 'account-a');
  assert.equal(storedCloudUserId(store, 'missing-key'), '');
  assert.equal(storedCloudUserId(storage({ key: '{broken' }), 'key'), '');
});

test('legacy shared Academy records are not read as a profile until the learner chooses migration', () => {
  const store = storage({ lc_academy_progress_v1: JSON.stringify({ courses: { labor: { done: ['case-1'], lastIndex: 1, attempts: 2, correct: 1 } }, exams: [] }) });
  assert.equal(hasLegacyAcademyProgress(store), true);
  assert.deepEqual(readAcademyProgress(store, 'profile_123456789012'), { courses: {}, exams: [] });
  assert.deepEqual(legacyAcademyProgress(store).courses.labor.done, ['case-1']);
  assert.equal(store.getItem('lc_academy_progress_v1') !== null, true);
});

test('explicit legacy migration merges without replacing profile data and leaves the old record intact', () => {
  const store = storage({
    lc_academy_progress_v1: JSON.stringify({
      courses: { labor: { done: ['case-1'], lastIndex: 4, attempts: 3, correct: 2 } },
      exams: [{ at: '2026-11-01T00:00:00Z', category: 'labor', score: 70 }]
    }),
    'lc_academy_progress_v2:cloud_account_a': JSON.stringify({ courses: { labor: { done: ['case-0'], lastIndex: 2, attempts: 1, correct: 1 } }, exams: [] })
  });
  const result = migrateLegacyAcademyProgress(store, 'cloud_account_a');
  assert.deepEqual(result, { migrated: true, courses: 1, exams: 1 });
  assert.deepEqual(readAcademyProgress(store, 'cloud_account_a').courses.labor,
    { done: ['case-0', 'case-1'], lastIndex: 4, attempts: 3, correct: 2 });
  assert.equal(store.getItem('lc_academy_progress_v1') !== null, true);
  assert.equal(hasMigratedLegacyAcademyProgress(store, 'cloud_account_a'), true);
  assert.deepEqual(migrateLegacyAcademyProgress(store, 'cloud_account_a'), { migrated: false, reason: 'already-migrated' });
});

test('Academy merges validate records, deduplicate results, and keep the latest ten exams', () => {
  const exams = Array.from({ length: 12 }, (_, i) => ({ at: `2026-11-${String(i + 1).padStart(2, '0')}T00:00:00Z`, category: 'labor', score: i }));
  const merged = mergeAcademyProgress({ courses: { labor: { done: ['a', '../bad'], lastIndex: 1 } }, exams },
    { courses: { labor: { done: ['a', 'b'], lastIndex: 3, attempts: 4, correct: 2 } }, exams: [exams[11]] });
  assert.deepEqual(merged.courses.labor, { done: ['a', 'b'], lastIndex: 3, attempts: 4, correct: 2 });
  assert.equal(merged.exams.length, 10);
  assert.equal(merged.exams.at(-1).score, 11);
});

test('profile Academies use the versioned scoped store; old shared data migrates only after confirmation action', () => {
  const html = read('academy-preview.html');
  const script = read('academy-preview-v1.5.3.mjs');
  const sw = read('sw.js');
  assert.match(html, /id="academyLegacyMigration"[^>]*hidden/);
  assert.match(html, /type="module" src="academy-preview-v1\.5\.3\.mjs\?v=v1\.5\.3"/);
  assert.match(script, /academyProgressKey\(academyScope\)/);
  assert.match(script, /migrateLegacyAcademyProgress\(localStorage,academyScope\)/);
  assert.match(script, /if\(!window\.confirm\(legacyCopy\[lang\]\.confirm\)\)return/);
  assert.match(script, /storedCloudUserId\(localStorage/);
  assert.match(sw, /academy-local-progress-core\.mjs/);
  assert.match(sw, /academy-preview-v1\.5\.3\.mjs\?v=v1\.5\.3/);
  assert.match(sw, /academy-active-exam-core\.mjs/);
});

test('case and Academy export/import offer separate destinations and never upload user data', () => {
  const exportScript = read('local-learning-export.mjs');
  const importScript = read('local-learning-import.mjs');
  const html = read('cloud-auth.html');
  assert.match(html, /id="localAcademySource"/);
  assert.match(html, /id="academyImportTarget"/);
  assert.match(exportScript, /readAcademyProgress\(localStorage, selected\.academyScope\)/);
  assert.match(exportScript, /academySource/);
  assert.match(importScript, /academyProgressKey\(academyScope\)/);
  assert.match(importScript, /academyTarget === 'cloud'/);
  assert.doesNotMatch(importScript, /fetch\(|XMLHttpRequest|navigator\.sendBeacon|service_role|secret_key/i);
});

test('failed legacy migration keeps the source and rolls back its target and marker', () => {
  const store = storage({ lc_academy_progress_v1: JSON.stringify({ courses: { labor: { done: ['one'] } } }) });
  const setItem = store.setItem;
  let count = 0;
  store.setItem = (key, value) => { count++; if (count === 2) throw new Error('quota'); setItem(key, value); };
  assert.throws(() => migrateLegacyAcademyProgress(store, 'guest'));
  assert.equal(store.getItem('lc_academy_progress_v1') !== null, true);
  assert.equal(store.getItem('lc_academy_progress_v2:guest'), null);
  assert.equal(hasMigratedLegacyAcademyProgress(store, 'guest'), false);
});
