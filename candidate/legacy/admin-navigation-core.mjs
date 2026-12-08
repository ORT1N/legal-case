const NAV_ROUTES = Object.freeze([
  ['home', ['index.html', 'en.html']],
  ['goals', ['goals.html']],
  ['methodology', ['methodology.html']],
  ['cases', ['cases.html']],
  ['help', ['faq.html']],
  ['team', ['team.html']],
  ['academy', ['academy-preview.html']],
  ['university', ['university.html']],
  ['legal-code', ['legal-code.html']]
]);

const NAV_KEYS = Object.freeze(['nav_home', 'nav_goals', 'nav_method', 'nav_cases', 'nav_faq', 'nav_team', 'nav_academy', 'nav_university', 'nav_legal_code']);
const LOCALES = Object.freeze(['kk', 'ru', 'en']);

function routeName(href, page) {
  if (typeof href !== 'string' || !href.trim()) return '';
  let url;
  try { url = new URL(href, `https://example.invalid/legal-case/${page}`); }
  catch { return ''; }
  if (url.origin !== 'https://example.invalid') return '';
  const filename = url.pathname.split('/').filter(Boolean).at(-1) || '';
  return NAV_ROUTES.find(([, filenames]) => filenames.includes(filename))?.[0] || '';
}

function duplicates(values) {
  const seen = new Set();
  const extra = new Set();
  for (const value of values) {
    if (seen.has(value)) extra.add(value);
    seen.add(value);
  }
  return [...extra].sort();
}

function localeDictionary(source, locale) {
  if (typeof source !== 'string') return '';
  const objectStart = source.indexOf('const I18N = {');
  if (objectStart < 0) return '';
  const start = source.indexOf(`${locale}: {`, objectStart);
  if (start < 0) return '';
  const nextLocale = LOCALES.filter(item => item !== locale)
    .map(item => source.indexOf(`\n    ${item}: {`, start + 1))
    .filter(index => index >= 0);
  const end = nextLocale.length ? Math.min(...nextLocale) : source.indexOf('\n  };', start + 1);
  return source.slice(start, end < 0 ? undefined : end);
}

export function summarizePublicNavigation({ localPage, englishPage, translations }) {
  if (!localPage || !englishPage || typeof translations !== 'string' || !translations) {
    throw new TypeError('Both public navigation snapshots and translations are required');
  }
  const inspect = (page, sourceName) => {
    if (!Array.isArray(page.links) || !Array.isArray(page.locales)) throw new TypeError('Invalid navigation snapshot');
    const routes = page.links.map(link => routeName(link.href, sourceName)).filter(Boolean);
    const expected = NAV_ROUTES.map(([route]) => route);
    const labelsMissing = page.links.filter(link => typeof link.label !== 'string' || !link.label.trim()).length;
    return {
      count: page.links.length,
      routes: [...new Set(routes)].sort(),
      unrecognizedHrefs: page.links.filter(link => !routeName(link.href, sourceName)).map(link => String(link.href || '')),
      missingRoutes: expected.filter(route => !routes.includes(route)),
      duplicateRoutes: duplicates(routes),
      missingLabels: labelsMissing,
      locales: [...new Set(page.locales.filter(locale => LOCALES.includes(locale)))].sort()
    };
  };
  const local = inspect(localPage, 'index.html');
  const english = inspect(englishPage, 'en.html');
  const expectedRoutes = NAV_ROUTES.map(([route]) => route).sort();
  const sharedRoutes = local.routes.filter(route => english.routes.includes(route));
  const localNavigationKeys = new Set(localPage.links.map(link => link.key).filter(key => typeof key === 'string'));
  const missingMarkupKeys = NAV_KEYS.filter(key => !localNavigationKeys.has(key));
  const missingTranslationKeys = Object.fromEntries(['kk', 'ru'].map(locale => {
    const dictionary = localeDictionary(translations, locale);
    return [locale, NAV_KEYS.filter(key => !new RegExp(`\\b${key}\\s*:`).test(dictionary))];
  }));
  const englishLabelsPresent = englishPage.links.filter(link => typeof link.label === 'string' && link.label.trim()).length;
  const expectedLocales = [...LOCALES].sort();
  return Object.freeze({
    local,
    english,
    sharedDestinationCount: sharedRoutes.length,
    expectedDestinationCount: expectedRoutes.length,
    missingMarkupKeys,
    missingTranslationKeys,
    englishLabelsPresent,
    expectedEnglishLabelCount: englishPage.links.length,
    localMissingLocales: expectedLocales.filter(locale => !local.locales.includes(locale)),
    englishMissingLocales: expectedLocales.filter(locale => !english.locales.includes(locale))
  });
}
