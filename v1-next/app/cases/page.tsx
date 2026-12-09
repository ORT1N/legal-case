'use client';

import Link from 'next/link';
import {useEffect, useMemo, useRef, useState} from 'react';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import {LanguageSelect, useLocale} from '../locale';
import {caseCategories, cases} from './case-catalog';
import {caseCatalogHasFilters, filterPracticeCases, getCaseExplorerState, paginateCases} from '../../lib/case-explorer.mjs';
import {readLocalLearningData, toggleLocalBookmark} from '../../lib/local-learning-data.mjs';

const copy = {
  kk: {
    title: 'Оқу кейстері', count: 'Жарияланған оқу кейстері', search: 'Кейс пен құқықтық норма бойынша іздеу', searchHint: 'Іздеу…',
    category: 'Құқық саласы', all: 'Барлық салалар', difficulty: 'Күрделілігі', allCases: 'Барлық кейс', beginner: 'Бастапқы деңгей', intermediate: 'Орташа деңгей', advanced: 'Жоғары деңгей', unrated: 'Бағаланбаған',
    format: 'Тапсырма форматы', standard: 'Жауапты таңдау', extended: 'Кеңейтілген практикум', guided: 'Бағытталған талдау', document: 'Құжатпен тапсырма', branching: 'Тармақталған сценарий',
    time: 'Шамамен уақыт', short: '3 минутқа дейін', long: '3 минуттан көп', timeNote: 'Уақыт — мәтін көлемі мен тапсырма форматына негізделген бағдар. Күрделілік тек материалда белгіленген кейстерге қойылады.',
    status: 'Мәртебе', unsolved: 'Шешілмегендер', wrong: 'Қате жауап берілген', bookmarked: 'Таңдаулылар', sort: 'Реттеу', defaultSort: 'Әдепкі', titleAsc: 'Атауы: А–Я', titleDesc: 'Атауы: Я–А',
    layout: 'Көрініс', grid: 'Тор', list: 'Тізім', density: 'Карточка тығыздығы', comfortable: 'Кең', standardDensity: 'Қалыпты', compact: 'Ықшам',
    none: 'Сұрауыңызға сәйкес кейс табылмады.', favoriteNone: 'Таңдаулы кейс жоқ. Карточкадағы батырмамен кейсті таңдаулыға қосыңыз.', clear: 'Сүзгілерді тазарту', results: 'Нәтиже', page: 'Бет', previous: 'Алдыңғы бет', next: 'Келесі бет',
    categoryLabel: 'Құқық саласы', new: 'Әлі жауап берілмеген', solved: 'Дұрыс жауап берілген', review: 'Қате жауап берілген', open: 'Кейсті ашу', favorite: 'Таңдаулыға қосу', unfavorite: 'Таңдаулыдан алу', approx: '≈ {minutes} мин', source: 'Ресми дереккөз', multiple: 'Жауапты таңдау',
  },
  ru: {
    title: 'Учебные кейсы', count: 'Опубликованные учебные кейсы', search: 'Поиск по кейсу и правовой норме', searchHint: 'Поиск…',
    category: 'Отрасль права', all: 'Все отрасли', difficulty: 'Сложность', allCases: 'Все кейсы', beginner: 'Начальный уровень', intermediate: 'Средний уровень', advanced: 'Высокий уровень', unrated: 'Не оценена',
    format: 'Формат задания', standard: 'Выбор ответа', extended: 'Расширенная практика', guided: 'Разбор с подсказками', document: 'Задание с документом', branching: 'Ветвящийся сценарий',
    time: 'Примерное время', short: 'До 3 минут', long: 'Более 3 минут', timeNote: 'Время — ориентир по объёму текста и формату задания. Сложность указана только там, где она задана в материалах.',
    status: 'Статус', unsolved: 'Не решённые', wrong: 'С ошибкой', bookmarked: 'Избранное', sort: 'Сортировка', defaultSort: 'По умолчанию', titleAsc: 'Название: А–Я', titleDesc: 'Название: Я–А',
    layout: 'Вид каталога', grid: 'Сетка', list: 'Список', density: 'Плотность карточек', comfortable: 'Свободная', standardDensity: 'Обычная', compact: 'Компактная',
    none: 'По вашему запросу кейсы не найдены.', favoriteNone: 'Избранных кейсов пока нет. Добавьте кейс кнопкой в карточке.', clear: 'Сбросить фильтры', results: 'Результатов', page: 'Страница', previous: 'Предыдущая страница', next: 'Следующая страница',
    categoryLabel: 'Отрасль права', new: 'Без ответа', solved: 'Решён верно', review: 'Есть ошибка', open: 'Открыть кейс', favorite: 'В избранное', unfavorite: 'Убрать из избранного', approx: '≈ {minutes} мин', source: 'Официальный источник', multiple: 'Выбор ответа',
  },
  en: {
    title: 'Practice cases', count: 'Published practice cases', search: 'Search cases and legal references', searchHint: 'Search…',
    category: 'Area of law', all: 'All areas', difficulty: 'Difficulty', allCases: 'All cases', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', unrated: 'Not rated',
    format: 'Exercise format', standard: 'Multiple choice', extended: 'Extended practice', guided: 'Guided analysis', document: 'Document task', branching: 'Branching scenario',
    time: 'Estimated time', short: 'Up to 3 minutes', long: 'Over 3 minutes', timeNote: 'Time is estimated from text length and exercise format. Difficulty appears only where it is specified in the material.',
    status: 'Status', unsolved: 'Not answered', wrong: 'Answered incorrectly', bookmarked: 'Bookmarks', sort: 'Sort', defaultSort: 'Default', titleAsc: 'Title: A–Z', titleDesc: 'Title: Z–A',
    layout: 'Catalog view', grid: 'Grid', list: 'List', density: 'Card density', comfortable: 'Comfortable', standardDensity: 'Standard', compact: 'Compact',
    none: 'No cases match your search.', favoriteNone: 'No favorite cases yet. Add one from a case card.', clear: 'Clear filters', results: 'Results', page: 'Page', previous: 'Previous page', next: 'Next page',
    categoryLabel: 'Area of law', new: 'Not answered', solved: 'Answered correctly', review: 'Answered incorrectly', open: 'Open case', favorite: 'Add to favorites', unfavorite: 'Remove from favorites', approx: '≈ {minutes} min', source: 'Official source', multiple: 'Multiple choice',
  },
};

