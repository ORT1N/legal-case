import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizePublicHome } from '../admin-home-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function homeSnapshot(path) {
  const html = read(path);
  return {
    blocks: [...html.matchAll(/\bdata-home-block=["']([a-z][a-z0-9-]*)["']/g)].map(([, value]) => value),
    customize: /id=["']homeCustomizeButton["']/.test(html)
  };
}

test('published KZ/RU and English homepages have the same 24 customizable blocks in the same order', () => {
  const summary = summarizePublicHome({ localPage:homeSnapshot('index.html'), englishPage:homeSnapshot('en.html') });
  assert.equal(summary.local.blockCount, 24);
  assert.equal(summary.english.blockCount, 24);
  assert.equal(summary.sharedBlockCount, 24);
  assert.equal(summary.sameOrder, true);
  assert.deepEqual(summary.local.missing, []);
  assert.deepEqual(summary.english.missing, []);
  assert.deepEqual(summary.local.duplicates, []);
  assert.deepEqual(summary.english.duplicates, []);
  assert.deepEqual(summary.local.unknown, []);
  assert.deepEqual(summary.english.unknown, []);
  assert.equal(summary.local.customize, true);
  assert.equal(summary.english.customize, true);
});

test('homepage report identifies missing, repeated, unknown, and reordered blocks', () => {
  const local = { blocks:['stats','quick-actions','case-day','case-day','made-up'], customize:false };
  const english = { blocks:['quick-actions','stats'], customize:true };
  const summary = summarizePublicHome({ localPage:local, englishPage:english });
  assert.ok(summary.local.missing.includes('legal-ai'));
  assert.deepEqual(summary.local.duplicates, ['case-day']);
  assert.deepEqual(summary.local.unknown, ['made-up']);
  assert.equal(summary.sameOrder, false);
  assert.equal(summary.local.customize, false);
});

test('homepage-control panel rechecks its server grant and only reads public page sources', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const readiness = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="homeReviewPanel"/);
  assert.match(html, /id="homeReviewMetrics"/);
  assert.match(script, /module\.slug === 'homepage-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'homepage-control'\)/);
  assert.match(script, /summarizePublicHome/);
  assert.match(script, /credentials:\s*'omit'/);
  assert.match(script, /navigationReviewPanel','homeReviewPanel/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ homeReviewTitle:`));
  const start = script.indexOf('async function loadHomeReview');
  const end = script.indexOf('async function fetchDesignStylesheet', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
  assert.match(readiness, /homepage-control/);
});
