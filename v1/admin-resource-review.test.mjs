import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeResources } from '../admin-resource-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const currentSources = () => ({ worker:read('sw.js'), manifest:read('manifest.webmanifest') });

test('PWA source review finds public offline routes and excludes authenticated pages and user data', () => {
  const summary = summarizeResources(currentSources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 5);
  assert.ok(summary.assetCount > 50);
  assert.deepEqual(summary.missingRoutes, []);
  assert.deepEqual(summary.privateRoutesCached, []);
  assert.equal(summary.manifestReady, true);
  assert.equal(summary.networkOnly, true);
  assert.equal(summary.noPrivateCache, true);
});

test('PWA source review flags private cache routes, external assets, and invalid app metadata', () => {
  const sources = currentSources();
  sources.worker = sources.worker.replace("'./index.html'", "'https://outside.example/pixel', './admin.html'");
  sources.manifest = sources.manifest.replace('"start_url": "./index.html"', '"start_url": "/admin.html"');
  const summary = summarizeResources(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.sameOrigin, false);
  assert.deepEqual(summary.privateRoutesCached, ['admin.html']);
  assert.equal(summary.manifestReady, false);
  assert.equal(summary.checks.find(check => check.id === 'privateRoutes').passed, false);
});

test('resource-control is a protected read-only review of fixed public PWA files', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /\('resource-control', 'RESOURCE CONTROL'\)/);
  assert.match(script, /module\.slug === 'resource-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'resource-control'\)/);
  assert.match(script, /const resourceReviewSourceNames = new Set\(\['sw\.js', 'manifest\.webmanifest'\]\)/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /admin-resource-core\.mjs/);
  assert.match(html, /id="resourceReviewPanel"/);
  assert.match(html, /admin\.js\?v=admin-certificate-review-1/);
  const start = script.indexOf('async function loadResourceReview');
  const end = script.indexOf('\n  async function openRoleCatalog', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
