import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizePublicDesign } from '../admin-design-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('design review measures shared public tokens, cards, breakpoints, and reduced motion', () => {
  const summary = summarizePublicDesign({
    visual: read('visual.css'),
    global: read('global-design.css'),
    cards: read('card-system.css')
  });
  assert.equal(summary.stylesheetCount, 3);
  assert.equal(summary.missingTokens.length, 0);
  assert.equal(summary.declaredCardKindCount, 18);
  assert.ok(summary.breakpoints.includes(600));
  assert.equal(summary.reducedMotionSupported, true);
  assert.equal(summary.focusTokenDeclared, true);
});

test('design review rejects missing, malformed, or oversized style inputs', () => {
  assert.throws(() => summarizePublicDesign(null), TypeError);
  assert.throws(() => summarizePublicDesign({ a:'', b:'', c:[] }), TypeError);
  assert.throws(() => summarizePublicDesign({ a:'x'.repeat(1_000_001), b:'', c:'' }), TypeError);
});

test('design-control action is localized, server-gated, read-only, and discloses scope', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const status = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="designReviewPanel"/);
  assert.match(html, /id="designReviewMetrics"/);
  assert.match(script, /module\.slug === 'design-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'design-control'\)/);
  assert.match(script, /summarizePublicDesign/);
  assert.match(script, /credentials:\s*'omit'/);
  assert.match(script, /does not audit every page or certify WCAG conformance/i);
  assert.match(status, /design-control/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ designReviewTitle:`));
  const start = script.indexOf('async function loadDesignReview');
  const end = script.indexOf('let reportBackFocus = null;', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
