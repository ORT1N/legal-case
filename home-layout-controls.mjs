import { HOME_BLOCK_IDS, HOME_LAYOUT_KEY, normalizeHomeLayout, serializeHomeLayout } from './home-layout-core.mjs';

const copy = {
  kk: {
    open: 'Басты бетті баптау', title: 'Басты бетті баптау', intro: 'Бөлімдердің ретін өзгертіңіз немесе қажет емес бөлімдерді жасырыңыз. Таңдау осы құрылғыда ғана сақталады.',
    stats: 'Платформа статистикасы', learning: 'Оқу бөлімдері', daily: 'Күн кейсі', up: 'Жоғары жылжыту', down: 'Төмен жылжыту', hide: 'Жасыру', show: 'Көрсету',
    reset: 'Әдепкі күйге қайтару', close: 'Жабу', saved: 'Басты бет баптаулары осы құрылғыда сақталды.', restored: 'Әдепкі баптаулар қалпына келтірілді.', moved: 'Бөлімдердің реті жаңартылды.', storageError: 'Баптауларды осы құрылғыда сақтау мүмкін болмады.'
  },
  ru: {
    open: 'Настроить главную', title: 'Настроить главную', intro: 'Меняйте порядок разделов и скрывайте те, которые не нужны. Настройки сохраняются только на этом устройстве.',
    stats: 'Статистика платформы', learning: 'Разделы обучения', daily: 'Кейс дня', up: 'Переместить вверх', down: 'Переместить вниз', hide: 'Скрыть', show: 'Показать',
    reset: 'Вернуть по умолчанию', close: 'Закрыть', saved: 'Настройки главной сохранены на этом устройстве.', restored: 'Настройки по умолчанию восстановлены.', moved: 'Порядок разделов изменён.', storageError: 'Не удалось сохранить настройки на этом устройстве.'
  },
  en: {
    open: 'Customize home', title: 'Customize home', intro: 'Reorder sections or hide the ones you do not need. These settings are stored on this device only.',
    stats: 'Platform statistics', learning: 'Learning sections', daily: 'Case of the day', up: 'Move up', down: 'Move down', hide: 'Hide', show: 'Show',
    reset: 'Restore defaults', close: 'Close', saved: 'Home settings saved on this device.', restored: 'Default settings restored.', moved: 'Section order updated.', storageError: 'Could not save settings on this device.'
  }
};

const names = { stats: 'stats', learning: 'learning', daily: 'daily' };
const labels = (id, locale) => copy[locale][names[id]];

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
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  applyLayout();
}

function loadLayout() {
  try { return normalizeHomeLayout(localStorage.getItem(HOME_LAYOUT_KEY)); } catch { return normalizeHomeLayout(null); }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
