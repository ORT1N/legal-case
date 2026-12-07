import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('feature control reads server state and exposes guarded module actions in all locales', () => {
  const html = read('admin.html');
  const js = read('admin.js');
  const sql = read('supabase/migrations/20261207085605_admin_feature_control.sql');
  const rollback = read('supabase/rollback/20261207085605_admin_feature_control.rollback.sql');
  assert.match(html, /id="featureInventoryPanel"/);
  assert.match(html, /data-copy="featureInventoryIntro"/);
  assert.match(js, /async function openFeatureInventory/);
  assert.match(js, /client\.rpc\('lc_admin_feature_module_states'\)/);
  assert.match(js, /client\.rpc\('lc_admin_feature_module_events'/);
  assert.match(js, /client\.rpc\('lc_admin_set_feature_module'/);
  assert.match(js, /window\.confirm\(t\('featureInventoryConfirmDisable'\)\)/);
  assert.match(js, /module\.is_enabled === true/);
  assert.match(js, /featureInventoryArchivedGrants/);
  assert.match(js, /featureInventoryConnectedValue/);
  assert.match(js, /featureInventoryPendingValue/);
  assert.match(html, /id="featureInventoryEventRows"/);
  assert.match(html, /feature-control=1/);
  assert.match(sql, /add column is_enabled boolean not null default true/);
  assert.match(sql, /lc_admin\.module_grant_snapshots/);
  assert.match(sql, /for share/);
  assert.match(sql, /p_module_slug in \('admin-dashboard', 'feature-control'\)/);
  assert.match(sql, /legal_case_private\.can_manage_module_availability\(\)/);
  assert.match(sql, /select auth\.uid\(\) is not null/);
  assert.match(sql, /auth\.jwt\(\)->>'aal' = 'aal2'/);
  assert.match(sql, /has_active_learner_session\(\)/);
  assert.match(sql, /u\.banned_until is null or u\.banned_until <= now\(\)/);
  assert.match(sql, /g\.role_name = 'owner'/);
  assert.match(sql, /g\.module_slug = 'feature-control'/);
  assert.match(sql, /g\.expires_at > now\(\)/);
  assert.match(sql, /revoke all on function legal_case_private\.can_manage_module_availability\(\) from public, anon, authenticated/);
  assert.match(sql, /create trigger admin_grant_requires_enabled_module/);
  assert.match(sql, /where m\.is_enabled/);
  assert.match(rollback, /module_availability_events/);
  assert.match(rollback, /update lc_admin\.modules set is_enabled = true/);
  for (const language of ['kk', 'ru', 'en']) {
    assert.ok(js.includes('Object.assign(copy.' + language + ', { featureInventoryTitle:'));
    assert.ok(js.includes('Object.assign(copy.' + language + ', { featureInventoryTitle:') && js.slice(js.indexOf('Object.assign(copy.' + language + ', { featureInventoryTitle:')).split('\\n')[0].includes('featureInventoryTurnOn:'));
  }
  const start = js.indexOf('async function loadFeatureInventory');
  const end = js.indexOf('async function loadHomeReview', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(js.slice(start, end), /\.from\(|\.insert\(|\.update\(|\.delete\(/);
});
