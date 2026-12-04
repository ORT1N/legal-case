const MAX_SOURCE_SIZE = 1_000_000;

function indicator(id, passed, value = '') {
  return Object.freeze({ id, passed: Boolean(passed), value: String(value) });
}

function publishedCaseIds(source) {
  const matches = [...source.matchAll(/\bid:\s*['"]([a-zA-Z0-9_-]{1,80})['"]/g)];
  return matches.flatMap((match, index) => {
    const end = matches[index + 1]?.index ?? source.length;
    const entry = source.slice(match.index, end);
    return /\bstatus:\s*['"]published['"]/.test(entry) ? [match[1]] : [];
  });
}

export function summarizeCaseProSources({ homepage = '', page = '', catalog = '', translations = '', app = '', worker = '' } = {}) {
  const caseIds = publishedCaseIds(catalog);
  const uniqueCaseIds = new Set(caseIds);
  const englishIds = new Set([...translations.matchAll(/['"](lc-[a-zA-Z0-9_-]+)['"]:\s*Object\.freeze\(/g)].map(match => match[1]));
  const translatedCount = [...uniqueCaseIds].filter(id => englishIds.has(id)).length;
  const proWorkspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));
  const persistence = app.slice(app.indexOf('function readCasePro(caseId)'), app.indexOf('function bookmarkKey()'));
  const branchIds = [...app.matchAll(/id:\s*['"]([a-z0-9-]+)['"]/g)].map(match => match[1]).filter(id => ['payment-claimed', 'period-disputed'].includes(id));
  const sourceSizes = [homepage, page, catalog, translations, app, worker].map(source => source.length);
  const claimedCount = Number(homepage.match(/id="statCasesCount">\s*(\d+)/)?.[1] || 0);
  const checks = [
    indicator('catalogCoverage', caseIds.length === 150 && uniqueCaseIds.size === 150, `${uniqueCaseIds.size}/150`),
    indicator('englishCoverage', translatedCount === 150 && englishIds.size === 150, `${translatedCount}/150`),
    indicator('homepageCount', claimedCount === uniqueCaseIds.size && claimedCount === 150, `${claimedCount} displayed · ${uniqueCaseIds.size} bundled`),
    indicator('guidedAnalysis', /CASE_PRO_STEPS\s*=\s*\[/.test(app) && (app.match(/key:\s*['"](?:facts|issue|rule|apply|conclusion)['"]/g) || []).length === 5 && ['kk:', 'ru:', 'en:'].every(locale => app.includes(locale)) && proWorkspace.includes('id="caseProPanel"'), '5 steps · KZ/RU/EN'),
    indicator('documentExercise', proWorkspace.includes('id="caseProDocumentDraft"') && proWorkspace.includes("current.id === 'lc-1'") && persistence.includes('documentDraft'), 'lc-1 only'),
    indicator('branchingExercise', branchIds.length === 2 && new Set(branchIds).size === 2 && proWorkspace.includes('id="caseProBranchPanel"') && proWorkspace.includes("current.id === 'lc-1'"), `${new Set(branchIds).size} branches · lc-1 only`),
    indicator('localPrivacyBoundary', persistence.includes('localStorage.setItem(key, JSON.stringify(data))') && persistence.includes('CASE_PRO_MAX_LENGTH') && !/fetch\(|supabase|sendBeacon|saveProgress\(|saveCaseStats\(/i.test(persistence + proWorkspace), 'local-only · bounded · no IIN field'),
    indicator('offlineAssets', /cases\.html/.test(worker) && /cases\.js/.test(worker) && /case-translations\.en\.js/.test(worker) && /app\.js\?v=[^'"\s]*casepro5/.test(worker), 'case assets in offline shell'),
    indicator('boundedSources', sourceSizes.every(size => size <= MAX_SOURCE_SIZE), `${Math.max(...sourceSizes)} bytes max`)
  ];
  return Object.freeze({ checks: Object.freeze(checks), ready: checks.every(check => check.passed), passedCount: checks.filter(check => check.passed).length });
}
