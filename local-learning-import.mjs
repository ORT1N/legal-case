const FORMAT = 'LEGAL CASE local learning data export';
const GUEST_PROGRESS_KEY = 'lc_guest_progress_v4_competition5';
const USER_KEY = 'lc_current_user_v2_competition5';
const USERS_KEY = 'lc_users_v2_competition5';
const USER_PROGRESS_KEY = 'lc_user_progress_map_v3_competition5';
const ACADEMY_KEY = 'lc_academy_progress_v1';
const BOOKMARK_PREFIX = 'lc_bookmarks_v4_competition5:';
const DRAFT_PREFIX = 'lc_case_draft_v1:';
const SAFE_KEY = /^[A-Za-z0-9_-]{1,80}$/;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_CASES = 10000;
const MAX_DRAFTS = 1000;
const MAX_DRAFT_LENGTH = 4000;
const safeKey = (value) => typeof value === 'string' && SAFE_KEY.test(value)
  && !['__proto__', 'constructor', 'prototype'].includes(value);

const COPY = {
  kk: {
    title: 'Жергілікті оқу деректерін қалпына келтіру',
    intro: 'Бұрын жүктелген LEGAL CASE JSON файлын таңдаңыз. Кейс жауаптары, таңдаулылар мен жазбалар таңдалған браузер профиліне біріктіріледі; бар жазбалар ауыстырылмайды. Академия прогресі осы браузерге ортақ сақталады. Файлда ЖСН болмайды және серверге жіберілмейді. Жазбалар жеке мәлімет қамтуы мүмкін.',
    targetLabel: 'Қабылдайтын профиль', target: { guest: 'Қонақ профилі', profile: 'Ағымдағы жергілікті профиль', demo: 'Демо сеансы' },
    file: 'Экспорт файлы', button: 'Профильге біріктіру', choose: 'Алдымен экспорт файлын таңдаңыз.',
    confirm: 'Кейс деректерін «{target}» профиліне біріктіру керек пе? Бар жауаптар мен жазбалар сақталады. Академия прогресі браузерге ортақ. Файлда ЖСН жоқ, деректер серверге жіберілмейді.',
    success: 'Оқу деректері таңдалған профильге біріктірілді.', invalid: 'Файл танылмады немесе өлшемі 5 МБ-тан үлкен.',
    failed: 'Деректерді сақтау мүмкін болмады. Қойманы тексеріп, қайта көріңіз.', cancelled: 'Импорт тоқтатылды.'
  },
  ru: {
    title: 'Восстановить локальные учебные данные',
    intro: 'Выберите ранее скачанный JSON-файл LEGAL CASE. Ответы, избранное и заметки объединятся с выбранным профилем браузера; существующие записи сохранятся. Прогресс Академии хранится в браузере совместно. В файле нет ИИН, он никуда не отправляется. Заметки могут содержать личные сведения.',
    targetLabel: 'Профиль-получатель', target: { guest: 'Гостевой профиль', profile: 'Текущий локальный профиль', demo: 'Демо-сеанс' },
    file: 'Файл экспорта', button: 'Объединить с профилем', choose: 'Сначала выберите файл экспорта.',
    confirm: 'Объединить данные по кейсам с профилем «{target}»? Существующие ответы и заметки сохранятся. Прогресс Академии общий для браузера. В файле нет ИИН, данные не отправляются на сервер.',
    success: 'Учебные данные объединены с выбранным профилем.', invalid: 'Файл не распознан или превышает 5 МБ.',
    failed: 'Не удалось сохранить данные. Проверьте хранилище и повторите попытку.', cancelled: 'Импорт отменён.'
  },
  en: {
    title: 'Restore local learning data',
    intro: 'Choose a LEGAL CASE JSON file you downloaded earlier. Case answers, bookmarks, and notes merge into the profile selected in this browser; existing entries are kept. Academy progress remains shared in this browser. The file contains no IIN and is never uploaded. Notes may contain personal information.',
    targetLabel: 'Destination profile', target: { guest: 'Guest profile', profile: 'Current local profile', demo: 'Demo session' },
    file: 'Export file', button: 'Merge into profile', choose: 'Choose an export file first.',
    confirm: 'Merge case data into “{target}”? Existing answers and notes will be kept. Academy progress is shared across this browser. The file contains no IIN, and nothing is sent to a server.',
    success: 'Learning data was merged into the selected profile.', invalid: 'The file is not recognized or is larger than 5 MB.',
    failed: 'Could not save the data. Check browser storage and try again.', cancelled: 'Import cancelled.'
  }
};

