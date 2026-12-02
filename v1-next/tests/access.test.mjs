import test from 'node:test';import assert from 'node:assert/strict';import {authorize} from '../lib/access.ts';import {DemoSessions} from '../lib/demo-session.ts';
test('guest denied private',()=>assert.equal(authorize(null,'read-own','a'),false));
test('owner isolation',()=>{const p={id:'a',role:'learner',mfa:false};assert.equal(authorize(p,'read-own','a'),true);assert.equal(authorize(p,'read-own','b'),false);assert.equal(authorize(p,'administer'),false)});
test('admin requires MFA',()=>{assert.equal(authorize({id:'a',role:'super-admin',mfa:false},'administer'),false);assert.equal(authorize({id:'a',role:'super-admin',mfa:true},'administer'),true)});
test('session expiry and revocation',()=>{const s=new DemoSessions(),a=s.issue(0),b=s.issue(0);assert.notEqual(s.read(a,1).id,s.read(b,1).id);s.revoke(a);assert.equal(s.read(a,1),null);assert.equal(s.read(b,900000),null)});
