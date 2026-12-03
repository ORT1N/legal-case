import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');
const migration = readFileSync(new URL('../supabase/migrations/20261203041734_admin_audit_center.sql', import.meta.url), 'utf8');
const rollback = readFileSync(new URL('../docs/sql/rollback-admin-audit-center.sql', import.meta.url), 'utf8');

test('audit log stores metadata only and is inaccessible through direct table grants', () => {
  assert.match(migration, /create table if not exists lc_admin\.audit_events/);
  assert.match(migration, /enable row level security/);
  assert.match(migration, /revoke all on lc_admin\.audit_events from public, anon, authenticated/);
  assert.match(migration, /revoke all on sequence lc_admin\.audit_events_id_seq from public, anon, authenticated/);
  assert.match(migration, /after insert on lc_admin\.translation_revisions/);
  assert.match(migration, /new\.author, 'translation\.draft_saved', new\.resource_key, new\.locale, new\.revision/);
  assert.doesNotMatch(migration, /new\.body|translation_revisions\.body/i);
});

test('audit history RPC checks MFA, active session, ban state, module grant and bounds pagination', () => {
  assert.match(migration, /security definer\s+set search_path = ''/i);
  assert.match(migration, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/i);
  assert.match(migration, /has_active_learner_session\(\)/);
  assert.match(migration, /u\.banned_until/);
  assert.match(migration, /m\.slug = 'audit-center'/);
  assert.match(migration, /p_before_id !~ '\^\[1-9\]\[0-9\]\{0,18\}\$'/);
  assert.match(migration, /greatest\(1, least\(coalesce\(p_limit, 50\), 100\)\)/);
  assert.match(migration, /e\.id::text/);
  assert.match(migration, /order by e\.id desc/);
  assert.match(migration, /revoke all on function public\.lc_admin_audit_history\(integer, text\) from public, anon/);
  assert.match(migration, /grant execute on function public\.lc_admin_audit_history\(integer, text\) to authenticated/);
});

test('audit UI is only attached to the granted module and safely renders localized rows', () => {
  assert.match(html, /id="auditPanel"[^>]*hidden/);
  for (const id of ['auditRows', 'auditStatus', 'auditRefresh', 'auditOlder', 'closeAudit']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(js, /module\.slug === 'audit-center'/);
  assert.match(js, /rpc\('lc_admin_audit_history'/);
  assert.match(js, /cell\.textContent = value/);
  assert.match(js, /auditActor:'[^']+'/);
  assert.match(js, /auditActor:'Account ID'/);
  assert.match(css, /\.audit-table-scroll\s*\{[^}]*overflow:\s*auto/s);
  assert.match(html, /admin\.js\?v=admin-navigation-review-1/);
  assert.match(html, /admin\.css\?v=admin-navigation-review-1/);
});

test('rollback disables new audit writes/API but preserves captured history', () => {
  assert.match(rollback, /drop trigger if exists translation_revision_audit_insert/);
  assert.match(rollback, /drop function if exists public\.lc_admin_audit_history/);
  assert.match(rollback, /audit_events remains RLS-enabled/);
  assert.doesNotMatch(rollback, /drop table|delete from|truncate/i);
});
