import test from 'node:test';import assert from 'node:assert/strict';import {disciplines,levels,published,score,progress} from '../lib/academy.mjs';
test('catalog translations',()=>{assert.equal(disciplines.length,26);assert.equal(levels.length,4);assert.equal(new Set(disciplines.map(x=>x[1])).size,26);assert.ok([...disciplines,...levels].every(x=>x.length===3&&x.every(Boolean)))});
test('unreviewed lessons excluded',()=>assert.deepEqual(published([{reviewed:false,source:'https://adilet.zan.kz/'}]),[]));
test('grading and progress',()=>{assert.equal(score([1,2],[1,3]),50);assert.equal(score([],[]),null);assert.equal(progress(10,3),30);assert.equal(progress(0,0),null);assert.equal(progress(2,3),null)});
