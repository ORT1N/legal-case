import { academyProgressKey, academyScopeFor, storedCloudUserId, mergeAcademyProgress, sanitizeAcademyProgress } from './academy-local-progress-core.mjs';

const FORMAT = 'LEGAL CASE local learning data export';
const GUEST_PROGRESS_KEY = 'lc_guest_progress_v4_competition5';
const USER_KEY = 'lc_current_user_v2_competition5';
const USERS_KEY = 'lc_users_v2_competition5';
const USER_PROGRESS_KEY = 'lc_user_progress_map_v3_competition5';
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
    intro: 'Бұрын жүктелген LEGAL CASE JSON файлын таңдаңыз. Кейс жауаптары, таңдаулылар мен жазбалар таңдалған профильге біріктіріледі, ал Академия прогресінің профилін бөлек таңдауға болады. Бар жауаптар мен жазбалар ауыстырылмайды. Файлда ЖСН болмайды және серверге жіберілмейді. Жазбаларда жеке мәлімет болуы мүмкін.',
    transferNote: 'Бұл импорт файлдағы деректерді таңдалған профильге осы құрылғыда ғана біріктіреді. Кейін кейс жауаптарын бұлтқа жібергіңіз келсе, аккаунтқа кіріп, прогресті салыстырып, бөлек растаңыз. Таңдаулылар мен жазбалар құрылғыда қалады.',
    targetLabel: 'Қабылдайтын профиль', target: { guest: 'Қонақ профилі', profile: 'Ағымдағы жергілікті профиль', demo: 'Демо сеансы' },
    academyLabel: 'Академия прогресінің профилі', academyTarget: { same: 'Кейс деректерімен бір профиль', cloud: 'Осы құрылғыдағы ағымдағы аккаунт профилі' },
    file: 'Экспорт файлы', button: 'Профильге біріктіру', choose: 'Алдымен экспорт файлын таңдаңыз.',
    confirm: 'Кейс деректерін «{target}» профиліне, Академия прогресін «{academy}» профиліне біріктіру керек пе? Бар жауаптар мен жазбалар сақталады. Файлда ЖСН жоқ, ештеңе серверге жіберілмейді.',
    success: 'Оқу деректері таңдалған профильге біріктірілді.', invalid: 'Файл танылмады немесе өлшемі 5 МБ-тан үлкен.',
    failed: 'Деректерді сақтау мүмкін болмады. Қойманы тексеріп, қайта көріңіз.', cancelled: 'Импорт тоқтатылды.'
  },
  ru: {
    title: 'Восстановить локальные учебные данные',
    intro: 'Выберите ранее скачанный JSON-файл LEGAL CASE. Ответы, избранное и заметки объединятся с выбранным профилем, а для прогресса Академии можно выбрать отдельный профиль. Существующие ответы и заметки сохранятся. В файле нет ИИН, он не отправляется на сервер. Заметки могут содержать личные сведения.',
    transferNote: 'Импорт объединяет файл с выбранным профилем только на этом устройстве. Чтобы позже передать ответы по кейсам в облако, войдите в аккаунт, сравните прогресс и отдельно подтвердите перенос. Избранное и заметки останутся на устройстве.',
    targetLabel: 'Профиль-получатель', target: { guest: 'Гостевой профиль', profile: 'Текущий локальный профиль', demo: 'Демо-сеанс' },
    academyLabel: 'Профиль прогресса Академии', academyTarget: { same: 'Тот же профиль, что и для кейсов', cloud: 'Профиль текущего аккаунта на этом устройстве' },
    file: 'Файл экспорта', button: 'Объединить с профилем', choose: 'Сначала выберите файл экспорта.',
    confirm: 'Объединить данные по кейсам с профилем «{target}», а прогресс Академии — с профилем «{academy}»? Существующие ответы и заметки сохранятся. В файле нет ИИН, данные не отправляются на сервер.',
    success: 'Учебные данные объединены с выбранным профилем.', invalid: 'Файл не распознан или превышает 5 МБ.',
    failed: 'Не удалось сохранить данные. Проверьте хранилище и повторите попытку.', cancelled: 'Импорт отменён.'
  },
  en: {
    title: 'Restore local learning data',
    intro: 'Choose a LEGAL CASE JSON file you downloaded earlier. Case answers, bookmarks, and notes merge into the profile you select; Academy progress can use a separate profile. Existing answers and notes are kept. The file contains no IIN and is never uploaded. Notes may contain personal information.',
    transferNote: 'Import merges the file into the selected profile on this device only. To save case answers to the cloud later, sign in, compare progress, and confirm that transfer separately. Bookmarks and notes stay on this device.',
    targetLabel: 'Destination profile', target: { guest: 'Guest profile', profile: 'Current local profile', demo: 'Demo session' },
    academyLabel: 'Academy progress profile', academyTarget: { same: 'Same as the case profile', cloud: 'Current account profile on this device' },
    file: 'Export file', button: 'Merge into profile', choose: 'Choose an export file first.',
    confirm: 'Merge case data into “{target}” and Academy progress into “{academy}”? Existing answers and notes will be kept. The file contains no IIN, and nothing is sent to a server.',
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
  return { progress, bookmarks, drafts, academy: sanitizeAcademyProgress(learning.academy) };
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

export function availableAcademyImportTargets(localStorage) {
  const targets = ['same'];
  if (storedCloudUserId(localStorage, 'legal-case-cloud-production-v1')) targets.push('cloud');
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
    scope: 'guest', draftScope: 'guest', academyScope: academyScopeFor(), metadataWrites: []
  };
  if (target === 'demo') {
    if (!sessionStorage || sessionStorage.getItem('lc_demo5') === null) throw new Error('Demo session unavailable');
    return {
      progressStorage: sessionStorage, progressKey: 'lc_demo_progress5', progress: parseObject(sessionStorage.getItem('lc_demo_progress5')),
      scope: 'demo', draftScope: 'demo', academyScope: academyScopeFor({ demoActive: true }), metadataWrites: []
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
      scope: user.iin, draftScope: rawScope, academyScope: academyScopeFor({ profileIin: user.iin }), metadataWrites
    };
  }
  throw new Error('Unknown import target');
}

