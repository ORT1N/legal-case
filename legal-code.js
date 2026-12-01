(() => {
  'use strict';

  const glossary = typeof LC_GLOSSARY !== 'undefined' && Array.isArray(LC_GLOSSARY) ? LC_GLOSSARY : [];
  const search = document.getElementById('codeSearch');
  const categorySelect = document.getElementById('codeCategory');
  const results = document.getElementById('codeResults');
  const count = document.getElementById('codeCount');
  const empty = document.getElementById('codeEmpty');
  const clear = document.getElementById('codeClear');
  const root = document.documentElement;

  if (!search || !categorySelect || !results || !count || !empty || !clear) return;

  const categories = {
    labor: { kk: 'Еңбек құқығы', ru: 'Трудовое право' },
    civil: { kk: 'Азаматтық құқық', ru: 'Гражданское право' },
    privacy: { kk: 'Дербес деректер', ru: 'Персональные данные' },
    constitutional: { kk: 'Конституциялық құқық', ru: 'Конституционное право' },
    administrative: { kk: 'Әкімшілік құқық', ru: 'Административное право' },
    family: { kk: 'Отбасы құқығы', ru: 'Семейное право' },
    land: { kk: 'Жер құқығы', ru: 'Земельное право' },
    environmental: { kk: 'Экологиялық құқық', ru: 'Экологическое право' },
    tax: { kk: 'Салық құқығы', ru: 'Налоговое право' },
    procedure: { kk: 'Процестік құқық', ru: 'Процессуальное право' },
    ip: { kk: 'Зияткерлік меншік', ru: 'Интеллектуальная собственность' }
  };
  const categoryByTerm = [
    'labor', 'labor', 'civil', 'civil', 'civil', 'civil', 'privacy', 'civil',
    'administrative', 'constitutional', 'constitutional', 'civil', 'family',
    'land', 'environmental', 'tax', 'procedure', 'civil', 'ip', 'civil'
  ];
  const copy = {
    kk: {
      notice: 'Оқу материалы · ресми құқықтық кеңес емес', kicker: 'LEGAL CODE · KZ / RU',
      title: 'Құқықтық ұғымдар индексі', lead: 'Құқықтық терминдерді қазақ және орыс тілдерінде іздеңіз.',
      searchLabel: 'Іздеу', placeholder: 'Терминді немесе анықтаманы жазыңыз', clear: 'Тазарту',
      categoryLabel: 'Құқық саласы', all: 'Барлық салалар', privacy: 'Іздеу сөзі тек осы бетте өңделеді және серверге жіберілмейді.',
      count: n => `${n} ұғым көрсетілді`, empty: 'Бұл сұрауға сәйкес ұғым табылмады.',
      disclaimer: 'Анықтамалар оқу мақсатында берілген, құқықтық кеңес болып саналмайды. Нақты жағдайда қолданыстағы заңнаманы ресми дереккөзден тексеріңіз.',
      source: 'Қазақстан Республикасы нормативтік құқықтық актілерінің эталондық бақылау банкі — Әділет', home: 'Басты бет',
      pageTitle: 'Құқықтық ұғымдар индексі — LEGAL CASE', toolsLabel: 'Іздеу және сүзгі'
    },
    ru: {
      notice: 'Учебный материал · не является юридической консультацией', kicker: 'LEGAL CODE · KZ / RU',
      title: 'Индекс правовых понятий', lead: 'Ищите правовые термины на казахском и русском языках.',
      searchLabel: 'Поиск', placeholder: 'Введите термин или определение', clear: 'Очистить',
      categoryLabel: 'Отрасль права', all: 'Все отрасли', privacy: 'Поисковый запрос обрабатывается только на этой странице и не отправляется на сервер.',
      count: n => `Показано понятий: ${n}`, empty: 'По этому запросу ничего не найдено.',
      disclaimer: 'Определения даны в учебных целях и не являются юридической консультацией. Для конкретной ситуации проверяйте действующее законодательство по официальному источнику.',
      source: 'Эталонный контрольный банк нормативных правовых актов Республики Казахстан — Әділет', home: 'Главная',
      pageTitle: 'Индекс правовых понятий — LEGAL CASE', toolsLabel: 'Поиск и фильтр'
    }
  };

  const lang = () => root.lang === 'ru' ? 'ru' : 'kk';
  const normalize = value => String(value || '').toLocaleLowerCase(lang()).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').trim();

  function fillCategories() {
    const language = lang();
    const previous = categorySelect.value;
    categorySelect.replaceChildren();
    const all = document.createElement('option');
    all.value = 'all';
    all.textContent = copy[language].all;
    categorySelect.append(all);
    Object.entries(categories).forEach(([key, labels]) => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = labels[language];
      categorySelect.append(option);
    });
    categorySelect.value = categories[previous] ? previous : 'all';
  }

  function translateStatic() {
    const language = lang();
    document.title = copy[language].pageTitle;
    document.querySelectorAll('[data-code-copy]').forEach(element => {
      const value = copy[language][element.dataset.codeCopy];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelector('[data-code-aria="tools"]')?.setAttribute('aria-label', copy[language].toolsLabel);
    search.placeholder = copy[language].placeholder;
    fillCategories();
  }

  function render() {
    const language = lang();
    const term = normalize(search.value);
    const chosenCategory = categorySelect.value;
    const visible = glossary.filter((entry, index) => {
      const category = categoryByTerm[index] || 'civil';
      if (chosenCategory !== 'all' && chosenCategory !== category) return false;
      const haystack = normalize([entry.ru, entry.kk, entry.desc?.ru, entry.desc?.kk].join(' '));
      return !term || haystack.includes(term);
    });

    results.replaceChildren();
    visible.forEach(entry => {
      const sourceIndex = glossary.indexOf(entry);
      const category = categories[categoryByTerm[sourceIndex] || 'civil'];
      const article = document.createElement('article');
      article.className = 'code-card';
      const heading = document.createElement('h2');
      heading.textContent = entry[language] || entry.ru || entry.kk || '';
      const description = document.createElement('p');
      description.textContent = entry.desc?.[language] || entry.desc?.ru || entry.desc?.kk || '';
      const tag = document.createElement('span');
      tag.className = 'code-category';
      tag.textContent = category[language];
      article.append(heading, description, tag);
      results.append(article);
    });

    count.textContent = copy[language].count(visible.length);
    empty.hidden = visible.length > 0;
  }

  search.addEventListener('input', render);
  categorySelect.addEventListener('change', render);
  clear.addEventListener('click', () => {
    search.value = '';
    categorySelect.value = 'all';
    render();
    search.focus();
  });
  new MutationObserver(() => { translateStatic(); render(); }).observe(root, { attributes: true, attributeFilter: ['lang'] });
  translateStatic();
  render();
})();
