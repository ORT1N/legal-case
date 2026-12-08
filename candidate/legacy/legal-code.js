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
    labor: { kk: 'Еңбек құқығы', ru: 'Трудовое право', en: 'Labor law' },
    civil: { kk: 'Азаматтық құқық', ru: 'Гражданское право', en: 'Civil law' },
    privacy: { kk: 'Дербес деректер', ru: 'Персональные данные', en: 'Personal data' },
    constitutional: { kk: 'Конституциялық құқық', ru: 'Конституционное право', en: 'Constitutional law' },
    administrative: { kk: 'Әкімшілік құқық', ru: 'Административное право', en: 'Administrative law' },
    family: { kk: 'Отбасы құқығы', ru: 'Семейное право', en: 'Family law' },
    land: { kk: 'Жер құқығы', ru: 'Земельное право', en: 'Land law' },
    environmental: { kk: 'Экологиялық құқық', ru: 'Экологическое право', en: 'Environmental law' },
    tax: { kk: 'Салық құқығы', ru: 'Налоговое право', en: 'Tax law' },
    procedure: { kk: 'Процестік құқық', ru: 'Процессуальное право', en: 'Procedural law' },
    ip: { kk: 'Зияткерлік меншік', ru: 'Интеллектуальная собственность', en: 'Intellectual property' }
  };
  const categoryByTerm = [
    'labor', 'labor', 'civil', 'civil', 'civil', 'civil', 'privacy', 'civil',
    'administrative', 'constitutional', 'constitutional', 'civil', 'family',
    'land', 'environmental', 'tax', 'procedure', 'civil', 'ip', 'civil'
  ];
  const copy = {
    kk: {
      notice: 'Оқу материалы · ресми құқықтық кеңес емес', kicker: 'LEGAL CODE · KZ / RU / EN',
      title: 'Құқықтық ұғымдар индексі', lead: 'Құқықтық терминдерді қазақ, орыс және ағылшын тілдерінде іздеңіз.',
      searchLabel: 'Іздеу', placeholder: 'Терминді немесе анықтаманы жазыңыз', clear: 'Тазарту',
      categoryLabel: 'Құқық саласы', all: 'Барлық салалар', privacy: 'Іздеу сөзі тек осы бетте өңделеді және серверге жіберілмейді.',
      count: n => `${n} ұғым көрсетілді`, empty: 'Бұл сұрауға сәйкес ұғым табылмады.',
      disclaimer: 'Анықтамалар оқу мақсатында берілген, құқықтық кеңес болып саналмайды. Нақты жағдайда қолданыстағы заңнаманы ресми дереккөзден тексеріңіз.',
      source: 'Қазақстан Республикасы нормативтік құқықтық актілерінің эталондық бақылау банкі — Әділет', home: 'Басты бет',
      pageTitle: 'Құқықтық ұғымдар индексі — LEGAL CASE', toolsLabel: 'Іздеу және сүзгі'
    },
    ru: {
      notice: 'Учебный материал · не является юридической консультацией', kicker: 'LEGAL CODE · KZ / RU / EN',
      title: 'Индекс правовых понятий', lead: 'Ищите правовые термины на казахском, русском и английском языках.',
      searchLabel: 'Поиск', placeholder: 'Введите термин или определение', clear: 'Очистить',
      categoryLabel: 'Отрасль права', all: 'Все отрасли', privacy: 'Поисковый запрос обрабатывается только на этой странице и не отправляется на сервер.',
      count: n => `Показано понятий: ${n}`, empty: 'По этому запросу ничего не найдено.',
      disclaimer: 'Определения даны в учебных целях и не являются юридической консультацией. Для конкретной ситуации проверяйте действующее законодательство по официальному источнику.',
      source: 'Эталонный контрольный банк нормативных правовых актов Республики Казахстан — Әділет', home: 'Главная',
      pageTitle: 'Индекс правовых понятий — LEGAL CASE', toolsLabel: 'Поиск и фильтр'
    },
    en: {
      notice: 'Educational English translations · wording may not match exact statutory terms',
      kicker: 'LEGAL CODE · KZ / RU / EN', title: 'Legal Terms Index',
      lead: 'Browse legal terms in Kazakh, Russian, and English. English wording is for learning and may not match exact statutory terms.',
      searchLabel: 'Search', placeholder: 'Enter a term or definition in any language', clear: 'Clear',
      categoryLabel: 'Legal area', all: 'All areas',
      privacy: 'Your search is processed on this page only and is not sent to a server.',
      count: n => `Terms shown: ${n}`, empty: 'No matching terms were found.',
      disclaimer: 'Definitions are for learning purposes and are not legal advice. For a specific situation, verify current legislation using an official source.',
      source: 'Official Legal Information System of the Republic of Kazakhstan — Adilet', home: 'Home',
      pageTitle: 'Legal Terms Index — LEGAL CASE', toolsLabel: 'Search and filter'
    }
  };

  const lang = () => ['ru', 'en'].includes(root.lang) ? root.lang : 'kk';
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
      const haystack = normalize([entry.ru, entry.kk, entry.en, entry.desc?.ru, entry.desc?.kk, entry.desc?.en].join(' '));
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
