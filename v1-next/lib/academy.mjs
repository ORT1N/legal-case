import catalog from '../app/cases/case-catalog.generated.json' with {type: 'json'};

export const academyCategories = catalog.categories;
export const lessons = catalog.cases.map(item => ({
  id: item.id,
  category: item.category,
  status: 'published',
  title: Object.fromEntries(['kk', 'ru', 'en'].map(locale => [locale, item.copy[locale].title])),
  scenario: Object.fromEntries(['kk', 'ru', 'en'].map(locale => [locale, item.copy[locale].scenario])),
  question: Object.fromEntries(['kk', 'ru', 'en'].map(locale => [locale, item.copy[locale].question])),
  choices: Object.fromEntries(['kk', 'ru', 'en'].map(locale => [locale, item.copy[locale].choices])),
  correct: Number(item.correct),
  explanation: Object.fromEntries(['kk', 'ru', 'en'].map(locale => [locale, item.copy[locale].explanation])),
  law: item.law,
  sourceUrl: item.sourceUrl,
}));

export function published(items = lessons) {
  return items.filter(item => item?.status === 'published'
    && typeof item.id === 'string'
    && ['kk', 'ru', 'en'].every(locale => typeof item.title?.[locale] === 'string'
      && typeof item.scenario?.[locale] === 'string'
      && Array.isArray(item.choices?.[locale])
      && typeof item.explanation?.[locale] === 'string')
    && new Set(['kk', 'ru', 'en'].map(locale => item.choices[locale].length)).size === 1
    && Number.isInteger(item.correct)
    && item.choices.en.length >= 2
    && item.correct >= 0
    && item.correct < item.choices.en.length);
}

export function score(key, answers) {
  if (!Array.isArray(key) || !key.length || !Array.isArray(answers) || answers.length !== key.length) return null;
  return Math.round(100 * key.filter((value, index) => value === answers[index]).length / key.length);
}

export function progress(total, done) {
  return Number.isInteger(total) && total > 0 && Number.isInteger(done) && done >= 0 && done <= total
    ? Math.round(100 * done / total)
    : null;
}

export function countStartedLessons(answers, items = lessons) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) return 0;
  const options = new Map(published(items).map(item => [item.id, item.choices.en.length]));
  return Object.entries(answers).reduce((count, [id, answer]) => {
    const maximum = options.get(id);
    return count + (maximum && Number.isInteger(answer) && answer >= 0 && answer < maximum ? 1 : 0);
  }, 0);
}
