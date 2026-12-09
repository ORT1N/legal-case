import catalog from '../app/cases/case-catalog.generated.json' with {type: 'json'};
import {nextReview} from './study-tools.mjs';

export const LOCAL_LEARNING_DATA_KEY = 'legal-case-v1-local-learning-data-v1';
export const LEGACY_GUEST_PROGRESS_KEY = 'lc_guest_progress_v4_competition5';
export const LEGACY_GUEST_BOOKMARKS_KEY = 'lc_bookmarks_v4_competition5:guest';
export const LEGACY_GUEST_ACADEMY_KEY = 'lc_academy_progress_v2:guest';
const FORMAT = 'LEGAL CASE local learning data export';
const MAX_BYTES = 5 * 1024 * 1024;
const MAX_CASES = 10000;
const MAX_DRAFTS = 1000;
const MAX_DRAFT_LENGTH = 4000;
const MAX_ANSWER_ATTEMPTS = 500;
const SAFE_ID = /^[A-Za-z0-9_-]{1,80}$/;
const MODULES = new Set(['academy', 'cases', 'simulator', 'exam', 'study']);
const DEFAULT_CASE_OPTIONS = Object.fromEntries(catalog.cases.map(item => [item.id, item.copy.kk.choices.length]));

function scopedStorageKey(scope = 'guest') {
  if (scope === 'guest') return LOCAL_LEARNING_DATA_KEY;
  return typeof scope === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(scope)
    ? `${LOCAL_LEARNING_DATA_KEY}:account:${scope}` : '';
}

function record(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function dict() {
  return Object.create(null);
}

function notifyLocalDataUpdate() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('legal-case-local-data-updated'));
}

function safeId(value) {
  return typeof value === 'string' && SAFE_ID.test(value)
    && !['__proto__', 'constructor', 'prototype'].includes(value);
}

function caseOptionsMap(caseOptions = {}) {
  const result = dict();
  for (const [id, count] of Object.entries(caseOptions)) {
    if (safeId(id) && Number.isInteger(count) && count >= 2 && count <= 20) result[id] = count;
  }
  return result;
}

function normalizeAnswers(input, options) {
  const result = dict();
  for (const [id, selectedOption] of Object.entries(record(input)).slice(0, MAX_CASES)) {
    if (options[id] && Number.isInteger(selectedOption) && selectedOption >= 0 && selectedOption < options[id]) {
      result[id] = selectedOption;
    }
  }
  return result;
}

function normalizeCaseProgress(input, options) {
  const result = dict();
  if (!Array.isArray(input)) return result;
  for (const entry of input.slice(0, MAX_CASES)) {
    if (!entry || typeof entry !== 'object' || !options[entry.caseId]
      || !Number.isInteger(entry.selectedOption) || entry.selectedOption < 0
      || entry.selectedOption >= options[entry.caseId] || Object.hasOwn(result, entry.caseId)) continue;
    result[entry.caseId] = entry.selectedOption;
  }
  return result;
}

function normalizeIds(input, options, limit = MAX_CASES) {
  if (!Array.isArray(input)) return [];
  return [...new Set(input.filter(id => safeId(id) && options[id]))].slice(0, limit);
}

function normalizeDrafts(input, options) {
  const result = dict();
  if (!Array.isArray(input)) return result;
  for (const draft of input.slice(0, MAX_DRAFTS)) {
    if (!draft || typeof draft !== 'object' || !options[draft.caseId]
      || typeof draft.text !== 'string' || !draft.text.trim()
      || draft.text.length > MAX_DRAFT_LENGTH || Object.hasOwn(result, draft.caseId)) continue;
    result[draft.caseId] = draft.text;
  }
  return result;
}

