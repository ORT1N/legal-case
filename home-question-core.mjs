const validLocales = new Set(['kk', 'ru', 'en']);

function hashSeed(value) {
  let hash = 2166136261;
  for (const character of String(value)) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function selectDailyQuestion(glossary, day, locale) {
  if (!Array.isArray(glossary) || !Number.isSafeInteger(day) || !validLocales.has(locale)) return null;
  const terms = glossary.filter((item) =>
    item && typeof item[locale] === 'string' && item[locale].trim() &&
    item.desc && typeof item.desc[locale] === 'string' && item.desc[locale].trim()
  );
  if (terms.length < 4) return null;

  const seed = hashSeed(day);
  const answer = seed % terms.length;
  const randomOrder = terms.map((_, index) => index).filter((index) => index !== answer);
  let state = seed || 1;
  for (let index = randomOrder.length - 1; index > 0; index--) {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    const target = (state >>> 0) % (index + 1);
    [randomOrder[index], randomOrder[target]] = [randomOrder[target], randomOrder[index]];
  }
  const options = [answer, ...randomOrder.slice(0, 3)];
  for (let index = options.length - 1; index > 0; index--) {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    const target = (state >>> 0) % (index + 1);
    [options[index], options[target]] = [options[target], options[index]];
  }
  const correctIndex = options.indexOf(answer);
  return {
    term: terms[answer][locale],
    definition: terms[answer].desc[locale],
    options: options.map((index) => terms[index].desc[locale]),
    correctIndex
  };
}
