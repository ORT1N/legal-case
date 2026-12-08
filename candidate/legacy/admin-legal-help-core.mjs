const SUPPORTED_LOCALES = new Set(['kk', 'ru', 'en']);
const SUPPORTED_TOPICS = new Set(['about', 'learning', 'account', 'privacy', 'ai']);

export function summarizeLegalHelp(items, locale, search = '', topic = 'all') {
  if (!Array.isArray(items) || !SUPPORTED_LOCALES.has(locale)) {
    return { total: 0, missing: 0, entries: [] };
  }

  const normalized = [];
  let missing = 0;
  for (const item of items) {
    if (!SUPPORTED_TOPICS.has(item?.topic)) continue;
    const question = typeof item?.q?.[locale] === 'string' ? item.q[locale].trim() : '';
    const answer = typeof item?.a?.[locale] === 'string' ? item.a[locale].trim() : '';
    if (!question || !answer) {
      missing += 1;
      continue;
    }
    normalized.push({ topic: item.topic, question, answer });
  }

  const query = String(search).trim().toLocaleLowerCase(locale);
  const entries = normalized.filter((entry) => {
    const matchesTopic = topic === 'all' || entry.topic === topic;
    const matchesSearch = !query || `${entry.question}\n${entry.answer}`.toLocaleLowerCase(locale).includes(query);
    return matchesTopic && matchesSearch;
  });
  return { total: normalized.length, missing, entries };
}
