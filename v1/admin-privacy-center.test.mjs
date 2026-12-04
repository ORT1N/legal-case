import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizePrivacyNotice } from '../admin-privacy-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('published privacy notice is linked from KZ/RU, English, and case pages and has all locale copy', () => {
  const pages = Object.fromEntries(['index.html', 'en.html', 'cases.html'].map(path => [path, read(path)]));
  const summary = summarizePrivacyNotice({ pages, app:read('app.js') });
  assert.equal(summary.ready, true);
  assert.equal(summary.entryPageCount, 3);
  assert.deepEqual(summary.localeNotices, { kk:true, ru:true, en:true });
  assert.equal(summary.modalWired, true);
});

test('privacy notice review reports missing links and locale content without claiming readiness', () => {
  const summary = summarizePrivacyNotice({ pages:{ 'index.html':'openPrivacyFooterBtn' }, app:'privacy_notice: Privacy and data notice' });
  assert.equal(summary.ready, false);
  assert.equal(summary.entryPageCount, 1);
  assert.deepEqual(summary.localeNotices, { kk:false, ru:false, en:true });
  assert.equal(summary.modalWired, false);
});

test('privacy-center review rechecks its server grant and reads public files only', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const readiness = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="privacyReviewPanel"/);
  assert.match(html, /id="privacyReviewMetrics"/);
  assert.match(script, /module\.slug === 'privacy-center'/);
  assert.match(script, /data\.some\(module => module\.slug === 'privacy-center'\)/);
  assert.match(script, /summarizePrivacyNotice/);
  assert.match(script, /credentials:'omit'/);
  assert.match(html, /data-copy="privacyReviewIntro"/);
  const start = script.indexOf('async function loadPrivacyReview');
  const end = script.indexOf('let designReviewBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
  assert.match(readiness, /privacy-center/);
});
