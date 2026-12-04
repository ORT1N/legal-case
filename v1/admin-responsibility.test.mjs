import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeResponsibleUse } from '../admin-responsibility-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function currentSources() {
  return {
    aiPages:{ kk:read('legal-ai-kk.html'), ru:read('legal-ai-ru.html'), en:read('legal-ai-en.html') },
    aiClient:read('legal-ai-client.js'),
    shieldPage:read('legal-shield.html'),
    shieldClient:read('legal-shield.js'),
    privacyPages:{ 'index.html':read('index.html'), 'en.html':read('en.html'), 'cases.html':read('cases.html') },
    privacyApp:read('app.js')
  };
}

test('responsible-use source review finds KZ/RU/EN AI notices and explicit consent', () => {
  const summary = summarizeResponsibleUse(currentSources());
  assert.equal(summary.ready, true);
  assert.deepEqual(summary.aiNotices, { kk:true, ru:true, en:true });
  assert.deepEqual(summary.aiConsent, { kk:true, ru:true, en:true });
  assert.equal(summary.aiIinGuard, true);
  assert.equal(summary.clientKeySafe, true);
});

test('responsible-use review checks SHIELD input and storage limits plus the current privacy notice', () => {
  const summary = summarizeResponsibleUse(currentSources());
  assert.equal(summary.shieldNoFreeText, true);
  assert.equal(summary.shieldLocalOnly, true);
  assert.equal(summary.privacy.ready, true);
  assert.equal(summary.totalCount, 7);
  assert.equal(summary.passedCount, 7);
});

test('missing AI notice or IIN guard remains an incomplete review', () => {
  const sources = currentSources();
  sources.aiPages.en = '<p>About the assistant</p>';
  sources.aiClient = sources.aiClient.replace('12-digit sequence', 'number warning removed');
  const summary = summarizeResponsibleUse(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.aiNotices.en, false);
  assert.equal(summary.aiGuardLocales, false);
});

test('responsibility-control rechecks the server grant and fetches a fixed list of public files only', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const readiness = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="responsibilityReviewPanel"/);
  assert.match(html, /id="responsibilityReviewMetrics"/);
  assert.match(script, /module\.slug === 'responsibility-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'responsibility-control'\)/);
  assert.match(script, /const responsibilitySourceNames = new Set\(\[/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /admin-responsibility-core\.mjs/);
  assert.match(readiness, /responsibility-control/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ responsibilityReviewTitle:`));
  const start = script.indexOf('async function loadResponsibilityReview');
  const end = script.indexOf('let designReviewBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
