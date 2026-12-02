import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
function syncApi() {
  const window = {};
  vm.runInNewContext(read('case-progress-sync.js'), { window });
  return window.LEGAL_CASE_PROGRESS_SYNC;
}

test('local answers are reduced to case id and an integer answer index', () => {
  const { rows, skipped } = syncApi().toRows({ 'lc-1': 0, 'case_2': 19, 'bad id': 1, 'lc-3': -1, 'lc-4': 20, 'lc-5': 1.5, 'lc-6': '2' });
  assert.deepEqual(JSON.parse(JSON.stringify(rows)), [
    { case_id: 'lc-1', selected_option: 0 },
    { case_id: 'case_2', selected_option: 19 }
  ]);
  assert.equal(skipped, 5);
  assert.deepEqual(Object.keys(rows[0]).sort(), ['case_id', 'selected_option']);
});

test('comparison reports matching, conflicting and one-sided answers', () => {
  const api = syncApi();
  const plan = api.plan(
    [{ case_id: 'lc-1', selected_option: 0 }, { case_id: 'lc-2', selected_option: 1 }, { case_id: 'lc-3', selected_option: 2 }],
    [{ case_id: 'lc-1', selected_option: 0 }, { case_id: 'lc-2', selected_option: 3 }, { case_id: 'lc-4', selected_option: 0 }]
  );
  assert.deepEqual(JSON.parse(JSON.stringify(plan.matching)), ['lc-1']);
  assert.deepEqual(JSON.parse(JSON.stringify(plan.conflicts)), [{ case_id: 'lc-2', selected_option: 1 }]);
  assert.deepEqual(JSON.parse(JSON.stringify(plan.localOnly)), [{ case_id: 'lc-3', selected_option: 2 }]);
  assert.deepEqual(JSON.parse(JSON.stringify(plan.cloudOnly)), [{ case_id: 'lc-4', selected_option: 0 }]);
});

test('local restore adds missing answers and preserves existing answers including zero', () => {
  const result = syncApi().mergeLocal(
    { 'lc-1': 0, 'lc-2': 2 },
    [{ case_id: 'lc-1', selected_option: 1 }, { case_id: 'lc-2', selected_option: 2 }, { case_id: 'lc-3', selected_option: 0 }]
  );
  assert.equal(result.progress['lc-1'], 0);
  assert.equal(result.progress['lc-2'], 2);
  assert.equal(result.progress['lc-3'], 0);
  assert.equal(result.restored, 1);
  assert.equal(result.conflicts, 1);
});

test('cloud transfer requires deliberate consent and sends only answer fields plus account ownership', () => {
  const page = read('cloud-auth.html');
  const script = read('cloud-auth.js');
  const payload = script.match(/const payload = rows\.slice\([\s\S]*?map\(\(row\) => \(\{([\s\S]*?)\}\)\);/)?.[1];
  assert.match(page, /id="syncConsent" type="checkbox"/);
  assert.match(page, /id="syncAnalyze"/);
  assert.match(page, /id="syncUpload"/);
  assert.match(page, /id="syncReplace"/);
  assert.match(page, /id="syncRestore"/);
  assert.match(script, /if \(!el\('syncConsent'\)\.checked\)/);
  assert.match(script, /el\('syncSource'\)\.onchange = \(\) => \{\s*el\('syncConsent'\)\.checked = false/s);
  assert.match(script, /window\.confirm\(copy\[lang\]\.confirmReplace\)/);
  assert.ok(payload, 'a small, explicit transfer payload must exist');
  for (const field of ['user_id', 'case_id', 'selected_option', 'updated_at']) assert.ok(payload.includes(field));
  assert.doesNotMatch(payload, /iin|fio|email|password|phone|org/i);
  assert.match(page, /case-progress-sync\.js\?v=1/);
});

test('case progress schema is owner-scoped and rollback retains learner data', () => {
  const migration = read('supabase/migrations/20261202144220_v1_case_progress.sql');
  const indexCleanup = read('supabase/migrations/20261202145647_v1_case_progress_drop_unused_index.sql');
  const rollback = read('docs/sql/rollback-v1-case-progress.sql');
  assert.match(migration, /primary key \(user_id, case_id\)/);
  assert.match(migration, /create table if not exists public\.v1_case_progress/i);
  assert.match(migration, /enable row level security/i);
  assert.match(migration, /revoke all on public\.v1_case_progress from public, anon, authenticated/i);
  assert.match(migration, /grant select, insert, update on public\.v1_case_progress to authenticated/i);
  assert.equal((migration.match(/legal_case_private\.has_active_learner_session\(\)/g) || []).length, 4);
  assert.match(migration, /selected_option between 0 and 19/i);
  assert.doesNotMatch(migration, /grant delete|create policy .*delete/i);
  assert.match(indexCleanup, /drop index if exists public\.v1_case_progress_updated_at_idx/i);
  assert.match(rollback, /revoke all on public\.v1_case_progress/);
  assert.doesNotMatch(rollback, /drop table|truncate/i);
});
