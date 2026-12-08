const TEXT_FIELDS = new Set(['title', 'desc', 'options', 'explanation', 'law', 'feedback', 'prompt', 'response']);

function collectPublicText(value, key = '', inTextField = false) {
  const field = inTextField || TEXT_FIELDS.has(key);
  if (typeof value === 'string') return field ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(item => collectPublicText(item, key, field));
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([childKey, child]) => collectPublicText(child, childKey, field));
}

function countMatches(texts, pattern) {
  return texts.reduce((count, value) => count + (pattern.test(value) ? 1 : 0), 0);
}

// Heuristic only: matches are review signals, never proof that a text contains personal data.
export function reviewPublishedContent(items) {
  const published = (Array.isArray(items) ? items : []).filter(item => item?.status === 'published');
  let iinSignals = 0;
  let emailSignals = 0;
  let phoneSignals = 0;
  for (const item of published) {
    const texts = collectPublicText(item);
    iinSignals += countMatches(texts, /(?:^|\D)\d{12}(?:\D|$)/);
    emailSignals += countMatches(texts, /\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i);
    phoneSignals += countMatches(texts, /(?:\+?7|8)[\s()-]*\d(?:[\s()-]*\d){9,10}(?!\d)/);
  }
  return Object.freeze({
    published: published.length,
    iinSignals,
    emailSignals,
    phoneSignals,
    flaggedItems: iinSignals + emailSignals + phoneSignals
  });
}
