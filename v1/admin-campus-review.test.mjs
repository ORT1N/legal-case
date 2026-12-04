import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeCampus } from '../admin-campus-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const currentSources = () => ({ page:read('campus.html'), script:read('campus.js'), content:read('campus-core.mjs'), stylesheet:read('campus.css') });

test('LEGAL CAMPUS source review confirms localization, fictional choices, accessibility, and data boundaries', () => {
  const summary = summarizeCampus(currentSources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 7);
  assert.deepEqual(summary.localeCoverage, { kk:true, ru:true, en:true });
  assert.equal(summary.choiceCount, 3);
  assert.equal(summary.hasFeedback, true);
  assert.equal(summary.noRealIntake, true);
  assert.equal(summary.noNetworkOrStorage, true);
  assert.equal(summary.accessibleControls, true);
  assert.equal(summary.responsiveStyles, true);
});

test('LEGAL CAMPUS review flags missing translation, real-intake fields, and storage/network behavior', () => {
  const sources = currentSources();
  sources.content = sources.content.replace(/(en: Object\.freeze\(\{[\s\S]*?)privacyNote:/, '$1privacyMessage:');
  sources.page = sources.page.replace('</main>', '<form><input type="email"></form></main>');
  sources.script += "\nlocalStorage.setItem('report', '');";
  const summary = summarizeCampus(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.localeCoverage.en, false);
  assert.equal(summary.noRealIntake, false);
  assert.equal(summary.noNetworkOrStorage, false);
  assert.equal(summary.checks.find(check => check.id === 'privacyBoundary').passed, false);
});

test('campus-management provides a protected read-only public-source review without enabling real intake', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /\('campus-management', 'CAMPUS MANAGEMENT'\)/);
  assert.match(script, /module\.slug === 'campus-management'/);
  assert.match(script, /data\.some\(module => module\.slug === 'campus-management'\)/);
  assert.match(script, /const campusReviewSourceNames = new Set\(\['campus\.html', 'campus\.js', 'campus-core\.mjs', 'campus\.css'\]\)/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /admin-campus-core\.mjs/);
  assert.match(html, /id="campusReviewPanel"/);
  assert.match(html, /admin\.js\?v=admin-certificate-review-1/);
  const start = script.indexOf('async function loadCampusReview');
  const end = script.indexOf('\n  async function openRoleCatalog', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
  assert.doesNotMatch(read('campus.html'), /<form\b|<input\b|<textarea\b/i);
});
