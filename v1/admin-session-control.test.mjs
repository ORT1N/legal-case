import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [html, js, edge, migration, rollback] = await Promise.all([
  readFile(new URL('../admin.html', import.meta.url), 'utf8'),
  readFile(new URL('../admin.js', import.meta.url), 'utf8'),
  readFile(new URL('../supabase/functions/session-control/index.ts', import.meta.url), 'utf8'),
  readFile(new URL('../supabase/migrations/20261205121500_admin_self_session_control.sql', import.meta.url), 'utf8'),
  readFile(new URL('../supabase/rollback/20261205121500_admin_self_session_control.rollback.sql', import.meta.url), 'utf8')
]);

test('SESSION CONTROL is an explicit, localized self-session action', () => {
  assert.match(js, /module\.slug === 'session-control'/);
  assert.match(js, /sessionControlConfirm/);
  assert.match(js, /functions\.invoke\('session-control'/);
  assert.match(html, /id="sessionControlPanel"/);
  assert.match(js, /sessionControlScope/);
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(js, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ sessionControlTitle:`));
  }
});

test('session-control edge function keeps the current session and verifies server access', () => {
  assert.match(edge, /withSupabase\(\{ auth: "user" \}/);
  assert.match(edge, /claims\?\.aal !== "aal2"/);
  assert.match(edge, /module\.slug === "session-control"/);
  assert.match(edge, /lc_admin_session_control_audit/);
  assert.match(edge, /auth\.admin\.signOut\(jwt, "others"\)/);
  assert.doesNotMatch(edge, /user-management|accountId|service_role/i);
});

test('migration adds only an append-only audit event capability and safe rollback', () => {
  assert.match(migration, /has_active_learner_session/);
  assert.match(migration, /auth\.jwt\(\)->>'aal'.*aal2/s);
  assert.match(migration, /m\.slug = 'session-control'/);
  assert.match(migration, /resource_key, locale, revision\).*values \(v_actor, 'session\.others_revoke_requested', 'self'/s);
  assert.match(migration, /revoke all .* from public, anon/s);
  assert.match(rollback, /drop function if exists public\.lc_admin_session_control_audit/);
  assert.doesNotMatch(rollback, /delete from|truncate|drop table/i);
});
