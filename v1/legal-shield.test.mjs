import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getSafetyProgress, normalizeScenario } from '../legal-shield-core.mjs';
import { evaluateLegalShieldAssessment, evaluateLegalShieldDrill, getLegalShieldDrill, LEGAL_SHIELD_DRILL_IDS } from '../legal-shield-drills.mjs?v=assessment-1';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('safety self-check progress is bounded and does not retain checklist contents', () => {
  assert.deepEqual(getSafetyProgress([true, false, true, true], 4), { completed: 3, total: 4, percentage: 75 });
  assert.deepEqual(getSafetyProgress([true, true, true, true, true], 2), { completed: 2, total: 2, percentage: 100 });
  assert.deepEqual(getSafetyProgress([], 0), { completed: 0, total: 0, percentage: 0 });
  assert.equal(normalizeScenario('shared-data'), 'shared-data');
  assert.equal(normalizeScenario('<img onerror=alert(1)>'), 'suspicious-message');
});

test('LEGAL SHIELD includes localized interactive practice for all eight requested risk types', () => {
  assert.equal(LEGAL_SHIELD_DRILL_IDS.length, 8);
  for (const id of LEGAL_SHIELD_DRILL_IDS) {
    for (const locale of ['kk', 'ru', 'en']) {
      const drill = getLegalShieldDrill(id, locale);
      assert.ok(drill.title && drill.question);
      assert.equal(drill.options.length, 3);
      assert.ok(drill.options.every(option => typeof option === 'string' && option.length > 0));
      assert.equal(evaluateLegalShieldDrill(id, drill.correct, locale).correct, true);
      assert.equal(evaluateLegalShieldDrill(id, (drill.correct + 1) % drill.options.length, locale).correct, false);
    }
  }
  assert.equal(getLegalShieldDrill('unknown-drill', 'en'), null);
  assert.equal(evaluateLegalShieldDrill('phone-fraud', -1, 'ru'), null);
});

test('LEGAL SHIELD assessment requires all eight answers and gives a localized, memory-only result', () => {
  const correctAnswers = Object.fromEntries(LEGAL_SHIELD_DRILL_IDS.map(id => [id, getLegalShieldDrill(id, 'ru').correct]));
  assert.deepEqual(evaluateLegalShieldAssessment(Object.fromEntries(Object.entries(correctAnswers).slice(0, 7)), 'ru'), { complete:false, answered:7, total:8 });
  assert.deepEqual(evaluateLegalShieldAssessment(correctAnswers, 'en'), { complete:true, correct:8, total:8, percentage:100, missed:[] });
  const errors = { ...correctAnswers, 'phone-fraud':(correctAnswers['phone-fraud'] + 1) % 3, 'sms-phishing':(correctAnswers['sms-phishing'] + 1) % 3 };
  const result = evaluateLegalShieldAssessment(errors, 'kk');
  assert.equal(result.correct, 6);
  assert.equal(result.percentage, 75);
  assert.deepEqual(result.missed.map(item => item.id), ['phone-fraud', 'sms-phishing']);
  assert.ok(result.missed.every(item => item.title && item.feedback));
  assert.equal(evaluateLegalShieldAssessment({ ...correctAnswers, 'bank-data':99 }).complete, false);
});

test('LEGAL SHIELD is localized, keyboard-operable, and does not collect incident details', () => {
  const html = read('legal-shield.html');
  const script = read('legal-shield.js');
  const drillModule = read('legal-shield-drills.mjs');
  const home = read('index.html');
  const englishHome = read('en.html');
  const search = read('site-search.js');
  const footer = read('site-footer.js');
  const breadcrumbs = read('breadcrumbs-v2.js');
  const pageText = Object.keys(JSON.parse(JSON.stringify({
    kk: script.slice(script.indexOf('kk: {'), script.indexOf('ru: {')),
    ru: script.slice(script.indexOf('ru: {'), script.indexOf('en: {')),
    en: script.slice(script.indexOf('en: {'), script.indexOf("  const scenarios"))
  })));

  assert.deepEqual(pageText, ['kk', 'ru', 'en']);
  for (const label of ['checkTitle', 'situationAccess', 'sourceCert', 'privacy']) assert.equal((script.match(new RegExp(`${label}:`, 'g')) || []).length, 3);
  assert.match(html, /id="mainContent" tabindex="-1"/);
  assert.match(html, /type="checkbox"/);
  assert.match(html, /id="shieldSituation"/);
  assert.match(html, /id="shieldDrillSelect"/);
  assert.match(html, /id="shieldDrillForm"/);
  assert.match(html, /id="shieldDrillFeedback" role="status" aria-live="polite"/);
  assert.match(html, /id="shieldAssessmentForm"/);
  assert.match(html, /id="shieldAssessmentQuestions"/);
  assert.match(html, /id="shieldAssessmentResult" role="status" aria-live="polite"/);
  assert.match(html, /legal-shield\.css\?v=legal-shield-3/);
  assert.match(html, /legal-shield\.js\?v=legal-shield-3/);
  assert.match(script, /evaluateLegalShieldDrill/);
  assert.match(script, /evaluateLegalShieldAssessment/);
  assert.match(script, /legal-shield-drills\.mjs\?v=assessment-1/);
  assert.match(script, /assessmentSubmitted/);
  assert.match(script, /assessmentAnswers = Object\.create\(null\)/);
  assert.match(script, /renderDrill\(language\)/);
  assert.match(script, /fieldset\.setAttribute\('aria-describedby', 'shieldDrillPrompt'\)/);
  assert.match(script, /checks\.forEach\(input => input\.addEventListener\('change', \(\) => \{\s*renderProgress\(\);\s*showDrillResult/);
  assert.match(script, /textContent = answer/);
  assert.match(html, /role="status" aria-live="polite"/);
  assert.match(html, /target="_blank" rel="noopener noreferrer"/);
  assert.match(home, /href="legal-shield\.html"/);
  assert.match(englishHome, /href="legal-shield\.html"/);
  assert.match(search, /paths: \['legal-shield\.html'\]/);
  assert.match(footer, /linkHref\('legal-shield\.html'\)/);
  assert.match(breadcrumbs, /'legal-shield\.html': 'shield'/);
  assert.match(script, /item\.textContent = t\(stepKey\)/);
  assert.match(script, /normalizeScenario\(select\.value\)/);
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|innerHTML|\.from\(/i);
  assert.doesNotMatch(drillModule, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|supabase|\.rpc\s*\(/i);
  assert.doesNotMatch(html, /<textarea|<input[^>]+type="(?:text|email|tel|password)"/i);
});

test('LEGAL SHIELD assets join the public offline shell and not the private API routes', () => {
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v166/);
  for (const asset of ['./legal-shield.html', './legal-shield.css?v=legal-shield-3', './legal-shield.js?v=legal-shield-3', './legal-shield-core.mjs', './legal-shield-drills.mjs?v=assessment-1']) {
    assert.ok(worker.includes(asset), `${asset} should be available in the static shell`);
  }
  assert.match(worker, /NETWORK_ONLY/);
  assert.match(worker, /admin|cloud-auth/);
});
