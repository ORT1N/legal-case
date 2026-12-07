(() => {
  'use strict';

  const ALLOWED_FORMATS = new Set(['multiple-choice', 'document', 'branching', 'guided-analysis']);

  function getFormats(item) {
    const declared = Array.isArray(item?.formats) ? item.formats.filter((format) => ALLOWED_FORMATS.has(format)) : [];
    if (declared.length) return [...new Set(declared)];
    return Array.isArray(item?.options?.ru) && item.options.ru.length > 1 ? ['multiple-choice'] : [];
  }

  function getDifficulty(item) {
    return ['beginner', 'intermediate', 'advanced'].includes(item?.difficulty) ? item.difficulty : 'unrated';
  }

  function matchesFormat(item, selected) {
    if (selected === 'all') return true;
    const formats = getFormats(item);
    if (selected === 'standard') return formats.includes('multiple-choice') && !formats.some((format) => format !== 'multiple-choice');
    if (selected === 'extended') return formats.some((format) => format !== 'multiple-choice');
    return ['document', 'branching', 'guided-analysis'].includes(selected) && formats.includes(selected);
  }

  function estimateMinutes(item, english) {
    const locales = ['kk', 'ru'];
    const languagePayloads = locales.map((locale) => [
      item?.title?.[locale], item?.desc?.[locale], ...(Array.isArray(item?.options?.[locale]) ? item.options[locale] : [])
    ]);
    if (english) languagePayloads.push([english.title, english.desc, ...(Array.isArray(english.options) ? english.options : [])]);
    const maxWords = Math.max(0, ...languagePayloads.map((parts) => parts.filter((part) => typeof part === 'string').join(' ').match(/[\p{L}\p{N}]+/gu)?.length || 0));
    const formats = getFormats(item);
    const extended = formats.some((format) => format !== 'multiple-choice');
    return Math.max(2, Math.ceil(maxWords / 160) + 2 + (extended ? 6 : 0));
  }

  function getTimeBand(minutes) {
    if (!Number.isFinite(minutes) || minutes < 0) return 'unknown';
    return minutes <= 3 ? 'short' : 'long';
  }

  window.LegalCaseExplorerMetadata = Object.freeze({ getFormats, getDifficulty, matchesFormat, estimateMinutes, getTimeBand });
})();
