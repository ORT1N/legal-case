import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeLegalShield } from '../admin-legal-shield-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const currentSources = () => ({ page:read('legal-shield.html'), script:read('legal-shield.js'), stylesheet:read('legal-shield.css'), drills:read('legal-shield-drills.mjs') });

test('LEGAL SHIELD source review confirms complete locales, learning controls, and bounded data behavior', () => {
  const summary = summarizeLegalShield(currentSources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 9);
  assert.deepEqual(summary.localeCoverage, { kk:true, ru:true, en:true });
  assert.equal(summary.checklistCount, 4);
  assert.equal(summary.scenarioCount, 3);
  assert.equal(summary.drillCount, 8);
  assert.equal(summary.assessmentComplete, true);
  assert.deepEqual(summary.assessmentLocaleCoverage, { kk:true, ru:true, en:true });
  assert.equal(summary.sourceCount, 3);
  assert.equal(summary.noFreeText, true);
  assert.equal(summary.noNetworkOrStorage, true);
  assert.equal(summary.accessibleControls, true);
  assert.equal(summary.responsiveStyles, true);
});

test('LEGAL SHIELD source review reports missing translations and unsafe external links', () => {
  const sources = currentSources();
  sources.script = sources.script.replace(/(en: \{[\s\S]*?)privacy:/, '$1privacyNote:');
  sources.script += "\nfetch('/unexpected');";
  sources.page = sources.page.replace('rel="noopener noreferrer"', 'rel="opener"');
  const summary = summarizeLegalShield(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.localeCoverage.en, false);
  assert.equal(summary.checks.find(check => check.id === 'sources').passed, false);
  assert.equal(summary.noNetworkOrStorage, false);
  assert.equal(summary.checks.find(check => check.id === 'privacyBoundary').passed, false);
});

test('LEGAL SHIELD review fails if any practice drill is missing or untranslated', () => {
  const sources = currentSources();
  sources.drills = sources.drills.replace("id: 'fake-store'", "id: 'missing-store'");
  const summary = summarizeLegalShield(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.drillCount, 7);
  assert.equal(summary.checks.find(check => check.id === 'drills').passed, false);
});

test('LEGAL SHIELD review fails if the final self-assessment is missing a language', () => {
  const sources = currentSources();
  sources.script = sources.script.replace(/en: \{ title:'Digital safety self-assessment',[^\n]+/, 'en: { title:\'Digital safety self-assessment\' }');
  const summary = summarizeLegalShield(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.assessmentLocaleCoverage.en, false);
  assert.equal(summary.checks.find(check => check.id === 'assessment').passed, false);
});

test('LEGAL SHIELD review fails if the in-memory assessment engine is unavailable', () => {
  const sources = currentSources();
  sources.drills = sources.drills.replace('export function evaluateLegalShieldAssessment', 'function removedLegalShieldAssessment');
  const summary = summarizeLegalShield(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.checks.find(check => check.id === 'assessment').passed, false);
});

test('legal-shield-control is displayed as operational and remains a protected read-only source review', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /\('legal-shield-control', 'LEGAL SHIELD CONTROL'\)/);
  assert.match(script, /module\.slug === 'legal-shield-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'legal-shield-control'\)/);
  assert.match(script, /const shieldReviewSourceNames = new Set\(\['legal-shield\.html', 'legal-shield\.js', 'legal-shield\.css', 'legal-shield-drills\.mjs'\]\)/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /admin-legal-shield-core\.mjs/);
  assert.match(html, /id="shieldReviewPanel"/);
  assert.match(html, /admin\.js\?v=admin-academy-source-v5/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{[^\\n]*shieldAssessment:`));
  assert.match(script, /shieldScope:'Жария HTML, CSS, сценарий және жаттығулар модулі тексеріледі\./);
  assert.match(script, /shieldScope:'Проверяются опубликованные HTML, CSS, скрипт и модуль упражнений\./);
  assert.match(script, /shieldScope:'The published HTML, CSS, script, and exercise module are checked\./);
  const start = script.indexOf('async function loadShieldReview');
  const end = script.indexOf('\n  let securityReviewBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