function normalizeAcademy(input, options) {
  const source = record(input);
  const courses = dict();
  for (const [id, raw] of Object.entries(record(source.courses)).slice(0, 100)) {
    if (!safeId(id)) continue;
    const course = record(raw);
    const answers = normalizeAnswers(course.answers, options);
    const done = [...new Set((Array.isArray(course.done) ? course.done : [])
      .filter(value => safeId(value)))].slice(0, MAX_CASES);
    courses[id] = {
      done,
      lastIndex: Number.isInteger(course.lastIndex) && course.lastIndex >= 0 && course.lastIndex <= 100000 ? course.lastIndex : 0,
      attempts: Number.isInteger(course.attempts) && course.attempts >= 0 && course.attempts <= 1000000 ? course.attempts : 0,
      correct: Number.isInteger(course.correct) && course.correct >= 0 && course.correct <= 1000000 ? course.correct : 0,
      ...(Object.keys(answers).length ? {answers} : {}),
    };
  }
  const exams = (Array.isArray(source.exams) ? source.exams : []).filter(exam => exam
    && Number.isInteger(exam.score) && exam.score >= 0 && exam.score <= 100
    && typeof exam.at === 'string' && Number.isFinite(Date.parse(exam.at))
    && safeId(exam.category)).slice(-10).map(exam => ({
      at: exam.at,
      category: exam.category,
      score: exam.score,
      ...(typeof exam.attemptId === 'string' && /^[0-9a-f-]{36}$/i.test(exam.attemptId) ? {attemptId: exam.attemptId} : {}),
    }));
  return {courses, exams};
}

function flattenAcademyAnswers(academy) {
  const answers = dict();
  for (const course of Object.values(academy.courses)) {
    for (const [caseId, selectedOption] of Object.entries(course.answers ?? {})) {
      if (!Object.hasOwn(answers, caseId)) answers[caseId] = selectedOption;
    }
  }
  return answers;
}

function normalizePositions(input) {
  const positions = dict();
  for (const [key, position] of Object.entries(record(input)).slice(0, MAX_CASES)) {
    if (typeof key === 'string' && /^[a-z]+:[A-Za-z0-9_-]{1,80}$/.test(key)
      && Number.isInteger(position) && position >= 0 && position <= 100000) positions[key] = position;
  }
  return positions;
}

function normalizeReviewSchedule(input, options) {
  const schedule = dict();
  const maxDate = 253402300799999;
  for (const [caseId, raw] of Object.entries(record(input)).slice(0, MAX_CASES)) {
    if (!options[caseId]) continue;
    const entry = record(raw);
    if (!Number.isSafeInteger(entry.reviewedAt) || entry.reviewedAt < 0 || entry.reviewedAt > maxDate
      || !Number.isSafeInteger(entry.dueAt) || entry.dueAt < entry.reviewedAt || entry.dueAt > maxDate
      || !Number.isInteger(entry.rating) || entry.rating < 0 || entry.rating > 3) continue;
    const history = (Array.isArray(entry.history) ? entry.history : [{reviewedAt: entry.reviewedAt, rating: entry.rating}])
      .filter(item => item && Number.isSafeInteger(item.reviewedAt) && item.reviewedAt >= 0
        && item.reviewedAt <= entry.reviewedAt && Number.isInteger(item.rating) && item.rating >= 0 && item.rating <= 3)
      .map(item => ({reviewedAt: item.reviewedAt, rating: item.rating}))
      .sort((a, b) => a.reviewedAt - b.reviewedAt).slice(-20);
    schedule[caseId] = {reviewedAt: entry.reviewedAt, dueAt: entry.dueAt, rating: entry.rating, history};
  }
  return schedule;
}

function normalizeAnswerHistory(input, options) {
  if (!Array.isArray(input)) return [];
  return input.filter(item => item && ['academy', 'cases'].includes(item.module)
    && options[item.caseId] && Number.isInteger(item.selectedOption)
    && item.selectedOption >= 0 && item.selectedOption < options[item.caseId]
    && typeof item.correct === 'boolean' && Number.isSafeInteger(item.attemptedAt)
    && item.attemptedAt >= 0 && item.attemptedAt <= 253402300799999)
    .slice(-MAX_ANSWER_ATTEMPTS)
    .map(item => ({module: item.module, caseId: item.caseId, selectedOption: item.selectedOption,
      correct: item.correct, attemptedAt: item.attemptedAt}));
}

