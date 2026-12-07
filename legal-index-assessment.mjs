const HISTORY_KEY = 'legal-case:legal-index:history:v1';
const MAX_HISTORY = 20;

function localeOf(value) {
  return ['kk', 'ru', 'en'].includes(value) ? value : 'ru';
}

function textForCase(item, locale, englishTranslations) {
  if (locale === 'en') {
    const translation = englishTranslations?.[item.id];
    if (!translation || !Array.isArray(translation.options) || translation.options.length < 2) return null;
    return { title: translation.title, prompt: translation.desc, options: translation.options };
  }
  const lang = localeOf(locale);
  const title = item.title?.[lang];
  const prompt = item.desc?.[lang];
  const options = item.options?.[lang];
  if (typeof title !== 'string' || typeof prompt !== 'string' || !Array.isArray(options) || options.length < 2) return null;
  return { title, prompt, options };
}

export function buildAssessment(cases, englishTranslations, locale = 'ru', random = Math.random, count = 10) {
  if (!Array.isArray(cases)) return [];
  const eligible = cases.filter(item => item?.status === 'published'
    && Number.isInteger(item.correct)
    && item.correct >= 0
    && item.correct < (locale === 'en' ? englishTranslations?.[item.id]?.options?.length : item.options?.[localeOf(locale)]?.length)
    && textForCase(item, locale, englishTranslations));
  const pool = [...eligible];
  const selected = [];
  while (pool.length && selected.length < Math.max(1, Math.min(50, Math.trunc(count)))) {
    const raw = Number(random());
    const index = Math.min(pool.length - 1, Math.max(0, Math.floor((Number.isFinite(raw) ? raw : 0) * pool.length)));
    const [item] = pool.splice(index, 1);
    const translated = textForCase(item, locale, englishTranslations);
    selected.push({ id: item.id, category: item.category || 'other', correct: item.correct, ...translated });
  }
  return selected;
}

export function buildAssessmentByIds(cases, englishTranslations, locale = 'ru', requestedIds = []) {
  if (!Array.isArray(cases) || !Array.isArray(requestedIds)) return [];
  const wanted = [...new Set(requestedIds.filter(id => typeof id === 'string' && id.length > 0 && id.length <= 100))].slice(0, 50);
  const eligible = new Map(cases.filter(item => item?.status === 'published'
    && Number.isInteger(item.correct)
    && item.correct >= 0
    && item.correct < (locale === 'en' ? englishTranslations?.[item.id]?.options?.length : item.options?.[localeOf(locale)]?.length)
    && textForCase(item, locale, englishTranslations)).map(item => [item.id, item]));
  return wanted.flatMap(id => {
    const item = eligible.get(id);
    if (!item) return [];
    return [{ id: item.id, category: item.category || 'other', correct: item.correct, ...textForCase(item, locale, englishTranslations) }];
  });
}

export function scoreAssessment(questions, answers) {
  const total = Array.isArray(questions) ? questions.length : 0;
  if (!total) return { correct: 0, total: 0, score: 0, byCategory: [], weakCategories: [] };
  const groups = new Map();
  let correct = 0;
  for (const [index, question] of questions.entries()) {
    const passed = Number.isInteger(answers?.[index]) && answers[index] === question.correct;
    if (passed) correct += 1;
    const group = groups.get(question.category) || { category: question.category, correct: 0, total: 0 };
    group.total += 1;
    if (passed) group.correct += 1;
    groups.set(question.category, group);
  }
  const byCategory = [...groups.values()].map(group => ({ ...group, score: Math.round(group.correct / group.total * 100) }));
  return {
    correct,
    total,
    score: Math.round(correct / total * 100),
    byCategory,
    weakCategories: byCategory.filter(group => group.score < 70).map(group => group.category)
  };
}

export function findComparableAssessmentResults(history) {
  if (!Array.isArray(history)) return null;
  const records = history.filter(item => item && Number.isFinite(item.score) && Number.isFinite(item.at));
  const entry = [...records].reverse().find(item => item.kind === 'entry' && Array.isArray(item.questionIds)
    && item.questionIds.length === 10 && new Set(item.questionIds).size === 10);
  if (!entry) return null;
  const final = [...records].reverse().find(item => item.kind === 'final' && Array.isArray(item.questionIds)
    && item.questionIds.length === 10 && new Set(item.questionIds).size === 10
    && item.questionIds.every((id, index) => id === entry.questionIds[index]));
  return final ? { entry, final, change: final.score - entry.score } : null;
}

export function readAssessmentHistory(storage) {
  try {
    const parsed = JSON.parse(storage?.getItem(HISTORY_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(item => item && ['entry', 'final'].includes(item.kind)
      && Number.isFinite(item.score) && item.score >= 0 && item.score <= 100
      && Number.isFinite(item.at) && typeof item.language === 'string'
      && (item.questionIds === undefined || (Array.isArray(item.questionIds) && item.questionIds.length <= 50
        && item.questionIds.every(id => typeof id === 'string' && id.length > 0 && id.length <= 100))))
      .slice(-MAX_HISTORY);
  } catch {
    return [];
  }
}

export function saveAssessmentHistory(storage, record) {
  if (!storage || !record || !['entry', 'final'].includes(record.kind)
    || !Number.isFinite(record.score) || record.score < 0 || record.score > 100) return false;
  try {
    const history = [...readAssessmentHistory(storage), {
      kind: record.kind,
      score: Math.round(record.score),
      at: Number.isFinite(record.at) ? record.at : Date.now(),
      language: localeOf(record.language),
      ...(Array.isArray(record.questionIds) ? { questionIds: [...new Set(record.questionIds.filter(id => typeof id === 'string' && id.length > 0 && id.length <= 100))].slice(0, 50) } : {})
    }].slice(-MAX_HISTORY);
    storage.setItem(HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch {
    return false;
  }
}

export function clearAssessmentHistory(storage) {
  try {
    storage?.removeItem(HISTORY_KEY);
    return true;
  } catch {
    return false;
  }
}
