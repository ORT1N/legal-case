import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractResponseText, isLegalAiConfigured, validateLegalAiQuestion } from '../supabase/functions/legal-ai/_shared/legal-ai-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('AI input rejects Kazakhstan IIN-like 12 digit sequences before provider transfer', () => {
  assert.deepEqual(validateLegalAiQuestion('What is a contract under Kazakhstan law?'), { ok:true, text:'What is a contract under Kazakhstan law?' });
  for (const question of ['Explain this case 123456789012', 'Explain 123 456 789 012', 'ЖСН: 123-456-789-012']) {
    assert.deepEqual(validateLegalAiQuestion(question), { ok:false, reason:'iin_detected' });
  }
  assert.deepEqual(validateLegalAiQuestion('short'), { ok:false, reason:'invalid_question' });
  assert.deepEqual(validateLegalAiQuestion('a'.repeat(1401)), { ok:false, reason:'invalid_question' });
});

test('AI service stays disabled until its explicit flag, key, and model are configured', () => {
  assert.equal(isLegalAiConfigured({ enabled:'false', apiKey:'sk-test-secret-key-long-enough', model:'test-model' }), false);
  assert.equal(isLegalAiConfigured({ enabled:'true', apiKey:'', model:'test-model' }), false);
  assert.equal(isLegalAiConfigured({ enabled:'true', apiKey:'sk-test-secret-key-long-enough', model:'' }), false);
  assert.equal(isLegalAiConfigured({ enabled:'true', apiKey:'sk-test-secret-key-long-enough', model:'gpt-example' }), true);
  assert.equal(isLegalAiConfigured({ enabled:'true', apiKey:'sk-test-secret-key-long-enough', model:'bad model' }), false);
});

test('OpenAI Responses output extraction ignores non-text tool items and bounds returned text', () => {
  const result = extractResponseText({ output:[
    { type:'web_search_call', content:[] },
    { type:'message', content:[{ type:'refusal', refusal:'blocked' }, { type:'output_text', text:' First part ' }, { type:'output_text', text:'Second part' }] }
  ] });
  assert.equal(result, 'First part\n\nSecond part');
  assert.equal(extractResponseText({ output:[{ content:[{ type:'output_text', text:'x'.repeat(13000) }] }] }).length, 12000);
  assert.equal(extractResponseText({ output:[] }), '');
});

test('LEGAL AI pages provide localized, explicit consent and require account sign-in', () => {
  for (const [path, lang] of [['legal-ai-kk.html','kk'], ['legal-ai-ru.html','ru'], ['legal-ai-en.html','en']]) {
    const html = read(path);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.match(html, /id="legalAiForm"/);
    assert.match(html, /id="legalAiConsent" type="checkbox" required/);
    assert.match(html, /id="legalAiLogin"/);
    assert.match(html, /legal-ai-client\.js\?v=secure-ai-1/);
    assert.match(html, /legal-ai\.css\?v=secure-ai-1/);
  }
  const client = read('legal-ai-client.js');
  assert.match(client, /client\.auth\.getUser\(\)/);
  assert.match(client, /client\.functions\.invoke\('legal-ai'/);
  assert.match(client, /consent\.checked = false/);
  assert.match(client, /content\.textContent = value/);
  assert.doesNotMatch(client, /localStorage|sessionStorage/);
});

test('Edge Function uses verified user auth, server-only API secret, no response storage, and bounded quota', () => {
  const fn = read('supabase/functions/legal-ai/index.ts');
  const migration = read('supabase/migrations/20261204120000_legal_ai_quota.sql');
  const rollback = read('supabase/rollback/20261204120000_legal_ai_quota.rollback.sql');
  assert.match(fn, /withSupabase\(\{ auth: "user" \}/);
  assert.match(fn, /context\.userClaims\?\.sub/);
  assert.match(fn, /Deno\.env\.get\("OPENAI_API_KEY"\)/);
  assert.match(fn, /store:\s*false/);
  assert.match(fn, /max_output_tokens:\s*400/);
  assert.match(fn, /lc_consume_legal_ai_quota/);
  assert.match(fn, /validateLegalAiQuestion/);
  assert.doesNotMatch(fn, /console\.(log|error)\s*\(/);
  assert.match(migration, /enable row level security/);
  assert.match(migration, /revoke all on function public\.lc_consume_legal_ai_quota\(uuid\) from public, anon, authenticated/);
  assert.match(migration, /grant execute on function public\.lc_consume_legal_ai_quota\(uuid\) to service_role/);
  assert.match(migration, /requests <= 5/);
  assert.match(migration, /requests <= 50/);
  assert.match(rollback, /drop function public\.lc_consume_legal_ai_quota/);
  assert.match(rollback, /drop schema lc_ai/);
});

test('offline shell includes only the static AI client, not API credentials or conversations', () => {
  const shell = read('sw.js');
  assert.match(shell, /legal-case-learning-shell-v126/);
  assert.match(shell, /legal-ai-client\.js\?v=secure-ai-1/);
  assert.doesNotMatch(shell, /OPENAI_API_KEY|legal-ai\/.*conversation/i);
});
