export const CASE_DRAFT_LOCALES = Object.freeze(['kk', 'ru', 'en']);
export const CASE_DRAFT_FORMATS = Object.freeze(['multiple-choice', 'guided-analysis', 'document', 'branching']);

export function caseToDraftPayload(item) {
  if (!item || typeof item !== 'object') throw new TypeError('A published case is required');
  return {
    category: String(item.category || ''),
    law: String(item.law || ''),
    lawUrl: String(item.lawUrl || ''),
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
  if (Object.keys(payload).some(key => !['category', 'law', 'lawUrl', 'title', 'desc', 'options', 'formats', 'correct', 'explanation'].includes(key))) return 'object';
  if (!/^[a-z][a-z0-9_-]{0,59}$/.test(payload.category || '')) return 'category';
  if (typeof payload.law !== 'string' || payload.law.length > 1000) return 'law';
  if (payload.lawUrl !== undefined && (typeof payload.lawUrl !== 'string' || payload.lawUrl.length > 1000
    || (payload.lawUrl !== '' && !safeAdiletUrl(payload.lawUrl)))) return 'lawUrl';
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

export function parseCaseDraftImport(text, knownSourceIds = null) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).byteLength > 40000) throw new Error('file-too-large');
  let value;
  try { value = JSON.parse(text); } catch { throw new Error('json'); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('bundle');

  let sourceCaseId = null;
  let hasSourceCaseId = false;
  let payload = value;
  if (value.kind === 'legal-case-approved-draft') {
    const allowed = ['schemaVersion','kind','exportedAt','draftId','sourceCaseId','revision','approvedAt','payload'];
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (value.schemaVersion !== 1 || Object.keys(value).some(key => !allowed.includes(key))
      || typeof value.exportedAt !== 'string' || !Number.isFinite(Date.parse(value.exportedAt))
      || typeof value.draftId !== 'string' || !uuid.test(value.draftId)
      || !Number.isInteger(value.revision) || value.revision < 1
      || typeof value.approvedAt !== 'string' || !Number.isFinite(Date.parse(value.approvedAt))) throw new Error('bundle');
    if (value.sourceCaseId !== null && (typeof value.sourceCaseId !== 'string' || !/^[A-Za-z0-9_-]{1,80}$/.test(value.sourceCaseId))) throw new Error('source');
    sourceCaseId = value.sourceCaseId;
    hasSourceCaseId = true;
    payload = value.payload;
  }
  if (sourceCaseId && knownSourceIds && !knownSourceIds.includes(sourceCaseId)) throw new Error('source');
  if (validateCaseDraftPayload(payload)) throw new Error('payload');
  return { sourceCaseId, hasSourceCaseId, payload: JSON.parse(JSON.stringify(payload)) };
}

export function summarizeCaseDraftReadiness(payload) {
  const value = payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : {};
  const commonMissing = [];
  if (typeof value.category !== 'string' || !value.category.trim()) commonMissing.push('category');
  if (typeof value.law !== 'string' || !value.law.trim()) commonMissing.push('law');
  if (!safeAdiletUrl(value.lawUrl)) commonMissing.push('lawUrl');
  if (!Array.isArray(value.formats) || value.formats.length === 0) commonMissing.push('formats');

  const locales = Object.fromEntries(CASE_DRAFT_LOCALES.map(locale => {
    const missing = [];
    if (typeof value.title?.[locale] !== 'string' || !value.title[locale].trim()) missing.push('title');
    if (typeof value.desc?.[locale] !== 'string' || !value.desc[locale].trim()) missing.push('desc');
    const options = value.options?.[locale];
    if (!Array.isArray(options) || options.length !== 4 || options.some(option => typeof option !== 'string' || !option.trim())) {
      missing.push('options');
    }
    if (typeof value.explanation?.[locale] !== 'string' || !value.explanation[locale].trim()) missing.push('explanation');
    return [locale, Object.freeze(missing)];
  }));
  const completeLocales = Object.values(locales).filter(missing => missing.length === 0).length;
  return Object.freeze({
    complete: commonMissing.length === 0 && completeLocales === CASE_DRAFT_LOCALES.length,
    commonMissing: Object.freeze(commonMissing),
    completeLocales,
    locales: Object.freeze(locales)
  });
}

export function compareCaseDraftPayloads(previous, current) {
  const fields = [
    ['category', 'category'], ['law', 'law'], ['lawUrl', 'lawUrl'], ['correct', 'correct'], ['formats', 'formats'],
    ...CASE_DRAFT_LOCALES.flatMap(locale => [
      [`title.${locale}`, `title.${locale}`], [`desc.${locale}`, `desc.${locale}`],
      ...[0, 1, 2, 3].map(index => [`options.${locale}.${index}`, `options.${locale}[${index}]`]),
      [`explanation.${locale}`, `explanation.${locale}`]
    ])
  ];
  const valueAt = (object, path) => path.split('.').reduce((value, key) => value?.[key], object);
  return fields.flatMap(([path, label]) => {
    const before = valueAt(previous || {}, path);
    const after = valueAt(current || {}, path);
    const beforeText = before === undefined ? '' : Array.isArray(before) ? before.join(', ') : String(before);
    const afterText = after === undefined ? '' : Array.isArray(after) ? after.join(', ') : String(after);
    return beforeText === afterText ? [] : [{ label, before: beforeText, after: afterText }];
  });
}

function localizedObject(value, limit) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).every(locale => CASE_DRAFT_LOCALES.includes(locale) && typeof value[locale] === 'string' && value[locale].length <= limit));
}

function safeAdiletUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'adilet.zan.kz' && !url.username && !url.password
      && /^\/(?:rus|kaz|eng)\/docs\/[A-Za-z0-9_/-]+$/.test(url.pathname) && !url.search && !url.hash;
  } catch { return false; }
}
