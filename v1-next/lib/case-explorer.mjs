export const CASE_PAGE_SIZE = 12;

export const CASE_EXPLORER_FILTERS = Object.freeze({
  difficulty: ['all', 'intermediate', 'unrated'],
  format: ['all', 'standard', 'extended', 'guided-analysis', 'document', 'branching'],
  time: ['all', 'short', 'long'],
  status: ['all', 'unsolved', 'wrong', 'bookmarked'],
  sort: ['default', 'title-asc', 'title-desc'],
  layout: ['grid', 'list'],
  density: ['comfortable', 'standard', 'compact'],
});

const ALLOWED_FORMATS = new Set(['multiple-choice', 'document', 'branching', 'guided-analysis']);

export function caseFormats(item) {
  const declared = Array.isArray(item?.formats) ? item.formats.filter(format => ALLOWED_FORMATS.has(format)) : [];
  if (declared.length) return [...new Set(declared)];
  return Array.isArray(item?.copy?.ru?.choices) && item.copy.ru.choices.length > 1 ? ['multiple-choice'] : [];
}

export function getCaseExplorerState(search, categoryIds = []) {
  const params = search instanceof URLSearchParams ? search : new URLSearchParams(search ?? '');
  const value = (key, fallback) => CASE_EXPLORER_FILTERS[key].includes(params.get(key)) ? params.get(key) : fallback;
  const requestedCategory = (params.get('category') ?? 'all').slice(0, 80);
  const rawPage = Number(params.get('page'));
  return {
    query: (params.get('q') ?? '').slice(0, 160),
    category: requestedCategory === 'all' || categoryIds.includes(requestedCategory) ? requestedCategory : 'all',
    difficulty: value('difficulty', 'all'),
    format: value('format', 'all'),
    time: value('time', 'all'),
    status: value('status', 'all'),
    sort: value('sort', 'default'),
    layout: value('layout', 'grid'),
    density: value('density', 'standard'),
    page: Number.isSafeInteger(rawPage) && rawPage > 0 && rawPage <= 100_000 ? rawPage : 1,
  };
}

/** @param {ReadonlyArray<any>} cases @param {any} state @param {string} locale @param {{bookmarks?: string[], caseProgress?: Record<string, number>}} localData @returns {Array<any>} */
export function filterPracticeCases(cases, state, locale, {bookmarks = [], caseProgress = {}} = {}) {
  const query = state.query.trim().toLocaleLowerCase(locale);
  let filtered = cases.filter(item => {
    if (state.category !== 'all' && item.category !== state.category) return false;
    if (query && ![item.id, item.copy?.[locale]?.title, item.copy?.[locale]?.scenario, item.law?.[locale]]
      .some(value => typeof value === 'string' && value.toLocaleLowerCase(locale).includes(query))) return false;
    if (state.difficulty !== 'all' && (item.difficulty || 'unrated') !== state.difficulty) return false;
    const formats = caseFormats(item);
    if (state.format === 'standard' && (!formats.includes('multiple-choice') || formats.some(format => format !== 'multiple-choice'))) return false;
    if (state.format === 'extended' && !formats.some(format => format !== 'multiple-choice')) return false;
    if (['guided-analysis', 'document', 'branching'].includes(state.format) && !formats.includes(state.format)) return false;
    if (state.time === 'short' && item.estimatedMinutes > 3) return false;
    if (state.time === 'long' && item.estimatedMinutes <= 3) return false;
    const answered = Object.hasOwn(caseProgress, item.id);
    const isWrong = answered && String(caseProgress[item.id]) !== String(item.correct);
    if (state.status === 'unsolved' && answered) return false;
    if (state.status === 'wrong' && !isWrong) return false;
    if (state.status === 'bookmarked' && !bookmarks.includes(item.id)) return false;
    return true;
  });

  if (state.sort === 'title-asc') filtered = [...filtered].sort((a, b) => a.copy[locale].title.localeCompare(b.copy[locale].title, locale));
  if (state.sort === 'title-desc') filtered = [...filtered].sort((a, b) => b.copy[locale].title.localeCompare(a.copy[locale].title, locale));
  return filtered;
}

export function paginateCases(cases, requestedPage, pageSize = CASE_PAGE_SIZE) {
  const safeSize = Number.isSafeInteger(pageSize) ? Math.max(1, Math.min(pageSize, 100)) : CASE_PAGE_SIZE;
  const pageCount = Math.max(1, Math.ceil(cases.length / safeSize));
  const page = Number.isSafeInteger(requestedPage) ? Math.min(Math.max(requestedPage, 1), pageCount) : 1;
  return {page, pageCount, items: cases.slice((page - 1) * safeSize, page * safeSize)};
}

export function caseCatalogHasFilters(state) {
  return Boolean(state.query || state.category !== 'all' || state.difficulty !== 'all' || state.format !== 'all'
    || state.time !== 'all' || state.status !== 'all' || state.sort !== 'default');
}
