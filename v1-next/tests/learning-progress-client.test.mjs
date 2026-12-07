import assert from 'node:assert/strict';
import test from 'node:test';
import {isVerifiedLearner, validLearningPosition} from '../lib/learning-progress-core.mjs';

const id = '11111111-1111-4111-8111-111111111111';
const user = {id, email: 'learner@example.test', email_confirmed_at: '2026-12-01T00:00:00Z', is_anonymous: false};

test('only the server-verified confirmed non-anonymous matching account enters cloud progress operations', () => {
  assert.equal(isVerifiedLearner(user, id), true);
  assert.equal(isVerifiedLearner({...user, id: '22222222-2222-4222-8222-222222222222'}, id), false);
  assert.equal(isVerifiedLearner({...user, email_confirmed_at: null}, id), false);
  assert.equal(isVerifiedLearner({...user, is_anonymous: true}, id), false);
  assert.equal(isVerifiedLearner({...user, email: ''}, id), false);
  assert.equal(isVerifiedLearner(user, 'not-an-id'), false);
});

test('learning position writes accept only bounded known modules and safe item identifiers', () => {
  assert.equal(validLearningPosition({module: 'academy', item: 'catalog-v1', position: 8, maximum: 12}), true);
  for (const input of [
    {module: 'admin', item: 'catalog-v1', position: 1, maximum: 10},
    {module: 'academy', item: '../other', position: 1, maximum: 10},
    {module: 'academy', item: 'case-1', position: -1, maximum: 10},
    {module: 'academy', item: 'case-1', position: 11, maximum: 10},
    {module: 'academy', item: 'case-1', position: 1.5, maximum: 10},
    {module: 'academy', item: 'case-1', position: 1, maximum: 100001},
  ]) assert.equal(validLearningPosition(input), false);
});
