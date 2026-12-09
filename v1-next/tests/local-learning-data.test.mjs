import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LOCAL_LEARNING_DATA_KEY, buildLocalLearningExport, clearLocalLearningData, mergeLegacyLearningExport,
  LEGACY_GUEST_ACADEMY_KEY, LEGACY_GUEST_BOOKMARKS_KEY, LEGACY_GUEST_PROGRESS_KEY,
  migrateLegacyGuestData, parseLegacyLearningExport, readLocalLearningData, readLocalPosition,
  toggleLocalBookmark, writeLocalCaseDraft, writeLocalPosition, writeLocalReview, dueLocalReviews,
  recordLocalAnswerAttempt,
} from '../lib/local-learning-data.mjs';

const options = {'lc-1': 3, 'lc-2': 4, 'lc-3': 2};
function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: key => data.delete(key),
    key: index => [...data.keys()][index] ?? null,
    get length() { return data.size; },
    snapshot: () => Object.fromEntries(data),
  };
}
function oldExport(learning) {
  return JSON.stringify({format: 'LEGAL CASE local learning data export', schemaVersion: 1, learning});
}

test('clears only the selected local profile and removes legacy guest learning data only for guest scope', () => {
  const store = storage({
    [`${LOCAL_LEARNING_DATA_KEY}:account:account-a`]: '{"schemaVersion":1}',
    [`${LOCAL_LEARNING_DATA_KEY}:account:account-b`]: '{"schemaVersion":1}',
    [LOCAL_LEARNING_DATA_KEY]: '{"schemaVersion":1}',
    [LEGACY_GUEST_PROGRESS_KEY]: 'legacy-progress',
    [LEGACY_GUEST_BOOKMARKS_KEY]: 'legacy-bookmarks',
    [LEGACY_GUEST_ACADEMY_KEY]: 'legacy-academy',
    'site-language': 'en',
  });

  assert.equal(clearLocalLearningData(store, 'account-a'), true);
  assert.equal(store.getItem(`${LOCAL_LEARNING_DATA_KEY}:account:account-a`), null);
  assert.notEqual(store.getItem(`${LOCAL_LEARNING_DATA_KEY}:account:account-b`), null);
  assert.notEqual(store.getItem(LOCAL_LEARNING_DATA_KEY), null);
  assert.notEqual(store.getItem(LEGACY_GUEST_PROGRESS_KEY), null);
  assert.equal(store.getItem('site-language'), 'en');

  clearLocalLearningData(store, 'guest');
  assert.equal(store.getItem(LOCAL_LEARNING_DATA_KEY), null);
  assert.equal(store.getItem(LEGACY_GUEST_PROGRESS_KEY), null);
  assert.equal(store.getItem(LEGACY_GUEST_BOOKMARKS_KEY), null);
  assert.equal(store.getItem(LEGACY_GUEST_ACADEMY_KEY), null);
  assert.notEqual(store.getItem(`${LOCAL_LEARNING_DATA_KEY}:account:account-b`), null);
});

test('refuses to clear data when the profile scope or storage cannot be verified', () => {
  assert.throws(() => clearLocalLearningData(null, 'account-a'));
  assert.throws(() => clearLocalLearningData(storage(), 'bad scope'));
});

test('imports only known cases and bounded answer, bookmark, note, and Academy data', () => {
  const imported = parseLegacyLearningExport(oldExport({
    caseProgress: [
      {caseId: 'lc-1', selectedOption: 2},
      {caseId: 'lc-2', selectedOption: 8},
      {caseId: 'not-published', selectedOption: 0},
      {caseId: 'lc-3', selectedOption: 0},
    ],
    bookmarks: ['lc-1', 'lc-1', 'unknown'],
    caseDrafts: [{caseId: 'lc-2', text: 'Study note'}, {caseId: 'unknown', text: 'discard'}],
    academy: {courses: {civil: {done: ['lc-1'], lastIndex: 1, attempts: 2, correct: 1, answers: {'lc-1': 1}}}, exams: []},
  }), options);
  assert.deepEqual({...imported.caseProgress}, {'lc-1': 2, 'lc-3': 0});
  assert.deepEqual(imported.bookmarks, ['lc-1']);
  assert.deepEqual({...imported.caseDrafts}, {'lc-2': 'Study note'});
  assert.equal(imported.academy.courses.civil.answers['lc-1'], 1);
  assert.equal(imported.academyAnswers['lc-1'], 1);
});

