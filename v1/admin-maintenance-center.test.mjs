import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Maintenance Center has a localized, explicitly non-disruptive planned-work workflow', () => {
  const html = read('admin.html');
  const js = read('admin.js');
  assert.match(js, /module\.slug === 'maintenance-center'/);
  assert.match(js, /openNotificationCenter\(action, 'maintenance'\)/);
  assert.match(js, /notificationMode === 'maintenance' \? 'lc_admin_maintenance_notice_list'/);
  assert.match(js, /notificationMode === 'maintenance' \? 'lc_admin_maintenance_notice_save'/);
  assert.match(js, /maintenancePublishConfirm/);
  assert.match(js, /setNotificationMode\(notificationMode\)/);
  assert.equal([...js.matchAll(/maintenanceOpen:/g)].length, 3);
  assert.match(js, /does not take the site offline or change service availability/);
  assert.match(html, /admin\.js\?v=admin-academy-source-v3/);
});

test('planned notices are isolated from ordinary site notices and protected server-side', () => {
  const sql = read('supabase/migrations/20261205103100_admin_maintenance_notice_center.sql');
  assert.match(sql, /add column kind text not null default 'site'/);
  assert.match(sql, /m\.slug = 'maintenance-center'/);
  assert.match(sql, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(sql, /has_active_learner_session\(\)/);
  assert.match(sql, /u\.banned_until/);
  assert.match(sql, /where n\.kind = 'maintenance'/);
  assert.match(sql, /where n\.id=p_id and n\.kind='maintenance'/);
  assert.match(sql, /values\(v_id,'maintenance'/);
  assert.match(sql, /maintenance\.published/);
  assert.match(sql, /maintenance\.archived/);
  assert.match(sql, /revoke all on function public\.lc_admin_maintenance_notice_save/);
  assert.match(sql, /grant execute on function public\.lc_admin_maintenance_notice_save.*to authenticated/s);
  assert.doesNotMatch(sql, /drop table|truncate|delete from|service_role|iin|email|phone/i);
  const rollback = read('supabase/rollback/20261205103100_admin_maintenance_notice_center.rollback.sql');
  assert.match(rollback, /drop function if exists public\.lc_admin_maintenance_notice_save/);
  assert.doesNotMatch(rollback, /drop column|delete from|truncate|drop table/i);
});
