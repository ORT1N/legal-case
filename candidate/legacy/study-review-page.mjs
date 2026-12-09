import {
  dueStudyReviewIds, readStudyReviewSchedule, writeStudyReview,
} from './study-review-core.mjs';
import {resolveStudyReviewContext} from './study-review-profile.mjs';

const strings = {
  kk: {
    navLabel: 'Негізгі навигация', home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', review: 'Қайталау', brand: 'Құқықтық тренажер', langLabel: 'Тіл',
    controlsLabel: 'Кейстерді таңдау', menuLabel: 'Мәзірді ашу',
    title: 'Кейстерді аралықпен қайталау', kicker: 'LEGAL CASE · ҚАЙТАЛАУ',
    intro: 'Кейсті оқып, жауабын еске түсіріңіз. Қайталау уақыты тек осы браузерде сақталады.',
    privacy: 'ИИН, жауаптар және жеке деректер бұл жаттығуда сұралмайды. Деректер Supabase-ке жіберілмейді.',
    category: 'Құқық саласы', all: 'Барлық салалар', search: 'Кейс іздеу', searchPlaceholder: 'Кейс атауы немесе тақырып',
    due: 'Қайталау керек', signIn: 'Кіру / тіркелу', rate: 'Қаншалықты оңай еске түсірдіңіз?',
    reveal: 'Жауап пен түсіндірмені көрсету', answer: 'Дұрыс жауап және түсіндірме', law: 'Оқу материалы:', sourceLink: 'Ресми дереккөз',
    again: 'Қиын болды · 10 мин', hard: 'Әрең еске түсті · 1 күн', good: 'Еске түсті · 3 күн', easy: 'Оңай болды · 7 күн',
    previous: 'Алдыңғы кейс', next: 'Келесі кейс', emptyTitle: 'Бұл таңдауда кейс жоқ',
    emptyAll: 'Іздеу немесе санатты өзгертіңіз, болмаса барлық кейстерді ашыңыз.', emptyDue: 'Қазір қайталау уақыты келген кейс жоқ.',
    showAll: 'Барлық кейсті көрсету', loading: 'Жарияланған кейстер жүктелуде…',
    ready: n => `${n} жарияланған кейс · Үлгерім мен қайталау кестесі тек осы браузерде сақталады.`,
    position: (i, n) => `${i} / ${n}`, dueCount: n => `Қайталау керек · ${n}`,
    dueNext: date => `Келесі қайталау: ${date}`, notRated: 'Бұл кейс үшін қайталау уақыты әлі белгіленбеген.',
    historyCount: count => `Қайталау саны: ${count}`,
    saved: date => `Сақталды. Келесі қайталау: ${date}`, storageError: 'Бұл браузерде кестені сақтау мүмкін болмады. Басқа профильмен дерек араласпады.',
    storageUnavailable: 'Браузердің жергілікті сақтау орны қолжетімсіз. Кестені жүктеу мүмкін болмады.',
    authChecking: 'Аккаунт тексеріліп жатыр. Тексеру аяқталғанша қайталау кестесіне жазу жабық.',
    authFailed: 'Аккаунтты тексеру аяқталмады. Деректерді қате профильге жазбау үшін кесте жабық.',
    profileUnavailable: 'Профильді қауіпсіз ажырату мүмкін болмады. Бар деректер өзгертілген жоқ.',
    footer: 'Оқу ақпараты. Қолданыстағы заңнаманы ресми дереккөзден тексеріңіз.', skip: 'Мазмұнға өту',
  },
  ru: {
    navLabel: 'Основная навигация', home: 'Главная', cases: 'Кейсы', academy: 'Академия', review: 'Повторение', brand: 'Правовой тренажёр', langLabel: 'Язык',
    controlsLabel: 'Выбор кейсов', menuLabel: 'Открыть меню',
    title: 'Повторение кейсов по расписанию', kicker: 'LEGAL CASE · ПОВТОРЕНИЕ',
    intro: 'Прочитайте кейс и попробуйте вспомнить ответ. Расписание хранится только в этом браузере.',
    privacy: 'Здесь не запрашиваются ИИН, ответы пользователя или личные данные. Данные не отправляются в Supabase.',
    category: 'Отрасль права', all: 'Все отрасли', search: 'Поиск кейса', searchPlaceholder: 'Название или тема кейса',
    due: 'Пора повторить', signIn: 'Войти / регистрация', rate: 'Насколько легко вы вспомнили ответ?',
    reveal: 'Показать ответ и разбор', answer: 'Верный ответ и разбор', law: 'Учебный материал:', sourceLink: 'Официальный источник',
    again: 'Сложно · 10 мин', hard: 'С трудом · 1 день', good: 'Вспомнил · 3 дня', easy: 'Легко · 7 дней',
    previous: 'Предыдущий кейс', next: 'Следующий кейс', emptyTitle: 'В этом списке кейсов нет',
    emptyAll: 'Измените поиск или отрасль либо покажите все кейсы.', emptyDue: 'Сейчас нет кейсов, которым пора повторение.',
    showAll: 'Показать все кейсы', loading: 'Загружаем опубликованные кейсы…',
    ready: n => `${n} опубликованных кейсов · Прогресс и расписание хранятся только в этом браузере.`,
    position: (i, n) => `${i} / ${n}`, dueCount: n => `Пора повторить · ${n}`,
    dueNext: date => `Следующее повторение: ${date}`, notRated: 'Для этого кейса расписание ещё не задано.',
    historyCount: count => `Повторений: ${count}`,
    saved: date => 'Сохранено. Следующее повторение: ' + date, storageError: 'Не удалось сохранить расписание в этом браузере. Данные другого профиля не затронуты.',
    storageUnavailable: 'Локальное хранилище браузера недоступно. Расписание не загружено.',
    authChecking: 'Проверяем аккаунт. Запись в расписание отключена до завершения проверки.',
    authFailed: 'Не удалось проверить аккаунт. Расписание закрыто, чтобы не записать данные в чужой профиль.',
    profileUnavailable: 'Не удалось безопасно определить профиль. Существующие данные не изменены.',
    footer: 'Учебная информация. Проверяйте действующие нормы по официальным источникам.', skip: 'Перейти к содержимому',
  },
  en: {
    navLabel: 'Main navigation', home: 'Home', cases: 'Cases', academy: 'Academy', review: 'Review', brand: 'Legal learning platform', langLabel: 'Language',
    controlsLabel: 'Case filters', menuLabel: 'Open menu',
    title: 'Review cases over time', kicker: 'LEGAL CASE · SPACED REVIEW',
    intro: 'Read a case and try to recall the answer. Your review schedule stays in this browser.',
    privacy: 'This exercise does not ask for IIN, user answers, or personal details. Nothing is sent to Supabase.',
    category: 'Area of law', all: 'All areas', search: 'Find a case', searchPlaceholder: 'Case title or topic',
    due: 'Due to review', signIn: 'Sign in / register', rate: 'How easily did you recall the answer?',
    reveal: 'Show answer and explanation', answer: 'Answer and explanation', law: 'Study material:', sourceLink: 'Official source',
    again: 'Difficult · 10 min', hard: 'Hard · 1 day', good: 'Good · 3 days', easy: 'Easy · 7 days',
    previous: 'Previous case', next: 'Next case', emptyTitle: 'No cases in this selection',
    emptyAll: 'Change the search or area, or show all cases.', emptyDue: 'No cases are due for review right now.',
    showAll: 'Show all cases', loading: 'Loading published cases…',
    ready: n => `${n} published cases · Progress and review schedule stay in this browser.`,
    position: (i, n) => `${i} / ${n}`, dueCount: n => `Due to review · ${n}`,
    dueNext: date => `Next review: ${date}`, notRated: 'No review schedule has been set for this case.',
    historyCount: count => `Reviews: ${count}`,
    saved: date => `Saved. Next review: ${date}`, storageError: 'Could not save the schedule in this browser. Other profile data was not touched.',
    storageUnavailable: 'Browser storage is unavailable. The schedule was not loaded.',
    authChecking: 'Verifying your account. Schedule changes are disabled until verification finishes.',
    authFailed: 'Account verification did not finish. The schedule is locked to prevent mixing profiles.',
    profileUnavailable: 'Could not safely identify this profile. Existing data was left unchanged.',
    footer: 'Learning material. Check current law against official sources.', skip: 'Skip to content',
  }
};

