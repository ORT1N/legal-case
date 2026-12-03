const text = (value) => typeof value === 'string' && value.trim().length > 0;

function hasCaseContent(item, locale) {
  const options = item?.options?.[locale];
  return text(item?.title?.[locale])
    && text(item?.desc?.[locale])
    && text(item?.explanation?.[locale])
    && Array.isArray(options)
    && options.length >= 2
    && options.every(text);
}

export function buildAdminContentReport(cases, categories, glossary, hasEnglishTranslation) {
  const published = (Array.isArray(cases) ? cases : []).filter(item => item?.status === 'published');
  const ids = published.map(item => String(item?.id ?? '')).filter(Boolean);
  const uniqueIds = new Set(ids);
  const categoryIds = new Set((Array.isArray(categories) ? categories : []).map(item => item?.id).filter(Boolean));
  const usedCategoryIds = new Set(published.map(item => item?.category).filter(id => categoryIds.has(id)));
  const terms = Array.isArray(glossary) ? glossary : [];
  return {
    publishedCases: published.length,
    completeKkCases: published.filter(item => hasCaseContent(item, 'kk')).length,
    completeRuCases: published.filter(item => hasCaseContent(item, 'ru')).length,
    completeEnCases: published.filter(item => {
      try { return typeof hasEnglishTranslation === 'function' && hasEnglishTranslation(item); }
      catch { return false; }
    }).length,
    representedAreas: usedCategoryIds.size,
    totalAreas: categoryIds.size,
    completeKkGlossary: terms.filter(item => text(item?.kk) && text(item?.desc?.kk)).length,
    completeRuGlossary: terms.filter(item => text(item?.ru) && text(item?.desc?.ru)).length,
    completeEnGlossary: terms.filter(item => text(item?.en) && text(item?.desc?.en)).length,
    duplicateCaseIds: ids.length - uniqueIds.size,
    incompleteKkCases: published.filter(item => !hasCaseContent(item, 'kk')).length,
    incompleteRuCases: published.filter(item => !hasCaseContent(item, 'ru')).length
  };
}
