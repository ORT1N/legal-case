import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeLegalAiControl } from '../admin-legal-ai-core.mjs';

const read=path=>readFileSync(new URL(`../${path}`,import.meta.url),'utf8');
const sources=()=>({
  pages:{kk:read('legal-ai-kk.html'),ru:read('legal-ai-ru.html'),en:read('legal-ai-en.html')},
  client:read('legal-ai-client.js'),
  server:`${read('supabase/functions/legal-ai/index.ts')}\n${read('supabase/functions/legal-ai/shared/legal-ai-handler.mjs')}`,
  core:read('supabase/functions/legal-ai/shared/legal-ai-core.mjs')
});

test('LEGAL AI control review confirms consent, IIN filtering, account checks, and server-only key handling',()=>{
  const result=summarizeLegalAiControl(sources());
  assert.equal(result.ready,true);
  assert.equal(result.passedCount,11);
  assert.deepEqual(result.noticeLocales,{kk:true,ru:true,en:true});
  assert.deepEqual(result.consentLocales,{kk:true,ru:true,en:true});
  assert.equal(result.clientIin,true);
  assert.equal(result.clientAuth,true);
  assert.equal(result.userAuth,true);
  assert.equal(result.boundedAndGuarded,true);
  assert.equal(result.serverConfigured,true);
  assert.equal(result.noAnswerStorage,true);
  assert.equal(result.abortPropagation,true);
});

test('LEGAL AI review fails closed if consent, IIN blocking, verified auth, no-store, or backend gate regresses',()=>{
  const input=sources();
  input.pages.en=input.pages.en.replace('id="legalAiConsent" type="checkbox" required','id="legalAiConsent" type="checkbox"');
  input.client=input.client.replace("setStatus('iin', 'error')", "setStatus('ready', 'ready')");
  input.core=input.core.replace('store:false','store:true');
  input.core=input.core.replace("allowed_domains:['adilet.zan.kz']", "allowed_domains:['example.com']");
  input.server=input.server.replace('signal: upstreamController.signal','');
  input.server=input.server.replace('withSupabase({ auth: "user" }','withSupabase({ auth: "none" }');
  const result=summarizeLegalAiControl(input);
  assert.equal(result.ready,false);
  assert.equal(result.consentLocales.en,false);
  assert.equal(result.clientIin,false);
  assert.equal(result.userAuth,false);
  assert.equal(result.noAnswerStorage,false);
  assert.equal(result.boundedAndGuarded,false);
  assert.equal(result.abortPropagation,false);
});

test('LEGAL AI CONTROL rechecks its grant and reads only fixed public source files',()=>{
  const migration=read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script=read('admin.js');
  const html=read('admin.html');
  assert.match(migration,/\('legal-ai-control', 'LEGAL AI CONTROL'\)/);
  assert.match(script,/module\.slug === 'legal-ai-control'/);
  assert.match(script,/data\.some\(module => module\.slug === 'legal-ai-control'\)/);
  assert.ok(script.includes("'supabase/functions/legal-ai/shared/legal-ai-core.mjs'"));
  assert.ok(script.includes("'supabase/functions/legal-ai/shared/legal-ai-handler.mjs'"));
  assert.doesNotMatch(script.match(/const legalAiReviewSourceNames = new Set\(\[([^\]]+)\]/)?.[1] || '', /_shared/);
  assert.match(script,/const server = `\$\{serverEntry\}\\n\$\{serverHandler\}`/);
  assert.match(html,/id="legalAiReviewPanel"[^>]*hidden/);
  assert.match(html,/admin\.js\?v=admin-academy-source-v5[^\n]*ai-runtime=3/);
  assert.match(script,/admin-legal-ai-core\.mjs/);
  const start=script.indexOf('async function loadLegalAiReview');
  const end=script.indexOf('\n  async function checkLegalAiRuntime',start);
  assert.ok(start>=0&&end>start);
  assert.match(script.slice(start,end),/client\.rpc\('lc_my_admin_modules'\)/);
  const sourceStart=script.indexOf('async function fetchLegalAiReviewSource');
  const sourceEnd=script.indexOf('\n  async function openLegalAiReview',sourceStart);
  assert.ok(sourceStart>=0&&sourceEnd>sourceStart);
  assert.match(script.slice(sourceStart,sourceEnd),/credentials:'omit'/);
  assert.match(script.slice(sourceStart,sourceEnd),/redirect:'error'/);
  assert.doesNotMatch(script.slice(start,end),/api\.openai\.com|functions\.invoke|OPENAI_API_KEY|\.from\(|localStorage|sessionStorage|\.insert\(/i);
  const runtimeStart=script.indexOf('async function checkLegalAiRuntime');
  const runtimeEnd=script.indexOf('\n  let resourceReviewBackFocus',runtimeStart);
  assert.ok(runtimeStart>=0&&runtimeEnd>runtimeStart);
  const runtime=script.slice(runtimeStart,runtimeEnd);
  assert.match(runtime,/client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(runtime,/client\.functions\.invoke\('legal-ai', \{ body: \{ action: 'status', locale: lang \} \}\)/);
  assert.match(runtime,/module\.slug === 'legal-ai-control'/);
  assert.doesNotMatch(runtime,/OPENAI_API_KEY|api\.openai\.com|action: ['"]ask|\.from\(|localStorage|sessionStorage|\.insert\(/i);
  assert.match(html,/id="legalAiRuntimeCheck"/);
  assert.match(html,/aiRuntimeScope/);
  for(const locale of ['kk','ru','en']) assert.match(script,new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ aiReviewTitle:`));
  for(const locale of ['kk','ru','en']) {
    assert.match(script,new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ aiReviewTitle:[^\\n]*aiRuntimeButton:`));
  }
});