function parseObject(value) {
  try { const parsed = JSON.parse(value || '{}'); return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}; }
  catch { return {}; }
}
function parseArray(value) {
  try { const parsed = JSON.parse(value || '[]'); return Array.isArray(parsed) ? parsed : []; }
  catch { return []; }
}
function safeIds(values, limit = MAX_CASES) {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter(safeKey))].slice(0, limit);
}
function sanitizeProgress(entries) {
  if (!Array.isArray(entries)) return {};
  const result = {};
  for (const entry of entries.slice(0, MAX_CASES)) {
    if (entry && typeof entry === 'object' && safeKey(entry.caseId)
      && Number.isInteger(entry.selectedOption) && entry.selectedOption >= 0 && entry.selectedOption <= 19
      && !Object.hasOwn(result, entry.caseId)) result[entry.caseId] = entry.selectedOption;
  }
  return result;
}
function sanitizeAcademy(value) {
  const academy = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const courses = {};
  const rawCourses = academy.courses && typeof academy.courses === 'object' && !Array.isArray(academy.courses) ? academy.courses : {};
  for (const [id, record] of Object.entries(rawCourses).slice(0, 100)) {
    if (!safeKey(id) || !record || typeof record !== 'object' || Array.isArray(record)) continue;
    courses[id] = {
      done: safeIds(record.done),
      lastIndex: Number.isInteger(record.lastIndex) && record.lastIndex >= 0 && record.lastIndex <= 100000 ? record.lastIndex : 0,
      attempts: Number.isInteger(record.attempts) && record.attempts >= 0 && record.attempts <= 1000000 ? record.attempts : 0,
      correct: Number.isInteger(record.correct) && record.correct >= 0 && record.correct <= 1000000 ? record.correct : 0
    };
  }
  const exams = Array.isArray(academy.exams) ? academy.exams.filter((exam) => exam
    && Number.isInteger(exam.score) && exam.score >= 0 && exam.score <= 100
    && typeof exam.at === 'string' && Number.isFinite(Date.parse(exam.at))
    && safeKey(exam.category))
    .slice(0, 10).map(({ at, category, score }) => ({ at, category, score })) : [];
  return { courses, exams };
}
function validateExport(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.format !== FORMAT || data.schemaVersion !== 1
    || !data.learning || typeof data.learning !== 'object' || Array.isArray(data.learning)) throw new Error('Invalid export');
  const learning = data.learning;
  const progress = sanitizeProgress(learning.caseProgress);
  const bookmarks = safeIds(learning.bookmarks);
  const drafts = Array.isArray(learning.caseDrafts) ? learning.caseDrafts.slice(0, MAX_DRAFTS).filter((draft) => draft
    && typeof draft === 'object' && safeKey(draft.caseId) && typeof draft.text === 'string'
    && draft.text.trim() && draft.text.length <= MAX_DRAFT_LENGTH)
    .map(({ caseId, text }) => ({ caseId, text })) : [];
  return { progress, bookmarks, drafts, academy: sanitizeAcademy(learning.academy) };
}
function mergeAcademy(current, incoming) {
  const merged = sanitizeAcademy(current);
  for (const [id, added] of Object.entries(incoming.courses)) {
    const existing = merged.courses[id] || { done: [], lastIndex: 0, attempts: 0, correct: 0 };
    merged.courses[id] = {
      done: safeIds([...existing.done, ...added.done]),
      lastIndex: Math.max(existing.lastIndex, added.lastIndex),
      attempts: Math.max(existing.attempts, added.attempts),
      correct: Math.max(existing.correct, added.correct)
    };
  }
  const exams = [...merged.exams, ...incoming.exams];
  const unique = new Map(exams.map((exam) => [`${exam.at}|${exam.category}|${exam.score}`, exam]));
  merged.exams = [...unique.values()].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).slice(-10);
  return merged;
}

