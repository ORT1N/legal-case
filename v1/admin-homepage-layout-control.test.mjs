import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { HOME_BLOCK_IDS } from '../home-layout-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('homepage control edits only a validated 24-block published default', () => {
  const migration = read('supabase/migrations/20261207120000_admin_homepage_layout_control.sql');
  const rollback = read('supabase/rollback/20261207120000_admin_homepage_layout_control.rollback.sql');
  assert.equal(HOME_BLOCK_IDS.length, 24);
  assert.match(migration, /create table lc_admin\.homepage_layouts/);
  assert.match(migration, /enable row level security/);
  assert.match(migration, /public_reads_homepage_layout/);
  assert.match(migration, /security_barrier = true, security_invoker = true/);
  assert.match(migration, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(migration, /has_active_learner_session\(\)/);
  assert.match(migration, /slug = 'homepage-control'/);
  assert.match(migration, /for update/);
  assert.match(migration, /v_current\.revision <> p_expected_revision/);
  assert.match(migration, /homepage_layout_events/);
  assert.match(migration, /value in \('legal-case','academy'\)/);
  assert.match(migration, /grant execute on function public\.lc_admin_homepage_layout_save\(jsonb, integer\) to authenticated/);
  assert.doesNotMatch(migration, /email|iin|иин/i);
  assert.match(rollback, /drop view if exists public\.site_home_layout/);
  assert.match(rollback, /Preserve lc_admin\.homepage_layouts, lc_admin\.homepage_layout_events/);
  assert.doesNotMatch(rollback, /drop table|truncate|delete from/i);
});

test('public homepage fetch is read-only, bounded, and sends no user session', () => {
  const control = read('home-layout-controls.mjs');
  const pages = read('index.html') + read('en.html');
  const shell = read('sw.js');
  assert.match(control, /\/rest\/v1\/site_home_layout/);
  assert.match(control, /credentials:\s*'omit'/);
  assert.match(control, /cache:\s*'no-store'/);
  assert.match(control, /AbortController/);
  assert.doesNotMatch(control, /method:\s*'POST'|Authorization|iin|email/i);
  assert.match(pages, /cloud-config\.js/);
  assert.match(pages, /home-layout-controls\.mjs\?v=12/);
  assert.match(shell, /legal-case-learning-shell-v162/);
  assert.match(shell, /home-layout-controls\.mjs\?v=12/);
});

test('protected homepage editor checks its module and uses optimistic-save RPCs', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const start = script.indexOf('function renderAdminHomepageLayout');
  const end = script.indexOf('let featureInventoryBackFocus', start);
  assert.ok(start >= 0 && end > start);
  const flow = script.slice(start, end);
  assert.match(html, /id="homeLayoutAdminRows"/);
  assert.match(html, /admin\.css\?[^\"]*homepage-control=2/);
  assert.match(html, /admin\.js\?[^\"]*homepage-layout=2/);
  assert.match(html, /id="homeLayoutAdminSave"[^>]*disabled/);
  assert.match(flow, /client\.rpc\('lc_admin_homepage_layout_get'/);
  assert.match(flow, /client\.rpc\('lc_admin_homepage_layout_save'/);
  assert.match(flow, /HOME_DASHBOARD_IDS/);
  assert.match(flow, /HOME_MODULE_IDS/);
  assert.match(flow, /moveHomeBlock\(adminHomeLayout\.order/);
  assert.match(flow, /p_expected_revision:\s*adminHomeRevision/);
  assert.match(flow, /HOME_BLOCK_LABELS\[id\]\?\.\[lang\]/);
  assert.match(flow, /id === 'legal-case' \|\| id === 'academy'/);
  assert.match(flow, /aria-label/);
  assert.doesNotMatch(flow, /\.from\(['"]homepage_layouts['"]\)/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ homeLayoutAdminTitle:`));
});

test('staging integration exercise rolls back all synthetic accounts and homepage changes', () => {
  const exercise = read('docs/sql/test-admin-homepage-layout-staging.sql');
  assert.match(exercise, /LEGAL CASE STAGING only/i);
  assert.match(exercise, /Never run against PRODUCTION/i);
  assert.match(exercise, /begin;[\s\S]*public\.lc_admin_homepage_layout_save/);
  assert.match(exercise, /unauthorized user was allowed/i);
  assert.match(exercise, /required case-library block was hidden/i);
  assert.match(exercise, /stale homepage revision was accepted/i);
  assert.match(exercise, /rollback;[\s\S]*homepage_layout_control_passed_rolled_back/i);
});
