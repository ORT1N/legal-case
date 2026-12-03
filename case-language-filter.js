(() => {
  'use strict';

  window.hasCaseContentLanguage = (item, language) => {
    if (!item || !['kk', 'ru', 'en'].includes(language)) return false;
    if (language === 'en') return window.hasCompleteLegalCaseEnglishTranslation?.(item) === true;
    return Boolean(
      typeof item.title?.[language] === 'string' && item.title[language].trim()
      && typeof item.desc?.[language] === 'string' && item.desc[language].trim()
      && Array.isArray(item.options?.[language])
      && item.options[language].length > 0
      && item.options[language].every((option) => typeof option === 'string' && option.trim())
    );
  };
})();
