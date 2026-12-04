import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeLegalIndex } from '../admin-legal-index-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const sources = () => ({ page:read('legal-index.html'), script:read('legal-index.js') });

test('LEGAL INDEX source review finds five approved links, complete copy and external-operator notice', () => {
  const summary = summarizeLegalIndex(sources());
  assert.equal(summary.ready, true);
  assert.equal(summary.sourceCount, 5);
  assert.equal(summary.officialCount, 5);
  assert.deepEqual(summary.locales, { kk:true, ru:true, en:true });
  assert.deepEqual(summary.notices, { kk:true, ru:true, en:true });
  assert.equal(summary.passedCount, 6);
});

test('LEGAL INDEX source review fails closed on unsafe links, missing notices, or incomplete copy', () => {
  const current = sources();
  const summary = summarizeLegalIndex({
    page:current.page.replace('data-index-copy="sourceNote"', ''),
    script:current.script.replace("link.rel = 'noopener noreferrer'", "link.rel = 'opener'").replace('does not receive petitions', 'accepts submissions')
  });
  assert.equal(summary.ready, false);
  assert.equal(summary.checks.find(check => check.id === 'externalLinkSafety').passed, false);
  assert.equal(summary.checks.find(check => check.id === 'operatorNotice').passed, false);
  assert.equal(summary.checks.find(check => check.id === 'privacyBoundary').passed, false);
});

test('legal-index-control rechecks its server grant and reads only public files', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const readiness = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="legalIndexReviewPanel"/);
  assert.match(script, /module\.slug === 'legal-index-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'legal-index-control'\)/);
  assert.match(script, /legal-index\.html/);
  assert.match(script, /legal-index\.js/);
  assert.match(script, /credentials:'omit'/);
  assert.match(readiness, /legal-index-control/);
  const start = script.indexOf('async function loadLegalIndexReview');
  const end = script.indexOf('let responsibilityReviewBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
