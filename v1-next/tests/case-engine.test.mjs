import test from 'node:test';import assert from 'node:assert/strict';import {formats,modes,grade,completion} from '../lib/case-engine.mjs';
test('catalog',()=>{assert.equal(formats.length,12);assert.equal(modes.length,8);assert.ok([...formats,...modes].every(x=>x.length===3&&x.every(Boolean)))});test('objective grading',()=>{assert.equal(grade(['a','b'],['a','c']),50);assert.equal(grade(['a'],['a']),100);assert.equal(grade([],[]),null);assert.equal(grade([null],[null]),null);assert.equal(grade(['a'],[]),null)});test('progress bounds',()=>{assert.equal(completion(10,3),30);assert.equal(completion(0,0),null);assert.equal(completion(2,3),null)});
test('daily case changes at midnight in Kazakhstan', async () => {
  const {dailyCaseIndex} = await import('../lib/daily-case.mjs');
  const before = dailyCaseIndex(new Date('2026-12-01T18:59:59.999Z'), 4);
  const after = dailyCaseIndex(new Date('2026-12-01T19:00:00.000Z'), 4);
  assert.equal(after, (before + 1) % 4);
  assert.equal(dailyCaseIndex(new Date('2026-12-02T18:59:59.999Z'), 4), after);
  assert.equal(dailyCaseIndex(new Date('2026-12-05T19:00:00.000Z'), 4), after);
  assert.equal(dailyCaseIndex(new Date('2026-12-01T19:00:00.000Z'), 0), -1);
});
