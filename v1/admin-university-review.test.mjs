import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeUniversity } from '../admin-university-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const currentSources = () => ({
  page: read('university.html'),
  script: read('university.js'),
  core: read('university-core.mjs'),
  stylesheet: read('university.css')
});

test('UNIVERSITY MANAGEMENT source review confirms KZ/RU/EN, published-only counts, privacy, and accessibility', () => {
  const summary = summarizeUniversity(currentSources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 9);
  assert.deepEqual(summary.localeCoverage, { kk: true, ru: true, en: true });
  assert.equal(summary.publishedOnly, true);
  assert.equal(summary.sameOriginDestinations, true);
  assert.equal(summary.honestScope, true);
  assert.equal(summary.accessibility, true);
  assert.equal(summary.responsive, true);
  assert.equal(summary.privateDataBoundary, true);
  assert.equal(summary.safeRendering, true);
});

test('UNIVERSITY MANAGEMENT review fails closed on missing translations, unsupported claims, unsafe rendering, or data access', () => {
  const sources = currentSources();
  sources.script = sources.script.replace(/(en:\s*\{[\s\S]*?)notice:/, '$1noticeOmitted:');
  sources.script = sources.script.replace('not an accredited university', 'accredited university');
  sources.script += "\nfetch('/private');";
  sources.script += "\ncontainer.innerHTML = text;";
  const summary = summarizeUniversity(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.localeCoverage.en, false);
  assert.equal(summary.honestScope, false);
  assert.equal(summary.privateDataBoundary, false);
  assert.equal(summary.safeRendering, false);
});

test('university-management uses the existing protected module access and reads only fixed public source', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /\('university-management', 'UNIVERSITY MANAGEMENT'\)/);
  assert.match(script, /module\.slug === 'university-management'/);
  assert.match(script, /data\.some\(module => module\.slug === 'university-management'\)/);
  assert.match(script, /const universityReviewSourceNames = new Set\(\['university\.html', 'university\.js', 'university-core\.mjs', 'university\.css'\]\)/);
  assert.match(script, /admin-university-core\.mjs/);
  assert.match(html, /id="universityReviewPanel"/);
  const start = script.indexOf('async function loadUniversityReview');
  const end = script.indexOf('\n  async function fetchResourceReviewSource', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  const sourceStart = script.indexOf('async function fetchUniversityReviewSource');
  const sourceEnd = script.indexOf('\n  async function openUniversityReview', sourceStart);
  assert.ok(sourceStart >= 0 && sourceEnd > sourceStart);
  assert.match(script.slice(sourceStart, sourceEnd), /credentials:\s*'omit'/);
  assert.match(script.slice(sourceStart, sourceEnd), /redirect:\s*'error'/);
  assert.match(script.slice(sourceStart, sourceEnd), /universityReviewSourceNames\.has\(path\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