const root = document.documentElement;
const params = new URLSearchParams(location.search);
const storedLanguage = (() => { try { return localStorage.getItem('lc_lang'); } catch { return ''; } })();
let language = ['kk', 'ru', 'en'].includes(params.get('lang')) ? params.get('lang')
  : ['kk', 'ru', 'en'].includes(storedLanguage) ? storedLanguage
    : ['kk', 'ru', 'en'].includes(root.lang) ? root.lang : 'kk';
let context = null;
let schedule = {};
let queue = [];
let currentIndex = 0;
let dueOnly = false;
let revealed = false;
let actionMessage = '';
const byId = id => document.getElementById(id);
let publishedCases = [];
let caseIds = [];
let categories = [];

function localized(item, field) {
  if (typeof window.localizeLegalCaseField === 'function') return window.localizeLegalCaseField(item, field, language);
  const value = item?.[field];
  return value && typeof value === 'object' && !Array.isArray(value) ? value[language] || value.ru || value.kk || '' : value || '';
}

function t(key, ...args) {
  const value = strings[language][key];
  return typeof value === 'function' ? value(...args) : value;
}

function updateLanguage(next) {
  language = next;
  root.lang = next;
  try { localStorage.setItem('lc_lang', next); } catch { /* Keep the selected language for this page. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  history.replaceState(null, '', url);
  translatePage();
  populateCategories();
  render();
}

function translatePage() {
  document.querySelectorAll('[data-review-copy]').forEach(node => {
    node.textContent = t(node.dataset.reviewCopy);
  });
  byId('reviewSearch').placeholder = t('searchPlaceholder');
  byId('reviewReveal').textContent = t('reveal');
  byId('reviewAnswerTitle').textContent = t('answer');
  byId('reviewLawLabel').textContent = t('law');
  byId('reviewSource').textContent = t('sourceLink');
  byId('reviewPrevious').textContent = t('previous');
  byId('reviewNext').textContent = t('next');
  byId('reviewEmptyTitle').textContent = t('emptyTitle');
  byId('reviewShowAll').textContent = t('showAll');
  byId('reviewEmptyMessage').textContent = dueOnly ? t('emptyDue') : t('emptyAll');
  byId('reviewDueToggle').setAttribute('aria-pressed', String(dueOnly));
  const dueCount = context && !context.error
    ? dueStudyReviewIds(context.storage, context.scope, Date.now(), caseIds).length : 0;
  byId('reviewDueToggle').textContent = t('dueCount', dueCount);
  for (const button of document.querySelectorAll('[data-rating]')) button.textContent = t(['again', 'hard', 'good', 'easy'][Number(button.dataset.rating)]);
  document.querySelectorAll('.lang-btn').forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const signIn = document.querySelector('.study-signin');
  signIn.href = `cloud-auth.html?lang=${language}`;
  signIn.textContent = t('signIn');
  document.querySelector('.skip-link').textContent = t('skip');
  document.querySelector('.brand-sub').textContent = t('brand');
  document.querySelector('.brand').setAttribute('aria-label', `LEGAL CASE · ${t('home')}`);
  document.querySelector('.lang-switch').setAttribute('aria-label', t('langLabel'));
  document.querySelector('.nav').setAttribute('aria-label', t('navLabel'));
  document.querySelector('.burger').setAttribute('aria-label', t('menuLabel'));
  document.querySelector('.study-review-controls').setAttribute('aria-label', t('controlsLabel'));
  document.querySelectorAll('[data-review-nav]').forEach(node => {
    const key = node.dataset.reviewNav;
    node.textContent = t(key);
    node.href = key === 'home' ? `index.html?lang=${language}`
      : key === 'review' ? `study-review.html?lang=${language}` : node.getAttribute('href');
  });
  document.title = `${t('title')} · LEGAL CASE`;
  document.querySelector('meta[name="description"]').content = t('intro');
}

function populateCategories() {
  const select = byId('reviewCategory');
  const selected = select.value || 'all';
  select.replaceChildren();
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = t('all');
  select.append(all);
  for (const category of categories) {
    if (!category || typeof category.id !== 'string') continue;
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category[language] || category.ru || category.kk || category.id;
    select.append(option);
  }
  select.value = [...select.options].some(option => option.value === selected) ? selected : 'all';
}

function selectedCase() { return queue[currentIndex] || null; }

function render() {
  const copy = strings[language];
  const search = byId('reviewSearch').value.trim().toLocaleLowerCase(language);
  const category = byId('reviewCategory').value || 'all';
  const dueIds = new Set(context && !context.error
    ? dueStudyReviewIds(context.storage, context.scope, Date.now(), caseIds) : []);
  queue = publishedCases.filter(item => {
    if (category !== 'all' && item.category !== category) return false;
    if (search && ![localized(item, 'title'), localized(item, 'desc'), localized(item, 'law')]
      .some(value => String(value).toLocaleLowerCase(language).includes(search))) return false;
    return !dueOnly || dueIds.has(item.id);
  });
  if (currentIndex >= queue.length) currentIndex = Math.max(0, queue.length - 1);
  byId('reviewDueToggle').setAttribute('aria-pressed', String(dueOnly));
  byId('reviewDueToggle').textContent = copy.dueCount(dueIds.size);
  byId('reviewEmptyMessage').textContent = dueOnly && !queue.length ? copy.emptyDue : copy.emptyAll;
  byId('reviewCard').hidden = queue.length === 0;
  byId('reviewEmpty').hidden = queue.length > 0;
  byId('reviewShowAll').hidden = !dueOnly && category === 'all' && !search;
  byId('reviewStatus').textContent = actionMessage || (context?.error
    ? (context.error === 'auth-unverified' ? copy.authFailed : context.error === 'profile-unavailable' || context.error === 'scope-unavailable' || context.error === 'cloud-scope-unavailable' ? copy.profileUnavailable : copy.storageUnavailable)
    : context ? copy.ready(publishedCases.length) : window.LEGAL_CASE_HOME_AUTH_STATUS === 'checking' ? copy.authChecking : copy.loading);
  const item = selectedCase();
  if (!item) return;
  const rating = schedule[item.id];
  const categoryInfo = categories.find(value => value.id === item.category);
  byId('reviewCaseCategory').textContent = categoryInfo?.[language] || categoryInfo?.ru || item.category;
  byId('reviewPosition').textContent = copy.position(currentIndex + 1, queue.length);
  byId('reviewCaseTitle').textContent = localized(item, 'title');
  byId('reviewCasePrompt').textContent = localized(item, 'desc');
  const options = localized(item, 'options');
  byId('reviewOptions').replaceChildren(...(Array.isArray(options) ? options : []).map((text, index) => {
    const li = document.createElement('li');
    li.textContent = String(text);
    if (revealed && index === item.correct) li.dataset.correct = 'true';
    return li;
  }));
  byId('reviewAnswer').hidden = !revealed;
  byId('reviewRatings').hidden = !revealed || !context || Boolean(context.error);
  byId('reviewExplanation').textContent = localized(item, 'explanation');
  byId('reviewLaw').textContent = localized(item, 'law');
  const sourceLink = byId('reviewSource');
  try {
    const parsedSource = new URL(localized(item, 'sourceUrl'), location.href);
    const officialHosts = new Set(['adilet.zan.kz', 'www.adilet.zan.kz', 'egov.kz', 'www.gov.kz', 'gov.kz']);
    const safeSource = parsedSource.protocol === 'https:' && officialHosts.has(parsedSource.hostname);
    sourceLink.hidden = !safeSource;
    if (safeSource) sourceLink.href = parsedSource.href;
    else sourceLink.removeAttribute('href');
  } catch {
    sourceLink.hidden = true;
    sourceLink.removeAttribute('href');
  }
  byId('reviewReveal').hidden = revealed;
  byId('reviewPrevious').disabled = queue.length < 2;
  byId('reviewNext').disabled = queue.length < 2;
  byId('reviewNextDue').textContent = rating
    ? copy.dueNext(new Intl.DateTimeFormat(language, {dateStyle: 'medium', timeStyle: 'short'}).format(rating.dueAt))
    : copy.notRated;
  byId('reviewHistory').textContent = copy.historyCount(rating?.history?.length || 0);
}

function waitForCloudVerification() {
  try { if (window.sessionStorage.getItem('lc_demo5')) return Promise.resolve(false); }
  catch { /* Let the profile resolver report unavailable storage without mixing scopes. */ }
  if (window.LEGAL_CASE_HOME_AUTH_STATUS !== 'checking') {
    return Promise.resolve(window.LEGAL_CASE_HOME_AUTHENTICATED === true);
  }
  return new Promise(resolve => {
    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      document.removeEventListener('legal-case-home-auth-state', onState);
      resolve(value);
    };
    const onState = () => {
      if (window.LEGAL_CASE_HOME_AUTH_STATUS === 'ready') finish(window.LEGAL_CASE_HOME_AUTHENTICATED === true);
    };
    const timeout = setTimeout(() => finish(null), 15000);
    document.addEventListener('legal-case-home-auth-state', onState);
    onState();
  });
}

