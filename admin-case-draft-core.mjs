export const CASE_DRAFT_LOCALES = Object.freeze(['kk', 'ru', 'en']);
export const CASE_DRAFT_FORMATS = Object.freeze(['multiple-choice', 'guided-analysis', 'document', 'branching']);

export function caseToDraftPayload(item) {
  if (!item || typeof item !== 'object') throw new TypeError('A published case is required');
  return {
    category: String(item.category || ''),
    law: String(item.law || ''),
    title: localized(item.title),
    desc: localized(item.desc),
    options: Object.fromEntries(CASE_DRAFT_LOCALES.filter(locale => Array.isArray(item.options?.[locale])).map(locale => [locale, item.options[locale].slice(0, 4).map(String)])),
    formats: Array.isArray(item.formats) ? item.formats.filter(format => CASE_DRAFT_FORMATS.includes(format)) : ['multiple-choice'],
    correct: Number.isInteger(item.correct) && item.correct >= 0 && item.correct <= 3 ? item.correct : 0,
    explanation: localized(item.explanation)
  };
}

function localized(value) {
  return Object.fromEntries(CASE_DRAFT_LOCALES.filter(locale => typeof value?.[locale] === 'string').map(locale => [locale, value[locale]]));
}

export function validateCaseDraftPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return 'object';
  if (Object.keys(payload).some(key => !['category', 'law', 'title', 'desc', 'options', 'formats', 'correct', 'explanation'].includes(key))) return 'object';
  if (!/^[a-z][a-z0-9_-]{0,59}$/.test(payload.category || '')) return 'category';
  if (typeof payload.law !== 'string' || payload.law.length > 1000) return 'law';
  if (!Array.isArray(payload.formats) || !payload.formats.length || payload.formats.some(format => !CASE_DRAFT_FORMATS.includes(format))) return 'formats';
  if (!Number.isInteger(payload.correct) || payload.correct < 0 || payload.correct > 3) return 'correct';
  for (const key of ['title', 'desc', 'explanation']) {
    if (!localizedObject(payload[key], 5000)) return key;
  }
  if (!payload.options || typeof payload.options !== 'object' || Array.isArray(payload.options) || Object.keys(payload.options).some(locale => !CASE_DRAFT_LOCALES.includes(locale))) return 'options';
  for (const [locale, options] of Object.entries(payload.options)) {
    if (!CASE_DRAFT_LOCALES.includes(locale) || !Array.isArray(options) || options.length !== 4 || options.some(option => typeof option !== 'string' || option.length > 2000)) return 'options';
  }
  if (JSON.stringify(payload).match(/(^|[^0-9])[0-9](?:[\s-]*[0-9]){11}([^0-9]|$)/)) return 'personal-id';
  return '';
}

function localizedObject(value, limit) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).every(locale => CASE_DRAFT_LOCALES.includes(locale) && typeof value[locale] === 'string' && value[locale].length <= limit));
}
