import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { normalizeAnalyticsSnapshot } from '../admin-analytics-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

const fixture = () => ({
  asOf:'2026-12-04T17:00:00.000Z', privacyThreshold:5,
  registrations:{ confirmedTotal:20, new7Days:null, previous7Days:6, new30Days:8, previous30Days:5 },
  learning:{ accounts7Days:7, previousAccounts7Days:null, accounts30Days:12, previousAccounts30Days:5, caseAnswerRecords:45, examAttempts:10, averageExamScore:76.4 },
  ai:{ requestsToday:null },
  popularCases:[{ caseId:'lc-1', learners:9 }, { caseId:'lc-2', learners:4 }, { caseId:'lc-3', learners:6 }],
  notCollected:['Local activity']
});

test('analytics normalization keeps only threshold-safe aggregate fields', () => {
  const normalized = normalizeAnalyticsSnapshot({ ...fixture(), accountId:'private-id', email:'private@example.test', iin:'private' });
  assert.deepEqual(normalized.registrations, { confirmedTotal:20, new7Days:null, previous7Days:6, new30Days:8, previous30Days:5 });
  assert.equal(normalized.learning.previousAccounts7Days, null);
  assert.equal(normalized.learning.previousAccounts30Days, 5);
  assert.deepEqual(normalized.popularCases, [{ caseId:'lc-1', learners:9 }, { caseId:'lc-3', learners:6 }]);
  assert.equal(normalized.ai.requestsToday, null);
  assert.equal('email' in normalized, false);
  assert.equal('iin' in normalized, false);
  assert.equal('accountId' in normalized, false);
});

test('analytics comparison accepts only bounded period counts and preserves suppression', () => {
  const normalized = normalizeAnalyticsSnapshot({
    ...fixture(),
    registrations:{ ...fixture().registrations, previous7Days:-1, previous30Days:4.5 },
    learning:{ ...fixture().learning, previousAccounts7Days:4, previousAccounts30Days:'12' }
  });
  assert.equal(normalized.registrations.previous7Days, null);
  assert.equal(normalized.registrations.previous30Days, null);
  assert.equal(normalized.learning.previousAccounts7Days, null);
  assert.equal(normalized.learning.previousAccounts30Days, null);
});

test('analytics normalization rejects malformed metadata and never treats null score as zero', () => {
  assert.throws(() => normalizeAnalyticsSnapshot({ ...fixture(), privacyThreshold:1 }), /Invalid analytics metadata/);
  const snapshot = normalizeAnalyticsSnapshot({ ...fixture(), learning:{ ...fixture().learning, averageExamScore:null }, popularCases:[{ learners:8 }, { caseId:'bad id', learners:8 }, { caseId:'lc-4', learners:2 }] });
  assert.equal(snapshot.learning.averageExamScore, null);
  assert.deepEqual(snapshot.popularCases, []);
});

test('analytics SQL limits function exposure and suppresses cohorts below five', () => {
  const migration = read('supabase/migrations/20261204174000_admin_analytics_summary.sql');
  assert.match(migration, /Access is checked in the Edge Function through the existing AAL2\/session-checked module RPC/);
  assert.match(migration, /v_accounts >= 5/);
  assert.match(migration, /v_active_7 >= 5/);
  assert.match(migration, /count\(distinct p\.user_id\) >= 5/);
  assert.match(migration, /revoke all on function public\.lc_admin_analytics_summary\(\) from public, anon, authenticated/);
  assert.match(migration, /grant execute on function public\.lc_admin_analytics_summary\(\) to service_role/);
  assert.doesNotMatch(migration, /drop table|truncate|delete from auth\.|update\s+auth\./i);
});

test('analytics comparison uses adjacent fixed windows and has a non-destructive rollback', () => {
  const migration = read('supabase/migrations/20261208051852_admin_analytics_period_comparison.sql');
  const rollback = read('docs/sql/rollback-admin-analytics-period-comparison.sql');
  assert.match(migration, /created_at >= v_now - interval '7 days' and u\.created_at < v_now/);
  assert.match(migration, /created_at >= v_now - interval '14 days' and u\.created_at < v_now - interval '7 days'/);
  assert.match(migration, /created_at >= v_now - interval '30 days' and u\.created_at < v_now/);
  assert.match(migration, /created_at >= v_now - interval '60 days' and u\.created_at < v_now - interval '30 days'/);
  assert.match(migration, /'previous7Days', case when v_accounts_prev_7 >= 5/);
  assert.match(migration, /'previousAccounts30Days', case when v_active_prev_30 >= 5/);
  assert.match(migration, /revoke all on function public\.lc_admin_analytics_summary\(\) from public, anon, authenticated/);
  assert.match(migration, /grant execute on function public\.lc_admin_analytics_summary\(\) to service_role/);
  assert.doesNotMatch(migration, /insert into|update\s+\w+|delete from|truncate|drop table/i);
  assert.match(rollback, /create or replace function public\.lc_admin_analytics_summary\(\)/);
  assert.doesNotMatch(rollback, /previous7Days|previousAccounts30Days/i);
  assert.doesNotMatch(rollback, /drop table|truncate|delete from/i);
});

test('analytics Edge Function requires verified MFA and delegates only authorized aggregate retrieval', () => {
  const fn = read('supabase/functions/admin-analytics/index.ts');
  assert.match(fn, /withSupabase\(\{ auth: "user" \}/);
  assert.match(fn, /claims\?\.aal !== "aal2"/);
  assert.match(fn, /raw\.length > 1024/);
  assert.match(fn, /rpc\("lc_my_admin_modules"\)/);
  assert.match(fn, /module\.slug === "analytics-center"/);
  assert.match(fn, /rpc\("lc_admin_analytics_summary"\)/);
  assert.match(fn, /Cache-Control": "no-store"/);
  assert.doesNotMatch(fn, /auth\.admin|user_metadata|email|iin/i);
});

test('analytics panel is localized, permission-gated, and uses only the protected function', () => {
  const page = read('admin.html');
  const script = read('admin.js');
  const copy = read('admin-analytics-copy.js');
  assert.match(script, /activeModules\.some\(module => module\.slug === 'analytics-center'\)/);
  assert.match(script, /client\.functions\.invoke\('admin-analytics'/);
  assert.match(script, /normalizeAnalyticsSnapshot/);
  assert.doesNotMatch(script, /from\(['"](?:auth\.users|v1_case_progress|v1_academy_exam_result|daily_user_usage)/);
  assert.match(page, /id="analyticsPanel"[^>]*hidden/);
  assert.match(page, /role="status" aria-live="polite"/);
  for (const locale of ['kk','ru','en']) assert.match(copy, new RegExp(`${locale}: Object\.freeze`));
  for (const key of ['analyticsNew7Prev','analyticsNew30Prev','analyticsActive7Prev','analyticsActive30Prev']) {
    assert.match(script, new RegExp(key));
    for (const locale of ['kk','ru','en']) assert.match(copy, new RegExp(`${locale}: Object\\.freeze\\(\\{[^}]*${key}:`));
  }
  assert.match(page, /admin-analytics-copy\.js\?v=2/);
  assert.match(page, /analytics-periods=1/);
});
