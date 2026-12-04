import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeAdminUserMetrics } from '../admin-user-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('account metrics accept only one aggregate row and normalize bigint strings', () => {
  assert.deepEqual(normalizeAdminUserMetrics([{
    total_accounts:'3', confirmed_emails:'2', unconfirmed_emails:'1',
    active_restrictions:'0', registered_last_30_days:'1'
  }]), {
    total_accounts:3, confirmed_emails:2, unconfirmed_emails:1,
    active_restrictions:0, registered_last_30_days:1
  });
});

test('account metrics reject malformed values, extra identity fields, and inconsistent totals', () => {
  assert.throws(() => normalizeAdminUserMetrics([]), /Invalid account metrics response/);
  assert.throws(() => normalizeAdminUserMetrics([{ total_accounts:1 }]), /Invalid account metric/);
  assert.throws(() => normalizeAdminUserMetrics([{
    total_accounts:1, confirmed_emails:1, unconfirmed_emails:0,
    active_restrictions:0, registered_last_30_days:0, email:'private@example.test'
  }]), /Unexpected account data/);
  assert.throws(() => normalizeAdminUserMetrics([{
    total_accounts:2, confirmed_emails:1, unconfirmed_emails:0,
    active_restrictions:0, registered_last_30_days:0
  }]), /Inconsistent account metrics/);
});

test('USER MANAGEMENT is a localized, read-only aggregate tool with server-side OWNER checks', () => {
  const html = read('admin.html');
  const app = read('admin.js');
  const sql = read('supabase/migrations/20261204224500_admin_user_metrics.sql');
  assert.match(html, /id="userManagementPanel"/);
  assert.match(html, /admin\.js\?v=admin-user-management-1/);
  for (const key of ['kk','ru','en']) assert.match(app, new RegExp(`Object\\.assign\\(copy\\.${key}, \\{ userManagementTitle:`));
  assert.match(app, /client\.rpc\('lc_admin_user_metrics'\)/);
  assert.match(sql, /security definer[\s\S]*set search_path = ''/i);
  assert.match(sql, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(sql, /legal_case_private\.has_active_learner_session\(\)/);
  assert.match(sql, /g\.role_name = 'owner'[\s\S]*g\.module_slug = 'user-management'/);
  assert.match(sql, /revoke all on function public\.lc_admin_user_metrics\(\) from public, anon/i);
  assert.match(sql, /grant execute on function public\.lc_admin_user_metrics\(\) to authenticated/i);
  assert.doesNotMatch(sql, /email\s*,|phone|raw_user_meta_data|user_id\s*,/i);
});