export function parseLocalLearningImport(text) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).byteLength > MAX_FILE_SIZE) throw new Error('Invalid size');
  return validateExport(JSON.parse(text));
}

export function availableImportTargets(localStorage, sessionStorage) {
  const targets = ['guest'];
  const user = parseObject(localStorage?.getItem(USER_KEY));
  if (typeof user.iin === 'string' && /^\d{12}$/.test(user.iin)) targets.push('profile');
  try { if (sessionStorage?.getItem('lc_demo5') !== null) targets.push('demo'); } catch {}
  return targets;
}

function makeDraftScope(now) {
  const fallbackId = `${now.toString(36).padStart(8, '0')}_${Math.random().toString(36).slice(2).padEnd(12, '0')}`;
  const id = globalThis.crypto?.randomUUID?.() || fallbackId;
  return `u_${id}`;
}

function targetContext({ localStorage, sessionStorage, target, now }) {
  if (target === 'guest') return {
    progressStorage: localStorage, progressKey: GUEST_PROGRESS_KEY, progress: parseObject(localStorage.getItem(GUEST_PROGRESS_KEY)),
    scope: 'guest', draftScope: 'guest', metadataWrites: []
  };
  if (target === 'demo') {
    if (!sessionStorage || sessionStorage.getItem('lc_demo5') === null) throw new Error('Demo session unavailable');
    return {
      progressStorage: sessionStorage, progressKey: 'lc_demo_progress5', progress: parseObject(sessionStorage.getItem('lc_demo_progress5')),
      scope: 'demo', draftScope: 'demo', metadataWrites: []
    };
  }
  if (target === 'profile') {
    const user = parseObject(localStorage.getItem(USER_KEY));
    if (typeof user.iin !== 'string' || !/^\d{12}$/.test(user.iin)) throw new Error('Current local profile unavailable');
    const profiles = parseObject(localStorage.getItem(USER_PROGRESS_KEY));
    const rawScope = typeof user.caseDraftScope === 'string' && /^u_[a-zA-Z0-9_-]{12,60}$/.test(user.caseDraftScope)
      ? user.caseDraftScope : makeDraftScope(now);
    const metadataWrites = [];
    if (rawScope !== user.caseDraftScope) {
      const updatedUser = { ...user, caseDraftScope: rawScope };
      const userList = parseArray(localStorage.getItem(USERS_KEY));
      const updatedUsers = userList.map((record) => record?.iin === user.iin ? { ...record, caseDraftScope: rawScope } : record);
      metadataWrites.push([localStorage, USER_KEY, JSON.stringify(updatedUser)]);
      if (updatedUsers.some((record) => record?.iin === user.iin)) metadataWrites.push([localStorage, USERS_KEY, JSON.stringify(updatedUsers)]);
    }
    const profileProgress = profiles[user.iin];
    return {
      progressStorage: localStorage, progressKey: USER_PROGRESS_KEY, progressRoot: profiles,
      progress: profileProgress && typeof profileProgress === 'object' && !Array.isArray(profileProgress) ? profileProgress : {},
      scope: user.iin, draftScope: rawScope, metadataWrites
    };
  }
  throw new Error('Unknown import target');
}

