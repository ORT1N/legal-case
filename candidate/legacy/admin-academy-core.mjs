const text = value => typeof value === 'string' && value.trim().length > 0;

function hasLocalizedCaseContent(item, locale) {
  const options = item?.options?.[locale];
  return text(item?.title?.[locale])
    && text(item?.desc?.[locale])
    && text(item?.explanation?.[locale])
    && Array.isArray(options)
    && options.length >= 2
    && options.every(text);
}

function categoryName(category, locale) {
  const value = category?.[locale] || category?.ru || category?.kk || category?.en || '';
  return typeof value === 'string' ? value : '';
}

export function summarizeAcademyCatalog(cases, categories, hasEnglishTranslation, locale = 'ru', search = '') {
  const safeLocale = ['kk', 'ru', 'en'].includes(locale) ? locale : 'ru';
  const published = (Array.isArray(cases) ? cases : []).filter(item => item?.status === 'published');
  const publicCategories = Array.isArray(categories) ? categories.filter(item => item?.id) : [];
  const query = String(search || '').trim().toLocaleLowerCase();
  const tracks = publicCategories.map(category => {
    const lessons = published.filter(item => item.category === category.id);
    const completeKk = lessons.filter(item => hasLocalizedCaseContent(item, 'kk')).length;
    const completeRu = lessons.filter(item => hasLocalizedCaseContent(item, 'ru')).length;
    const completeEn = lessons.filter(item => {
      try { return typeof hasEnglishTranslation === 'function' && hasEnglishTranslation(item); }
      catch { return false; }
    }).length;
    return {
      id: String(category.id),
      name: categoryName(category, safeLocale),
      publishedLessons: lessons.length,
      completeKk,
      completeRu,
      completeEn
    };
  }).filter(track => !query || track.name.toLocaleLowerCase().includes(query) || track.id.toLocaleLowerCase().includes(query));

  return {
    totalTracks: publicCategories.length,
    representedTracks: publicCategories.filter(category => published.some(item => item.category === category.id)).length,
    publishedLessons: published.length,
    completeKk: published.filter(item => hasLocalizedCaseContent(item, 'kk')).length,
    completeRu: published.filter(item => hasLocalizedCaseContent(item, 'ru')).length,
    completeEn: published.filter(item => {
      try { return typeof hasEnglishTranslation === 'function' && hasEnglishTranslation(item); }
      catch { return false; }
    }).length,
    tracks
  };
}
