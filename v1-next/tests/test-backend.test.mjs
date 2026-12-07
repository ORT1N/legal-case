import test from 'node:test';
import assert from 'node:assert/strict';
import {config,progressInput,handle} from '../lib/test-backend.mjs';
const env={LEGAL_TEST_BACKEND:'enabled',LEGAL_TEST_PROJECT_REF:'rtnhwidbopocjpaxtnrb',LEGAL_TEST_PUBLISHABLE_KEY:'sb_publishable_test'};
test('disabled and production deny',()=>{assert.equal(config({}),null);assert.equal(config({...env,LEGAL_TEST_PROJECT_REF:'vcnawbobdwnjltwuonmq'}),null);assert.equal(config({...env,LEGAL_TEST_PUBLISHABLE_KEY:'service_role'}),null);assert.ok(config(env))});
test('position payload requires an explicit cloud revision',()=>{const timestamp='2026-12-07T00:00:00.000Z';assert.equal(progressInput({module:'academy',item:'a',position:0,user_id:'other',expectedUpdatedAt:null}),null);assert.equal(progressInput({module:'academy',item:'a',position:-1,expectedUpdatedAt:null}),null);assert.equal(progressInput({module:'academy',item:'a',position:1.5,expectedUpdatedAt:null}),null);assert.equal(progressInput({module:'academy',item:'a',position:0}),null);assert.equal(progressInput({module:'academy',item:'a',position:0,expectedUpdatedAt:'invalid'}),null);assert.deepEqual(progressInput({module:'academy',item:'a',position:0,expectedUpdatedAt:null}),{module:'academy',item:'a',position:0,expectedUpdatedAt:null});assert.deepEqual(progressInput({module:'academy',item:'a',position:0,expectedUpdatedAt:timestamp}),{module:'academy',item:'a',position:0,expectedUpdatedAt:timestamp})});
test('server checks identity before storage and creates without overwriting an existing row',async()=>{const id='11111111-1111-4111-8111-111111111111';let calls=[];const transport=async(url,options)=>{calls.push([url,options]);return url.endsWith('/user')?new Response(JSON.stringify({id,is_anonymous:false,email_confirmed_at:'now'})):Response.json([{updated_at:'2026-12-07T00:00:00.000Z'}],{status:201})};const req=new Request('https://example.test/api/progress',{method:'POST',headers:{authorization:'Bearer '+ 'a'.repeat(30)},body:JSON.stringify({module:'academy',item:'a',position:2,expectedUpdatedAt:null})});assert.equal((await handle(req,env,transport)).status,200);assert.equal(calls.length,2);assert.equal(JSON.parse(calls[1][1].body).user_id,id);assert.equal(new URL(calls[1][0]).searchParams.get('on_conflict'),'user_id,module,item');assert.match(calls[1][1].headers.Prefer,/resolution=ignore-duplicates/);assert.equal((await handle(new Request('https://example.test'),env,transport)).status,401);assert.equal(calls.length,2)});

test('conditional position update refuses to overwrite a row changed after comparison',async()=>{
  const id='11111111-1111-4111-8111-111111111111';
  const revision='2026-12-07T00:00:00.000Z';
  const calls=[];
  const transport=async(url,options)=>{
    if(url.endsWith('/user'))return Response.json({id,is_anonymous:false,email_confirmed_at:'now'});
    calls.push([url,options]);
    return Response.json([]);
  };
  const req=new Request('https://example.test/api/progress',{method:'POST',headers:{authorization:'Bearer '+'a'.repeat(30)},body:JSON.stringify({module:'academy',item:'labor',position:4,expectedUpdatedAt:revision})});
  const response=await handle(req,env,transport);
  assert.equal(response.status,409);
  assert.equal((await response.json()).error,'progress_conflict');
  const [[url,options]]=calls;
  const query=new URL(url).searchParams;
  assert.equal(options.method,'PATCH');
  assert.equal(query.get('user_id'),'eq.'+id);
  assert.equal(query.get('module'),'eq.academy');
  assert.equal(query.get('item'),'eq.labor');
  assert.equal(query.get('updated_at'),'eq.'+revision);
});

test('conditional position update returns the newly stored revision',async()=>{
  const id='11111111-1111-4111-8111-111111111111';
  const revision='2026-12-07T00:00:00.000Z';
  let storageRequest;
  const transport=async(url,options)=>{
    if(url.endsWith('/user'))return Response.json({id,is_anonymous:false,email_confirmed_at:'now'});
    storageRequest={url,options};
    const updated=JSON.parse(options.body);
    return Response.json([{position:updated.position,updated_at:updated.updated_at}]);
  };
  const req=new Request('https://example.test/api/progress',{method:'POST',headers:{authorization:'Bearer '+'a'.repeat(30)},body:JSON.stringify({module:'academy',item:'labor',position:4,expectedUpdatedAt:revision})});
  const response=await handle(req,env,transport);
  const result=await response.json();
  assert.equal(response.status,200);
  assert.equal(result.saved,true);
  assert.ok(Date.parse(result.updatedAt)>Date.parse(revision));
  assert.equal(storageRequest.options.method,'PATCH');
  assert.equal(JSON.parse(storageRequest.options.body).position,4);
  assert.match(storageRequest.options.headers.Prefer,/return=representation/);
});

test('new position insert reports a conflict instead of replacing a concurrent record',async()=>{
  const id='11111111-1111-4111-8111-111111111111';
  const transport=async url=>url.endsWith('/user')
    ? Response.json({id,is_anonymous:false,email_confirmed_at:'now'})
    : Response.json([],{status:201});
  const req=new Request('https://example.test/api/progress',{method:'POST',headers:{authorization:'Bearer '+'a'.repeat(30)},body:JSON.stringify({module:'academy',item:'labor',position:4,expectedUpdatedAt:null})});
  assert.equal((await handle(req,env,transport)).status,409);
});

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
    return Response.json([{module: 'study', item: 'path', position: 0, updated_at: '2026-12-07T00:00:00.000Z'}]);
  };
  const response = await handle(request('?module=study&item=path'), env, transport);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
  assert.deepEqual(await response.json(), [{module: 'study', item: 'path', position: 0, updated_at: '2026-12-07T00:00:00.000Z'}]);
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
