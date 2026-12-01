import test from 'node:test';import assert from 'node:assert/strict';import {normalizeGoal} from '../lib/demo-goals.mjs';
test('goal validation',()=>{assert.equal(normalizeGoal('  Study law  '),'Study law');assert.equal(normalizeGoal(' '),null);assert.equal(normalizeGoal('x'.repeat(121)),null);assert.equal(normalizeGoal(null),null)});
