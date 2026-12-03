import { HOME_BLOCK_IDS, HOME_LAYOUT_KEY, normalizeHomeLayout, serializeHomeLayout } from './home-layout-core.mjs';

const copy = {
  kk: {
    open: 'Басты бетті баптау', title: 'Басты бетті баптау', intro: 'Бөлімдердің ретін өзгертіңіз немесе қажет емес бөлімдерді жасырыңыз. Таңдау осы құрылғыда ғана сақталады.',
    stats: 'Платформа статистикасы', learning: 'Оқу бөлімдері', continue: 'Оқуды жалғастыру', favorites: 'Таңдаулы кейстер', recommendations: 'Сізге ұсынылады', daily: 'Күн кейсі', question: 'Күн сұрағы', recent: 'Соңғы ашылғандар', about: 'Жоба туралы', updates: 'Сайт жаңартулары', up: 'Жоғары жылжыту', down: 'Төмен жылжыту', hide: 'Жасыру', show: 'Көрсету',
    reset: 'Әдепкі күйге қайтару', close: 'Жабу', saved: 'Басты бет баптаулары осы құрылғыда сақталды.', restored: 'Әдепкі баптаулар қалпына келтірілді.', moved: 'Бөлімдердің реті жаңартылды.', storageError: 'Баптауларды осы құрылғыда сақтау мүмкін болмады.', recentStorageError: 'Соңғы бөлімдер тарихын тазалау мүмкін болмады.',
    recentNote: 'Қоғамдық бөлімдерге соңғы өту осы құрылғыда ғана сақталады.', recentClear: 'Тарихты тазалау', recentEmpty: 'Әзірге басқа бөлім ашылған жоқ.', recentCleared: 'Соңғы бөлімдер тазартылды.'
  },
  ru: {
    open: 'Настроить главную', title: 'Настроить главную', intro: 'Меняйте порядок разделов и скрывайте те, которые не нужны. Настройки сохраняются только на этом устройстве.',
    stats: 'Статистика платформы', learning: 'Разделы обучения', continue: 'Продолжить обучение', favorites: 'Избранные кейсы', recommendations: 'Рекомендация для вас', daily: 'Кейс дня', question: 'Вопрос дня', recent: 'Недавно открывали', about: 'О проекте', updates: 'Обновления сайта', up: 'Переместить вверх', down: 'Переместить вниз', hide: 'Скрыть', show: 'Показать',
    reset: 'Вернуть по умолчанию', close: 'Закрыть', saved: 'Настройки главной сохранены на этом устройстве.', restored: 'Настройки по умолчанию восстановлены.', moved: 'Порядок разделов изменён.', storageError: 'Не удалось сохранить настройки на этом устройстве.', recentStorageError: 'Не удалось очистить историю недавних разделов.',
    recentNote: 'Недавние переходы по открытым разделам хранятся только на этом устройстве.', recentClear: 'Очистить историю', recentEmpty: 'Вы ещё не открывали другие разделы.', recentCleared: 'История недавних разделов очищена.'
  },
  en: {
    open: 'Customize home', title: 'Customize home', intro: 'Reorder sections or hide the ones you do not need. These settings are stored on this device only.',
    stats: 'Platform statistics', learning: 'Learning sections', continue: 'Continue learning', favorites: 'Saved cases', recommendations: 'Recommended for you', daily: 'Case of the day', question: 'Question of the day', recent: 'Recently opened', about: 'About the project', updates: 'Site updates', up: 'Move up', down: 'Move down', hide: 'Hide', show: 'Show',
    reset: 'Restore defaults', close: 'Close', saved: 'Home settings saved on this device.', restored: 'Default settings restored.', moved: 'Section order updated.', storageError: 'Could not save settings on this device.', recentStorageError: 'Could not clear recent section history.',
    recentNote: 'Recent visits to public sections are stored on this device only.', recentClear: 'Clear history', recentEmpty: 'You have not opened other sections yet.', recentCleared: 'Recent section history cleared.'
  }
};