function mergeAnswerHistory(incoming, existing, options) {
  const events = [...normalizeAnswerHistory(incoming, options), ...normalizeAnswerHistory(existing, options)];
  const unique = new Map(events.map(item => [JSON.stringify(item), item]));
  return [...unique.values()].sort((a, b) => a.attemptedAt - b.attemptedAt).slice(-MAX_ANSWER_ATTEMPTS);
}

function parseStore(raw, options) {
  let source = {};
  try { source = record(JSON.parse(raw || '{}')); } catch {}
  if (source.schemaVersion !== 1) source = {};
  const academy = normalizeAcademy(source.academy, options);
  return {
    schemaVersion: 1,
    caseProgress: normalizeAnswers(source.caseProgress, options),
    bookmarks: normalizeIds(source.bookmarks, options),
    caseDrafts: normalizeDrafts(Object.entries(record(source.caseDrafts)).map(([caseId, text]) => ({caseId, text})), options),
    academy,
    academyAnswers: {...flattenAcademyAnswers(academy), ...normalizeAnswers(source.academyAnswers, options)},
    positions: normalizePositions(source.positions),
    reviewSchedule: normalizeReviewSchedule(source.reviewSchedule, options),
    answerHistory: normalizeAnswerHistory(source.answerHistory, options),
  };
}

export function parseLegacyLearningExport(text, caseOptions = DEFAULT_CASE_OPTIONS) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).byteLength > MAX_BYTES) throw new Error('Invalid file size');
  let data;
  try { data = JSON.parse(text); } catch { throw new Error('Invalid JSON'); }
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.format !== FORMAT
    || data.schemaVersion !== 1 || !data.learning || typeof data.learning !== 'object' || Array.isArray(data.learning)) {
    throw new Error('Unsupported LEGAL CASE export');
  }
  const options = caseOptionsMap(caseOptions);
  const learning = data.learning;
  const academy = normalizeAcademy(learning.academy, options);
  const caseProgress = normalizeCaseProgress(learning.caseProgress, options);
  return {
    schemaVersion: 1,
    caseProgress,
    bookmarks: normalizeIds(learning.bookmarks, options),
    caseDrafts: normalizeDrafts(learning.caseDrafts, options),
    academy,
    academyAnswers: flattenAcademyAnswers(academy),
    positions: normalizePositions(learning.positions),
    reviewSchedule: normalizeReviewSchedule(learning.reviewSchedule, options),
    answerHistory: normalizeAnswerHistory(learning.answerHistory, options),
  };
}

function mergeAcademy(existing, incoming, options) {
  const current = normalizeAcademy(existing, options);
  const added = normalizeAcademy(incoming, options);
  for (const [id, next] of Object.entries(added.courses)) {
    const previous = current.courses[id] ?? {done: [], lastIndex: 0, attempts: 0, correct: 0};
    const answers = {...(next.answers ?? {}), ...(previous.answers ?? {})};
    current.courses[id] = {
      done: [...new Set([...previous.done, ...next.done])].slice(0, MAX_CASES),
      lastIndex: Math.max(previous.lastIndex, next.lastIndex),
      attempts: Math.max(previous.attempts, next.attempts),
      correct: Math.max(previous.correct, next.correct),
      ...(Object.keys(answers).length ? {answers} : {}),
    };
  }
  const exams = new Map();
  for (const exam of [...added.exams, ...current.exams]) {
    exams.set(exam.attemptId || `${exam.at}|${exam.category}|${exam.score}`, exam);
  }
  current.exams = [...exams.values()].slice(-10);
  return current;
}

export function readLocalLearningData(storage, caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  const key = scopedStorageKey(scope);
  if (!storage || !key) return parseStore(null, caseOptions);
  try { return parseStore(storage.getItem(key), caseOptions); }
  catch { return parseStore(null, caseOptions); }
}

