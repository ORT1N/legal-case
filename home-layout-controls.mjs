import { HOME_BLOCK_IDS, HOME_DASHBOARD_IDS, HOME_LAYOUT_KEY, HOME_MODULE_IDS, mergeHomeLayouts, moveHomeBlock, normalizeHomeLayout, serializeHomeLayout } from './home-layout-core.mjs';
import { canonicalRecentPath, normalizeRecentPaths } from './recent-pages-core.mjs';

const copy = {
  kk: {
    open: 'Басты бетті баптау', title: 'Басты бетті баптау', intro: 'Бөлімдердің ретін өзгертіңіз немесе қажет емес бөлімдерді жасырыңыз. Таңдау осы құрылғыда ғана сақталады.',
    stats: 'Платформа статистикасы', learning: 'Оқу бөлімдері', continue: 'Оқуды жалғастыру', favorites: 'Таңдаулы кейстер', recommendations: 'Сізге ұсынылады', daily: 'Күн кейсі', question: 'Күн сұрағы', recent: 'Соңғы ашылғандар', about: 'Жоба туралы', updates: 'Сайт жаңартулары', up: 'Жоғары жылжыту', down: 'Төмен жылжыту', hide: 'Жасыру', show: 'Көрсету', siteHidden: 'Сайт баптауында жасырылған',
    groupDashboard: 'Басты бет бөлімдері', groupModules: 'Оқу сервистері', reset: 'Сайт баптауларына қайтару', close: 'Жабу', saved: 'Басты бет баптаулары осы құрылғыда сақталды.', restored: 'Сайттың бастапқы баптаулары қалпына келтірілді.', moved: 'Бөлімдердің реті жаңартылды.', storageError: 'Баптауларды осы құрылғыда сақтау мүмкін болмады.', recentStorageError: 'Соңғы бөлімдер тарихын тазалау мүмкін болмады.',
    recentNote: 'Қоғамдық бөлімдерге соңғы өту осы құрылғыда ғана сақталады.', recentClear: 'Тарихты тазалау', recentEmpty: 'Әзірге басқа бөлім ашылған жоқ.', recentCleared: 'Соңғы бөлімдер тазартылды.'
  },
  ru: {
    open: 'Настроить главную', title: 'Настроить главную', intro: 'Меняйте порядок разделов и скрывайте те, которые не нужны. Настройки сохраняются только на этом устройстве.',
    stats: 'Статистика платформы', learning: 'Разделы обучения', continue: 'Продолжить обучение', favorites: 'Избранные кейсы', recommendations: 'Рекомендация для вас', daily: 'Кейс дня', question: 'Вопрос дня', recent: 'Недавно открывали', about: 'О проекте', updates: 'Обновления сайта', up: 'Переместить вверх', down: 'Переместить вниз', hide: 'Скрыть', show: 'Показать', siteHidden: 'Скрыт настройкой сайта',
    groupDashboard: 'Разделы главной', groupModules: 'Учебные сервисы', reset: 'Вернуть настройки сайта', close: 'Закрыть', saved: 'Настройки главной сохранены на этом устройстве.', restored: 'Настройки сайта восстановлены.', moved: 'Порядок разделов изменён.', storageError: 'Не удалось сохранить настройки на этом устройстве.', recentStorageError: 'Не удалось очистить историю недавних разделов.',
    recentNote: 'Недавние переходы по открытым разделам хранятся только на этом устройстве.', recentClear: 'Очистить историю', recentEmpty: 'Вы ещё не открывали другие разделы.', recentCleared: 'История недавних разделов очищена.'
  },
  en: {
    open: 'Customize home', title: 'Customize home', intro: 'Reorder sections or hide the ones you do not need. These settings are stored on this device only.',
    stats: 'Platform statistics', learning: 'Learning sections', continue: 'Continue learning', favorites: 'Saved cases', recommendations: 'Recommended for you', daily: 'Case of the day', question: 'Question of the day', recent: 'Recently opened', about: 'About the project', updates: 'Site updates', up: 'Move up', down: 'Move down', hide: 'Hide', show: 'Show', siteHidden: 'Hidden by site settings',
    groupDashboard: 'Homepage sections', groupModules: 'Learning services', reset: 'Restore site settings', close: 'Close', saved: 'Home settings saved on this device.', restored: 'The site defaults were restored.', moved: 'Section order updated.', storageError: 'Could not save settings on this device.', recentStorageError: 'Could not clear recent section history.',
    recentNote: 'Recent visits to public sections are stored on this device only.', recentClear: 'Clear history', recentEmpty: 'You have not opened other sections yet.', recentCleared: 'Recent section history cleared.'
  }
};