export function mergeLocalLearningImport({ localStorage, sessionStorage, imported, target = 'guest', now = Date.now() }) {
  if (!localStorage || !Number.isFinite(now)) throw new Error('Storage and valid time are required');
  const context = targetContext({ localStorage, sessionStorage, target, now });
  const incoming = validateExport(imported);
  const progress = { ...context.progress };
  for (const [id, answer] of Object.entries(incoming.progress)) if (!Object.hasOwn(progress, id)) progress[id] = answer;
  const bookmarkKey = `${BOOKMARK_PREFIX}${context.scope}`;
  const bookmarks = safeIds([...parseArray(localStorage.getItem(bookmarkKey)), ...incoming.bookmarks]);
  const academy = mergeAcademy(parseObject(localStorage.getItem(ACADEMY_KEY)), incoming.academy);
  const draftKey = (caseId) => `${DRAFT_PREFIX}${context.draftScope}:${encodeURIComponent(caseId)}`;
  const drafts = incoming.drafts.filter(({ caseId }) => localStorage.getItem(draftKey(caseId)) === null);
  const progressRoot = context.progressRoot || progress;
  if (context.progressRoot) progressRoot[context.scope] = progress;
  const writes = [
    ...context.metadataWrites,
    [context.progressStorage, context.progressKey, JSON.stringify(progressRoot)],
    [localStorage, bookmarkKey, JSON.stringify(bookmarks)],
    [localStorage, ACADEMY_KEY, JSON.stringify(academy)],
    ...drafts.map(({ caseId, text }) => [localStorage, draftKey(caseId), text])
  ];
  const previous = writes.map(([storage, key]) => [storage, key, storage.getItem(key)]);
  try {
    for (const [storage, key, value] of writes) storage.setItem(key, value);
  } catch (error) {
    for (const [storage, key, oldValue] of previous) {
      try { if (oldValue === null) storage.removeItem(key); else storage.setItem(key, oldValue); } catch {}
    }
    throw error;
  }
  return { answers: Object.keys(incoming.progress).length, bookmarks: incoming.bookmarks.length, notes: drafts.length,
    courses: Object.keys(incoming.academy.courses).length };
}

function locale() {
  try { const value = localStorage.getItem('lc_lang') || localStorage.getItem('lc_academy_lang_v1'); return Object.hasOwn(COPY, value) ? value : 'kk'; }
  catch { return 'kk'; }
}
function initializeUi() {
  const section = document.getElementById('localDataImport');
  const file = document.getElementById('importLocalFile');
  const target = document.getElementById('importLocalTarget');
  const button = document.getElementById('importLocalData');
  const status = document.getElementById('localImportStatus');
  if (!section || !file || !target || !button || !status) return;
  let pending;
  const renderCopy = () => {
    const copy = COPY[locale()];
    const selectedTarget = target.value || 'guest';
    section.querySelector('[data-local-import-title]').textContent = copy.title;
    section.querySelector('[data-local-import-intro]').textContent = copy.intro;
    section.querySelector('[data-local-import-target-label]').textContent = copy.targetLabel;
    section.querySelector('[data-local-import-file-label]').textContent = copy.file;
    button.textContent = copy.button;
    target.replaceChildren(...availableImportTargets(localStorage, sessionStorage).map((id) => {
      const option = document.createElement('option');
      option.value = id;
      option.textContent = copy.target[id];
      return option;
    }));
    if ([...target.options].some((option) => option.value === selectedTarget)) target.value = selectedTarget;
  };
  renderCopy();
  document.querySelectorAll('[data-lang]').forEach((control) => control.addEventListener('click', () => setTimeout(renderCopy, 0)));
  file.addEventListener('change', async () => {
    pending = null;
    button.disabled = true;
    status.textContent = '';
    const selected = file.files?.[0];
    if (!selected) return;
    try {
      if (selected.size > MAX_FILE_SIZE || !/\.json$/i.test(selected.name)) throw new Error('Invalid file');
      pending = parseLocalLearningImport(await selected.text());
      button.disabled = false;
    } catch { status.textContent = COPY[locale()].invalid; }
  });
  button.addEventListener('click', () => {
    const copy = COPY[locale()];
    if (!pending) { status.textContent = copy.choose; return; }
    const targetName = copy.target[target.value] || copy.target.guest;
    if (!window.confirm(copy.confirm.replace('{target}', targetName))) { status.textContent = copy.cancelled; return; }
    button.disabled = true;
    try {
      mergeLocalLearningImport({ localStorage, sessionStorage, imported: pending, target: target.value });
      status.textContent = copy.success;
      pending = null;
      file.value = '';
    } catch { status.textContent = copy.failed; }
    finally { button.disabled = !pending; }
  });
}
if (typeof document !== 'undefined') initializeUi();