export function clearLocalLearningData(storage, scope = 'guest') {
  const key = scopedStorageKey(scope);
  if (!storage || !key || typeof storage.removeItem !== 'function') throw new Error('Invalid local storage scope');
  storage.removeItem(key);
  if (scope === 'guest') {
    storage.removeItem(LEGACY_GUEST_PROGRESS_KEY);
    storage.removeItem(LEGACY_GUEST_BOOKMARKS_KEY);
    storage.removeItem(LEGACY_GUEST_ACADEMY_KEY);
  }
  notifyLocalDataUpdate();
  return true;
}

export function mergeLegacyLearningExport(storage, imported, caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  const key = scopedStorageKey(scope);
  if (!storage || !key || !imported || imported.schemaVersion !== 1) throw new Error('Invalid local import');
  const options = caseOptionsMap(caseOptions);
  const current = readLocalLearningData(storage, options, scope);
  const next = {
    schemaVersion: 1,
    caseProgress: {...imported.caseProgress, ...current.caseProgress},
    bookmarks: [...new Set([...current.bookmarks, ...imported.bookmarks])].slice(0, MAX_CASES),
    caseDrafts: {...imported.caseDrafts, ...current.caseDrafts},
    academy: mergeAcademy(current.academy, imported.academy, options),
    academyAnswers: {...imported.academyAnswers, ...current.academyAnswers},
    positions: {...imported.positions, ...current.positions},
    reviewSchedule: mergeReviewSchedule(imported.reviewSchedule, current.reviewSchedule, options),
    answerHistory: mergeAnswerHistory(imported.answerHistory, current.answerHistory, options),
  };
  storage.setItem(key, JSON.stringify(next));
  notifyLocalDataUpdate();
  return {
    answers: Object.keys(imported.caseProgress).length,
    bookmarks: imported.bookmarks.length,
    notes: Object.keys(imported.caseDrafts).length,
    academyCourses: Object.keys(imported.academy.courses).length,
  };
}

function mergeReviewSchedule(incoming, existing, options) {
  const merged = dict();
  const imported = normalizeReviewSchedule(incoming, options);
  const current = normalizeReviewSchedule(existing, options);
  for (const caseId of new Set([...Object.keys(imported), ...Object.keys(current)])) {
    const entries = [imported[caseId], current[caseId]].filter(Boolean);
    const latest = entries.reduce((a, b) => a.reviewedAt >= b.reviewedAt ? a : b);
    const history = entries.flatMap(entry => entry.history).sort((a, b) => a.reviewedAt - b.reviewedAt).slice(-20);
    merged[caseId] = {...latest, history};
  }
  return merged;
}