const blockLabels = {
  'legal-case': { kk: 'Кейстер каталогы', ru: 'Каталог кейсов', en: 'Case library' },
  'legal-ai': { kk: 'LEGAL AI', ru: 'LEGAL AI', en: 'LEGAL AI' },
  academy: { kk: 'LEGAL ACADEMY', ru: 'LEGAL ACADEMY', en: 'LEGAL ACADEMY' },
  'legal-code': { kk: 'LEGAL CODE', ru: 'LEGAL CODE', en: 'LEGAL CODE' },
  'legal-shield': { kk: 'LEGAL SHIELD', ru: 'LEGAL SHIELD', en: 'LEGAL SHIELD' },
  'legal-help': { kk: 'LEGAL HELP', ru: 'LEGAL HELP', en: 'LEGAL HELP' },
  campus: { kk: 'LEGAL CAMPUS', ru: 'LEGAL CAMPUS', en: 'LEGAL CAMPUS' },
  'case-pro': { kk: 'CASE PRO', ru: 'CASE PRO', en: 'CASE PRO' },
  'legal-index': { kk: 'LEGAL INDEX', ru: 'LEGAL INDEX', en: 'LEGAL INDEX' },
  arena: { kk: 'LEGAL ARENA', ru: 'LEGAL ARENA', en: 'LEGAL ARENA' },
  university: { kk: 'LEGAL UNIVERSITY', ru: 'LEGAL UNIVERSITY', en: 'LEGAL UNIVERSITY' },
  responsibility: { kk: 'LEGAL RESPONSIBILITY', ru: 'LEGAL RESPONSIBILITY', en: 'LEGAL RESPONSIBILITY' },
  'case-day': { kk: 'Күн кейсі', ru: 'Кейс дня', en: 'Case of the day' },
  'question-day': { kk: 'Күн сұрағы', ru: 'Вопрос дня', en: 'Question of the day' },
  news: { kk: 'Құқық жаңалықтары', ru: 'Правовые новости', en: 'Legal news' },
  progress: { kk: 'Үлгерім', ru: 'Прогресс', en: 'Progress' },
  certificates: { kk: 'Сертификаттар', ru: 'Сертификаты', en: 'Certificates' },
  'quick-actions': { kk: 'Жылдам әрекеттер', ru: 'Быстрые действия', en: 'Quick actions' },
  favorites: { kk: 'Таңдаулы кейстер', ru: 'Избранные кейсы', en: 'Saved cases' },
  recommendations: { kk: 'Ұсынымдар', ru: 'Рекомендации', en: 'Recommendations' },
  about: { kk: 'Жоба туралы', ru: 'О проекте', en: 'About the project' },
  stats: { kk: 'Платформа статистикасы', ru: 'Статистика платформы', en: 'Platform statistics' },
  feedback: { kk: 'Кері байланыс', ru: 'Обратная связь', en: 'Feedback' },
  updates: { kk: 'Сайт жаңартулары', ru: 'Обновления сайта', en: 'Site updates' }
};
const labels = (id, locale) => blockLabels[id][locale];
const RECENT_KEY = 'lc_site_recent_pages';
const RECENT_PAGES = {
  'index.html': { kk: 'Басты бет', ru: 'Главная', en: 'Home', href: (lang) => lang === 'en' ? 'en.html' : `index.html?lang=${lang}` },
  'en.html': { kk: 'Басты бет', ru: 'Главная', en: 'Home', href: (lang) => lang === 'en' ? 'en.html' : `index.html?lang=${lang}` },
  'cases.html': { kk: 'Кейстер', ru: 'Кейсы', en: 'Cases', href: () => 'cases.html' },
  'academy-preview.html': { kk: 'Академия', ru: 'Академия', en: 'Academy', href: () => 'academy-preview.html' },
  'legal-code.html': { kk: 'Құқықтық ұғымдар', ru: 'Правовые понятия', en: 'Legal concepts', href: () => 'legal-code.html' },
  'goals.html': { kk: 'Мақсаттар', ru: 'Цели', en: 'Goals', href: () => 'goals.html' },
  'methodology.html': { kk: 'Әдістеме', ru: 'Методика', en: 'Methodology', href: () => 'methodology.html' },
  'faq.html': { kk: 'Көмек', ru: 'Помощь', en: 'Help', href: () => 'faq.html' },
  'team.html': { kk: 'Команда', ru: 'Команда', en: 'Team', href: () => 'team.html' },
  'legal-ai-kk.html': { kk: 'LEGAL AI', ru: 'LEGAL AI', en: 'LEGAL AI', href: (lang) => `legal-ai-${lang}.html` },
  'legal-ai-ru.html': { kk: 'LEGAL AI', ru: 'LEGAL AI', en: 'LEGAL AI', href: (lang) => `legal-ai-${lang}.html` },
  'legal-ai-en.html': { kk: 'LEGAL AI', ru: 'LEGAL AI', en: 'LEGAL AI', href: (lang) => `legal-ai-${lang}.html` },
  'project.html': { kk: 'Жоба паспорты', ru: 'Паспорт проекта', en: 'Project guide', href: () => 'project.html' }
};
const KNOWN_RECENT_PATHS = new Set(Object.keys(RECENT_PAGES));

