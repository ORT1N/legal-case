const STORAGE_PREFIX = 'lc_study_review_v1:';
const MAX_HISTORY = 20;
const MAX_FUTURE = Date.UTC(2100, 0, 1);
export const REVIEW_INTERVALS_MS = Object.freeze([10 * 60 * 1000, 24 * 60 * 60 * 1000, 3 * 24 * 60 * 60 * 1000, 7 * 24 * 60 * 60 * 1000]);

function validScope(scope) {
  return typeof scope === 'string' && /^[A-Za-z0-9_-]{1,100}$/.test(scope)
    && !/^\d{12}$/.test(scope)
    && !['__proto__', 'constructor', 'prototype'].includes(scope);
}

function validCase(caseId, caseIds) {
  return typeof caseId === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(caseId)
    && !['__proto__', 'constructor', 'prototype'].includes(caseId)
    && (!caseIds || caseIds.has(caseId));
}

function validRating(value) {
  return Number.isInteger(value) && value >= 0 && value < REVIEW_INTERVALS_MS.length;
}

function normalizeHistory(history, reviewedAt) {
  if (!Array.isArray(history)) return [];
  return history.filter(item => item && Number.isSafeInteger(item.reviewedAt) && item.reviewedAt >= 0
      && item.reviewedAt <= reviewedAt && validRating(item.rating))
    .map(item => ({reviewedAt: item.reviewedAt, rating: item.rating}))
    .sort((a, b) => a.reviewedAt - b.reviewedAt)
    .slice(-MAX_HISTORY);
}

export function studyReviewStorageKey(scope = 'guest') {
  return validScope(scope) ? `${STORAGE_PREFIX}${scope}` : '';
}

export function sanitizeStudyReviewSchedule(value, caseIds = null) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const knownCases = caseIds ? new Set(caseIds) : null;
  const result = Object.create(null);
  for (const [caseId, entry] of Object.entries(value).slice(0, 10000)) {
    if (!validCase(caseId, knownCases) || !entry || typeof entry !== 'object' || Array.isArray(entry)
      || !Number.isSafeInteger(entry.reviewedAt) || entry.reviewedAt < 0 || entry.reviewedAt >= MAX_FUTURE
      || !validRating(entry.rating)) continue;
    const dueAt = entry.reviewedAt + REVIEW_INTERVALS_MS[entry.rating];
    if (!Number.isSafeInteger(entry.dueAt) || entry.dueAt !== dueAt || dueAt >= MAX_FUTURE) continue;
    const history = normalizeHistory(entry.history, entry.reviewedAt);
    const latest = history.at(-1);
    if (!latest || latest.reviewedAt !== entry.reviewedAt || latest.rating !== entry.rating) {
      history.push({reviewedAt: entry.reviewedAt, rating: entry.rating});
    }
    result[caseId] = {reviewedAt: entry.reviewedAt, dueAt, rating: entry.rating, history: history.slice(-MAX_HISTORY)};
  }
  return result;
}

export function readStudyReviewSchedule(storage, scope = 'guest', caseIds = null) {
  const key = studyReviewStorageKey(scope);
  if (!storage || !key) return {};
  try {
    const value = JSON.parse(storage.getItem(key) || '{}');
    return sanitizeStudyReviewSchedule(value, caseIds);
  } catch { return {}; }
}

export function writeStudyReview(storage, scope, caseId, rating, reviewedAt = Date.now(), caseIds = null) {
  const key = studyReviewStorageKey(scope);
  const knownCases = caseIds ? new Set(caseIds) : null;
  if (!storage || !key || !validCase(caseId, knownCases) || !validRating(rating)
    || !Number.isSafeInteger(reviewedAt) || reviewedAt < 0 || reviewedAt >= MAX_FUTURE) return false;
  const schedule = readStudyReviewSchedule(storage, scope, caseIds);
  const previous = schedule[caseId]?.history ?? [];
  schedule[caseId] = {
    reviewedAt,
    dueAt: reviewedAt + REVIEW_INTERVALS_MS[rating],
    rating,
    history: [...previous, {reviewedAt, rating}].slice(-MAX_HISTORY),
  };
  try {
    storage.setItem(key, JSON.stringify(schedule));
    return true;
  } catch { return false; }
}

export function dueStudyReviewIds(storage, scope = 'guest', now = Date.now(), caseIds = null) {
  if (!Number.isSafeInteger(now) || now < 0) return [];
  return Object.entries(readStudyReviewSchedule(storage, scope, caseIds))
    .filter(([, entry]) => entry.dueAt <= now)
    .sort(([idA, a], [idB, b]) => a.dueAt - b.dueAt || idA.localeCompare(idB))
    .map(([caseId]) => caseId);
}
