import assert from 'node:assert/strict';
import test from 'node:test';
import {nextLearningRevision, saveLearningPosition} from '../lib/learning-progress-core.mjs';

const userId = '11111111-1111-4111-8111-111111111111';
const key = {userId, module: 'academy', item: 'case-42', position: 4};

function clientWith({record = null, writeResult = {data: {updated_at: '2026-12-09T12:00:00.000001Z'}, error: null}} = {}) {
  const calls = [];
  return {
    calls,
    from(table) {
      const query = {table, filters: [], mode: 'read', body: null};
      const builder = {
        select(columns) { query.columns = columns; return builder; },
        eq(column, value) { query.filters.push([column, value]); return builder; },
        update(body) { query.mode = 'update'; query.body = body; calls.push(query); return builder; },
        insert(body) { query.mode = 'insert'; query.body = body; calls.push(query); return builder; },
        async maybeSingle() {
          if (query.mode === 'read') return {data: record, error: null};
          return writeResult;
        },
      };
      return builder;
    },
  };
}

test('revision timestamps advance beyond the previous value and retain PostgreSQL microseconds', () => {
  const previous = '2026-12-09T12:00:00.123456Z';
  const next = nextLearningRevision(previous, Date.parse('2026-12-09T12:00:00.123Z'), () => 0);
  assert.match(next, /^2026-12-09T12:00:00\.123458Z$/);
  assert.ok(next > previous);
  assert.match(nextLearningRevision(null, Date.parse('2026-12-09T12:00:00.123Z'), () => 0),
    /^2026-12-09T12:00:00\.123001Z$/);
  assert.throws(() => nextLearningRevision('invalid'), TypeError);
});

test('saving a different cloud position asks before using a conditional update', async () => {
  const record = {position: 2, updated_at: '2026-12-09T11:00:00.000100Z'};
  const client = clientWith({record});
  let asked = 0;
  const result = await saveLearningPosition(client, {
    ...key, confirmOverwrite: () => { asked += 1; return true; },
    now: Date.parse('2026-12-09T12:00:00.000Z'), random: () => 0,
  });
  assert.deepEqual(result, {status: 'saved'});
  assert.equal(asked, 1);
  assert.equal(client.calls.length, 1);
  assert.equal(client.calls[0].mode, 'update');
  assert.deepEqual(client.calls[0].filters.at(-1), ['updated_at', record.updated_at]);
  assert.equal(client.calls[0].body.position, key.position);
});

test('declining overwrite and saving an identical place do not issue writes', async () => {
  const record = {position: 2, updated_at: '2026-12-09T11:00:00.000100Z'};
  const declined = clientWith({record});
  assert.deepEqual(await saveLearningPosition(declined, {...key, confirmOverwrite: () => false}), {status: 'cancelled'});
  assert.equal(declined.calls.length, 0);

  const same = clientWith({record: {...record, position: key.position}});
  assert.deepEqual(await saveLearningPosition(same, {...key, confirmOverwrite: () => assert.fail('no overwrite prompt expected')}), {status: 'saved'});
  assert.equal(same.calls.length, 0);
});

test('first save uses insert and concurrent insert or stale update returns a conflict', async () => {
  const first = clientWith();
  assert.deepEqual(await saveLearningPosition(first, {...key, confirmOverwrite: () => false,
    now: Date.parse('2026-12-09T12:00:00.000Z'), random: () => 0}), {status: 'saved'});
  assert.equal(first.calls[0].mode, 'insert');
  assert.equal(first.calls[0].body.user_id, userId);

  const duplicate = clientWith({writeResult: {data: null, error: {code: '23505'}}});
  assert.deepEqual(await saveLearningPosition(duplicate, {...key, confirmOverwrite: () => true}), {status: 'conflict'});

  const stale = clientWith({record: {position: 2, updated_at: '2026-12-09T11:00:00.000100Z'},
    writeResult: {data: null, error: null}});
  assert.deepEqual(await saveLearningPosition(stale, {...key, confirmOverwrite: () => true}), {status: 'conflict'});
});
