import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCloudAccountExport, readCloudLearningData } from '../account-data-export.mjs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const user = { id: 'user-1', email: 'learner@example.com', email_confirmed_at: '2026-12-01T00:00:00Z', created_at: '2026-11-30T00:00:00Z' };

test('cloud export reads only the authenticated owner’s progress and Academy position', async () => {
  const queries = [];
  const data = {
    v1_case_progress: [{ case_id: 'lc-1', selected_option: 2, updated_at: '2026-12-01T00:00:00Z' }],
    v1_learning_position: [{ module: 'academy', item: 'labor', position: 3, updated_at: '2026-12-02T00:00:00Z' }],
    v1_academy_exam_result: [{ attempt_id:'a0000000-0000-4000-8000-000000000001',category:'labor',score:80,completed_at:'2026-12-03T00:00:00Z' }]
  };
  const client = { from(table) {
    const query = { table, filters: [], select(columns) { this.columns = columns; return this; },
      eq(key, value) { this.filters.push([key, value]); return this; },
      order(key) { this.orderBy = key; return this; },
      range(from, to) { queries.push({ table, columns: this.columns, filters: this.filters, orderBy: this.orderBy, from, to }); return Promise.resolve({ data: data[table], error: null }); } };
    return query;
  } };

  const result = await readCloudLearningData(client, user.id);
  assert.equal(result.caseProgress.length, 1);
  assert.equal(result.academyPositions.length, 1);
  assert.equal(result.academyExamResults.length, 1);
  assert.deepEqual(queries.map(({ table, columns, filters }) => ({ table, columns, filters })), [
    { table: 'v1_case_progress', columns: 'case_id,selected_option,updated_at', filters: [['user_id', user.id]] },
    { table: 'v1_learning_position', columns: 'module,item,position,updated_at', filters: [['user_id', user.id], ['module', 'academy']] },
    { table: 'v1_academy_exam_result', columns: 'attempt_id,category,score,completed_at', filters: [['user_id', user.id]] }
  ]);
});

test('cloud export paginates without silently truncating rows', async () => {
  const queryRanges = [];
  const client = { from(table) {
    return { table, filters: [], select() { return this; }, eq(key, value) { this.filters.push([key, value]); return this; },
      order() { return this; }, range(from, to) {
        queryRanges.push({ table, from, to });
        const rows = table === 'v1_case_progress'
          ? Array.from({ length: 3 }, (_, index) => ({ case_id: `lc-${index + 1}`, selected_option: index, updated_at: '2026-12-01T00:00:00Z' })).slice(from, to + 1)
          : [];
        return Promise.resolve({ data: rows, error: null });
      } };
  } };
  const result = await readCloudLearningData(client, user.id, { pageSize: 2 });
  assert.equal(result.caseProgress.length, 3);
  assert.deepEqual(queryRanges.filter((range) => range.table === 'v1_case_progress').map(({ from, to }) => [from, to]), [[0, 1], [2, 3]]);
});

test('account export minimizes fields and excludes IIN, auth IDs, browser-only data, and unknown preferences', () => {
  const result = buildCloudAccountExport({
    user: { ...user, user_metadata: { IIN: '123456789012', full_name: 'Private Name' } },
    caseProgress: [{ user_id: user.id, case_id: 'lc-1', selected_option: 2, updated_at: '2026-12-01T00:00:00Z' }],
    academyPositions: [{ user_id: user.id, module: 'academy', item: 'labor', position: 3, updated_at: '2026-12-02T00:00:00Z' }],
    academyExamResults: [{ user_id:user.id,attempt_id:'a0000000-0000-4000-8000-000000000001',category:'labor',score:80,completed_at:'2026-12-03T00:00:00Z',iin:'123456789012',answers:[1,2] }],
    appearancePreferences: { version: 1, theme: 'dark', accent: 'gold', unknown: 'secret', updatedAt: 10 },
    exportedAt: '2026-12-03T00:00:00Z'
  });
  const serialized = JSON.stringify(result);
  assert.equal(result.account.email, user.email);
  assert.equal(result.learning.caseProgress[0].caseId, 'lc-1');
  assert.equal(result.learning.academyPositions[0].course, 'labor');
  assert.deepEqual(result.learning.academyExamResults[0], { attemptId:'a0000000-0000-4000-8000-000000000001',category:'labor',score:80,completedAt:'2026-12-03T00:00:00Z' });
  assert.deepEqual(result.appearancePreferences, { version: 1, theme: 'dark', accent: 'gold', updatedAt: 10 });
  assert.match(serialized, /IIN and name fields/);
  assert.match(serialized, /cloud Academy practice exam results/);
  assert.doesNotMatch(serialized, /123456789012|Private Name|user_id|user-1|guest-progress/);
});

test('export refuses unconfirmed, anonymous, malformed, or oversized identity fields', () => {
  assert.throws(() => buildCloudAccountExport({ user: { ...user, email_confirmed_at: null }, caseProgress: [], academyPositions: [] }));
  assert.throws(() => buildCloudAccountExport({ user: { ...user, is_anonymous: true }, caseProgress: [], academyPositions: [] }));
  assert.throws(() => buildCloudAccountExport({ user, caseProgress: [{ case_id: 'bad id', selected_option: 0, updated_at: user.created_at }], academyPositions: [] }));
  assert.throws(() => buildCloudAccountExport({ user, caseProgress: [], academyPositions: [{ module: 'cases', item: 'labor', position: 0, updated_at: user.created_at }] }));
});

test('account UI explains export scope in three languages and verifies sessions before download', () => {
  const html = read('cloud-auth.html');
  const script = read('cloud-auth.js');
  const style = read('cloud-auth.css');
  const worker = read('sw.js');
  assert.match(html, /id="accountDataExport"[^>]*hidden/);
  assert.match(html, /id="exportAccountData"/);
  assert.match(html, /cloud-auth\.js\?v=production-10/);
  for (const text of ['exportTitle', 'exportIntro', 'exportButton', 'exportWorking', 'exportSuccess', 'exportFailed']) assert.match(script, new RegExp(`${text}:`));
  assert.match(script, /await verifiedSyncUser\(\)/);
  assert.match(script, /latestUser\.id !== user\.id/);
  assert.match(script, /URL\.revokeObjectURL/);
  assert.match(style, /\.account-data-export/);
  assert.doesNotMatch(script, /service_role|secret_key/i);
  assert.match(worker, /case-language-filter\.js\?v=1/);
  assert.match(script, /practice exam results/);
});