test('merge preserves existing answers and notes while combining bookmarks and Academy history', () => {
  const store = storage();
  const imported = parseLegacyLearningExport(oldExport({
    caseProgress: [{caseId: 'lc-1', selectedOption: 2}, {caseId: 'lc-2', selectedOption: 1}],
    bookmarks: ['lc-1'],
    caseDrafts: [{caseId: 'lc-1', text: 'Imported note'}, {caseId: 'lc-2', text: 'Second note'}],
    academy: {courses: {civil: {done: ['lc-1'], lastIndex: 1, attempts: 2, correct: 1, answers: {'lc-1': 2}}}, exams: []},
  }), options);
  writeLocalPosition(store, 'cases', 'lc-1', 1, 3, options);
  writeLocalCaseDraft(store, 'lc-1', 'Keep this note', options);
  toggleLocalBookmark(store, 'lc-2', options);

  const result = mergeLegacyLearningExport(store, imported, options);
  const merged = readLocalLearningData(store, options);
  assert.deepEqual(result, {answers: 2, bookmarks: 1, notes: 2, academyCourses: 1});
  assert.equal(readLocalPosition(store, 'cases', 'lc-1', 3, options), 1);
  assert.equal(readLocalPosition(store, 'cases', 'lc-2', 4, options), 2);
  assert.equal(merged.caseDrafts['lc-1'], 'Keep this note');
  assert.equal(merged.caseDrafts['lc-2'], 'Second note');
  assert.deepEqual(merged.bookmarks, ['lc-2', 'lc-1']);
  assert.deepEqual(merged.academy.courses.civil.done, ['lc-1']);
});

test('local answers, bookmarks, and notes round-trip through the LEGAL CASE export without identity fields', () => {
  const store = storage();
  assert.equal(writeLocalPosition(store, 'cases', 'lc-1', 3, 3, options), true);
  assert.equal(writeLocalPosition(store, 'academy', 'lc-2', 4, 4, options), true);
  assert.equal(writeLocalPosition(store, 'exam', 'practice-questions-v1', 4, 10, options), true);
  assert.equal(toggleLocalBookmark(store, 'lc-2', options), true);
  assert.equal(writeLocalCaseDraft(store, 'lc-2', 'Local note', options), true);
  const exported = buildLocalLearningExport(store, options, '2026-12-07T12:00:00Z');
  const serialized = JSON.stringify(exported);
  assert.doesNotMatch(serialized, /"iin"|"email"|"password"|auth\.sessions|user_id/i);

  const restored = storage();
  mergeLegacyLearningExport(restored, parseLegacyLearningExport(serialized, options), options);
  assert.equal(readLocalPosition(restored, 'cases', 'lc-1', 3, options), 3);
  assert.equal(readLocalPosition(restored, 'academy', 'lc-2', 4, options), 4);
  assert.equal(readLocalPosition(restored, 'exam', 'practice-questions-v1', 10, options), 4);
  assert.deepEqual(readLocalLearningData(restored, options).bookmarks, ['lc-2']);
  assert.equal(readLocalLearningData(restored, options).caseDrafts['lc-2'], 'Local note');
});

test('review schedule is validated, scoped per account, and included in local export and restore', () => {
  const store = storage();
  assert.equal(writeLocalReview(store, 'lc-1', 0, 1000, options, 'account-a'), true);
  assert.equal(writeLocalReview(store, 'lc-2', 3, 1000, options, 'account-b'), true);
  assert.deepEqual(dueLocalReviews(store, 601000, options, 'account-a'), ['lc-1']);
  assert.deepEqual(dueLocalReviews(store, 601000, options, 'account-b'), []);
  assert.equal(writeLocalReview(store, 'unknown', 2, 1000, options), false);
  assert.equal(writeLocalReview(store, 'lc-1', 4, 1000, options), false);
  const exported = buildLocalLearningExport(store, options, '2026-12-08T12:00:00Z', 'account-a');
  assert.deepEqual({...exported.learning.reviewSchedule}, {'lc-1': {reviewedAt: 1000, dueAt: 601000, rating: 0, history: [{reviewedAt: 1000, rating: 0}]}});
  const restored = storage();
  const imported = parseLegacyLearningExport(JSON.stringify(exported), options);
  mergeLegacyLearningExport(restored, imported, options, 'account-a');
  assert.deepEqual(dueLocalReviews(restored, 601000, options, 'account-a'), ['lc-1']);
  assert.deepEqual(dueLocalReviews(restored, 601000, options, 'guest'), []);
});

