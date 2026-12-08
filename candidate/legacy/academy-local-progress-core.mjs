export const LEGACY_ACADEMY_KEY = 'lc_academy_progress_v1';
export const ACADEMY_PROGRESS_PREFIX = 'lc_academy_progress_v2:';
const MIGRATED_PREFIX = 'lc_academy_legacy_migrated_v1:';
const SAFE_SCOPE = /^[A-Za-z0-9_-]{1,100}$/;
const SAFE_ID = /^[A-Za-z0-9_-]{1,80}$/;

function parseObject(value) {
  try {
    const parsed = JSON.parse(value || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}

function safeIds(values) {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter((id) => typeof id === 'string' && SAFE_ID.test(id)
    && !['__proto__', 'constructor', 'prototype'].includes(id)))].slice(0, 10000);
}

export function academyScopeFor({ cloudUserId = '', profileIin = '', demoActive = false } = {}) {
  if (demoActive) return 'demo';
  if (typeof cloudUserId === 'string' && SAFE_SCOPE.test(cloudUserId)) return `cloud_${cloudUserId}`;
  if (typeof profileIin === 'string' && /^\d{12}$/.test(profileIin)) return `profile_${profileIin}`;
  return 'guest';
}

export function academyProgressKey(scope) {
  if (typeof scope !== 'string' || !SAFE_SCOPE.test(scope) || scope === 'legacy') throw new TypeError('Invalid Academy profile scope');
  return `${ACADEMY_PROGRESS_PREFIX}${scope}`;
}

// This ID is used only to choose a browser-local storage namespace, never as proof of identity or authorization.
export function storedCloudUserId(storage, storageKey) {
  if (!storage || typeof storageKey !== 'string' || !storageKey) return '';
  try {
    const session = JSON.parse(storage.getItem(storageKey) || 'null');
    const id = session?.user?.id;
    return typeof id === 'string' && SAFE_SCOPE.test(id) ? id : '';
  } catch { return ''; }
}

export function sanitizeAcademyProgress(value) {
  const parsed = typeof value === 'string' ? parseObject(value) : value;
  const data = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  const courses = {};
  const rawCourses = data.courses && typeof data.courses === 'object' && !Array.isArray(data.courses) ? data.courses : {};
  for (const [id, record] of Object.entries(rawCourses).slice(0, 100)) {
    if (!SAFE_ID.test(id) || ['__proto__', 'constructor', 'prototype'].includes(id)
      || !record || typeof record !== 'object' || Array.isArray(record)) continue;
    courses[id] = {
      done: safeIds(record.done),
      lastIndex: Number.isInteger(record.lastIndex) && record.lastIndex >= 0 && record.lastIndex <= 100000 ? record.lastIndex : 0,
      attempts: Number.isInteger(record.attempts) && record.attempts >= 0 && record.attempts <= 1000000 ? record.attempts : 0,
      correct: Number.isInteger(record.correct) && record.correct >= 0 && record.correct <= 1000000 ? record.correct : 0
    };
    const rawAnswers = record.answers && typeof record.answers === 'object' && !Array.isArray(record.answers) ? record.answers : {};
    const answers = {};
    for (const [caseId, option] of Object.entries(rawAnswers).slice(0, 10000)) {
      if (SAFE_ID.test(caseId) && !['__proto__', 'constructor', 'prototype'].includes(caseId)
        && Number.isInteger(option) && option >= 0 && option <= 19) answers[caseId] = option;
    }
    if (Object.keys(answers).length) courses[id].answers = answers;
  }
  const exams = Array.isArray(data.exams) ? data.exams.filter((exam) => exam
    && Number.isInteger(exam.score) && exam.score >= 0 && exam.score <= 100
    && typeof exam.at === 'string' && Number.isFinite(Date.parse(exam.at))
    && typeof exam.category === 'string' && SAFE_ID.test(exam.category))
    .slice(0, 10).map(({ at, category, score, attemptId }) => ({
      at, category, score,
      ...(typeof attemptId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(attemptId)
        ? { attemptId } : {})
    })) : [];
  return { courses, exams };
}

export function mergeAcademyProgress(current, incoming) {
  const merged = sanitizeAcademyProgress(current);
  const added = sanitizeAcademyProgress(incoming);
  for (const [id, next] of Object.entries(added.courses)) {
    const old = merged.courses[id] || { done: [], lastIndex: 0, attempts: 0, correct: 0 };
    merged.courses[id] = {
      done: safeIds([...old.done, ...next.done]),
      lastIndex: Math.max(old.lastIndex, next.lastIndex),
      attempts: Math.max(old.attempts, next.attempts),
      correct: Math.max(old.correct, next.correct)
    };
    if (old.answers || next.answers) merged.courses[id].answers = { ...(next.answers || {}), ...(old.answers || {}) };
  }
  const exams = [...merged.exams, ...added.exams];
  const unique = new Map(added.exams.map((exam) => [exam.attemptId || `${exam.at}|${exam.category}|${exam.score}`, exam]));
  for (const exam of merged.exams) unique.set(exam.attemptId || `${exam.at}|${exam.category}|${exam.score}`, exam);
  merged.exams = [...unique.values()].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).slice(-10);
  return merged;
}

export function readAcademyProgress(storage, scope) {
  if (!storage) return { courses: {}, exams: [] };
  return sanitizeAcademyProgress(storage.getItem(academyProgressKey(scope)));
}

export function legacyAcademyProgress(storage) {
  if (!storage) return { courses: {}, exams: [] };
  return sanitizeAcademyProgress(storage.getItem(LEGACY_ACADEMY_KEY));
}

export function hasLegacyAcademyProgress(storage) {
  const legacy = legacyAcademyProgress(storage);
  return Object.keys(legacy.courses).length > 0 || legacy.exams.length > 0;
}

export function hasMigratedLegacyAcademyProgress(storage, scope) {
  if (!storage) return false;
  academyProgressKey(scope);
  return Boolean(storage.getItem(`${MIGRATED_PREFIX}${scope}`));
}

export function migrateLegacyAcademyProgress(storage, scope) {
  if (!storage) throw new TypeError('Browser storage is required');
  const targetKey = academyProgressKey(scope);
  const migratedKey = `${MIGRATED_PREFIX}${scope}`;
  if (storage.getItem(migratedKey)) return { migrated: false, reason: 'already-migrated' };
  const legacy = legacyAcademyProgress(storage);
  if (!Object.keys(legacy.courses).length && !legacy.exams.length) return { migrated: false, reason: 'empty' };
  const merged = mergeAcademyProgress(storage.getItem(targetKey), legacy);
  const previousTarget = storage.getItem(targetKey);
  const previousMarker = storage.getItem(migratedKey);
  try {
    storage.setItem(targetKey, JSON.stringify(merged));
    storage.setItem(migratedKey, new Date().toISOString());
  } catch (error) {
    try { if (previousTarget === null) storage.removeItem(targetKey); else storage.setItem(targetKey, previousTarget); } catch {}
    try { if (previousMarker === null) storage.removeItem(migratedKey); else storage.setItem(migratedKey, previousMarker); } catch {}
    throw error;
  }
  return { migrated: true, courses: Object.keys(legacy.courses).length, exams: legacy.exams.length };
}
