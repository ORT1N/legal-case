import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeAccountId, normalizeAdminAccount } from '../admin-user-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('admin account lookup accepts only an exact UUID and normalizes case', () => {
  assert.equal(normalizeAccountId(' AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA '), 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa');
  assert.equal(normalizeAccountId('123456789012'), null);
  assert.equal(normalizeAccountId('not-an-id'), null);
  assert.equal(normalizeAccountId(null), null);
});

test('admin account lookup projects only approved fields and rejects identity extras', () => {
  assert.deepEqual(normalizeAdminAccount({
    id:'AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA',
    created_at:'2026-12-01T12:00:00.000Z',
    email_confirmed:true,
    restricted:false
  }), {
    id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    createdAt:'2026-12-01T12:00:00.000Z',
    emailConfirmed:true,
    restricted:false
  });
  assert.throws(() => normalizeAdminAccount({
    id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', created_at:'2026-12-01T12:00:00Z',
    email_confirmed:true, restricted:false, email:'private@example.test'
  }), /Unexpected account fields/);
  assert.throws(() => normalizeAdminAccount({ id:'bad', created_at:'invalid', email_confirmed:1, restricted:false }), /Invalid account fields/);
});

test('USER MANAGEMENT lookup is localized and calls only the protected Edge Function', () => {
  const html = read('admin.html');
  const app = read('admin.js');
  assert.match(html, /admin\.js\?v=admin-session-control-1/);
  assert.match(html, /id="userLookupForm"/);
  assert.match(html, /maxlength="36"/);
  assert.match(app, /client\.functions\.invoke\('user-management'/);
  assert.doesNotMatch(app, /lc_admin_user_metrics/);
  for (const locale of ['kk','ru','en']) assert.match(app, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ userManagementTitle:`));
});

test('account lookup Edge Function requires a live OWNER session and returns no email or user metadata', () => {
  const fn = read('supabase/functions/user-management/index.ts');
  assert.match(fn, /withSupabase\(\{ auth: "user" \}/);
  assert.match(fn, /claims\?\.aal !== "aal2"/);
  assert.match(fn, /rpc\("lc_my_admin_modules"\)/);
  assert.match(fn, /rpc\("lc_role_access_grants"\)/);
  assert.match(fn, /grant\.role_name === "owner"/);
  assert.match(fn, /grant\.module_slug === "user-management"/);
  assert.match(fn, /auth\.admin\.getUserById\(accountId\)/);
  assert.match(fn, /Cache-Control": "no-store"/);
  assert.match(fn, /email_confirmed: Boolean\(user\.email_confirmed_at\)/);
  assert.match(fn, /restricted: Number\.isFinite\(bannedUntil\)/);
  assert.doesNotMatch(fn, /user\.email[\s,}:]|user\.phone|raw_user_meta_data|user_metadata/);
});

test('retiring the public aggregate RPC changes no tables or records', () => {
  const migration = read('supabase/migrations/20261204231200_admin_user_metrics_edge_function.sql');
  assert.match(migration, /drop function public\.lc_admin_user_metrics\(\)/i);
  assert.doesNotMatch(migration, /drop table|truncate|delete from|update\s+auth\./i);
});
