(() => {
  'use strict';

  const root = document.documentElement;
  const list = document.getElementById('faqList');
  const input = document.getElementById('legalHelpSearch');
  const topic = document.getElementById('legalHelpTopic');
  const clear = document.getElementById('legalHelpClear');
  const count = document.getElementById('legalHelpCount');
  const empty = document.getElementById('legalHelpEmpty');
  if (!root || !list || !input || !topic || !clear || !count || !empty) return;

  const strings = {
    kk: {
      label: 'Сұрақтардан іздеу', placeholder: 'Сұрағыңызды жазыңыз', clear: 'Тазарту',
      topicLabel: 'Тақырып бойынша сүзу', topics: { all: 'Барлық тақырып', about: 'Платформа', learning: 'Оқу және кейстер', account: 'Аккаунт', privacy: 'Деректер және құпиялық', ai: 'LEGAL AI' },
      shown: (n, total) => `Көрсетілгені: ${n} / ${total}`,
      empty: 'Сәйкес сұрақ табылмады.', links: 'Жылдам өту'
    },
    ru: {
      label: 'Поиск по вопросам', placeholder: 'Введите вопрос или ключевое слово', clear: 'Очистить',
      topicLabel: 'Фильтр по теме', topics: { all: 'Все темы', about: 'О платформе', learning: 'Обучение и кейсы', account: 'Аккаунт', privacy: 'Данные и конфиденциальность', ai: 'LEGAL AI' },
      shown: (n, total) => `Показано: ${n} из ${total}`,
      empty: 'Подходящих вопросов не найдено.', links: 'Быстрый переход'
    },
    en: {
      label: 'Search questions', placeholder: 'Enter a question or keyword', clear: 'Clear',
      topicLabel: 'Filter by topic', topics: { all: 'All topics', about: 'Platform', learning: 'Learning and cases', account: 'Account', privacy: 'Data and privacy', ai: 'LEGAL AI' },
      shown: (n, total) => `Showing ${n} of ${total}`,
      empty: 'No matching questions found.', links: 'Quick links'
    }
  };

  function lang() {
    return Object.hasOwn(strings, root.lang) ? root.lang : 'kk';
  }

  function filter() {
    const locale = lang();
    const query = input.value.trim().toLocaleLowerCase(locale);
    const selectedTopic = topic.value;
    const items = [...list.querySelectorAll('.faq-item')];
    let visible = 0;
    for (const item of items) {
      const matchesTopic = selectedTopic === 'all' || item.dataset.helpTopic === selectedTopic;
      const matchesQuery = !query || item.textContent.toLocaleLowerCase(locale).includes(query);
      const matches = matchesTopic && matchesQuery;
      item.hidden = !matches;
      if (matches) visible++;
    }
    count.textContent = strings[locale].shown(visible, items.length);
    empty.textContent = strings[locale].empty;
    empty.hidden = visible !== 0;
    clear.hidden = input.value.length === 0;
  }

  function translate() {
    const locale = lang();
    const copy = strings[locale];
    document.querySelectorAll('[data-help-label]').forEach((element) => {
      element.textContent = copy[element.dataset.helpLabel] || '';
    });
    document.querySelectorAll('#legalHelpTopic [data-help-topic]').forEach((option) => {
      option.textContent = copy.topics[option.dataset.helpTopic] || copy.topics.all;
    });
    document.querySelectorAll('[data-help-kk][data-help-ru]').forEach((element) => {
      const labels = { kk: element.dataset.helpKk, ru: element.dataset.helpRu, en: element.dataset.helpEn };
      element.textContent = labels[locale] || labels.ru || labels.kk || '';
    });
    input.placeholder = copy.placeholder;
    input.setAttribute('aria-label', copy.label);
    clear.textContent = copy.clear;
    document.querySelectorAll('.legal-help-links').forEach((element) => {
      element.setAttribute('aria-label', copy.links);
    });
    filter();
  }

  input.addEventListener('input', filter);
  topic.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
  new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ['lang'] });
  new MutationObserver(filter).observe(list, { childList: true, subtree: true });
  translate();
})();
