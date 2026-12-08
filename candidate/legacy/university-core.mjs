const CATEGORY_ID = /^[a-z0-9_-]{1,40}$/;
const LOCALES = new Set(['kk', 'ru', 'en']);

export function buildUniversityTracks(categories, cases) {
  if (!Array.isArray(categories) || !Array.isArray(cases)) return [];
  const counts = new Map();
  for (const item of cases) {
    if (item?.status !== 'published' || typeof item.category !== 'string') continue;
    counts.set(item.category, (counts.get(item.category) || 0) + 1);
  }
  const seen = new Set();
  return categories.flatMap(category => {
    const id = category?.id;
    if (typeof id !== 'string' || id === 'all' || !CATEGORY_ID.test(id) || seen.has(id)) return [];
    const title = Object.fromEntries(['kk', 'ru', 'en'].map(locale => [locale, typeof category[locale] === 'string' ? category[locale].trim() : '']));
    const publishedCount = counts.get(id) || 0;
    if (!publishedCount || !Object.values(title).some(Boolean)) return [];
    seen.add(id);
    return [{ id, title, publishedCount }];
  });
}

export function filterUniversityTracks(tracks, { query = '', category = 'all', locale = 'ru' } = {}) {
  if (!Array.isArray(tracks)) return [];
  const lang = LOCALES.has(locale) ? locale : 'ru';
  const needle = String(query).trim().toLocaleLowerCase(lang);
  return tracks.filter(track => {
    if (category !== 'all' && track.id !== category) return false;
    if (!needle) return true;
    return Object.values(track.title).some(title => String(title || '').toLocaleLowerCase(lang).includes(needle));
  });
}

export function academyTrackHref(category, locale = 'kk') {
  if (typeof category !== 'string' || (category !== 'all' && !CATEGORY_ID.test(category))) return null;
  const lang = LOCALES.has(locale) ? locale : 'kk';
  const params = new URLSearchParams({ category, lang });
  return `academy-preview.html?${params}`;
}
