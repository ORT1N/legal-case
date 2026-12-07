import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeCaseProSources } from '../admin-case-pro-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

function fullCoverageFixture() {
  const ids = Array.from({ length: 150 }, (_, index) => `lc-${index + 1}`);
  const catalog = ids.map(id => `{ id: '${id}', status: 'published' }`).join('\n');
  const translations = ids.map(id => `'${id}': Object.freeze({})`).join('\n');
  const steps = ['facts', 'issue', 'rule', 'apply', 'conclusion'].map(key => `key: '${key}'`).join(',');
  const app = `const CASE_PRO_STEPS = [${steps}]; const CASE_PRO_BRANCHES = [{ id: 'payment-claimed' }, { id: 'period-disputed' }]; kk: ru: en: function renderWorkspace(){ id="caseProPanel"; id="caseProDocumentDraft"; if (current.id === 'lc-1') { id="caseProBranchPanel"; } saveProgress(); saveCaseStats(); } function updateScoreDisplay(){} function readCasePro(caseId){ documentDraft; } function writeCasePro(caseId,value){ localStorage.setItem(key, JSON.stringify(data)); CASE_PRO_MAX_LENGTH; CASE_PRO_DOC_MAX_LENGTH; } function bookmarkKey(){}`;
  return {
    homepage: '<strong id="statCasesCount">150</strong>',
    page: '<html></html>', catalog, translations, app,
    worker: "'cases.html', 'cases.js', 'case-translations.en.js', 'case-explorer-metadata.js', 'app.js?v=global-redesign-40-casepro-clear-isolation'"
  };
}

test('CASE PRO coverage reviewer reports complete fixture and its format boundaries', () => {
  const result = summarizeCaseProSources(fullCoverageFixture());
  assert.equal(result.ready, true, JSON.stringify(result.checks));
  assert.equal(result.passedCount, result.checks.length);
  assert.equal(result.checks.find(check => check.id === 'catalogCoverage').value, '150/150');
  assert.equal(result.checks.find(check => check.id === 'documentExercise').value, '150 published cases');
  assert.equal(result.checks.find(check => check.id === 'branchingExercise').value, '2 branches · lc-1 only');
  assert.equal(result.checks.find(check => check.id === 'localPrivacyBoundary').passed, true);
});

test('CASE PRO coverage reviewer counts every published data batch and verified English translation', () => {
  const homepage = read('index.html');
  const result = summarizeCaseProSources({
    homepage,
    page: read('cases.html'),
    catalog: read('cases.js'),
    translations: read('case-translations.en.js'),
    app: read('app.js'),
    worker: read('sw.js')
  });
  const catalog = result.checks.find(check => check.id === 'catalogCoverage');
  const english = result.checks.find(check => check.id === 'englishCoverage');
  const homepageCount = result.checks.find(check => check.id === 'homepageCount');
  assert.equal(catalog.passed, true);
  assert.equal(catalog.value, '150/150');
  assert.equal(english.passed, true);
  assert.equal(english.value, '150/150');
  assert.equal(homepageCount.passed, true);
  assert.equal(homepageCount.value, '150 displayed · 150 bundled');
});

test('CASE PRO coverage reviewer rejects incomplete JSON catalog batches', () => {
  const fixture = fullCoverageFixture();
  fixture.catalog = `const INITIAL_CASES = []; INITIAL_CASES.push(...[{"id":"v5-1","status":"published"},{"id":"v5-2","status":"draft"}]);`;
  fixture.translations = "'v5-1': Object.freeze({})";
  fixture.homepage = '<strong id="statCasesCount">1</strong>';
  const result = summarizeCaseProSources(fixture);
  assert.equal(result.checks.find(check => check.id === 'catalogCoverage').value, '1/150');
  assert.equal(result.checks.find(check => check.id === 'englishCoverage').value, '1/150');
  assert.equal(result.checks.find(check => check.id === 'homepageCount').passed, false);
});

test('CASE PRO admin management is permission gated and reads only bounded public same-origin source', () => {
  const script = read('admin.js');
  const fetcherStart = script.indexOf('async function fetchCaseProReviewSource');
  const openStart = script.indexOf('async function openCaseProReview');
  const loadStart = script.indexOf('async function loadCaseProReview');
  const legalHelpStart = script.indexOf('let legalHelpBackFocus', loadStart);
  assert.ok(fetcherStart >= 0 && openStart > fetcherStart && loadStart > openStart && legalHelpStart > loadStart);
  const fetcher = script.slice(fetcherStart, openStart);
  const opener = script.slice(openStart, loadStart);
  const loader = script.slice(loadStart, legalHelpStart);
  assert.match(fetcher, /caseProReviewSourceNames\.has\(path\)/);
  assert.match(fetcher, /url\.origin !== location\.origin/);
  assert.match(fetcher, /credentials:'omit', redirect:'error'/);
  assert.match(fetcher, /source\.length > 1_000_000/);
  assert.match(opener, /activeModules\.some\(module => module\.slug === 'case-pro-management'\)/);
  assert.match(loader, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(loader, /module\.slug === 'case-pro-management'/);
  assert.doesNotMatch(loader, /\.from\(|caseProReviewSourceNames\.add|localStorage|sessionStorage/);
  assert.match(script, /caseProReviewIntro:/);
  assert.match(read('admin.html'), /id="caseProReviewPanel"[\s\S]*?role="status" aria-live="polite"/);
});

