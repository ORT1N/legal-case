import { filterLegalSources, isOfficialLegalSource, listLegalSources } from './legal-index-core.mjs';

(() => {
  'use strict';
  const root = document.documentElement;
  const text = {
    kk: {
      pageTitle: 'LEGAL INDEX · Ресми құқықтық ресурстар', description: 'Қазақстандағы ресми құқықтық ақпарат пен мемлекеттік қызметтерге арналған сілтемелер.', navLabel: 'Негізгі навигация', langLabel: 'Тіл', searchRegion: 'Ресми ресурстарды іздеу', resultsRegion: 'Ресми ресурстар тізімі', skip: 'Негізгі мазмұнға өту', navIndex: 'Ресми құқықтық ресурстар', navShield: 'Цифрлық қауіпсіздік', kicker: 'LEGAL INDEX · ҚАЗАҚСТАН', title: 'Ресми құқықтық ресурстар', intro: 'Заңнама мен мемлекеттік құқықтық қызметтерді бастапқы ресми дереккөздерден іздеңіз.', notice: 'Сілтемелер LEGAL CASE-тен тыс ресми сайттарға апарады. Сол сайттарда жіберілетін мәліметтерді сол қызмет иесі өңдейді. LEGAL CASE өтініш қабылдамайды.', searchLabel: 'Ресурстардан іздеу', searchPlaceholder: 'Мысалы: заң, өтініш, киберқауіпсіздік', categoryLabel: 'Санат', categoryAll: 'Барлық санаттар', categoryLaw: 'Заңнама', categoryServices: 'Мемлекеттік қызметтер', categoryRights: 'Құқықтар мен қорғау', categorySafety: 'Цифрлық қауіпсіздік', resultCount: '{count} ресми ресурс', open: 'Ресурсты ресми сайтта ашу', empty: 'Сәйкес ресурс табылмады. Іздеу сөзін немесе санатты өзгертіңіз.', hostLabel: 'Ресми сайт', sourceNote: 'Бұл каталог — бағыттау құралы. Ақпараттың қолжетімділігі мен өзектілігін ресурс иесінен тексеріңіз.', categories: { law: 'Заңнама', 'public-services': 'Мемлекеттік қызметтер', rights: 'Құқықтар мен қорғау', 'digital-safety': 'Цифрлық қауіпсіздік' }
    },
    ru: {
      pageTitle: 'LEGAL INDEX · Официальные правовые ресурсы', description: 'Ссылки на официальные правовые источники и государственные услуги Казахстана.', navLabel: 'Основная навигация', langLabel: 'Язык', searchRegion: 'Поиск официальных ресурсов', resultsRegion: 'Список официальных ресурсов', skip: 'Перейти к содержимому', navIndex: 'Правовые ресурсы', navShield: 'Цифровая безопасность', kicker: 'LEGAL INDEX · КАЗАХСТАН', title: 'Официальные правовые ресурсы', intro: 'Ищите законодательство и государственные правовые сервисы в первоисточниках.', notice: 'Ссылки ведут на официальные сайты за пределами LEGAL CASE. Данные, которые вы отправите этим сервисам, обрабатываются их операторами. LEGAL CASE обращения не принимает.', searchLabel: 'Поиск по ресурсам', searchPlaceholder: 'Например: закон, обращение, кибербезопасность', categoryLabel: 'Категория', categoryAll: 'Все категории', categoryLaw: 'Законодательство', categoryServices: 'Государственные сервисы', categoryRights: 'Права и защита', categorySafety: 'Цифровая безопасность', resultCount: 'Официальных ресурсов: {count}', open: 'Открыть официальный ресурс', empty: 'Ничего не найдено. Измените запрос или категорию.', hostLabel: 'Официальный сайт', sourceNote: 'Это каталог ссылок, а не правовая консультация. Доступность и актуальность сведений проверяйте у владельца ресурса.', categories: { law: 'Законодательство', 'public-services': 'Государственные сервисы', rights: 'Права и защита', 'digital-safety': 'Цифровая безопасность' }
    },
    en: {
      pageTitle: 'LEGAL INDEX · Official legal resources', description: 'Links to official legal information and public services in Kazakhstan.', navLabel: 'Primary navigation', langLabel: 'Language', searchRegion: 'Search official resources', resultsRegion: 'Official resources list', skip: 'Skip to main content', navIndex: 'Legal resources', navShield: 'Digital safety', kicker: 'LEGAL INDEX · KAZAKHSTAN', title: 'Official legal resources', intro: 'Find legislation and public legal services at their official source.', notice: 'Links take you to official websites outside LEGAL CASE. Information you submit there is handled by those service operators. LEGAL CASE does not receive petitions.', searchLabel: 'Search resources', searchPlaceholder: 'For example: legislation, petition, cyber safety', categoryLabel: 'Category', categoryAll: 'All categories', categoryLaw: 'Legislation', categoryServices: 'Public services', categoryRights: 'Rights and protection', categorySafety: 'Digital safety', resultCount: '{count} official resources', open: 'Open official resource', empty: 'No matching resource. Change the search or category.', hostLabel: 'Official website', sourceNote: 'This is a link directory, not legal advice. Check availability and current information with the resource owner.', categories: { law: 'Legislation', 'public-services': 'Public services', rights: 'Rights and protection', 'digital-safety': 'Digital safety' }
    }
  };
  const search = document.getElementById('legalIndexSearch');
  const category = document.getElementById('legalIndexCategory');
  const results = document.getElementById('legalIndexResults');
  const status = document.getElementById('legalIndexStatus');
  const empty = document.getElementById('legalIndexEmpty');

  function t(key) {
    return (text[root.lang] || text.ru)[key];
  }

  function draw() {
    const locale = Object.hasOwn(text, root.lang) ? root.lang : 'ru';
    const words = text[locale];
    document.title = words.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', words.description);
    document.querySelectorAll('[data-index-copy]').forEach(element => {
      const value = words[element.dataset.indexCopy];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('[data-index-aria]').forEach(element => {
      const value = words[element.dataset.indexAria];
      if (typeof value === 'string') element.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-index-copy-placeholder]').forEach(element => {
      const value = words[element.dataset.indexCopyPlaceholder];
      if (typeof value === 'string') element.setAttribute('placeholder', value);
    });
    const currentCategory = category.value;
    const categoryLabels = [words.categoryAll, words.categoryLaw, words.categoryServices, words.categoryRights, words.categorySafety];
    [...category.options].forEach((option, index) => { option.textContent = categoryLabels[index]; });
    category.value = currentCategory;

    const entries = filterLegalSources(search.value, category.value, locale);
    results.replaceChildren();
    for (const entry of entries) {
      if (!isOfficialLegalSource(entry.href)) continue;
      const card = document.createElement('article');
      card.className = 'legal-index-card';
      const group = document.createElement('p');
      group.className = 'legal-index-host';
      group.textContent = `${words.categories[entry.category]} · ${words.hostLabel}: ${entry.host}`;
      const heading = document.createElement('h2');
      heading.textContent = entry.title[locale];
      const description = document.createElement('p');
      description.textContent = entry.description[locale];
      const link = document.createElement('a');
      link.href = entry.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = words.open;
      card.append(group, heading, description, link);
      results.append(card);
    }
    status.textContent = words.resultCount.replace('{count}', String(results.childElementCount));
    empty.hidden = results.childElementCount > 0;
    empty.textContent = words.empty;
  }

  search.addEventListener('input', draw);
  category.addEventListener('change', draw);
  document.querySelectorAll('.lang-btn[data-lang]').forEach(button => button.addEventListener('click', () => {
    root.lang = button.dataset.lang;
    draw();
  }));
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
