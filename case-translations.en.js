(() => {
  'use strict';

  const translations = Object.freeze({
    'lc-1': Object.freeze({
      sourceFingerprint: 'baf8e375',
      title: 'Wages delayed for two months',
      desc: 'A student works under an employment contract. The employer has not paid wages for two months and has given no explanation. What is an appropriate next step?',
      law: 'Labour Code of the Republic of Kazakhstan, Article 113',
      sourceUrl: 'https://adilet.zan.kz/eng/docs/K1500000414',
      options: Object.freeze([
        'Take no action and wait until the wages are paid.',
        'Take money from the cash register on your own.',
        'Send a written request, keep relevant records, and check the official route for seeking help from the labour inspectorate or a court.',
        'Threaten the employer with posts on social media.'
      ]),
      explanation: 'Article 113 requires wages to be paid at least once a month, no later than the first ten days of the following month. If wages are not paid in full and on time, the employer must pay the outstanding amount and a statutory late-payment penalty for each overdue calendar day. Keep relevant records and verify the current complaint procedure with an official source. This is a learning scenario, not individual legal advice.'
    })
  });

  function fingerprint(item) {
    const source = JSON.stringify({
      law: item.law,
      title: item.title,
      desc: item.desc,
      options: item.options,
      correct: item.correct,
      explanation: item.explanation
    });
    let hash = 2166136261;
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619) >>> 0;
    }
    return hash.toString(16).padStart(8, '0');
  }

  function getVerifiedTranslation(item) {
    if (!item || typeof item.id !== 'string') return null;
    const translation = translations[item.id];
    return translation && translation.sourceFingerprint === fingerprint(item) ? translation : null;
  }

  window.LEGAL_CASE_EN_TRANSLATIONS = translations;
  window.getLegalCaseEnglishTranslation = getVerifiedTranslation;
  window.localizeLegalCaseField = (item, field, language) => {
    const translation = language === 'en' ? getVerifiedTranslation(item) : null;
    if (translation && translation[field] !== undefined) return translation[field];
    const value = item?.[field];
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') return value[language] || value.ru || value.kk || '';
    return value || '';
  };
  window.hasCompleteLegalCaseEnglishTranslation = (item) => {
    const translation = getVerifiedTranslation(item);
    return Boolean(translation
      && ['title', 'desc', 'law', 'explanation'].every((field) => typeof translation[field] === 'string' && translation[field].trim())
      && Array.isArray(translation.options)
      && translation.options.length === (item.options?.ru || []).length
      && translation.options.every((option) => typeof option === 'string' && option.trim()));
  };
})();
