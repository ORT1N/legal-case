const EXPECTED_LOCALES = Object.freeze(['kk', 'ru', 'en']);
const EXPECTED_ENTRY_PAGES = Object.freeze(['index.html', 'en.html', 'cases.html']);

export function summarizePrivacyNotice({ pages = {}, app = '' } = {}) {
  const entryPages = Object.fromEntries(EXPECTED_ENTRY_PAGES.map(path => [path, Boolean(pages[path]?.includes('openPrivacyFooterBtn'))]));
  const localeTitles = { kk:'Дербес деректер туралы ескерту', ru:'Уведомление о данных и приватности', en:'Privacy and data notice' };
  const localeNotices = Object.fromEntries(EXPECTED_LOCALES.map(locale => [locale, app.includes(localeTitles[locale])]));
  const localeCount = [...app.matchAll(/privacy_notice\s*:/g)].length;
  const wired = /privacyFooterBtn\.onclick\s*=\s*\(\)\s*=>\s*openModal\('privacyModal'\)/.test(app)
    && /privacyEl\.textContent\s*=\s*I18N\[state\.lang\]\.privacy_notice/.test(app)
    && /id="privacyModal"/.test(app)
    && /id="privacyContent"/.test(app);
  return {
    entryPages,
    entryPageCount: Object.values(entryPages).filter(Boolean).length,
    expectedEntryPageCount: EXPECTED_ENTRY_PAGES.length,
    localeCount,
    expectedLocaleCount: EXPECTED_LOCALES.length,
    localeNotices,
    modalWired: wired,
    ready: Object.values(entryPages).every(Boolean) && localeCount === EXPECTED_LOCALES.length && Object.values(localeNotices).every(Boolean) && wired
  };
}
