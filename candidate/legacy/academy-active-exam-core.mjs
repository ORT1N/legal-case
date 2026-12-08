const MAX_EXAM_AGE_MS = 24 * 60 * 60 * 1000;
const EXAM_DURATION_MS = 10 * 60 * 1000;
const SAFE_ID = /^[A-Za-z0-9_-]{1,80}$/;

function isPermutation(value) {
  return Array.isArray(value) && value.length === 4
    && value.every(item => Number.isInteger(item) && item >= 0 && item < 4)
    && new Set(value).size === 4;
}

export function normalizeActiveAcademyExam(value, publishedCases, now = Date.now()) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.version !== 1) return null;
  if (!Number.isSafeInteger(now) || !Number.isSafeInteger(value.startedAt) || !Number.isSafeInteger(value.deadline)
    || value.deadline - value.startedAt !== EXAM_DURATION_MS
    || value.startedAt > now + 60_000 || now - value.startedAt > MAX_EXAM_AGE_MS) return null;
  if (!Number.isInteger(value.pass) || value.pass < 1 || value.pass > 100) return null;
  if (typeof value.category !== 'string' || !SAFE_ID.test(value.category)) return null;
  if (!Array.isArray(publishedCases)) return null;

  const available = new Map(publishedCases.filter(item => item?.status === 'published' && typeof item.id === 'string' && SAFE_ID.test(item.id))
    .map(item => [item.id, item]));
  if (!Array.isArray(value.caseIds) || value.caseIds.length < 1 || value.caseIds.length > 10
    || new Set(value.caseIds).size !== value.caseIds.length) return null;
  const selectedCases = value.caseIds.map(id => typeof id === 'string' ? available.get(id) : null);
  if (selectedCases.some(item => !item || !Array.isArray(item.options) || item.options.length !== 4)) return null;
  if (value.category !== 'all' && selectedCases.some(item => item.category !== value.category)) return null;
  if (!Array.isArray(value.orders) || value.orders.length !== selectedCases.length || !value.orders.every(isPermutation)) return null;
  if (!Array.isArray(value.answers) || value.answers.length >= selectedCases.length
    || !value.answers.every(answer => Number.isInteger(answer) && answer >= 0 && answer < 4)) return null;

  return Object.freeze({
    version: 1,
    category: value.category,
    caseIds: Object.freeze(value.caseIds.slice()),
    orders: Object.freeze(value.orders.map(order => Object.freeze(order.slice()))),
    answers: Object.freeze(value.answers.slice()),
    startedAt: value.startedAt,
    deadline: value.deadline,
    pass: value.pass
  });
}

export function readActiveAcademyExam(storage, key, publishedCases, now = Date.now()) {
  if (!storage || typeof key !== 'string' || !key) return null;
  try {
    const raw = storage.getItem(key);
    return raw ? normalizeActiveAcademyExam(JSON.parse(raw), publishedCases, now) : null;
  } catch { return null; }
}

export function writeActiveAcademyExam(storage, key, value, publishedCases, now = Date.now()) {
  if (!storage || typeof key !== 'string' || !key) return false;
  const normalized = normalizeActiveAcademyExam(value, publishedCases, now);
  if (!normalized) return false;
  try { storage.setItem(key, JSON.stringify(normalized)); return true; } catch { return false; }
}

export function clearActiveAcademyExam(storage, key) {
  if (!storage || typeof key !== 'string' || !key) return false;
  try { storage.removeItem(key); return true; } catch { return false; }
}
