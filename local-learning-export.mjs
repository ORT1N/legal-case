const PROFILE_KEY = 'lc_current_user_v2_competition5';
const PROFILE_PROGRESS_KEY = 'lc_user_progress_map_v3_competition5';
const GUEST_PROGRESS_KEY = 'lc_guest_progress_v4_competition5';
const ACADEMY_KEY = 'lc_academy_progress_v1';
const BOOKMARK_PREFIX = 'lc_bookmarks_v4_competition5:';
const DRAFT_PREFIX = 'lc_case_draft_v1:';
const SAFE_KEY = /^[A-Za-z0-9_-]{1,80}$/;
const MAX_CASES = 10000;
const MAX_DRAFTS = 1000;
const MAX_DRAFT_LENGTH = 4000;

const COPY = {
  kk: {
    title: 'Жергілікті оқу деректерін жүктеу',
    intro: 'Таңдалған браузер профилінің жауаптары, таңдаулылары, кейс жазбалары және Академия прогресі JSON файлына көшіріледі. Профильдегі ИИН, аты-жөні, байланыс деректері, құпиясөздер, сертификаттар және басқа профильдердің деректері кірмейді. Жазбалар өзгеріссіз экспортталады және жеке мәліметтерді қамтуы мүмкін — файлды бөліспес бұрын тексеріңіз. Деректер серверге жіберілмейді.',
    source: 'Дерек көзі', guest: 'Қонақ профилі', profile: 'Ағымдағы жергілікті профиль', demo: 'Демо сеансы',
    button: 'Жергілікті деректерді жүктеу', working: 'Файл дайындалып жатыр…', success: 'Жергілікті экспорт файлы жүктелді.',
    failed: 'Экспорт жасалмады. Браузер қоймасының қолжетімділігін тексеріңіз.'
  },
  ru: {
    title: 'Скачать локальные учебные данные',
    intro: 'Ответы, избранное, заметки к кейсам и прогресс Академии выбранного профиля будут сохранены в JSON-файл. Данные профиля: ИИН, ФИО, контакты, пароли, сертификаты и сведения других профилей не включаются. Заметки экспортируются без изменений и могут содержать персональные сведения — проверьте файл перед передачей другим. Данные не отправляются на сервер.',
    source: 'Источник данных', guest: 'Гостевой профиль', profile: 'Текущий локальный профиль', demo: 'Демо-сеанс',
    button: 'Скачать локальные данные', working: 'Готовим файл…', success: 'Файл локального экспорта скачан.',
    failed: 'Не удалось создать экспорт. Проверьте доступ к хранилищу браузера.'
  },
  en: {
    title: 'Download local learning data',
    intro: 'Answers, bookmarks, case notes, and Academy progress for the selected browser profile will be saved as a JSON file. Profile IIN, name, contact details, passwords, certificates, and other profiles’ records are excluded. Notes are exported as entered and may contain personal information; review the file before sharing it. Nothing is sent to a server.',
    source: 'Data source', guest: 'Guest profile', profile: 'Current local profile', demo: 'Demo session',
    button: 'Download local data', working: 'Preparing the file…', success: 'The local export file was downloaded.',
    failed: 'Could not create the export. Check browser storage access.'
  }
};

