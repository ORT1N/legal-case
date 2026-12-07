import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getSafetyProgress, normalizeScenario } from '../legal-shield-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('safety self-check progress is bounded and does not retain checklist contents', () => {
  assert.deepEqual(getSafetyProgress([true, false, true, true], 4), { completed: 3, total: 4, percentage: 75 });
  assert.deepEqual(getSafetyProgress([true, true, true, true, true], 2), { completed: 2, total: 2, percentage: 100 });
  assert.deepEqual(getSafetyProgress([], 0), { completed: 0, total: 0, percentage: 0 });
  assert.equal(normalizeScenario('shared-data'), 'shared-data');
  assert.equal(normalizeScenario('<img onerror=alert(1)>'), 'suspicious-message');
});

test('LEGAL SHIELD is localized, keyboard-operable, and does not collect incident details', () => {
  const html = read('legal-shield.html');
  const script = read('legal-shield.js');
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
  assert.doesNotMatch(html, /<textarea|<input[^>]+type="(?:text|email|tel|password)"/i);
});

test('LEGAL SHIELD assets join the public offline shell and not the private API routes', () => {
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v144/);
  for (const asset of ['./legal-shield.html', './legal-shield.css?v=legal-shield-1', './legal-shield.js?v=legal-shield-1', './legal-shield-core.mjs']) {
    assert.ok(worker.includes(asset), `${asset} should be available in the static shell`);
  }
  assert.match(worker, /NETWORK_ONLY/);
  assert.match(worker, /admin|cloud-auth/);
});
