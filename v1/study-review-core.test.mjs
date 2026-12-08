import assert from 'node:assert/strict';
import test from 'node:test';
import {
  dueStudyReviewIds, readStudyReviewSchedule, REVIEW_INTERVALS_MS, sanitizeStudyReviewSchedule,
  studyReviewStorageKey, writeStudyReview,
} from '../study-review-core.mjs';

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    values,
  };
}

test('review schedules use an opaque profile key and reject unsafe scopes', () => {
  assert.equal(studyReviewStorageKey('guest'), 'lc_study_review_v1:guest');
  assert.equal(studyReviewStorageKey('u_123e4567-e89b-12d3-a456-426614174000'), 'lc_study_review_v1:u_123e4567-e89b-12d3-a456-426614174000');
  assert.equal(studyReviewStorageKey('123456789012'), '');
  assert.equal(studyReviewStorageKey('__proto__'), '');
  assert.equal(studyReviewStorageKey('bad scope'), '');
});

test('review ratings use the four bounded intervals and preserve a bounded history', () => {
  const db = storage();
  const known = ['lc-1', 'lc-2'];
  assert.equal(writeStudyReview(db, 'guest', 'lc-1', 0, 1000, known), true);
  assert.equal(readStudyReviewSchedule(db, 'guest', known)['lc-1'].dueAt, 1000 + REVIEW_INTERVALS_MS[0]);
  assert.equal(writeStudyReview(db, 'guest', 'lc-1', 3, 2000, known), true);
  const entry = readStudyReviewSchedule(db, 'guest', known)['lc-1'];
  assert.equal(entry.dueAt, 2000 + REVIEW_INTERVALS_MS[3]);
  assert.deepEqual(entry.history, [{reviewedAt: 1000, rating: 0}, {reviewedAt: 2000, rating: 3}]);
});

test('review data is sanitized to published IDs and exact rating intervals', () => {
  const data = sanitizeStudyReviewSchedule({
    'lc-1': {reviewedAt: 1000, dueAt: 1000 + REVIEW_INTERVALS_MS[1], rating: 1, history: [{reviewedAt: 1000, rating: 1}]},
    'lc-2': {reviewedAt: 1000, dueAt: 1001, rating: 1, history: []},
    'lc-3': {reviewedAt: 1000, dueAt: 1000 + REVIEW_INTERVALS_MS[1], rating: 1, history: []},
  }, ['lc-1', 'lc-2']);
  assert.deepEqual(Object.keys(data), ['lc-1']);
  assert.deepEqual(data['lc-1'].history, [{reviewedAt: 1000, rating: 1}]);
});

test('reviews stay isolated by profile, retain rating history, and sort the due queue', () => {
  const db = storage();
  const known = ['lc-1', 'lc-2'];
  assert.equal(writeStudyReview(db, 'guest', 'lc-2', 1, 1000, known), true);
  assert.equal(writeStudyReview(db, 'u_learner-a', 'lc-1', 2, 1000, known), true);
  assert.equal(writeStudyReview(db, 'guest', 'lc-1', 0, 1000, known), true);
  assert.equal(writeStudyReview(db, 'guest', 'lc-1', 3, 2000, known), true);
  const guest = readStudyReviewSchedule(db, 'guest', known);
  assert.deepEqual(guest['lc-1'].history, [{reviewedAt: 1000, rating: 0}, {reviewedAt: 2000, rating: 3}]);
  assert.deepEqual(dueStudyReviewIds(db, 'guest', 1000 + REVIEW_INTERVALS_MS[1], known), ['lc-2']);
  assert.deepEqual(dueStudyReviewIds(db, 'u_learner-a', 1000 + REVIEW_INTERVALS_MS[2], known), ['lc-1']);
});

test('invalid review writes and storage failures leave existing records untouched', () => {
  const db = storage();
  assert.equal(writeStudyReview(db, 'guest', 'unknown', 1, 1000, ['lc-1']), false);
  assert.equal(writeStudyReview(db, 'guest', 'lc-1', 9, 1000, ['lc-1']), false);
  assert.equal(writeStudyReview(db, '__proto__', 'lc-1', 1, 1000, ['lc-1']), false);
  assert.deepEqual(db.values, new Map());
  const failing = {getItem: () => null, setItem() { throw new Error('quota'); }};
  assert.equal(writeStudyReview(failing, 'guest', 'lc-1', 1, 1000, ['lc-1']), false);
});