test('keeps a bounded, exportable history of review ratings and upgrades older schedule entries', () => {
  const store = storage();
  for (let i = 0; i < 24; i++) assert.equal(writeLocalReview(store, 'lc-1', i % 4, 1000 + i, options), true);
  const schedule = readLocalLearningData(store, options).reviewSchedule['lc-1'];
  assert.equal(schedule.history.length, 20);
  assert.deepEqual(schedule.history[0], {reviewedAt: 1004, rating: 0});
  assert.deepEqual(schedule.history.at(-1), {reviewedAt: 1023, rating: 3});
  const imported = parseLegacyLearningExport(oldExport({reviewSchedule: {
    'lc-2': {reviewedAt: 2000, dueAt: 3000, rating: 2},
  }}), options);
  assert.deepEqual(imported.reviewSchedule['lc-2'].history, [{reviewedAt: 2000, rating: 2}]);
  const serialized = buildLocalLearningExport(store, options, '2026-12-08T12:00:00Z');
  const restored = storage();
  mergeLegacyLearningExport(restored, parseLegacyLearningExport(JSON.stringify(serialized), options), options);
  assert.deepEqual(readLocalLearningData(restored, options).reviewSchedule['lc-1'].history, schedule.history);
});

test('answer history is local, scoped, bounded, validated, and survives export and merge', () => {
  const store = storage();
  assert.equal(recordLocalAnswerAttempt(store, 'cases', 'lc-1', 1, true, 1000, options, 'account-a'), true);
  assert.equal(recordLocalAnswerAttempt(store, 'academy', 'lc-2', 3, false, 2000, options, 'account-a'), true);
  assert.equal(recordLocalAnswerAttempt(store, 'study', 'lc-1', 1, true, 3000, options), false);
  assert.equal(recordLocalAnswerAttempt(store, 'cases', 'unknown', 0, true, 3000, options), false);
  assert.equal(recordLocalAnswerAttempt(store, 'cases', 'lc-1', 3, false, 3000, options), false);
  assert.equal(readLocalLearningData(store, options, 'guest').answerHistory.length, 0);
  const history = readLocalLearningData(store, options, 'account-a').answerHistory;
  assert.deepEqual(history, [
    {module: 'cases', caseId: 'lc-1', selectedOption: 1, correct: true, attemptedAt: 1000},
    {module: 'academy', caseId: 'lc-2', selectedOption: 3, correct: false, attemptedAt: 2000},
  ]);
  const exported = buildLocalLearningExport(store, options, '2026-12-08T12:00:00Z', 'account-a');
  assert.deepEqual(exported.learning.answerHistory, history);
  assert.doesNotMatch(JSON.stringify(exported), /"(?:email|iin|password|user_id)"\s*:/i);
  const restored = storage();
  mergeLegacyLearningExport(restored, parseLegacyLearningExport(JSON.stringify(exported), options), options, 'account-a');
  assert.deepEqual(readLocalLearningData(restored, options, 'account-a').answerHistory, history);
  mergeLegacyLearningExport(restored, parseLegacyLearningExport(JSON.stringify(exported), options), options, 'account-a');
  assert.deepEqual(readLocalLearningData(restored, options, 'account-a').answerHistory, history);
});

test('answer history retains only the latest 500 valid events', () => {
  const store = storage();
  for (let i = 0; i < 510; i++) assert.equal(recordLocalAnswerAttempt(store, 'cases', 'lc-1', i % 3, i % 2 === 0, i + 1, options), true);
  const history = readLocalLearningData(store, options).answerHistory;
  assert.equal(history.length, 500);
  assert.equal(history[0].attemptedAt, 11);
  assert.equal(history.at(-1).attemptedAt, 510);
});

test('review import discards unknown cases and invalid dates or ratings', () => {
  const imported = parseLegacyLearningExport(oldExport({reviewSchedule: {
    'lc-1': {reviewedAt: 500, dueAt: 400, rating: 1},
    'lc-2': {reviewedAt: 100, dueAt: 200, rating: 8},
    unknown: {reviewedAt: 100, dueAt: 200, rating: 1},
    'lc-3': {reviewedAt: 100, dueAt: 200, rating: 2},
  }}), options);
  assert.deepEqual({...imported.reviewSchedule}, {'lc-3': {reviewedAt: 100, dueAt: 200, rating: 2, history: [{reviewedAt: 100, rating: 2}]}});
});

test('rejects invalid, oversized, and unsupported exports without changing stored data', () => {
  const store = storage({[LOCAL_LEARNING_DATA_KEY]: '{"schemaVersion":1}'});
  const before = store.snapshot();
  assert.throws(() => parseLegacyLearningExport('not json', options));
  assert.throws(() => parseLegacyLearningExport(' '.repeat(5 * 1024 * 1024 + 1), options));
  assert.throws(() => parseLegacyLearningExport(JSON.stringify({format: 'unknown', schemaVersion: 1, learning: {}}), options));
  assert.deepEqual(store.snapshot(), before);
});