async function initializeStorage() {
  const dependenciesReady = await waitForDependencies();
  if (!dependenciesReady) {
    context = {storage: null, scope: null, error: 'storage-unavailable'};
    render();
    return;
  }
  publishedCases = window.INITIAL_CASES.filter(item => item?.status === 'published' && typeof item.id === 'string');
  caseIds = publishedCases.map(item => item.id);
  categories = window.LEGAL_CASE_PUBLIC_CATEGORIES || [];
  populateCategories();
  const auth = await waitForCloudVerification();
  try {
    context = resolveStudyReviewContext({
      localStorage: window.localStorage,
      sessionStorage: window.sessionStorage,
      cloudStorageKey: window.LEGAL_CASE_CLOUD_CONFIG?.storageKey || '',
      cloudAuthenticated: auth,
      randomUUID: () => window.crypto?.randomUUID?.() || '',
    });
  } catch { context = {storage: null, scope: null, error: 'storage-unavailable'}; }
  if (!context.error) schedule = readStudyReviewSchedule(context.storage, context.scope, caseIds);
  render();
}

async function waitForDependencies() {
  for (let attempt = 0; attempt < 400; attempt += 1) {
    if (Array.isArray(window.INITIAL_CASES)
      && Array.isArray(window.LEGAL_CASE_PUBLIC_CATEGORIES)
      && typeof window.LEGAL_CASE_HOME_AUTH_STATUS === 'string') return true;
    await new Promise(resolve => setTimeout(resolve, 25));
  }
  return false;
}

