import test from 'node:test';
import assert from 'node:assert/strict';
import {locale,createRegistry,gradeSingle} from './core.mjs';
test('locale allowlist',()=>{assert.equal(locale('en'),'en');assert.equal(locale('invalid'),'kk');});
test('modules disabled by default',()=>{assert.equal(createRegistry().length,12);assert.ok(createRegistry().every(x=>!x.enabled));});
test('registry ignores unknown modules',()=>{assert.deepEqual(createRegistry(['cases','unknown']).filter(x=>x.enabled).map(x=>x.id),['cases']);});
test('objective scoring',()=>{assert.equal(gradeSingle('a','a'),1);assert.equal(gradeSingle('b','a'),0);assert.throws(()=>gradeSingle(null,'a'));});