test('storage quota errors leave the previous record intact', () => {
  const seed = storage();
  writeLocalPosition(seed, 'cases', 'lc-1', 1, 3, options);
  const before = seed.getItem(LOCAL_LEARNING_DATA_KEY);
  const quota = {getItem: seed.getItem, setItem: () => {throw new Error('quota exceeded');}};
  assert.throws(() => writeLocalPosition(quota, 'cases', 'lc-1', 2, 3, options));
  assert.equal(seed.getItem(LOCAL_LEARNING_DATA_KEY), before);
});

test('guest and each signed-in account keep separate local learning records', () => {
  const store = storage();
  writeLocalPosition(store, 'cases', 'lc-1', 1, 3, options, 'account-a');
  writeLocalCaseDraft(store, 'lc-1', 'Account A note', options, 'account-a');
  toggleLocalBookmark(store, 'lc-1', options, 'account-a');
  writeLocalPosition(store, 'cases', 'lc-1', 2, 3, options, 'account-b');
  writeLocalCaseDraft(store, 'lc-1', 'Account B note', options, 'account-b');
  writeLocalPosition(store, 'cases', 'lc-1', 3, 3, options, 'guest');

  assert.equal(readLocalPosition(store, 'cases', 'lc-1', 3, options, 'account-a'), 1);
  assert.equal(readLocalPosition(store, 'cases', 'lc-1', 3, options, 'account-b'), 2);
  assert.equal(readLocalPosition(store, 'cases', 'lc-1', 3, options, 'guest'), 3);
  assert.equal(readLocalLearningData(store, options, 'account-a').caseDrafts['lc-1'], 'Account A note');
  assert.equal(readLocalLearningData(store, options, 'account-b').caseDrafts['lc-1'], 'Account B note');
  assert.deepEqual(readLocalLearningData(store, options, 'account-a').bookmarks, ['lc-1']);
  assert.deepEqual(readLocalLearningData(store, options, 'account-b').bookmarks, []);
});

test('migrates only legacy guest learning records and leaves every source key untouched', () => {
  const profileKey = 'lc_current_user_v2_competition5';
  const profileProgressKey = 'lc_user_progress_map_v3_competition5';
  const seed = storage({
    [LEGACY_GUEST_PROGRESS_KEY]: JSON.stringify({'lc-1': 2, 'lc-2': 1, unknown: 0}),
    [LEGACY_GUEST_BOOKMARKS_KEY]: JSON.stringify(['lc-1', 'lc-3', 'not-published']),
    [LEGACY_GUEST_ACADEMY_KEY]: JSON.stringify({courses: {civil: {
      done: ['lc-1'], lastIndex: 1, attempts: 2, correct: 1, answers: {'lc-1': 1},
    }}, exams: []}),
    'lc_case_draft_v1:guest:lc-3': 'Guest note',
    [profileKey]: JSON.stringify({iin: 'never-read-as-identity'}),
    [profileProgressKey]: JSON.stringify({otherProfile: {'lc-1': 0}}),
    'lc_case_draft_v1:u_another_profile:lc-2': 'Private profile note',
  });
  writeLocalPosition(seed, 'cases', 'lc-1', 1, 3, options);
  writeLocalCaseDraft(seed, 'lc-3', 'Current candidate note', options);
  const before = seed.snapshot();

  const migrated = migrateLegacyGuestData(seed, options);
  const local = readLocalLearningData(seed, options);
  assert.deepEqual(migrated, {answers: 2, bookmarks: 2, notes: 1, academyCourses: 1});
  assert.equal(readLocalPosition(seed, 'cases', 'lc-1', 3, options), 1);
  assert.equal(readLocalPosition(seed, 'cases', 'lc-2', 4, options), 2);
  assert.equal(local.caseDrafts['lc-3'], 'Current candidate note');
  assert.deepEqual(local.bookmarks, ['lc-1', 'lc-3']);
  assert.equal(readLocalPosition(seed, 'academy', 'lc-1', 3, options), 2);
  const after = seed.snapshot();
  for (const key of [LEGACY_GUEST_PROGRESS_KEY, LEGACY_GUEST_BOOKMARKS_KEY, LEGACY_GUEST_ACADEMY_KEY,
    'lc_case_draft_v1:guest:lc-3', profileKey, profileProgressKey, 'lc_case_draft_v1:u_another_profile:lc-2']) {
    assert.equal(after[key], before[key], `${key} must remain unchanged`);
  }
});
