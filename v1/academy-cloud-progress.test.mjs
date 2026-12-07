import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  isConfirmedLearner,
  isPositionInCourse,
  itemForCategory,
  nextRevision,
  progressPayload,
} from '../academy-cloud-progress-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Academy progress keys and payloads contain only the current course position', () => {
  assert.equal(itemForCategory('labor'), 'academy-labor');
  assert.throws(() => itemForCategory('../cases'), TypeError);
  assert.deepEqual(progressPayload('account-id', 'labor', 3), {
    user_id: 'account-id', module: 'academy', item: 'academy-labor', position: 3,
  });
  assert.throws(() => progressPayload('account-id', 'labor', -1), TypeError);
  assert.throws(() => progressPayload('account-id', 'labor', 100001), TypeError);
});

test('cross-device Academy sync requires a confirmed non-anonymous account', () => {
  assert.equal(isConfirmedLearner({id:'user-a',email_confirmed_at:'2026-12-01T00:00:00Z'}), true);
  assert.equal(isConfirmedLearner({id:'user-a',email_confirmed_at:null}), false);
  assert.equal(isConfirmedLearner({id:'user-a',email_confirmed_at:'2026-12-01T00:00:00Z',is_anonymous:true}), false);
  assert.equal(isConfirmedLearner(null), false);
});

test('restored lesson positions are bounded by the published course length', () => {
  assert.equal(isPositionInCourse(0, 4), true);
  assert.equal(isPositionInCourse(3, 4), true);
  assert.equal(isPositionInCourse(4, 4), false);
  assert.equal(isPositionInCourse(-1, 4), false);
  assert.equal(isPositionInCourse(1.5, 4), false);
  assert.equal(isPositionInCourse(0, 0), false);
});

test('optimistic revisions move forward and are unique below millisecond precision', () => {
  const previous = '2026-12-01T00:00:00.000000Z';
  assert.ok(Date.parse(nextRevision(previous, Date.parse(previous), 0.25)) > Date.parse(previous));
  assert.notEqual(nextRevision(previous, Date.parse(previous), 0.25),
    nextRevision(previous, Date.parse(previous), 0.75));
  assert.doesNotThrow(() => progressPayload('user-a', 'labor', 2,
    nextRevision(previous, Date.parse(previous), 0.5)));
});

