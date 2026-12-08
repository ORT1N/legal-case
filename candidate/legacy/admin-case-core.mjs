const hasText = value => typeof value === 'string' && value.trim().length > 0;

function complete(item, locale) {
  const options = item?.options?.[locale];
  return hasText(item?.title?.[locale])
    && hasText(item?.desc?.[locale])
    && hasText(item?.explanation?.[locale])
    && Array.isArray(options)
    && options.length === 4
    && options.every(hasText);
}

function label(category, locale) {
  const value = category?.[locale] || category?.ru || category?.kk || category?.en || category?.id || '';
  return typeof value === 'string' ? value : '';
}

export function summarizeCaseCatalog(cases, categories, hasEnglishTranslation, locale = 'ru', search = '') {
  const safeLocale = ['kk', 'ru', 'en'].includes(locale) ? locale : 'ru';
  const published = (Array.isArray(cases) ? cases : []).filter(item => item?.status === 'published');
  const query = String(search || '').trim().toLocaleLowerCase();
  const ids = published.map(item => String(item?.id || '').trim()).filter(Boolean);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  const tracks = (Array.isArray(categories) ? categories : []).filter(item => item?.id).map(category => {
    const lessons = published.filter(item => item.category === category.id);
    const completeKk = lessons.filter(item => complete(item, 'kk')).length;
    const completeRu = lessons.filter(item => complete(item, 'ru')).length;
    const completeEn = lessons.filter(item => {
      try { return typeof hasEnglishTranslation === 'function' && hasEnglishTranslation(item); }
      catch { return false; }
    }).length;
    return { id: String(category.id), name: label(category, safeLocale), published: lessons.length, completeKk, completeRu, completeEn };
  }).filter(track => !query || track.name.toLocaleLowerCase().includes(query) || track.id.toLocaleLowerCase().includes(query));
  const countComplete = locale => published.filter(item => {
    if (locale === 'en') {
      try { return typeof hasEnglishTranslation === 'function' && hasEnglishTranslation(item); }
      catch { return false; }
    }
    return complete(item, locale);
  }).length;
  return {
    published: published.length,
    completeKk: countComplete('kk'),
    completeRu: countComplete('ru'),
    completeEn: countComplete('en'),
    duplicateIds: new Set(duplicateIds).size,
    missingIds: published.filter(item => !hasText(item?.id)).length,
    uncategorized: published.filter(item => !categories?.some(category => category?.id === item.category)).length,
    tracks
  };
}
