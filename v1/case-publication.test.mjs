import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { latestPublishedCaseReleases, mergePublishedCases, validateCaseForPublication } from '../case-publication-core.mjs';
import { caseToDraftPayload } from '../admin-case-draft-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const complete = () => ({
  category:'labor', law:'Трудовой кодекс', lawUrl:'https://adilet.zan.kz/rus/docs/K1500000414',
  title:{kk:'Қазақша',ru:'Русский',en:'English'}, desc:{kk:'Мәтін',ru:'Текст',en:'Text'},
  options:{kk:['A','B','C','D'],ru:['A','B','C','D'],en:['A','B','C','D']},
  formats:['multiple-choice'], correct:0, explanation:{kk:'Түсіндірме',ru:'Пояснение',en:'Explanation'}
});

test('publication requires three complete locales and a strict Adilet source URL', () => {
  const payload = complete();
  assert.equal(validateCaseForPublication(payload), '');
  assert.equal(validateCaseForPublication({ ...payload, lawUrl:'http://adilet.zan.kz/rus/docs/K1500000414' }), 'payload');
  assert.equal(validateCaseForPublication({ ...payload, lawUrl:'https://adilet.zan.kz.evil.example/rus/docs/K1' }), 'payload');
  assert.equal(validateCaseForPublication({ ...payload, lawUrl:'https://adilet.zan.kz/rus/docs/K1500000414?redirect=evil' }), 'payload');
  const missing = complete(); delete missing.options.en;
  assert.equal(validateCaseForPublication(missing), 'translations');
});

test('legacy approved-draft imports stay backward compatible until an editor adds lawUrl', () => {
  const legacy = caseToDraftPayload({ ...complete(), lawUrl:undefined });
  assert.equal(legacy.lawUrl, '');
  assert.equal(validateCaseForPublication(legacy), 'source');
});

test('feed selects the latest effective revision, ignores malformed rows, and accepts archive tombstones', () => {
  const now = Date.parse('2026-12-07T10:00:00.000Z');
  const rows = [
    { case_id:'lc-admin-a', revision:1, status:'published', publish_at:'2026-12-06T10:00:00Z', payload:complete() },
    { case_id:'lc-admin-a', revision:2, status:'scheduled', publish_at:'2026-12-08T10:00:00Z', payload:complete() },
    { case_id:'lc-admin-b', revision:1, status:'published', publish_at:'2026-12-06T10:00:00Z', payload:{ ...complete(), lawUrl:'https://evil.example/' } },
    { case_id:'lc-admin-c', revision:1, status:'archived', publish_at:'2026-12-07T09:00:00Z', payload:null },
    { case_id:'../../bad', revision:1, status:'published', publish_at:'2026-12-06T10:00:00Z', payload:complete() }
  ];
  const result = latestPublishedCaseReleases(rows, now);
  assert.deepEqual(result.map(item => [item.id, item.status]), [['lc-admin-a','published'],['lc-admin-c','archived']]);
});

test('merging public snapshots preserves existing case identity and local-only fields', () => {
  const local = [{ id:'lc-1', status:'published', learnerDraft:'keep', title:{ru:'Old'} }];
  const releases = [{ id:'lc-1', status:'published', title:{ru:'New'} }, { id:'lc-admin_new', status:'published', title:{ru:'New case'} }];
  const result = mergePublishedCases(local, releases);
  assert.equal(result[0].id, 'lc-1');
  assert.equal(result[0].learnerDraft, 'keep');
  assert.deepEqual(result[0].title, {ru:'New'});
  assert.equal(result[1].id, 'lc-admin_new');
  assert.equal(local[0].title.ru, 'Old');
});

test('archive snapshots hide a case without removing it from local storage', () => {
  const result = mergePublishedCases([{ id:'lc-1', status:'published', custom:'retained' }], [{ id:'lc-1', status:'archived' }]);
  assert.deepEqual(result[0], { id:'lc-1', status:'archived', custom:'retained' });
});

test('public site loader uses only the publishable key, omits credentials, and bounds network access', () => {
  const source = read('case-publication-client.js');
  assert.match(source, /credentials:\s*'omit'/);
  assert.match(source, /config\.publishableKey/);
  assert.match(source, /AbortController/);
  assert.match(source, /offset < 20000/);
  assert.doesNotMatch(source, /service_role|secret[_-]?key/i);
});

test('every page that runs the case app loads cloud configuration and its publication feed first', () => {
  const files = readdirSync(new URL('../', import.meta.url)).filter(name => name.endsWith('.html'));
  const appPages = files.filter(name => read(name).includes('app.js?v=global-redesign-37-consumer-case-branching'));
  assert.equal(appPages.length, 11);
  for (const page of appPages) {
    const html = read(page);
    assert.ok(html.indexOf('cloud-config.js') < html.indexOf('case-publication-client.js'), page);
    assert.ok(html.indexOf('case-publication-client.js') < html.indexOf('app.js?v=global-redesign-37-consumer-case-branching'), page);
  }
  const worker = read('sw.js');
  for (const asset of ['case-publication-client.js?v=1','case-publication-core.mjs','admin-case-draft-core.mjs']) assert.ok(worker.includes(asset));
});

test('database publication path enforces MFA, an independent latest approval, RLS, and restricted grants', () => {
  const sql = read('supabase/migrations/20261207060045_case_publication_workflow.sql');
  const rollback = read('supabase/rollback/20261207060045_case_publication_workflow.rollback.sql');
  assert.match(sql, /alter table public\.lc_published_case_releases enable row level security/i);
  assert.match(sql, /status in \('scheduled', 'published', 'archived'\) and publish_at <= statement_timestamp\(\)/i);
  assert.match(sql, /lc_admin\.require_case_draft_access\(\)/);
  assert.match(sql, /role_name in \('owner','content-admin','education-admin'\)/);
  assert.match(sql, /r\.status = 'approved'/);
  assert.match(sql, /d\.revision = \(select max\(latest\.revision\)/);
  assert.match(sql, /p_payload->>'lawUrl' !~ '\^https:\/\/adilet/);
  assert.match(sql, /revoke all on function public\.lc_admin_case_draft_publish/);
  assert.match(sql, /grant execute on function public\.lc_admin_case_draft_publish[\s\S]+to authenticated/);
  assert.doesNotMatch(sql, /(?:^|\n)\s*(?:insert into|update|delete from)\s+public\.(?:v1_case_progress|v1_learning_position)/i);
  assert.match(rollback, /if exists \(select 1 from public\.lc_published_case_releases\)/);
  assert.match(rollback, /Rollback stopped: case draft Adilet links are in use/);
});

test('public catalog excludes archived locally imported or published cases', () => {
  const script = read('app.js');
  assert.match(script, /c\.status !== 'review' && c\.status !== 'archived'/);
});
