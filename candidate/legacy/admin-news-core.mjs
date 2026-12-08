function balancedEnd(source, start, open, close) {
  let depth = 0;
  let quote = '';
  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];
    if (quote) {
      if (char === '\\') { i += 1; continue; }
      if (char === quote) quote = '';
      continue;
    }
    if (char === '/' && next === '/') {
      i = source.indexOf('\n', i + 2);
      if (i < 0) return -1;
      continue;
    }
    if (char === '/' && next === '*') {
      const end = source.indexOf('*/', i + 2);
      if (end < 0) return -1;
      i = end + 1;
      continue;
    }
    if (char === "'" || char === '"' || char === '`') { quote = char; continue; }
    if (char === open) depth += 1;
    if (char === close && --depth === 0) return i;
  }
  return -1;
}

function localeEntryCount(source, locale) {
  const localeStart = new RegExp(`(?:^|\\n)\\s*${locale}\\s*:\\s*\\{`).exec(source);
  if (!localeStart) return { count:0, valid:false, notice:'' };
  const openLocale = source.indexOf('{', localeStart.index + localeStart[0].lastIndexOf('{'));
  const localeEnd = balancedEnd(source, openLocale, '{', '}');
  if (localeEnd < 0) return { count:0, valid:false, notice:'' };
  const block = source.slice(openLocale + 1, localeEnd);
  const entriesStart = /\bentries\s*:\s*\[/.exec(block);
  if (!entriesStart) return { count:0, valid:false, notice:'' };
  const openEntries = block.indexOf('[', entriesStart.index + entriesStart[0].lastIndexOf('['));
  const entriesEnd = balancedEnd(block, openEntries, '[', ']');
  if (entriesEnd < 0) return { count:0, valid:false, notice:'' };
  const entrySource = block.slice(openEntries + 1, entriesEnd);
  const entries = [];
  let depth = 0;
  let quote = '';
  let start = -1;
  for (let i = 0; i < entrySource.length; i += 1) {
    const char = entrySource[i];
    if (quote) {
      if (char === '\\') { i += 1; continue; }
      if (char === quote) quote = '';
      continue;
    }
    if (char === "'" || char === '"' || char === '`') { quote = char; continue; }
    if (char === '[') {
      if (depth === 0) start = i;
      depth += 1;
    } else if (char === ']') {
      depth -= 1;
      if (depth < 0) return { count:0, valid:false, notice:'' };
      if (depth === 0 && start >= 0) entries.push(entrySource.slice(start, i + 1));
    }
  }
  const validEntries = entries.every(entry => {
    const pair = /^\s*\[\s*'((?:\\.|[^'\\])*)'\s*,\s*'((?:\\.|[^'\\])*)'\s*\]\s*$/.exec(entry);
    return Boolean(pair && pair[1].trim() && pair[2].trim());
  });
  const notice = /\bnotice\s*:\s*'((?:\\.|[^'\\])*)'/.exec(block)?.[1] || '';
  return { count:entries.length, valid:validEntries && depth === 0, notice };
}

function hasLocalizedBoundary(locale, notice) {
  const value = notice.toLocaleLowerCase();
  if (locale === 'kk') return value.includes('заңнама') && value.includes('емес');
  if (locale === 'ru') return value.includes('законодательства') && value.includes('не ');
  return value.includes('website interface updates') && value.includes('not notices about changes to the law');
}

export function summarizeNewsCenter({ html = '', script = '' } = {}) {
  const locales = ['kk', 'ru', 'en'].map(locale => ({ locale, ...localeEntryCount(script, locale) }));
  const counts = locales.map(item => item.count);
  const parity = locales.every(item => item.valid && item.count > 0)
    && counts.every(count => count === counts[0]);
  const pageReady = ['updatesList', 'updatesStatus', 'updatesNotice', 'updatesTitle'].every(id =>
    new RegExp(`\\bid=["']${id}["']`).test(html))
    && /updates\.js(?:\?[^"']*)?["']/.test(html)
    && /class=["']lang-switch["']/.test(html);
  const boundary = locales.every(item => hasLocalizedBoundary(item.locale, item.notice));
  const safeRendering = /document\.createElement\(['"]li['"]\)/.test(script)
    && /heading\.textContent\s*=\s*title/.test(script)
    && /summary\.textContent\s*=\s*description/.test(script)
    && !/\b(?:innerHTML|insertAdjacentHTML|eval)\b/.test(script);
  const storedKeys = [...script.matchAll(/localStorage\.(?:getItem|setItem)\(['"]([^'"]+)['"]/g)].map(match => match[1]);
  const localLanguageOnly = storedKeys.length > 0 && storedKeys.every(key => key === 'lc_lang')
    && !/\b(?:fetch\s*\(|XMLHttpRequest|sendBeacon)\b/.test(script);
  const checks = [
    { id:'page', passed:pageReady, value:pageReady ? 'ready' : 'incomplete' },
    { id:'locales', passed:locales.every(item => item.count > 0), value:locales.filter(item => item.count > 0).length + '/3' },
    { id:'parity', passed:parity, value:counts.every(count => count === counts[0]) ? `${counts[0]}/locale` : counts.join('/') },
    { id:'boundary', passed:boundary, value:boundary ? 'clear' : 'review' },
    { id:'safeRendering', passed:safeRendering, value:safeRendering ? 'text only' : 'review' },
    { id:'localData', passed:localLanguageOnly, value:localLanguageOnly ? 'language only' : 'review' }
  ];
  return {
    localeCounts:Object.fromEntries(locales.map(item => [item.locale, item.count])),
    equalEntryCount:parity,
    pageReady,
    localizedLawBoundary:boundary,
    safeRendering,
    localLanguageOnly,
    checks,
    passedCount:checks.filter(check => check.passed).length,
    totalCount:checks.length,
    ready:checks.every(check => check.passed)
  };
}