function parseObject(value) {
  try {
    const parsed = JSON.parse(value || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}

function parseArray(value) {
  try {
    const parsed = JSON.parse(value || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function safeIds(values, limit = MAX_CASES) {
  if (!Array.isArray(values)) return [];
  return [...new Set(values.filter((value) => typeof value === 'string' && SAFE_KEY.test(value)))].slice(0, limit);
}

function sanitizeProgress(progress) {
  if (!progress || typeof progress !== 'object' || Array.isArray(progress)) return [];
  return Object.entries(progress).filter(([caseId, answer]) => SAFE_KEY.test(caseId)
    && Number.isInteger(answer) && answer >= 0 && answer <= 19)
    .slice(0, MAX_CASES)
    .map(([caseId, selectedOption]) => ({ caseId, selectedOption }));
}

function sanitizeAcademy(value) {
  const academy = parseObject(typeof value === 'string' ? value : JSON.stringify(value || {}));
  const courses = {};
  const rawCourses = academy.courses && typeof academy.courses === 'object' && !Array.isArray(academy.courses)
    ? academy.courses : {};
  for (const [courseId, record] of Object.entries(rawCourses).slice(0, 100)) {
    if (!SAFE_KEY.test(courseId) || !record || typeof record !== 'object' || Array.isArray(record)) continue;
    courses[courseId] = {
      done: safeIds(record.done),
      lastIndex: Number.isInteger(record.lastIndex) && record.lastIndex >= 0 && record.lastIndex <= 100000 ? record.lastIndex : 0,
      attempts: Number.isInteger(record.attempts) && record.attempts >= 0 && record.attempts <= 1000000 ? record.attempts : 0,
      correct: Number.isInteger(record.correct) && record.correct >= 0 && record.correct <= 1000000 ? record.correct : 0
    };
  }
  const exams = Array.isArray(academy.exams) ? academy.exams.filter((exam) => exam
    && Number.isInteger(exam.score) && exam.score >= 0 && exam.score <= 100
    && typeof exam.at === 'string' && Number.isFinite(Date.parse(exam.at))
    && typeof exam.category === 'string' && SAFE_KEY.test(exam.category))
    .slice(0, 10).map(({ at, category, score }) => ({ at, category, score })) : [];
  return { courses, exams };
}

function readSelectedProfile(localStorage, sessionStorage, source) {
  if (source === 'guest') return { progress: parseObject(localStorage.getItem(GUEST_PROGRESS_KEY)), scope: 'guest' };
  if (source === 'demo') {
    if (sessionStorage.getItem('lc_demo5') === null) throw new Error('Demo session is unavailable');
    return { progress: parseObject(sessionStorage.getItem('lc_demo_progress5')), scope: 'demo' };
  }
  if (source !== 'profile') throw new Error('Unknown local profile');
  const user = parseObject(localStorage.getItem(PROFILE_KEY));
  if (typeof user.iin !== 'string' || !/^\d{12}$/.test(user.iin)) throw new Error('Current local profile is unavailable');
  const profiles = parseObject(localStorage.getItem(PROFILE_PROGRESS_KEY));
  return { progress: parseObject(JSON.stringify(profiles[user.iin] || {})), scope: user.iin };
}

function readDrafts(localStorage, source, scope) {
  let draftScope = source;
  if (source === 'profile') {
    const user = parseObject(localStorage.getItem(PROFILE_KEY));
    draftScope = typeof user.caseDraftScope === 'string' && /^u_[a-zA-Z0-9_-]{12,60}$/.test(user.caseDraftScope)
      ? user.caseDraftScope : '';
  }
  if (!draftScope) return [];
  const prefix = `${DRAFT_PREFIX}${draftScope}:`;
  const result = [];
  const count = Math.min(localStorage.length, 10000);
  for (let index = 0; index < count && result.length < MAX_DRAFTS; index++) {
    const key = localStorage.key(index);
    if (typeof key !== 'string' || !key.startsWith(prefix)) continue;
    let caseId;
    try { caseId = decodeURIComponent(key.slice(prefix.length)); } catch { continue; }
    if (!SAFE_KEY.test(caseId)) continue;
    const text = localStorage.getItem(key);
    if (typeof text === 'string' && text.trim()) result.push({ caseId, text: text.slice(0, MAX_DRAFT_LENGTH) });
  }
  return result;
}

export function buildLocalLearningExport({ localStorage, sessionStorage, source = 'guest', exportedAt = new Date().toISOString() }) {
  if (!localStorage || !sessionStorage || !Number.isFinite(Date.parse(exportedAt))) throw new Error('Browser storage and a valid export time are required');
  const selected = readSelectedProfile(localStorage, sessionStorage, source);
  const bookmarks = safeIds(parseArray(localStorage.getItem(`${BOOKMARK_PREFIX}${selected.scope}`)), MAX_CASES);
  const academy = sanitizeAcademy(localStorage.getItem(ACADEMY_KEY));
  const caseDrafts = readDrafts(localStorage, source, selected.scope);
  return {
    format: 'LEGAL CASE local learning data export',
    schemaVersion: 1,
    exportedAt,
    source,
    scope: {
      included: ['selected local profile case answers', 'selected profile bookmarks', 'selected profile case notes', 'browser Academy course progress and practice results'],
      excluded: ['profile IIN, names, contact details and credentials', 'other local profiles', 'certificates, admin records and audit history', 'cloud account records']
    },
    learning: {
      caseProgress: sanitizeProgress(selected.progress),
      bookmarks,
      caseDrafts,
      academy
    }
  };
}

function locale() {
  try {
    const language = localStorage.getItem('lc_lang') || localStorage.getItem('lc_academy_lang_v1');
    return Object.hasOwn(COPY, language) ? language : 'kk';
  } catch { return 'kk'; }
}

function availableSources() {
  const sources = ['guest'];
  try {
    const user = parseObject(localStorage.getItem(PROFILE_KEY));
    if (typeof user.iin === 'string' && /^\d{12}$/.test(user.iin)) sources.push('profile');
  } catch {}
  try { if (sessionStorage.getItem('lc_demo5') !== null) sources.push('demo'); } catch {}
  return sources;
}

function initializeUi() {
  const section = document.getElementById('localDataExport');
  const select = document.getElementById('localExportSource');
  const button = document.getElementById('exportLocalData');
  const status = document.getElementById('localExportStatus');
  if (!section || !select || !button || !status) return;
  const renderCopy = () => {
    const copy = COPY[locale()];
    const selected = select.value || 'guest';
    section.querySelector('[data-local-export-title]').textContent = copy.title;
    section.querySelector('[data-local-export-intro]').textContent = copy.intro;
    section.querySelector('[data-local-export-source]').textContent = copy.source;
    button.textContent = copy.button;
    select.replaceChildren(...availableSources().map((source) => {
      const option = document.createElement('option');
      option.value = source;
      option.textContent = copy[source];
      return option;
    }));
    if ([...select.options].some((option) => option.value === selected)) select.value = selected;
  };
  renderCopy();
  document.querySelectorAll('[data-lang]').forEach((control) => control.addEventListener('click', () => setTimeout(renderCopy, 0)));
  button.addEventListener('click', () => {
    button.disabled = true;
    const copy = COPY[locale()];
    status.textContent = copy.working;
    try {
      const data = buildLocalLearningExport({ localStorage, sessionStorage, source: select.value });
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `legal-case-local-learning-export-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = copy.success;
    } catch {
      status.textContent = copy.failed;
    } finally {
      button.disabled = false;
    }
  });
}

if (typeof document !== 'undefined') initializeUi();
