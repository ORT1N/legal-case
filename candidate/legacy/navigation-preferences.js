import {
  NAV_PREFERENCES_KEY,
  normalizeNavigationPreferences,
  serializeNavigationPreferences
} from './navigation-preferences-core.mjs';

(() => {
  'use strict';

  const nav = document.getElementById('mainNav');
  const panel = document.querySelector('.lc-settings-panel');
  if (!nav || !panel) return;

  const labels = {
    kk: {
      title: 'Навигация', description: 'Рет пен көрінуді осы құрылғыда баптаңыз.', reset: 'Әдепкіге қайтару',
      up: 'Жоғары жылжыту', down: 'Төмен жылжыту', show: 'Мәзірде көрсету', required: 'Міндетті бөлім',
      home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', university: 'Оқу бағыттары', arena: 'LEGAL ARENA', legal: 'Құқықтық ұғымдар', shield: 'Цифрлық қауіпсіздік', index: 'Ресми құқықтық ресурстар',
      goals: 'Мақсаттар', methodology: 'Әдістеме', help: 'Көмек', team: 'Команда', updates: 'Жаңартулар'
    },
    ru: {
      title: 'Навигация', description: 'Порядок и видимость разделов сохраняются только на этом устройстве.', reset: 'Сбросить порядок',
      up: 'Переместить вверх', down: 'Переместить вниз', show: 'Показывать в меню', required: 'Обязательный раздел',
      home: 'Главная', cases: 'Кейсы', academy: 'Академия', university: 'Учебные направления', arena: 'LEGAL ARENA', legal: 'Правовые понятия', shield: 'Цифровая безопасность', index: 'Официальные правовые ресурсы',
      goals: 'Цели', methodology: 'Методика', help: 'Помощь', team: 'Команда', updates: 'Обновления'
    },
    en: {
      title: 'Navigation', description: 'Section order and visibility are saved on this device only.', reset: 'Reset order',
      up: 'Move up', down: 'Move down', show: 'Show in menu', required: 'Required section',
      home: 'Home', cases: 'Cases', academy: 'Academy', university: 'Learning paths', arena: 'LEGAL ARENA', legal: 'Legal concepts', shield: 'Digital safety', index: 'Official legal resources',
      goals: 'Goals', methodology: 'Methodology', help: 'Help', team: 'Team', updates: 'Updates'
    }
  };
  const routeKeys = new Map([
    ['index.html', 'home'], ['en.html', 'home'], ['cases.html', 'cases'],
    ['academy-preview.html', 'academy'], ['university.html', 'university'], ['arena.html', 'arena'], ['legal-code.html', 'legal'], ['legal-shield.html', 'shield'], ['legal-index.html', 'index'], ['goals.html', 'goals'],
    ['methodology.html', 'methodology'], ['faq.html', 'help'], ['team.html', 'team'], ['updates.html', 'updates']
  ]);

  const locale = () => labels[document.documentElement.lang] ? document.documentElement.lang : 'kk';
  const copy = () => labels[locale()];
  const routeOf = (link) => {
    try { return routeKeys.get(new URL(link.href, location.href).pathname.split('/').pop()) || null; }
    catch { return null; }
  };
  const read = () => {
    try { return normalizeNavigationPreferences(localStorage.getItem(NAV_PREFERENCES_KEY)); }
    catch { return normalizeNavigationPreferences(null); }
  };

  let preferences = read();
  const details = document.createElement('details');
  details.className = 'lc-nav-preferences';
  const summary = document.createElement('summary');
  const description = document.createElement('p');
  description.className = 'lc-nav-preferences-description';
  const list = document.createElement('ol');
  list.className = 'lc-nav-preferences-list';
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'lc-nav-preferences-reset';
  details.append(summary, description, list, reset);
  panel.append(details);

  function linksByRoute(targetNav = nav) {
    const found = new Map();
    for (const link of targetNav.querySelectorAll('a[href]')) {
      const key = routeOf(link);
      if (key && !found.has(key)) found.set(key, link);
    }
    return found;
  }

  function applyOrder() {
    for (const targetNav of [nav, document.querySelector('.lc-mobile-nav')].filter(Boolean)) {
      const entries = [...linksByRoute(targetNav)];
      entries.sort(([a], [b]) => preferences.order.indexOf(a) - preferences.order.indexOf(b));
      for (const [key, link] of entries) {
        link.hidden = preferences.hidden.includes(key) && key !== 'home' && key !== 'cases';
        targetNav.append(link);
      }
    }
  }

  function save() {
    try { localStorage.setItem(NAV_PREFERENCES_KEY, serializeNavigationPreferences(preferences)); } catch {}
    applyOrder();
    renderControls();
  }

  function renderControls() {
    const text = copy();
    summary.textContent = text.title;
    description.textContent = text.description;
    reset.textContent = text.reset;
    const entries = [...linksByRoute()];
    entries.sort(([a], [b]) => preferences.order.indexOf(a) - preferences.order.indexOf(b));
    list.replaceChildren();
    for (const [index, [key]] of entries.entries()) {
      const item = document.createElement('li');
      item.className = 'lc-nav-preferences-item';
      const title = document.createElement('span');
      title.className = 'lc-nav-preferences-name';
      title.textContent = text[key];
      const actions = document.createElement('div');
      actions.className = 'lc-nav-preferences-actions';
      for (const [direction, label] of [['up', text.up], ['down', text.down]]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = direction === 'up' ? '↑' : '↓';
        button.setAttribute('aria-label', `${label}: ${text[key]}`);
        button.disabled = direction === 'up' ? index === 0 : index === entries.length - 1;
        button.addEventListener('click', () => {
          const other = direction === 'up' ? index - 1 : index + 1;
          const nextKey = entries[other]?.[0];
          if (!nextKey) return;
          const currentPosition = preferences.order.indexOf(key);
          const otherPosition = preferences.order.indexOf(nextKey);
          [preferences.order[currentPosition], preferences.order[otherPosition]] = [preferences.order[otherPosition], preferences.order[currentPosition]];
          save();
        });
        actions.append(button);
      }
      const label = document.createElement('label');
      label.className = 'lc-nav-preferences-toggle';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = !preferences.hidden.includes(key);
      checkbox.disabled = key === 'home' || key === 'cases';
      checkbox.setAttribute('aria-label', `${text.show}: ${text[key]}`);
      if (checkbox.disabled) checkbox.title = text.required;
      checkbox.addEventListener('change', () => {
        preferences.hidden = checkbox.checked
          ? preferences.hidden.filter((item) => item !== key)
          : [...preferences.hidden, key];
        save();
      });
      label.append(checkbox);
      actions.append(label);
      item.append(title, actions);
      list.append(item);
    }
  }

  reset.addEventListener('click', () => {
    preferences = normalizeNavigationPreferences(null);
    save();
  });

  applyOrder();
  renderControls();
  new MutationObserver(() => renderControls()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
