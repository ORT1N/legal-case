import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('role access writes use dedicated localized UI controls and delegated handlers', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  assert.match(html, /id="roleAccessForm"/);
  assert.match(html, /id="roleAccessIdentityConfirmed" type="checkbox" required/);
  assert.match(html, /admin\.js\?v=admin-session-control-1/);
  assert.match(html, /id="accessCenterPanel"[^>]*hidden/);
  assert.match(script, /action\.dataset\.moduleAction = 'access-center'/);
  assert.match(script, /client\.rpc\('lc_my_admin_modules'\)[\s\S]*module\.slug === 'access-center'/);
  assert.match(script, /roleAccessAction'\)\.addEventListener\('change', updateRoleAccessActionFields\)/);
  assert.match(script, /roleAccessForm'\)\.addEventListener\('submit', submitRoleAccessRequest\)/);
  assert.match(script, /roleAccessRequestList'\)\.addEventListener\('click', handleRoleAccessAction\)/);
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ roleAccessTitle:`));
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{[^\\n]*roleAccessExpired:`));
  }
});

test('role access list uses text nodes and no account lookup or direct table writes', () => {
  const script = read('admin.js');
  const start = script.indexOf('function accessListItem');
  const end = script.indexOf('\n  let roleCatalogBackFocus', start);
  assert.ok(start >= 0 && end > start);
  const flow = script.slice(start, end);
  assert.match(flow, /client\.rpc\('lc_role_access_grants'\)/);
  assert.match(flow, /client\.rpc\('lc_role_access_submit'/);
  assert.match(flow, /function accessListItem[\s\S]*heading\.textContent = title/);
  assert.doesNotMatch(flow, /\.from\(|\.insert\(|\.update\(|\.delete\(|email|iin|иин/i);
});

test('server workflow requires AAL2, active sessions, independent OWNER review, and explicit UUID confirmation', () => {
  const sql = read('supabase/migrations/20261204121515_admin_access_approval_workflow.sql');
  assert.equal((sql.match(/auth\.jwt\(\)->>'aal' is distinct from 'aal2'/g) || []).length, 6);
  assert.equal((sql.match(/legal_case_private\.has_active_learner_session\(\)/g) || []).length, 6);
  assert.match(sql, /p_identity_confirmed_by_admin is distinct from true/);
  assert.match(sql, /p_target_account_id = actor_id/);
  assert.match(sql, /request_row\.requested_by = actor_id or request_row\.target_account_id = actor_id/);
  assert.match(sql, /pg_advisory_xact_lock\(704202612, 1\)/);
  assert.match(sql, /Cannot revoke the final owner access/);
  assert.match(sql, /revoke all on lc_admin\.access_requests, lc_admin\.access_events from public, anon, authenticated/);
  assert.match(sql, /grant execute on function public\.lc_role_access_decide\(uuid, boolean\) to authenticated/);
  assert.doesNotMatch(sql, /email|iin|иин/i);
});

test('ACCESS CENTER has its own server-side grant checks and preserves the last-OWNER guard', () => {
  const sql = read('supabase/migrations/20261204180025_access_center_authorization.sql');
  const rollback = read('supabase/rollback/20261204180025_access_center_authorization.rollback.sql');
  assert.equal((sql.match(/auth\.jwt\(\)->>'aal' is distinct from 'aal2'/g) || []).length, 6);
  assert.equal((sql.match(/legal_case_private\.has_active_learner_session\(\)/g) || []).length, 6);
  assert.match(sql, /module_slug = 'access-center'/);
  assert.match(sql, /module_slug = 'role-management' and g\.expires_at > now\(\)/);
  assert.match(sql, /request_row\.requested_by = actor_id or request_row\.target_account_id = actor_id/);
  assert.match(sql, /Cannot revoke the final owner access/);
  assert.doesNotMatch(sql, /email|iin|иин/i);
  assert.match(rollback, /module_slug = 'role-management'/);
  assert.doesNotMatch(rollback, /drop table|truncate|^delete from/m);
});

test('rollback disables only API functions and keeps request/audit data intact', () => {
  const rollback = read('supabase/rollback/20261204121515_admin_access_approval_workflow.rollback.sql');
  assert.match(rollback, /drop function if exists public\.lc_role_access_submit/);
  assert.doesNotMatch(rollback, /drop table|truncate|delete from/i);
  assert.match(rollback, /Keep lc_admin\.access_requests, lc_admin\.access_events/);
});
