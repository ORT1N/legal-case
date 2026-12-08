import { canonicalRecentPath, normalizeRecentPaths } from './recent-pages-core.mjs';

(() => {
  'use strict';

  const root = document.documentElement;
  const nav = document.getElementById('mainNav');
  const language = () => root.lang === 'en' ? 'en' : root.lang === 'kk' ? 'kk' : 'ru';
  const labels = {
    kk: { search: 'Іздеу', title: 'LEGAL CASE бойынша іздеу', hint: 'Бөлімді, курсты немесе құралды іздеңіз', close: 'Жабу', empty: 'Ештеңе табылмады', results: 'Нәтиже', recent: 'Соңғы ашылғандар', recentHint: 'Соңғы бөлімдер осы құрылғыда ғана сақталады.', clearRecent: 'Тарихты тазалау', recentCleared: 'Соңғы бөлімдер тазартылды', commands: 'Жылдам пәрмендер', toggleTheme: 'Тақырыпты ауыстыру', openAppearance: 'Көрініс баптауларын ашу', themeChanged: 'Тақырып ауыстырылды' },
    ru: { search: 'Поиск', title: 'Поиск по LEGAL CASE', hint: 'Найдите раздел, курс или инструмент', close: 'Закрыть', empty: 'Ничего не найдено', results: 'Результатов', recent: 'Недавно открывали', recentHint: 'Недавние разделы хранятся только на этом устройстве.', clearRecent: 'Очистить историю', recentCleared: 'История недавних разделов очищена', commands: 'Быстрые команды', toggleTheme: 'Переключить тему', openAppearance: 'Открыть настройки оформления', themeChanged: 'Тема переключена' },
    en: { search: 'Search', title: 'Search LEGAL CASE', hint: 'Find a section, course, or tool', close: 'Close', empty: 'No results found', results: 'Results', recent: 'Recently opened', recentHint: 'Recent sections are stored on this device only.', clearRecent: 'Clear history', recentCleared: 'Recent sections cleared', commands: 'Quick commands', toggleTheme: 'Switch theme', openAppearance: 'Open appearance settings', themeChanged: 'Theme switched' }
  };
  const pages = [
    { paths: ['index.html', 'en.html'], hrefFor: (lang) => lang === 'en' ? 'en.html' : `index.html?lang=${lang}`, names: ['Басты бет', 'Главная', 'Home'], words: 'платформа үй басты бет learning platform home' },
    { paths: ['cases.html'], href: 'cases.html', names: ['Кейстер', 'Кейсы', 'Cases'], words: 'кейстер кейсы тренажёр cases practice trainer' },
    { paths: ['academy-preview.html'], href: 'academy-preview.html', names: ['Академия', 'Академия', 'Academy'], words: 'академия сабақтар емтихан academy lessons exams' },
    { paths: ['university.html'], hrefFor: (lang) => `university.html?lang=${lang}`, names: ['Оқу бағыттары', 'Учебные направления', 'Learning paths'], words: 'оқу бағыттары учебные маршруты learning paths university курсы courses' },
    { paths: ['arena.html'], hrefFor: (lang) => `arena.html?lang=${lang}`, names: ['LEGAL ARENA', 'LEGAL ARENA', 'LEGAL ARENA'], words: 'жарыс турнир командалық сайыс конкурс соревнование турнир конкурс команда рейтинг competition tournament team leaderboard' },
    { paths: ['legal-code.html'], href: 'legal-code.html', names: ['Құқықтық ұғымдар', 'Правовые понятия', 'Legal concepts'], words: 'кодекс заң сөздік құқық legal code glossary law' },
    { paths: ['legal-shield.html'], href: 'legal-shield.html', names: ['Цифрлық қауіпсіздік', 'Цифровая безопасность', 'Digital safety'], words: 'қауіпсіздік фишинг алаяқтық кибербезопасность фишинг мошенники digital safety phishing scam account security' },
    { paths: ['campus.html'], hrefFor: (lang) => `campus.html?lang=${lang}`, names: ['Қауіпсіз кампус', 'Безопасный кампус', 'Safer campus'], words: 'кампус университет оқу орны құпиялылық қауіпсіздік кампус университет студент приватность безопасность campus university student privacy safety' },
    { paths: ['legal-index.html'], href: 'legal-index.html', names: ['Ресми құқықтық ресурстар', 'Официальные правовые ресурсы', 'Official legal resources'], words: 'заңдар құқық ақпараттық жүйе құқықтық ресурс законодательство закон ресурсы правовые государственные услуги legal index official legal information public services petition eotinish adilet' },
    { paths: ['goals.html'], href: 'goals.html', names: ['Мақсаттар', 'Цели', 'Goals'], words: 'мақсат жоба цели проекта project goals' },
    { paths: ['methodology.html'], href: 'methodology.html', names: ['Әдістеме', 'Методика', 'Methodology'], words: 'әдістеме методика как работает learning method' },
    { paths: ['faq.html'], href: 'faq.html', names: ['Жиі қойылатын сұрақтар', 'Частые вопросы', 'FAQ'], words: 'көмек сұрақ жауап помощь вопросы ответы help questions' },
    { paths: ['team.html'], href: 'team.html', names: ['Команда', 'Команда', 'Team'], words: 'команда разработчик team project author' },
    { paths: ['cloud-auth.html'], href: 'cloud-auth.html', names: ['Аккаунт', 'Аккаунт', 'Account'], words: 'кіру тіркелу войти регистрация account sign in register', track: false },
    { paths: ['legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html'], hrefFor: (lang) => `legal-ai-${lang}.html`, names: ['LEGAL AI', 'LEGAL AI', 'LEGAL AI'], words: 'жасанды интеллект искусственный интеллект artificial intelligence' },
    { paths: ['project.html'], href: 'project.html', names: ['Жоба паспорты', 'Паспорт проекта', 'Project guide'], words: 'жоба паспорт словарь құжаттар documents glossary' },
    { paths: ['responsibility.html'], hrefFor: (lang) => `responsibility.html?lang=${lang}`, names: ['Жауапты пайдалану', 'Ответственное использование', 'Responsible use'], words: 'жауапкершілік жауапты пайдалану шектеулер персональные данные персональные данные конфиденциальность ответственность приватность ответственное использование responsible use privacy limits educational disclaimer' },
    { paths: ['updates.html'], hrefFor: (lang) => `updates.html?lang=${lang}`, names: ['Сайт жаңартулары', 'Обновления сайта', 'Site updates'], words: 'жаңарту жаңалықтар обновления новости website updates release notes' }
  ];
  const recentStorageKey = 'lc_site_recent_pages';
  const knownRecentPaths = new Set(pages.filter((page) => page.track !== false).flatMap((page) => page.paths));
  let returnFocusTarget = null;

  const quickCommands = [
    { key: 'toggleTheme', words: { kk: 'тақырып түс жарық қараңғы', ru: 'тема цвет светлая тёмная темная', en: 'theme color light dark' }, run: () => document.querySelector('.site-theme-toggle')?.click() },
    { key: 'openAppearance', words: { kk: 'көрініс баптау дизайн', ru: 'оформление настройки дизайн', en: 'appearance settings design' }, run: () => {
      const settings = document.querySelector('.lc-settings');
      const summary = settings?.querySelector('summary');
      if (!settings || !summary) return false;
      settings.open = true;
      returnFocusTarget = summary;
      dialog.close();
      return true;
    } }
  ];

  function readRecent() {
    try {
      const saved = JSON.parse(localStorage.getItem(recentStorageKey) || '[]');
      return normalizeRecentPaths(saved, knownRecentPaths);
    } catch { return []; }
  }

  function recordCurrentPage() {
    const currentPath = location.pathname.split('/').pop();
    if (!knownRecentPaths.has(currentPath)) return;
    const path = canonicalRecentPath(currentPath);
    const recent = [path, ...readRecent().filter((item) => item !== path)].slice(0, 5);
    try {
      localStorage.setItem(recentStorageKey, JSON.stringify(recent));
      window.dispatchEvent(new Event('lc:recent-pages-changed'));
    } catch { /* Search remains available when local storage is unavailable. */ }
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'lc-search-dialog';
  dialog.setAttribute('aria-labelledby', 'lcSearchTitle');
  const heading = document.createElement('h2');
  heading.id = 'lcSearchTitle';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'lc-search-close';
  close.addEventListener('click', () => dialog.close());
  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'lc-search-input';
  input.autocomplete = 'off';
  input.setAttribute('aria-label', 'Search');
  const status = document.createElement('p');
  status.className = 'lc-search-status';
  status.setAttribute('aria-live', 'polite');
  const recentHeading = document.createElement('h3');
  recentHeading.className = 'lc-search-recent-heading';
  const recentHint = document.createElement('p');
  recentHint.className = 'lc-search-recent-hint';
  const recentClear = document.createElement('button');
  recentClear.type = 'button';
  recentClear.className = 'lc-search-clear-recent';
  const commandsHeading = document.createElement('h3');
  commandsHeading.className = 'lc-search-commands-heading';
  const commandResults = document.createElement('ul');
  commandResults.className = 'lc-search-results lc-search-command-results';
  const recentResults = document.createElement('ul');
  recentResults.className = 'lc-search-results lc-search-recent-results';
  const results = document.createElement('ul');
  results.className = 'lc-search-results';
  dialog.append(heading, close, input, commandsHeading, commandResults, recentHeading, recentHint, recentClear, recentResults, status, results);
  document.body.append(dialog);

  function renderLabels() {
    const text = labels[language()];
    heading.textContent = text.title;
    close.textContent = text.close;
    close.setAttribute('aria-label', text.close);
    input.placeholder = text.hint;
    input.setAttribute('aria-label', text.hint);
    recentHeading.textContent = text.recent;
    recentHint.textContent = text.recentHint;
    recentClear.textContent = text.clearRecent;
    recentClear.setAttribute('aria-label', text.clearRecent);
    commandsHeading.textContent = text.commands;
    if (nav && !nav.querySelector('.lc-search-trigger')) {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'lc-search-trigger';
      trigger.addEventListener('click', openSearch);
      nav.append(trigger);
    }
    const trigger = nav && nav.querySelector('.lc-search-trigger');
    if (trigger) {
      trigger.textContent = `${text.search}  Ctrl K`;
      trigger.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
    }
    updateResults();
  }

  function updateResults() {
    const text = labels[language()];
    const query = input.value.trim().toLocaleLowerCase(language());
    const visibleCommands = quickCommands.filter((command) => {
      const searchable = `${text[command.key]} ${command.words[language()]}`.toLocaleLowerCase(language());
      return !query || searchable.includes(query);
    });
    const recentPaths = query ? [] : readRecent();
    const recentPages = recentPaths.map((path) => pages.find((page) => page.paths.includes(path))).filter(Boolean);
    const recentSet = new Set(recentPaths);
    const matches = pages.filter((page) => `${page.names.join(' ')} ${page.words}`.toLocaleLowerCase(language()).includes(query));
    const visibleMatches = query ? matches : matches.filter((page) => !page.paths.some((path) => recentSet.has(path)));
    recentHeading.hidden = recentPages.length === 0;
    recentHint.hidden = recentPages.length === 0;
    recentClear.hidden = recentPages.length === 0;
    recentResults.hidden = recentPages.length === 0;
    recentResults.replaceChildren();
    for (const page of recentPages) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.hrefFor ? page.hrefFor(language()) : page.href;
      link.textContent = page.names[language() === 'en' ? 2 : language() === 'kk' ? 0 : 1];
      item.append(link);
      recentResults.append(item);
    }
    commandsHeading.hidden = visibleCommands.length === 0;
    commandResults.hidden = visibleCommands.length === 0;
    commandResults.replaceChildren();
    for (const command of visibleCommands) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'lc-search-command';
      button.textContent = text[command.key];
      button.addEventListener('click', () => {
        if (command.run() === false) return;
        if (command.key === 'toggleTheme') status.textContent = text.themeChanged;
      });
      item.append(button);
      commandResults.append(item);
    }
    results.replaceChildren();
    for (const page of visibleMatches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.hrefFor ? page.hrefFor(language()) : page.href;
      link.textContent = page.names[language() === 'en' ? 2 : language() === 'kk' ? 0 : 1];
      item.append(link);
      results.append(item);
    }
    const total = matches.length + visibleCommands.length;
    status.textContent = total ? `${total} ${text.results.toLocaleLowerCase(language())}` : text.empty;
  }

  function openSearch() {
    if (!dialog.isConnected) return;
    if (dialog.open) return;
    renderLabels();
    dialog.showModal();
    input.focus();
  }

  input.addEventListener('input', updateResults);
  recentClear.addEventListener('click', () => {
    try {
      localStorage.removeItem(recentStorageKey);
      window.dispatchEvent(new Event('lc:recent-pages-changed'));
    } catch { /* Search remains available when local storage is unavailable. */ }
    updateResults();
    status.textContent = labels[language()].recentCleared;
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    const trigger = nav && nav.querySelector('.lc-search-trigger');
    (returnFocusTarget || trigger)?.focus();
    returnFocusTarget = null;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      event.stopImmediatePropagation();
      dialog.close();
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
  });
  new MutationObserver(renderLabels).observe(root, { attributes: true, attributeFilter: ['lang'] });
  recordCurrentPage();
  renderLabels();
})();
