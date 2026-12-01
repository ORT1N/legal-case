import test from 'node:test';import assert from 'node:assert/strict';import {authorize} from '../lib/access.ts';
test('unified permissions',()=>{assert.equal(authorize({id:'x',role:'editor',mfa:true},'content.edit'),true);assert.equal(authorize({id:'x',role:'editor',mfa:true},'roles.manage'),false);assert.equal(authorize({id:'x',role:'editor',mfa:false},'content.edit'),false);});
