const MAX_SOURCE_SIZE = 1_000_000;

function indicator(id, passed, value = '') {
  return Object.freeze({ id, passed: Boolean(passed), value: String(value) });
}

function publishedCaseIds(source) {
  const matches = [...source.matchAll(/\bid:\s*['"]([a-zA-Z0-9_-]{1,80})['"]/g)];
  const ids = matches.flatMap((match, index) => {
    const end = matches[index + 1]?.index ?? source.length;
    const entry = source.slice(match.index, end);
    return /\bstatus:\s*['"]published['"]/.test(entry) ? [match[1]] : [];
  });
  // Count JSON data batches without evaluating fetched JavaScript.
  const marker = 'INITIAL_CASES.push(...[';
  let offset = 0;
  while ((offset = source.indexOf(marker, offset)) >= 0) {
    const start = offset + marker.length - 1;
    let depth = 0;
    let quote = '';
    let escaped = false;
    let end = -1;
    for (let index = start; index < source.length; index += 1) {
      const char = source[index];
      if (quote) {
        if (escaped) escaped = false;
        else if (char === '\\') escaped = true;
        else if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'") quote = char;
      else if (char === '[') depth += 1;
      else if (char === ']' && --depth === 0) { end = index + 1; break; }
    }
    if (end < 0) break;
    try {
      const records = JSON.parse(source.slice(start, end));
      if (Array.isArray(records)) {
        for (const item of records) {
          if (item?.status === 'published' && typeof item.id === 'string') ids.push(item.id);
        }
      }
    } catch { /* Malformed or non-JSON batches are not counted. */ }
    offset = end;
  }
  return ids;
}

export function summarizeCaseProSources({ homepage = '', page = '', catalog = '', translations = '', app = '', worker = '' } = {}) {
  const caseIds = publishedCaseIds(catalog);
  const uniqueCaseIds = new Set(caseIds);
  const englishIds = new Set([...translations.matchAll(/['"]([a-zA-Z0-9_-]{1,80})['"]:\s*Object\.freeze\(/g)].map(match => match[1]));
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
    indicator('documentExercise', proWorkspace.includes('id="caseProDocumentDraft"') && !proWorkspace.slice(0, proWorkspace.indexOf('id="caseProDocumentDraft"')).includes("current.id === 'lc-1'") && persistence.includes('documentDraft'), '150 published cases'),
    indicator('branchingExercise', branchIds.length === 2 && new Set(branchIds).size === 2 && proWorkspace.includes('id="caseProBranchPanel"') && proWorkspace.includes("current.id === 'lc-1'"), `${new Set(branchIds).size} branches · lc-1 only`),
    indicator('localPrivacyBoundary', persistence.includes('localStorage.setItem(key, JSON.stringify(data))') && persistence.includes('CASE_PRO_MAX_LENGTH') && persistence.includes('CASE_PRO_DOC_MAX_LENGTH') && !/fetch\(|supabase|sendBeacon|saveProgress\(|saveCaseStats\(/i.test(persistence), 'local-only · bounded · no IIN field'),
    indicator('offlineAssets', /cases\.html/.test(worker) && /cases\.js/.test(worker) && /case-translations\.en\.js/.test(worker) && /case-explorer-metadata\.js/.test(worker) && /app\.js\?v=global-redesign-\d+-[a-z0-9-]+/.test(worker), 'case assets in offline shell'),
    indicator('boundedSources', sourceSizes.every(size => size <= MAX_SOURCE_SIZE), `${Math.max(...sourceSizes)} bytes max`)
  ];
  return Object.freeze({ checks: Object.freeze(checks), ready: checks.every(check => check.passed), passedCount: checks.filter(check => check.passed).length });
}
