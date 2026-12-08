const SUPPORTED_LOCALES = new Set(['kk', 'ru', 'en']);

export function summarizeLegalCode(glossary, locale, search = '') {
  if (!Array.isArray(glossary) || !SUPPORTED_LOCALES.has(locale)) {
    return { total: 0, missing: 0, entries: [] };
  }

  const complete = [];
  let missing = 0;
  for (const item of glossary) {
    const term = typeof item?.[locale] === 'string' ? item[locale].trim() : '';
    const definition = typeof item?.desc?.[locale] === 'string' ? item.desc[locale].trim() : '';
    if (!term || !definition) {
      missing += 1;
      continue;
    }
    complete.push({ term, definition });
  }

  const query = String(search).trim().toLocaleLowerCase(locale);
  const entries = query
    ? complete.filter(({ term, definition }) => `${term}\n${definition}`.toLocaleLowerCase(locale).includes(query))
    : complete;

  return { total: complete.length, missing, entries };
}