export function migrateLegacyGuestData(storage, caseOptions = DEFAULT_CASE_OPTIONS) {
  if (!storage) return {answers: 0, bookmarks: 0, notes: 0, academyCourses: 0};
  const options = caseOptionsMap(caseOptions);
  let legacyAnswers = dict();
  let legacyBookmarks = [];
  let legacyAcademy = {courses: dict(), exams: []};
  const legacyDrafts = dict();
  try { legacyAnswers = normalizeAnswers(JSON.parse(storage.getItem(LEGACY_GUEST_PROGRESS_KEY) || '{}'), options); } catch {}
  try { legacyBookmarks = normalizeIds(JSON.parse(storage.getItem(LEGACY_GUEST_BOOKMARKS_KEY) || '[]'), options); } catch {}
  try { legacyAcademy = normalizeAcademy(JSON.parse(storage.getItem(LEGACY_GUEST_ACADEMY_KEY) || '{}'), options); } catch {}
  try {
    const count = Math.min(Number.isInteger(storage.length) ? storage.length : 0, 10000);
    for (let index = 0; index < count && Object.keys(legacyDrafts).length < MAX_DRAFTS; index++) {
      const key = storage.key(index);
      if (typeof key !== 'string' || !key.startsWith('lc_case_draft_v1:guest:')) continue;
      let caseId;
      try { caseId = decodeURIComponent(key.slice('lc_case_draft_v1:guest:'.length)); } catch { continue; }
      const text = storage.getItem(key);
      if (options[caseId] && typeof text === 'string' && text.trim() && text.length <= MAX_DRAFT_LENGTH) legacyDrafts[caseId] = text;
    }
  } catch {}
  const importedCount = Object.keys(legacyAnswers).length + legacyBookmarks.length
    + Object.keys(legacyDrafts).length + Object.keys(legacyAcademy.courses).length;
  if (!importedCount) return {answers: 0, bookmarks: 0, notes: 0, academyCourses: 0};

  const current = readLocalLearningData(storage, options, 'guest');
  const answers = {...legacyAnswers, ...current.caseProgress};
  const bookmarks = [...new Set([...current.bookmarks, ...legacyBookmarks])].slice(0, MAX_CASES);
  const caseDrafts = {...legacyDrafts, ...current.caseDrafts};
  const academy = mergeAcademy(current.academy, legacyAcademy, options);
  storage.setItem(LOCAL_LEARNING_DATA_KEY, JSON.stringify({
    ...current,
    caseProgress: answers,
    bookmarks,
    caseDrafts,
    academy,
    academyAnswers: {...flattenAcademyAnswers(academy), ...current.academyAnswers},
  }));
  notifyLocalDataUpdate();
  return {
    answers: Object.keys(legacyAnswers).length,
    bookmarks: legacyBookmarks.length,
    notes: Object.keys(legacyDrafts).length,
    academyCourses: Object.keys(legacyAcademy.courses).length,
  };
}

export function readLocalPosition(storage, module, item, maximum, caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  if (!MODULES.has(module) || !safeId(item) || !Number.isInteger(maximum) || maximum < 0) return 0;
  const data = readLocalLearningData(storage, caseOptions, scope);
  const selectedOption = module === 'cases' ? data.caseProgress[item]
    : module === 'academy' ? data.academyAnswers[item] : undefined;
  if (Number.isInteger(selectedOption) && selectedOption >= 0 && selectedOption < maximum) return selectedOption + 1;
  const position = data.positions[`${module}:${item}`];
  return Number.isInteger(position) && position >= 0 && position <= maximum ? position : 0;
}

export function writeLocalPosition(storage, module, item, position, maximum, caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  if (!storage || !MODULES.has(module) || !safeId(item) || !Number.isInteger(position)
    || !Number.isInteger(maximum) || maximum < 0 || position < 0 || position > maximum) return false;
  const key = scopedStorageKey(scope);
  if (!key) return false;
  const options = caseOptionsMap(caseOptions);
  const data = readLocalLearningData(storage, options, scope);
  if (module === 'cases' || module === 'academy') {
    const limit = options[item];
    if (!limit || position > limit) return false;
    const answers = module === 'cases' ? data.caseProgress : data.academyAnswers;
    if (position === 0) delete answers[item];
    else answers[item] = position - 1;
    if (module === 'academy' && position > 0) {
      const candidate = data.academy.courses.v1_next ?? {done: [], lastIndex: 0, attempts: 0, correct: 0, answers: dict()};
      candidate.done = [...new Set([...(candidate.done ?? []), item])].slice(0, MAX_CASES);
      candidate.answers ??= dict();
      candidate.answers[item] = position - 1;
      data.academy.courses.v1_next = candidate;
    }
  } else {
    const key = `${module}:${item}`;
    if (position === 0) delete data.positions[key];
    else data.positions[key] = position;
  }
  storage.setItem(key, JSON.stringify(data));
  notifyLocalDataUpdate();
  return true;
}

export function writeLocalReview(storage, caseId, rating, reviewedAt = Date.now(), caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  const options = caseOptionsMap(caseOptions);
  const key = scopedStorageKey(scope);
  if (!storage || !key || !options[caseId] || !Number.isInteger(rating) || rating < 0 || rating > 3
    || !Number.isSafeInteger(reviewedAt) || reviewedAt < 0) return false;
  const dueAt = nextReview(reviewedAt, rating);
  if (dueAt === null) return false;
  const data = readLocalLearningData(storage, options, scope);
  const previous = data.reviewSchedule[caseId];
  data.reviewSchedule[caseId] = {
    reviewedAt, dueAt, rating,
    history: [...(previous?.history ?? []), {reviewedAt, rating}].slice(-20),
  };
  storage.setItem(key, JSON.stringify(data));
  notifyLocalDataUpdate();
  return true;
}

