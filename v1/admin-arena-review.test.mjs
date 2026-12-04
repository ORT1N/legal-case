import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeArenaSources } from '../admin-arena-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const sources = () => ({ page:read('arena.html'), stylesheet:read('arena.css'), script:read('arena.js'), core:read('arena-core.mjs'), worker:read('sw.js') });

test('ARENA source review confirms the localized, no-submission practice demo', () => {
  const summary = summarizeArenaSources(sources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 9);
  assert.equal(summary.checks.length, 9);
});

test('ARENA review detects network paths, stored answers, unsafe rendering, and missing offline assets', () => {
  const unsafe = sources();
  unsafe.script += "fetch('/submissions'); localStorage.setItem('lc_arena_answers', 'x'); panel.innerHTML = userText;";
  unsafe.worker = unsafe.worker.replace("'./arena-core.mjs'", "''");
  const summary = summarizeArenaSources(unsafe);
  assert.equal(summary.ready, false);
  assert.equal(summary.checks.find(check => check.id === 'noNetworkOrAccounts').passed, false);
  assert.equal(summary.checks.find(check => check.id === 'noAnswerPersistence').passed, false);
  assert.equal(summary.checks.find(check => check.id === 'safeRendering').passed, false);
  assert.equal(summary.checks.find(check => check.id === 'responsiveOffline').passed, false);
});

test('ARENA MANAGEMENT is a protected, bounded, fixed-source review and never reads participant records', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  const button = script.slice(script.indexOf("if (module.slug === 'arena-management')"), script.indexOf("if (module.slug === 'university-management')"));
  const loader = script.slice(script.indexOf('async function loadArenaReview'), script.indexOf('\n  let universityReviewBackFocus'));
  assert.match(migration, /\('arena-management', 'ARENA MANAGEMENT'\)/);
  assert.match(script, /module\.slug === 'arena-management'/);
  assert.match(button, /openArenaReview\(action\)/);
  assert.match(script, /data\.some\(module => module\.slug === 'arena-management'\)/);
  assert.match(script, /const arenaReviewSourceNames = new Set\(\['arena\.html', 'arena\.css', 'arena\.js', 'arena-core\.mjs', 'sw\.js'\]\)/);
  assert.match(script, /credentials:'omit', redirect:'error'/);
  assert.match(script, /setTimeout\(\(\) => controller\.abort\(\), 7_000\)/);
  assert.match(script, /admin-arena-core\.mjs/);
  assert.match(html, /id="arenaReviewPanel"/);
  assert.match(html, /admin\.js\?v=admin-case-pro-review-1/);
  assert.match(loader, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(loader, /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