function selectBy(offset) {
  if (!queue.length) return;
  currentIndex = (currentIndex + offset + queue.length) % queue.length;
  revealed = false;
  actionMessage = '';
  render();
  byId('reviewCaseTitle').focus?.({preventScroll: true});
}

document.querySelectorAll('.lang-btn').forEach(button => button.addEventListener('click', () => {
  if (['kk', 'ru', 'en'].includes(button.dataset.lang)) updateLanguage(button.dataset.lang);
}));
byId('reviewCategory').addEventListener('change', () => { currentIndex = 0; revealed = false; render(); });
byId('reviewSearch').addEventListener('input', () => { currentIndex = 0; revealed = false; render(); });
byId('reviewDueToggle').addEventListener('click', () => { dueOnly = !dueOnly; currentIndex = 0; revealed = false; render(); });
byId('reviewReveal').addEventListener('click', () => { revealed = true; render(); });
byId('reviewPrevious').addEventListener('click', () => selectBy(-1));
byId('reviewNext').addEventListener('click', () => selectBy(1));
byId('reviewShowAll').addEventListener('click', () => { dueOnly = false; byId('reviewCategory').value = 'all'; byId('reviewSearch').value = ''; currentIndex = 0; revealed = false; render(); });
document.querySelectorAll('[data-rating]').forEach(button => button.addEventListener('click', () => {
  const item = selectedCase();
  if (!item || !context || context.error || !revealed) return;
  const rating = Number(button.dataset.rating);
  if (!writeStudyReview(context.storage, context.scope, item.id, rating, Date.now(), caseIds)) {
    actionMessage = strings[language].storageError;
    render();
    return;
  }
  schedule = readStudyReviewSchedule(context.storage, context.scope, caseIds);
  actionMessage = strings[language].saved(new Intl.DateTimeFormat(language, {dateStyle: 'medium', timeStyle: 'short'}).format(schedule[item.id].dueAt));
  revealed = false;
  render();
}));

root.lang = language;
translatePage();
populateCategories();
byId('reviewStatus').textContent = strings[language].loading;
render();
void initializeStorage();