export function recordLocalAnswerAttempt(storage, module, caseId, selectedOption, correct, attemptedAt = Date.now(), caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  const options = caseOptionsMap(caseOptions);
  const key = scopedStorageKey(scope);
  if (!storage || !key || !['academy', 'cases'].includes(module) || !options[caseId]
    || !Number.isInteger(selectedOption) || selectedOption < 0 || selectedOption >= options[caseId]
    || typeof correct !== 'boolean' || !Number.isSafeInteger(attemptedAt) || attemptedAt < 0
    || attemptedAt > 253402300799999) return false;
  const data = readLocalLearningData(storage, options, scope);
  data.answerHistory = [...data.answerHistory, {module, caseId, selectedOption, correct, attemptedAt}].slice(-MAX_ANSWER_ATTEMPTS);
  storage.setItem(key, JSON.stringify(data));
  notifyLocalDataUpdate();
  return true;
}

export function dueLocalReviews(storage, now = Date.now(), caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  if (!Number.isSafeInteger(now) || now < 0) return [];
  const data = readLocalLearningData(storage, caseOptions, scope);
  return Object.entries(data.reviewSchedule)
    .filter(([, entry]) => entry.dueAt <= now)
    .map(([caseId]) => caseId);
}

export function toggleLocalBookmark(storage, caseId, caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  const options = caseOptionsMap(caseOptions);
  const key = scopedStorageKey(scope);
  if (!storage || !key || !options[caseId]) return false;
  const data = readLocalLearningData(storage, options, scope);
  const present = data.bookmarks.includes(caseId);
  data.bookmarks = present ? data.bookmarks.filter(id => id !== caseId) : [...data.bookmarks, caseId];
  storage.setItem(key, JSON.stringify(data));
  notifyLocalDataUpdate();
  return !present;
}

export function writeLocalCaseDraft(storage, caseId, text, caseOptions = DEFAULT_CASE_OPTIONS, scope = 'guest') {
  const options = caseOptionsMap(caseOptions);
  const key = scopedStorageKey(scope);
  if (!storage || !key || !options[caseId] || typeof text !== 'string' || text.length > MAX_DRAFT_LENGTH) return false;
  const data = readLocalLearningData(storage, options, scope);
  if (text.trim()) data.caseDrafts[caseId] = text;
  else delete data.caseDrafts[caseId];
  storage.setItem(key, JSON.stringify(data));
  notifyLocalDataUpdate();
  return true;
}

export function buildLocalLearningExport(storage, caseOptions = DEFAULT_CASE_OPTIONS, exportedAt = new Date().toISOString(), scope = 'guest') {
  if (!Number.isFinite(Date.parse(exportedAt))) throw new Error('Invalid export time');
  const data = readLocalLearningData(storage, caseOptions, scope);
  return {
    format: FORMAT,
    schemaVersion: 1,
    exportedAt,
    source: 'guest',
    academySource: 'same',
    scope: {
      included: ['this device learning answers', 'this device bookmarks', 'this device case notes', 'academy progress'],
      excluded: ['IIN and local account identities', 'passwords and authentication sessions', 'admin records', 'cloud account records'],
    },
    learning: {
      caseProgress: Object.entries(data.caseProgress).map(([caseId, selectedOption]) => ({caseId, selectedOption})),
      bookmarks: data.bookmarks,
      caseDrafts: Object.entries(data.caseDrafts).map(([caseId, text]) => ({caseId, text})),
      academy: data.academy,
      positions: data.positions,
      reviewSchedule: data.reviewSchedule,
      answerHistory: data.answerHistory,
    },
  };
}
