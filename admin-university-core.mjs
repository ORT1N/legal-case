const LOCALES = Object.freeze(['kk', 'ru', 'en']);
const REQUIRED_COPY = Object.freeze([
  'home', 'cases', 'academy', 'university', 'account', 'kicker', 'title', 'intro',
  'catalogTitle', 'catalogIntro', 'search', 'category', 'all', 'openAcademy',
  'openCases', 'notice', 'skip'
]);

function localeBlock(script, locale) {
  const start = script.search(new RegExp(`\\b${locale}:\\s*\\{`));
  if (start < 0) return '';
  const next = LOCALES.filter(code => code !== locale)
    .map(code => script.indexOf(`${code}: {`, start + locale.length + 2))
    .filter(index => index >= 0);
  const end = next.length ? Math.min(...next) : script.indexOf('\n  };', start);
  return script.slice(start, end < 0 ? undefined : end);
}

export function summarizeUniversity({ page = '', script = '', core = '', stylesheet = '' } = {}) {
  const localeCoverage = Object.fromEntries(LOCALES.map(locale => {
    const block = localeBlock(script, locale);
    const complete = REQUIRED_COPY.every(key => new RegExp(`\\b${key}\\s*:`).test(block));
    return [locale, complete];
  }));
  const sameOriginDestinations = /safeLocaleUrl\('academy-preview\.html'\)/.test(script)
    && /safeLocaleUrl\(`cases\.html\?category=/.test(script)
    && /return `academy-preview\.html\?\$\{params\}`/.test(core);
  const accessibility = /href="#mainContent"/.test(page)
    && /<main\b[^>]*id="mainContent"/.test(page)
    && /aria-live="polite"/.test(page)
    && /<label\b[^>]*for="universitySearch"/.test(page)
    && /<label\b[^>]*for="universityArea"/.test(page);
  const responsive = /@media\s*\(max-width:\s*600px\)/.test(stylesheet)
    && /min-height:\s*44px/.test(stylesheet);
  const publishedOnly = /item\?\.status !== 'published'/.test(core)
    && /publishedCount/.test(core)
    && /Object\.values\(title\)\.some\(Boolean\)/.test(core);
  const normalizedScript = script.toLocaleLowerCase();
  const honestScope = ['аккредиттелген жоо', 'не аккредитованный вуз', 'not an accredited university']
    .every(phrase => normalizedScript.includes(phrase))
    && normalizedScript.includes('официальные оценки и проверяемые сертификаты сейчас не выдаются')
    && normalizedScript.includes('official grades and verifiable certificates are not currently issued');
  const privateDataBoundary = !/\bfetch\s*\(|XMLHttpRequest|sendBeacon|\.rpc\s*\(|\.from\s*\(|supabase|sessionStorage|profileIin|service_role/i.test(script)
    && !/<form\b|<textarea\b|type=["']file["']/i.test(page);
  const safeRendering = /textContent\s*=/.test(script)
    && !/innerHTML|insertAdjacentHTML/.test(script);
  const checks = [
    { id: 'page', passed: /<main\b[^>]*id="mainContent"/.test(page) && /<h1\b/.test(page), value: 'ready' },
    { id: 'locales', passed: Object.values(localeCoverage).every(Boolean), value: `${Object.values(localeCoverage).filter(Boolean).length}/${LOCALES.length}` },
    { id: 'publishedOnly', passed: publishedOnly, value: publishedOnly ? 'ready' : 'review' },
    { id: 'destinations', passed: sameOriginDestinations, value: sameOriginDestinations ? 'ready' : 'incomplete' },
    { id: 'truthfulScope', passed: honestScope, value: honestScope ? 'ready' : 'review' },
    { id: 'accessibleControls', passed: accessibility, value: accessibility ? 'ready' : 'incomplete' },
    { id: 'responsiveStyles', passed: responsive, value: responsive ? 'ready' : 'incomplete' },
    { id: 'privacyBoundary', passed: privateDataBoundary, value: privateDataBoundary ? 'ready' : 'review' },
    { id: 'safeRendering', passed: safeRendering, value: safeRendering ? 'ready' : 'review' }
  ];
  return {
    localeCoverage,
    publishedOnly,
    sameOriginDestinations,
    honestScope,
    accessibility,
    responsive,
    privateDataBoundary,
    safeRendering,
    checks,
    passedCount: checks.filter(check => check.passed).length,
    totalCount: checks.length,
    ready: checks.every(check => check.passed)
  };
}
