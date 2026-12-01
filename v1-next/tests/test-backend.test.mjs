import test from 'node:test';
import assert from 'node:assert/strict';
import {config,progressInput,handle} from '../lib/test-backend.mjs';
const env={LEGAL_TEST_BACKEND:'enabled',LEGAL_TEST_PROJECT_REF:'rtnhwidbopocjpaxtnrb',LEGAL_TEST_PUBLISHABLE_KEY:'sb_publishable_test'};
test('disabled and production deny',()=>{assert.equal(config({}),null);assert.equal(config({...env,LEGAL_TEST_PROJECT_REF:'vcnawbobdwnjltwuonmq'}),null);assert.equal(config({...env,LEGAL_TEST_PUBLISHABLE_KEY:'service_role'}),null);assert.ok(config(env))});
test('position only',()=>{assert.equal(progressInput({module:'academy',item:'a',position:0,user_id:'other'}),null);assert.equal(progressInput({module:'academy',item:'a',position:-1}),null);assert.equal(progressInput({module:'academy',item:'a',position:1.5}),null);assert.deepEqual(progressInput({module:'academy',item:'a',position:0}),{module:'academy',item:'a',position:0})});
test('server checks identity before storage',async()=>{const id='11111111-1111-4111-8111-111111111111';let calls=[];const transport=async(url,options)=>{calls.push([url,options]);return url.endsWith('/user')?new Response(JSON.stringify({id,is_anonymous:false,email_confirmed_at:'now'})):new Response(null,{status:201})};const req=new Request('https://example.test/api/progress',{method:'POST',headers:{authorization:'Bearer '+ 'a'.repeat(30)},body:JSON.stringify({module:'academy',item:'a',position:2})});assert.equal((await handle(req,env,transport)).status,200);assert.equal(calls.length,2);assert.equal(JSON.parse(calls[1][1].body).user_id,id);assert.equal((await handle(new Request('https://example.test'),env,transport)).status,401);assert.equal(calls.length,2)});

test('item lookup preserves ownership and rejects ambiguous filters', async () => {
  const id = '11111111-1111-4111-8111-111111111111';
  const token = 'Bearer ' + 'a'.repeat(30);
  const path = 'https://example.test/api/progress';
  const request = query => new Request(path + query, {headers: {Authorization: token}});
  const calls = [];
  const transport = async (url, options) => {
    if (url.endsWith('/auth/v1/user')) {
      return Response.json({id, is_anonymous: false, email_confirmed_at: 'now'});
    }
    calls.push([new URL(url).searchParams, options]);
    return Response.json([{module: 'study', item: 'path', position: 0}]);
  };
  const response = await handle(request('?module=study&item=path'), env, transport);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
  assert.deepEqual(await response.json(), [{module: 'study', item: 'path', position: 0}]);
  const [[params, options]] = calls;
  assert.equal(params.get('user_id'), 'eq.' + id);
  assert.equal(params.get('module'), 'eq.study');
  assert.equal(params.get('item'), 'eq.path');
  assert.equal(options.headers.Authorization, token);
  assert.equal((await handle(request('?module=study'), env, transport)).status, 400);
  assert.equal((await handle(request('?module=study&item=path&item=other'), env, transport)).status, 400);
  assert.equal(calls.length, 1);
});

test('revocation and temporary Auth errors do not reach storage', async () => {
  const request = new Request('https://example.test/api/progress', {
    headers: {Authorization: 'Bearer ' + 'a'.repeat(30)},
  });
  for (const [authStatus, expectedStatus] of [[403, 401], [503, 503]]) {
    const transport = url => {
      assert.ok(url.endsWith('/auth/v1/user'));
      return new Response(null, {status: authStatus});
    };
    assert.equal((await handle(request, env, transport)).status, expectedStatus);
  }
});

test('progress body limit counts bytes and cancels an oversized stream', async () => {
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('ә'.repeat(1025)));
    },
    cancel() {
      cancelled = true;
    },
  });
  const request = new Request('https://example.test/api/progress', {
    method: 'POST',
    headers: {Authorization: 'Bearer ' + 'a'.repeat(30)},
    body,
    duplex: 'half',
  });
  const transport = url => {
    assert.ok(url.endsWith('/auth/v1/user'));
    return Response.json({id: '11111111-1111-4111-8111-111111111111', is_anonymous: false, email_confirmed_at: 'now'});
  };
  assert.equal((await handle(request, env, transport)).status, 413);
  assert.equal(cancelled, true);
});