const searchParamsFor = (state: ReturnType<typeof getCaseExplorerState>, current: string) => {
  const params = new URLSearchParams(current);
  const entries: Array<[string, string, string]> = [
    ['q', state.query, ''], ['category', state.category, 'all'], ['difficulty', state.difficulty, 'all'], ['format', state.format, 'all'],
    ['time', state.time, 'all'], ['status', state.status, 'all'], ['sort', state.sort, 'default'], ['layout', state.layout, 'grid'], ['density', state.density, 'standard'],
    ['page', String(state.page), '1'],
  ];
  for (const [key, value, fallback] of entries) value === fallback ? params.delete(key) : params.set(key, value);
  return params.toString();
};

export default function Cases() {
  const locale = useLocale();
  const {state: account} = useAccount();
  const t = copy[locale];
  const [filters, setFilters] = useState(() => getCaseExplorerState('', caseCategories.map(item => item.id)));
  const filtersRef = useRef(filters);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [caseProgress, setCaseProgress] = useState<Record<string, number>>({});
  const localScope = account.status === 'ready'
    ? (account.session && hasConfirmedEmail(account.session) ? account.session.user.id : 'guest')
    : account.status === 'disabled' ? 'guest' : null;

  useEffect(() => {
    const restore = () => {
      const next = getCaseExplorerState(window.location.search, caseCategories.map(item => item.id));
      filtersRef.current = next;
      setFilters(next);
    };
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  useEffect(() => {
    if (!localScope) {
      setBookmarks([]);
      setCaseProgress({});
      return;
    }
    const refresh = () => {
      try {
        const data = readLocalLearningData(window.localStorage, undefined, localScope) as {bookmarks: string[]; caseProgress: Record<string, number>};
        setBookmarks(data.bookmarks);
        setCaseProgress(data.caseProgress);
      } catch {
        setBookmarks([]);
        setCaseProgress({});
      }
    };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('legal-case-local-data-updated', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('legal-case-local-data-updated', refresh);
    };
  }, [localScope]);

  function update(patch: Partial<typeof filters>, historyMode: 'push' | 'replace' = 'push') {
    const next = {...filtersRef.current, ...patch};
    filtersRef.current = next;
    setFilters(next);
    const params = searchParamsFor(next, window.location.search);
    const url = `${window.location.pathname}${params ? `?${params}` : ''}${window.location.hash}`;
    window.history[historyMode === 'push' ? 'pushState' : 'replaceState']({lcCatalog: true}, '', url);
  }

  const matching = useMemo(() => filterPracticeCases(cases, filters, locale, {bookmarks, caseProgress}) as typeof cases[number][], [filters, locale, bookmarks, caseProgress]);
  const page = paginateCases(matching, filters.page) as {page: number; pageCount: number; items: typeof cases[number][]};
  useEffect(() => {
    if (page.page !== filters.page) update({page: page.page}, 'replace');
  }, [page.page, filters.page]);

  const statusFor = (id: string, correct: string) => {
    if (!Object.hasOwn(caseProgress, id)) return t.new;
    return String(caseProgress[id]) === correct ? t.solved : t.review;
  };
  const categoryFor = (id: string) => caseCategories.find(item => item.id === id)?.[locale] ?? id;
  const labels = {
    difficulty: (value: string) => t[value as keyof typeof t] ?? t.unrated,
    format: (formats: readonly string[]) => formats.some(value => value !== 'multiple-choice') ? t.extended : t.multiple,
  };
  const clearFilters = () => update({query: '', category: 'all', difficulty: 'all', format: 'all', time: 'all', status: 'all', sort: 'default', page: 1});

  return <main className="case-page"><section>
    <LanguageSelect/>
    <h1>{t.title}</h1>
    <section className="case-catalog" aria-labelledby="case-catalog-title">
      <h2 id="case-catalog-title">{t.count}: {cases.length}</h2>
      <div className="case-catalog-controls">
        <label className="case-search">{t.search}
          <input type="search" value={filters.query} placeholder={t.searchHint} onChange={event => update({query: event.target.value.slice(0, 160), page: 1}, 'replace')}/>
        </label>
        <label className="case-search">{t.category}
          <select value={filters.category} onChange={event => update({category: event.target.value, page: 1})}>
            <option value="all">{t.all}</option>
            {caseCategories.map(value => <option key={value.id} value={value.id}>{value[locale]}</option>)}
          </select>
        </label>
        <label className="case-search">{t.difficulty}
          <select value={filters.difficulty} onChange={event => update({difficulty: event.target.value as typeof filters.difficulty, page: 1})}>
            <option value="all">{t.allCases}</option><option value="intermediate">{t.intermediate}</option><option value="unrated">{t.unrated}</option>
          </select>
        </label>
        <label className="case-search">{t.format}
          <select value={filters.format} onChange={event => update({format: event.target.value as typeof filters.format, page: 1})}>
            <option value="all">{t.allCases}</option><option value="standard">{t.standard}</option><option value="extended">{t.extended}</option><option value="guided-analysis">{t.guided}</option><option value="document">{t.document}</option><option value="branching">{t.branching}</option>
          </select>
        </label>
        <label className="case-search">{t.time}
          <select value={filters.time} onChange={event => update({time: event.target.value as typeof filters.time, page: 1})}>
            <option value="all">{t.allCases}</option><option value="short">{t.short}</option><option value="long">{t.long}</option>
          </select>
        </label>
        <label className="case-search">{t.status}
          <select value={filters.status} disabled={!localScope} onChange={event => update({status: event.target.value as typeof filters.status, page: 1})}>
            <option value="all">{t.allCases}</option><option value="unsolved">{t.unsolved}</option><option value="wrong">{t.wrong}</option><option value="bookmarked">{t.bookmarked}</option>
          </select>
        </label>
        <label className="case-search">{t.sort}
          <select value={filters.sort} onChange={event => update({sort: event.target.value as typeof filters.sort, page: 1})}>
            <option value="default">{t.defaultSort}</option><option value="title-asc">{t.titleAsc}</option><option value="title-desc">{t.titleDesc}</option>
          </select>
        </label>
      </div>
      <p className="case-filter-note">{t.timeNote}</p>
      <div className="case-catalog-display">
        <div className="case-view-toggle" role="group" aria-label={t.layout}>
          <span>{t.layout}</span>
          <button type="button" aria-pressed={filters.layout === 'grid'} onClick={() => update({layout: 'grid'})}>{t.grid}</button>
          <button type="button" aria-pressed={filters.layout === 'list'} onClick={() => update({layout: 'list'})}>{t.list}</button>
        </div>
        <label className="case-density">{t.density}
          <select value={filters.density} onChange={event => update({density: event.target.value as typeof filters.density})}>
            <option value="comfortable">{t.comfortable}</option><option value="standard">{t.standardDensity}</option><option value="compact">{t.compact}</option>
          </select>
        </label>
      </div>
      <p role="status" aria-live="polite">{t.results}: {matching.length}</p>
      {caseCatalogHasFilters(filters) && <button type="button" onClick={clearFilters}>{t.clear}</button>}
      {page.items.length ? <ul className={`case-explorer-grid${filters.layout === 'list' ? ' is-list' : ''}`} data-density={filters.density}>
        {page.items.map(item => {
          const isBookmarked = bookmarks.includes(item.id);
          const status = statusFor(item.id, item.correct);
          return <li key={item.id} className="case-explorer-card">
            <div className="case-explorer-card-top"><span>{categoryFor(item.category)}</span><span>{status}</span></div>
            <Link className="case-explorer-title" href={'/cases/' + item.id}>{item.copy[locale].title}</Link>
            <p>{item.copy[locale].scenario}</p>
            <div className="case-explorer-metadata"><span>{labels.difficulty(item.difficulty)}</span><span>{labels.format(item.formats)}</span><span>{t.approx.replace('{minutes}', String(item.estimatedMinutes))}</span></div>
            <p className="case-explorer-law"><strong>{item.law[locale]}</strong>{item.sourceUrl && <> · <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source} ↗</a></>}</p>
            <div className="case-explorer-actions">
              <Link className="button primary" href={'/cases/' + item.id}>{t.open}</Link>
              <button type="button" disabled={!localScope} aria-pressed={isBookmarked} onClick={() => {
                if (!localScope) return;
                try { toggleLocalBookmark(window.localStorage, item.id, undefined, localScope); }
                catch { return; }
                const data = readLocalLearningData(window.localStorage, undefined, localScope);
                setBookmarks(data.bookmarks);
              }}>{isBookmarked ? t.unfavorite : t.favorite}</button>
            </div>
          </li>;
        })}
      </ul> : <p role="status">{filters.status === 'bookmarked' && !bookmarks.length ? t.favoriteNone : t.none}</p>}
      {matching.length > 0 && <nav className="case-catalog-pagination" aria-label={t.page}>
        <button type="button" disabled={page.page <= 1} onClick={() => update({page: page.page - 1})}>{t.previous}</button>
        <span aria-live="polite">{t.page} {page.page} / {page.pageCount}</span>
        <button type="button" disabled={page.page >= page.pageCount} onClick={() => update({page: page.page + 1})}>{t.next}</button>
      </nav>}
    </section>
  </section></main>;
}
