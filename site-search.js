(() => {
  'use strict';

  const root = document.documentElement;
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  const language = () => root.lang === 'en' ? 'en' : root.lang === 'kk' ? 'kk' : 'ru';
  const labels = {
    kk: { search: 'Іздеу', title: 'LEGAL CASE бойынша іздеу', hint: 'Бөлімді, курсты немесе құралды іздеңіз', close: 'Жабу', empty: 'Ештеңе табылмады', results: 'Нәтиже', shortcut: 'іздеу' },
    ru: { search: 'Поиск', title: 'Поиск по LEGAL CASE', hint: 'Найдите раздел, курс или инструмент', close: 'Закрыть', empty: 'Ничего не найдено', results: 'Результатов', shortcut: 'поиск' },
    en: { search: 'Search', title: 'Search LEGAL CASE', hint: 'Find a section, course, or tool', close: 'Close', empty: 'No results found', results: 'Results', shortcut: 'search' }
  };
  const pages = [
    { hrefFor: (lang) => lang === 'en' ? 'en.html' : `index.html?lang=${lang}`, names: ['Басты бет', 'Главная', 'Home'], words: 'платформа үй басты бет learning platform home' },
    { href: 'cases.html', names: ['Кейстер', 'Кейсы', 'Cases'], words: 'кейстер кейсы тренажёр cases practice trainer' },
    { href: 'academy-preview.html', names: ['Академия', 'Академия', 'Academy'], words: 'академия сабақтар емтихан academy lessons exams' },
    { href: 'legal-code.html', names: ['Құқықтық ұғымдар', 'Правовые понятия', 'Legal concepts'], words: 'кодекс заң сөздік құқық legal code glossary law' },
    { href: 'goals.html', names: ['Мақсаттар', 'Цели', 'Goals'], words: 'мақсат жоба цели проекта project goals' },
    { href: 'methodology.html', names: ['Әдістеме', 'Методика', 'Methodology'], words: 'әдістеме методика как работает learning method' },
    { href: 'faq.html', names: ['Жиі қойылатын сұрақтар', 'Частые вопросы', 'FAQ'], words: 'көмек сұрақ жауап помощь вопросы ответы help questions' },
    { href: 'team.html', names: ['Команда', 'Команда', 'Team'], words: 'команда разработчик team project author' },
    { href: 'cloud-auth.html', names: ['Аккаунт', 'Аккаунт', 'Account'], words: 'кіру тіркелу войти регистрация account sign in register' },
    { hrefFor: (lang) => `legal-ai-${lang === 'kk' ? 'kk' : lang}.html`, names: ['LEGAL AI', 'LEGAL AI', 'LEGAL AI'], words: 'жасанды интеллект искусственный интеллект artificial intelligence' },
    { href: 'project.html', names: ['Жоба паспорты', 'Паспорт проекта', 'Project guide'], words: 'жоба паспорт словарь құжаттар documents glossary' }
  ];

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
  const results = document.createElement('ul');
  results.className = 'lc-search-results';
  dialog.append(heading, close, input, status, results);
  document.body.append(dialog);

  function renderLabels() {
    const text = labels[language()];
    heading.textContent = text.title;
    close.textContent = text.close;
    close.setAttribute('aria-label', text.close);
    input.placeholder = text.hint;
    input.setAttribute('aria-label', text.hint);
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
    const matches = pages.filter((page) => `${page.names.join(' ')} ${page.words}`.toLocaleLowerCase(language()).includes(query));
    results.replaceChildren();
    for (const page of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = page.hrefFor ? page.hrefFor(language()) : page.href;
      link.textContent = page.names[language() === 'en' ? 2 : language() === 'kk' ? 0 : 1];
      item.append(link);
      results.append(item);
    }
    status.textContent = matches.length ? `${matches.length} ${text.results.toLocaleLowerCase(language())}` : text.empty;
  }

  function openSearch() {
    if (dialog.open) return;
    renderLabels();
    dialog.showModal();
    input.focus();
  }

  input.addEventListener('input', updateResults);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    const trigger = nav && nav.querySelector('.lc-search-trigger');
    if (trigger) trigger.focus();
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
  renderLabels();
})();