const names = { stats: 'stats', learning: 'learning', continue: 'continue', favorites: 'favorites', recommendations: 'recommendations', daily: 'daily', question: 'question', recent: 'recent', about: 'about', updates: 'updates' };
const labels = (id, locale) => copy[locale][names[id]];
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

  let layout = loadLayout();
  let recentAnnouncement = '';
  const locale = () => ['kk', 'ru', 'en'].includes(document.documentElement.lang)
    ? document.documentElement.lang
    : 'kk';

  function saveLayout(message = true) {
    let saved = true;
    try { localStorage.setItem(HOME_LAYOUT_KEY, serializeHomeLayout(layout)); } catch { saved = false; }
    applyLayout();
    if (message) status.textContent = saved ? copy[locale()].saved : copy[locale()].storageError;
    return saved;
  }

  function applyLayout() {
    const first = document.getElementById(`home${HOME_BLOCK_IDS[0][0].toUpperCase()}${HOME_BLOCK_IDS[0].slice(1)}`);
    if (!first?.parentElement) return;
    const parent = first.parentElement;
    const marker = document.createComment('home-layout-anchor');
    parent.insertBefore(marker, first);
    for (const id of layout.order) {
      const block = document.querySelector(`[data-home-block="${id}"]`);
      if (block?.parentElement === parent) parent.insertBefore(block, marker);
    }
    marker.remove();
    for (const id of HOME_BLOCK_IDS) {
      const block = document.querySelector(`[data-home-block="${id}"]`);
      if (block) block.hidden = layout.hidden.includes(id);
    }
  }

  function readRecentPaths() {
    try {
      const value = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(value)
        ? [...new Set(value.filter((path) => typeof path === 'string' && Object.hasOwn(RECENT_PAGES, path)))].slice(0, 5)
        : [];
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
    const currentPath = location.pathname.split('/').pop();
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
    section.hidden = layout.hidden.includes('recent') || (paths.length === 0 && !recentAnnouncement);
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

    layout.order.forEach((id, index) => {
      const row = document.createElement('div');
      row.className = 'home-layout-row';
      row.tabIndex = -1;
      row.dataset.homeLayoutItem = id;
      const name = document.createElement('strong');
      name.textContent = labels(id, locale());
      const controls = document.createElement('div');
      controls.className = 'home-layout-row-controls';
      const move = (delta) => {
        const next = index + delta;
        if (next < 0 || next >= layout.order.length) return;
        const order = [...layout.order];
        [order[index], order[next]] = [order[next], order[index]];
        layout = { ...layout, order };
        const saved = saveLayout(false);
        status.textContent = saved ? t.moved : t.storageError;
        render(id);
      };
      controls.append(
        button('↑', `${t.up}: ${name.textContent}`, () => move(-1), index === 0),
        button('↓', `${t.down}: ${name.textContent}`, () => move(1), index === layout.order.length - 1),
        button(layout.hidden.includes(id) ? t.show : t.hide, `${layout.hidden.includes(id) ? t.show : t.hide}: ${name.textContent}`, () => {
          const hidden = new Set(layout.hidden);
          if (hidden.has(id)) hidden.delete(id); else hidden.add(id);
          layout = { ...layout, hidden: [...hidden] };
          saveLayout();
          render(id);
        })
      );
      row.append(name, controls);
      rows.append(row);
    });
    if (focusId) rows.querySelector(`[data-home-layout-item="${focusId}"]`)?.focus();
  }

  trigger.addEventListener('click', () => {
    status.textContent = '';
    render();
    dialog.showModal();
  });
  close.addEventListener('click', () => dialog.close());
  reset.addEventListener('click', () => {
    layout = normalizeHomeLayout(null);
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
}

function loadLayout() {
  try { return normalizeHomeLayout(localStorage.getItem(HOME_LAYOUT_KEY)); } catch { return normalizeHomeLayout(null); }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