test('Academy sync UI uses verified Auth, explicit actions and conditional updates', () => {
  const html = read('academy-preview.html');
  const script = read('academy-cloud-progress.mjs');
  const pageCopy = read('academy-preview-v1.5.3.mjs');
  const worker = read('sw.js');
  assert.match(html, /id="academyCloudProgress"/);
  assert.match(html, /id="academyCloudSave"/);
  assert.match(html, /id="academyCloudRestore"/);
  assert.match(html, /id="academyCloudStatus"[^>]*aria-live="polite"/);
  assert.match(html, /vendor\/supabase-js-2\.120\.0\.js/);
  assert.match(html, /type="module" src="academy-cloud-progress\.mjs\?v=v1\.2\.0"/);
  assert.ok(html.indexOf('vendor/supabase-js-2.120.0.js') < html.indexOf('academy-preview-v1.5.3.mjs?v=v1.5.3'));
  assert.ok(html.indexOf('academy-preview-v1.5.3.mjs?v=v1.5.3') < html.indexOf('academy-cloud-progress.mjs?v=v1.2.0'));
  assert.match(pageCopy, /cloudIntro:.*оқу жазбасына қосылмайды/);
  assert.match(pageCopy, /cloudIntro:.*ИИН, ответы, email и контакты не включаются/);
  assert.match(pageCopy, /cloudIntro:.*IIN, answers, email, and contact details are not included/);
  assert.match(worker, /legal-case-learning-shell-v161/);
  assert.match(worker, /vendor\/supabase-js-2\.120\.0\.js/);
  assert.match(worker, /cloud-config\.js\?v=production-1/);
  assert.match(worker, /academy-cloud-progress-core\.mjs/);
  assert.match(worker, /academy-cloud-progress\.mjs\?v=v1\.2\.0/);
  assert.match(worker, /academy-answer-sync-core\.mjs/);
  assert.match(script, /auth\.getUser\(\)/);
  assert.match(script, /\.from\('v1_learning_position'\)/);
  assert.match(script, /\.eq\('updated_at',\s*existing\.updated_at\)/);
  assert.match(script, /addEventListener\('click'/);
  assert.match(script, /\.from\('v1_academy_exam_result'\)\s*\.upsert/);
  assert.doesNotMatch(script, /\.from\('v1_learning_position'\)[\s\S]{0,250}\.upsert/);
  assert.doesNotMatch(script, /service[_-]?role|secret[_-]?key/i);
});

test('browser sync waits for the user and preserves changed cloud progress', async () => {
  const elements = Object.fromEntries([
    'academyCloudProgress','academyCloudActions','academyCloudSignIn','academyCloudSave',
    'academyCloudRestore','academyCloudStatus','academyExamSyncSave','academyExamSyncRestore',
    'academyExamSyncDelete','academyExamSyncNote','academyAnswerSyncSave','academyAnswerSyncRestore',
    'academyAnswerSyncNote',
  ].map(id => [id, { hidden:false, disabled:false, dataset:{}, listeners:{},
    addEventListener(name, callback) { this.listeners[name] = callback; } }]));
  const state = { category:'labor', position:2, courseLength:4 };
  const calls = { reads:0, inserts:[], updates:[] };
  let record = null;
  let confirmResult = false;
  let simulateRace = false;
  const user = { id:'synthetic-user', email_confirmed_at:'2026-12-01T00:00:00Z', is_anonymous:false };
  const auth = {
    async getSession() { return { data:{session:{user:{id:user.id}}}, error:null }; },
    async getUser() { return { data:{user}, error:null }; },
    onAuthStateChange() { return { data:{subscription:{unsubscribe(){}}} }; },
  };
  const client = {
    auth,
    from(table) {
      assert.equal(table, 'v1_learning_position');
      const query = { filters:{}, operation:'read' };
      query.select = () => query;
      query.eq = (column,value) => { query.filters[column] = value; return query; };
      query.update = values => { query.operation='update'; query.values=values; return query; };
      query.insert = async values => {
        calls.inserts.push(values);
        if (record) return { error:{code:'23505'} };
        record = {...values,updated_at:'2026-12-02T00:00:00.000000Z'};
        return { error:null };
      };
      query.maybeSingle = async () => {
        if (query.operation === 'read') {
          calls.reads++;
          return { data:record,error:null };
        }
        calls.updates.push({values:query.values,filters:{...query.filters}});
        if (simulateRace) {
          record = {...record,updated_at:'2026-12-03T00:00:00.000000Z'};
          simulateRace = false;
          return { data:null,error:null };
        }
        if (!record || record.updated_at !== query.filters.updated_at) return { data:null,error:null };
        record = {...record,...query.values};
        return { data:{position:record.position},error:null };
      };
      return query;
    },
  };
  const eventListeners = {};
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  globalThis.document = { getElementById:id => elements[id] };
  globalThis.window = {
    LEGAL_CASE_CLOUD_CONFIG:{projectUrl:'https://example.invalid',publishableKey:'test-publishable-key',storageKey:'test-storage'},
    LEGAL_CASE_ACADEMY_PROGRESS:{
      text:key=>key,
      getCurrent:()=>({...state}),
      restorePosition(category,position){state.category=category;state.position=position;return true;},
    },
    supabase:{createClient(){return client;}},
    addEventListener(name,callback){eventListeners[name]=callback;},
    setTimeout(callback){queueMicrotask(callback);return 1;},
    confirm(){return confirmResult;},
  };
  try {
    await import(`../academy-cloud-progress.mjs?mock=${Date.now()}`);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(elements.academyCloudActions.hidden,false);
    assert.equal(calls.reads,0,'no cloud progress is read until the learner asks');
    assert.equal(calls.inserts.length,0,'no cloud progress is written during page load');

    await elements.academyCloudSave.listeners.click();
    assert.equal(calls.inserts.length,1);
    assert.deepEqual(calls.inserts[0],{
      user_id:'synthetic-user',module:'academy',item:'academy-labor',position:2,
    });

    record={user_id:user.id,module:'academy',item:'academy-labor',position:1,updated_at:'2026-12-02T00:00:00.000000Z'};
    state.position=3;
    confirmResult=false;
    const updatesBeforeCancel=calls.updates.length;
    await elements.academyCloudSave.listeners.click();
    assert.equal(calls.updates.length,updatesBeforeCancel,'declining the overwrite leaves the cloud row untouched');
    assert.equal(elements.academyCloudStatus.textContent,'cloudCancelled');

    confirmResult=true;
    await elements.academyCloudSave.listeners.click();
    assert.equal(record.position,3);
    assert.equal(calls.updates.at(-1).filters.updated_at,'2026-12-02T00:00:00.000000Z');

    state.position=2;
    simulateRace=true;
    await elements.academyCloudSave.listeners.click();
    assert.equal(record.position,3,'concurrent cloud changes are never overwritten');
    assert.equal(elements.academyCloudStatus.textContent,'cloudConflict');

    record.position=1;
    await elements.academyCloudRestore.listeners.click();
    assert.equal(state.position,1);
    assert.equal(elements.academyCloudStatus.textContent,'cloudRestored');
  } finally {
    globalThis.window = previousWindow;
    globalThis.document = previousDocument;
  }
});