function start() {
  const trigger = document.getElementById('homeCustomizeButton');
  const main = document.getElementById('mainContent');
  if (!trigger || !main || typeof HTMLDialogElement === 'undefined') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'home-layout-dialog';
  dialog.setAttribute('aria-labelledby', 'homeLayoutTitle');
  const title = document.createElement('h2');
  title.id = 'homeLayoutTitle';
  const intro = document.createElement('p');
  intro.className = 'home-layout-intro';
  const rows = document.createElement('div');
  rows.className = 'home-layout-rows';
  const status = document.createElement('p');
  status.className = 'home-layout-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const actions = document.createElement('div');
  actions.className = 'home-layout-actions';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn btn-outline';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn-gold';
  dialog.append(title, intro, rows, status, actions);
  actions.append(reset, close);
  document.body.append(dialog);

  let publishedLayout = normalizeHomeLayout(null);
  let personalLayout = loadSavedLayout();
  let layout = mergeHomeLayouts(publishedLayout, personalLayout);
  let recentAnnouncement = '';
  const locale = () => ['kk', 'ru', 'en'].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'kk';

  function saveLayout(message = true) {
    let saved = true;
    try { localStorage.setItem(HOME_LAYOUT_KEY, serializeHomeLayout(personalLayout)); } catch { saved = false; }
    applyLayout();
    if (message) status.textContent = saved ? copy[locale()].saved : copy[locale()].storageError;
    return saved;
  }

  function applyLayout() {
    const parents = new Map();
    for (const id of HOME_BLOCK_IDS) {
      const block = document.querySelector(`[data-home-block="${id}"]`);
      if (!block?.parentElement) continue;
      const list = parents.get(block.parentElement) || [];
      list.push(id);
      parents.set(block.parentElement, list);
    }
    for (const [parent, ids] of parents) {
      const marker = document.createComment('home-layout-anchor');
      const first = parent.querySelector(`[data-home-block="${ids[0]}"]`);
      parent.insertBefore(marker, first);
      for (const id of layout.order) {
        if (!ids.includes(id)) continue;
        const block = parent.querySelector(`[data-home-block="${id}"]`);
        if (block) parent.insertBefore(block, marker);
      }
      marker.remove();
    }
    for (const id of HOME_BLOCK_IDS) {
      const block = document.querySelector(`[data-home-block="${id}"]`);
      if (block) block.hidden = (id === 'progress' && block.dataset.homeMember !== 'true') || layout.hidden.includes(id);
    }
  }

  function readRecentPaths() {
    try {
      const value = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return normalizeRecentPaths(value, KNOWN_RECENT_PATHS);
    } catch { return []; }
  }

  function renderRecent() {
    const section = document.getElementById('homeRecent');
    const list = document.getElementById('homeRecentItems');
    const note = document.getElementById('homeRecentNote');
    const clear = document.getElementById('homeRecentClear');
    const empty = document.getElementById('homeRecentEmpty');
    const liveStatus = document.getElementById('homeRecentStatus');
    if (!section || !list || !note || !clear || !empty) return;

    const lang = locale();
    const currentPath = canonicalRecentPath(location.pathname.split('/').pop());
    const paths = readRecentPaths().filter((path) => path !== currentPath);
    note.textContent = copy[lang].recentNote;
    clear.textContent = copy[lang].recentClear;
    clear.hidden = paths.length === 0;
    empty.hidden = paths.length > 0;
    empty.textContent = copy[lang].recentEmpty;
    if (liveStatus) liveStatus.textContent = recentAnnouncement ? copy[lang][recentAnnouncement] : '';
    list.replaceChildren();

    for (const path of paths) {
      const page = RECENT_PAGES[path];
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.href(lang);
      link.textContent = page[lang];
      item.append(link);
      list.append(item);
    }
    section.hidden = layout.hidden.includes('quick-actions') || (paths.length === 0 && !recentAnnouncement);
  }

  function button(text, label, onClick, disabled = false) {
    const result = document.createElement('button');
    result.type = 'button';
    result.className = 'btn btn-outline home-layout-control';
    result.textContent = text;
    result.setAttribute('aria-label', label);
    result.disabled = disabled;
    result.addEventListener('click', onClick);
    return result;
  }

  function render(focusId = null) {
    const t = copy[locale()];
    trigger.querySelector('span')?.replaceChildren(document.createTextNode(t.open));
    title.textContent = t.title;
    intro.textContent = t.intro;
    reset.textContent = t.reset;
    close.textContent = t.close;
    rows.replaceChildren();

    for (const group of [
      { ids: HOME_DASHBOARD_IDS, label: t.groupDashboard },
      { ids: HOME_MODULE_IDS, label: t.groupModules }
    ]) {
      const heading = document.createElement('h3');
      heading.className = 'home-layout-group-title';
      heading.textContent = group.label;
      rows.append(heading);
      const groupOrder = layout.order.filter((id) => group.ids.includes(id));
      groupOrder.forEach((id, index) => {
      const row = document.createElement('div');
      row.className = 'home-layout-row';
      row.tabIndex = -1;
      row.dataset.homeLayoutItem = id;
      const name = document.createElement('strong');
      name.textContent = labels(id, locale());
      const controls = document.createElement('div');
      controls.className = 'home-layout-row-controls';
      const move = (delta) => {
        const order = moveHomeBlock(layout.order, id, delta);
        if (order.every((value, orderIndex) => value === layout.order[orderIndex])) return;
        personalLayout = { version: 2, order, hidden: [...(personalLayout?.hidden || [])] };
        layout = mergeHomeLayouts(publishedLayout, personalLayout);
        const saved = saveLayout(false);
        status.textContent = saved ? t.moved : t.storageError;
        render(id);
      };
      const siteHidden = publishedLayout.hidden.includes(id);
      controls.append(
        button('↑', `${t.up}: ${name.textContent}`, () => move(-1), index === 0),
        button('↓', `${t.down}: ${name.textContent}`, () => move(1), index === groupOrder.length - 1),
        button(siteHidden ? t.siteHidden : (layout.hidden.includes(id) ? t.show : t.hide), `${siteHidden ? t.siteHidden : (layout.hidden.includes(id) ? t.show : t.hide)}: ${name.textContent}`, () => {
          const hidden = new Set(personalLayout?.hidden || []);
          if (hidden.has(id)) hidden.delete(id); else hidden.add(id);
          personalLayout = { version: 2, order: [...layout.order], hidden: [...hidden] };
          layout = mergeHomeLayouts(publishedLayout, personalLayout);
          saveLayout();
          render(id);
        }, siteHidden)
      );
      row.append(name, controls);
      rows.append(row);
      });
    }
    if (focusId) rows.querySelector(`[data-home-layout-item="${focusId}"]`)?.focus();
  }

  trigger.addEventListener('click', () => {
    status.textContent = '';
    render();
    dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  reset.addEventListener('click', () => {
    layout = publishedLayout;
    personalLayout = null;
    let restored = true;
    try { localStorage.removeItem(HOME_LAYOUT_KEY); } catch { restored = false; }
    applyLayout();
    status.textContent = restored ? copy[locale()].restored : copy[locale()].storageError;
    render();
  });
  document.getElementById('homeRecentClear')?.addEventListener('click', () => {
    let cleared = true;
    try { localStorage.removeItem(RECENT_KEY); } catch { cleared = false; }
    recentAnnouncement = cleared ? 'recentCleared' : 'recentStorageError';
    renderRecent();
  });
  window.addEventListener('lc:recent-pages-changed', () => {
    recentAnnouncement = '';
    renderRecent();
  });
  new MutationObserver(() => { render(); renderRecent(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  applyLayout();
  renderRecent();
  void loadPublishedLayout().then((next) => {
    if (!next) return;
    publishedLayout = next;
    layout = mergeHomeLayouts(publishedLayout, personalLayout);
    applyLayout();
    render();
  });
}

function loadSavedLayout() {
  try {
    const value = localStorage.getItem(HOME_LAYOUT_KEY);
    return value ? normalizeHomeLayout(value) : null;
  } catch { return null; }
}

async function loadPublishedLayout() {
  const config = window.LEGAL_CASE_CLOUD_CONFIG;
  if (!config?.projectUrl || !config?.publishableKey) return null;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 1800);
  try {
    const url = new URL('/rest/v1/site_home_layout', config.projectUrl);
    url.searchParams.set('select', 'layout,revision');
    url.searchParams.set('limit', '1');
    const response = await fetch(url, {
      method: 'GET',
      headers: { apikey: config.publishableKey, accept: 'application/json' },
      credentials: 'omit', cache: 'no-store', redirect: 'error', signal: controller.signal
    });
    if (!response.ok) return null;
    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length !== 1 || !Number.isInteger(rows[0]?.revision)) return null;
    return normalizeHomeLayout(rows[0].layout);
  } catch { return null; }
  finally { window.clearTimeout(timeout); }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