export function mergeLocalLearningImport({ localStorage, sessionStorage, imported, target = 'guest', academyTarget = 'same', now = Date.now() }) {
  if (!localStorage || !Number.isFinite(now)) throw new Error('Storage and valid time are required');
  if (!['same', 'cloud'].includes(academyTarget)) throw new Error('Unknown Academy import target');
  const context = targetContext({ localStorage, sessionStorage, target, now });
  const incoming = validateExport(imported);
  const progress = { ...context.progress };
  for (const [id, answer] of Object.entries(incoming.progress)) if (!Object.hasOwn(progress, id)) progress[id] = answer;
  const bookmarkKey = `${BOOKMARK_PREFIX}${context.scope}`;
  const bookmarks = safeIds([...parseArray(localStorage.getItem(bookmarkKey)), ...incoming.bookmarks]);
  const cloudUserId = storedCloudUserId(localStorage, 'legal-case-cloud-production-v1');
  const academyScope = academyTarget === 'cloud'
    ? (cloudUserId ? academyScopeFor({ cloudUserId }) : '') : context.academyScope;
  if (!academyScope) throw new Error('Current cloud account is unavailable');
  const academyKey = academyProgressKey(academyScope);
  const academy = mergeAcademyProgress(parseObject(localStorage.getItem(academyKey)), incoming.academy);
  const draftKey = (caseId) => `${DRAFT_PREFIX}${context.draftScope}:${encodeURIComponent(caseId)}`;
  const drafts = incoming.drafts.filter(({ caseId }) => localStorage.getItem(draftKey(caseId)) === null);
  const progressRoot = context.progressRoot || progress;
  if (context.progressRoot) progressRoot[context.scope] = progress;
  const writes = [
    ...context.metadataWrites,
    [context.progressStorage, context.progressKey, JSON.stringify(progressRoot)],
    [localStorage, bookmarkKey, JSON.stringify(bookmarks)],
    [localStorage, academyKey, JSON.stringify(academy)],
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
  const academyTarget = document.getElementById('academyImportTarget');
  const button = document.getElementById('importLocalData');
  const status = document.getElementById('localImportStatus');
  if (!section || !file || !target || !academyTarget || !button || !status) return;
  let pending;
  const renderCopy = () => {
    const copy = COPY[locale()];
    const selectedTarget = target.value || 'guest';
    const selectedAcademyTarget = academyTarget.value || 'same';
    section.querySelector('[data-local-import-title]').textContent = copy.title;
    section.querySelector('[data-local-import-intro]').textContent = copy.intro;
    section.querySelector('[data-local-import-transfer-note]').textContent = copy.transferNote;
    section.querySelector('[data-local-import-target-label]').textContent = copy.targetLabel;
    section.querySelector('[data-local-import-academy-label]').textContent = copy.academyLabel;
    section.querySelector('[data-local-import-file-label]').textContent = copy.file;
    button.textContent = copy.button;
    target.replaceChildren(...availableImportTargets(localStorage, sessionStorage).map((id) => {
      const option = document.createElement('option');
      option.value = id;
      option.textContent = copy.target[id];
      return option;
    }));
    if ([...target.options].some((option) => option.value === selectedTarget)) target.value = selectedTarget;
    academyTarget.replaceChildren(...availableAcademyImportTargets(localStorage).map((id) => {
      const option = document.createElement('option');
      option.value = id;
      option.textContent = copy.academyTarget[id];
      return option;
    }));
    if ([...academyTarget.options].some((option) => option.value === selectedAcademyTarget)) academyTarget.value = selectedAcademyTarget;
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
    const academyName = copy.academyTarget[academyTarget.value] || copy.academyTarget.same;
    const confirmation = copy.confirm.replace('{target}', targetName).replace('{academy}', academyName);
    if (!window.confirm(confirmation)) { status.textContent = copy.cancelled; return; }
    button.disabled = true;
    try {
      mergeLocalLearningImport({ localStorage, sessionStorage, imported: pending, target: target.value, academyTarget: academyTarget.value });
      status.textContent = copy.success;
      pending = null;
      file.value = '';
    } catch { status.textContent = copy.failed; }
    finally { button.disabled = !pending; }
  });
}
if (typeof document !== 'undefined') initializeUi();
