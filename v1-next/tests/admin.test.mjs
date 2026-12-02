import test from 'node:test';import assert from 'node:assert/strict';import {roles,permits} from '../lib/admin-policy.ts';
test('12 roles and default deny',()=>{assert.equal(roles.length,12);assert.equal(permits('constructor',true,'roles.manage'),false);assert.equal(permits('owner',true,'unknown'),false)});
test('least privilege and MFA',()=>{assert.equal(permits('content-admin',true,'translation.edit'),true);assert.equal(permits('content-admin',true,'roles.manage'),false);assert.equal(permits('owner',false,'roles.manage'),false);assert.equal(permits('auditor',true,'audit.read'),true)});
