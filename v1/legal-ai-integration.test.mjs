import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildLegalAiRequest, extractResponseSources, extractResponseText, IIN_LIKE_SEQUENCE, isLegalAiConfigured, isOfficialSourceSearchEnabled, LEGAL_AI_SYSTEM_INSTRUCTIONS, validateLegalAiQuestion } from '../supabase/functions/legal-ai/shared/legal-ai-core.mjs';
import { handleLegalAiRequest } from '../supabase/functions/legal-ai/shared/legal-ai-handler.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const handler = read('supabase/functions/legal-ai/shared/legal-ai-handler.mjs');
const server = `${read('supabase/functions/legal-ai/index.ts')}\n${handler}`;

function aiDependencies({ enabled = 'true', apiKey = 'test-secret-key-for-mocked-provider', model = 'gpt-test', search = 'false', bannedUntil = null, accountStatusError = false, quota = { data: [{ allowed: true, user_remaining: 4 }] }, fetchImpl = async () => Response.json({ output: [{ content: [{ type: 'output_text', text: 'Educational answer.' }] }] }), now = () => new Date('2026-12-07T12:00:00.000Z') } = {}) {
  const quotaCalls = [];
  const fetchCalls = [];
  const accountStatusCalls = [];
  return {
    quotaCalls,
    fetchCalls,
    accountStatusCalls,
    dependencies: {
      getEnv: name => ({ LEGAL_AI_ENABLED: enabled, OPENAI_API_KEY: apiKey, OPENAI_MODEL: model, LEGAL_AI_WEB_SEARCH_ENABLED: search })[name] || '',
      getAccountBanStatus: async userId => { accountStatusCalls.push(userId); if (accountStatusError) throw new Error('private account lookup failure'); return bannedUntil; },
      consumeQuota: async userId => { quotaCalls.push(userId); return quota; },
      fetchImpl: async (...args) => { fetchCalls.push(args); return fetchImpl(...args); },
      now
    }
  };
}

const post = (payload, signal) => new Request('https://example.test/legal-ai', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: typeof payload === 'string' ? payload : JSON.stringify(payload),
  ...(signal ? { signal } : {})
});

test('AI input rejects Kazakhstan IIN-like 12 digit sequences before provider transfer', () => {
  assert.deepEqual(validateLegalAiQuestion('What is a contract under Kazakhstan law?'), { ok:true, text:'What is a contract under Kazakhstan law?' });
  for (const question of [
    'Explain this case 123456789012',
    'Explain 123 456 789 012',
    'ЖСН: 123-456-789-012',
    'Explain 123.456.789.012',
    'Explain (123) 456-789-012',
    'Explain 123\u200B456789012',
    'Explain ١٢٣٤٥٦٧٨٩٠١٢'
  ]) {
    assert.deepEqual(validateLegalAiQuestion(question), { ok:false, reason:'iin_detected' });
  }
  assert.equal(validateLegalAiQuestion('Separate values 123abc45678901').ok, true);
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

test('official-source search requires both server enablement and per-request consent', () => {
  assert.equal(isOfficialSourceSearchEnabled('false', true), false);
  assert.equal(isOfficialSourceSearchEnabled('true', false), false);
  assert.equal(isOfficialSourceSearchEnabled('true', true), true);
  assert.equal(isOfficialSourceSearchEnabled('true', 'true'), false);
});

test('mocked Edge handler fails closed without credentials and never returns server secrets', async () => {
  const missing = aiDependencies({ enabled: 'false' });
  const status = await handleLegalAiRequest(post({ action: 'status', locale: 'en' }), 'verified-user', missing.dependencies);
  assert.deepEqual(await status.json(), { status: 'not_configured' });
  assert.equal(status.headers.get('cache-control'), 'no-store');
  assert.equal(missing.quotaCalls.length, 0);
  assert.equal(missing.fetchCalls.length, 0);

  const notConfigured = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.' }), 'verified-user', missing.dependencies);
  assert.equal(notConfigured.status, 503);
  assert.deepEqual(await notConfigured.json(), { error: 'not_configured' });
  assert.equal(missing.fetchCalls.length, 0);
});

test('Edge handler rejects unauthenticated, malformed, oversized, and non-POST requests before quota', async () => {
  const fixture = aiDependencies();
  const method = await handleLegalAiRequest(new Request('https://example.test/legal-ai'), 'verified-user', fixture.dependencies);
  assert.equal(method.status, 405);
  assert.deepEqual(await method.json(), { error: 'method_not_allowed' });

  const unauthenticated = await handleLegalAiRequest(post({ action: 'status' }), '', fixture.dependencies);
  assert.equal(unauthenticated.status, 401);
  assert.deepEqual(await unauthenticated.json(), { error: 'unauthorized' });

  const malformed = await handleLegalAiRequest(post('{'), 'verified-user', fixture.dependencies);
  assert.equal(malformed.status, 400);
  const oversized = await handleLegalAiRequest(post('x'.repeat(5001)), 'verified-user', fixture.dependencies);
  assert.equal(oversized.status, 413);
  assert.equal(fixture.quotaCalls.length, 0);
  assert.equal(fixture.fetchCalls.length, 0);
});

test('active Auth bans block status and AI requests before quota or provider use', async () => {
  const fixture = aiDependencies({ bannedUntil:'2026-12-07T12:00:01.000Z' });
  const status = await handleLegalAiRequest(post({ action:'status', locale:'ru' }), 'verified-user', fixture.dependencies);
  assert.equal(status.status, 200);
  assert.deepEqual(await status.json(), { status:'restricted' });
  const answer = await handleLegalAiRequest(post({ action:'ask', question:'Explain a basic contract under Kazakhstan law.' }), 'verified-user', fixture.dependencies);
  assert.equal(answer.status, 403);
  assert.deepEqual(await answer.json(), { error:'account_restricted' });
  assert.deepEqual(fixture.accountStatusCalls, ['verified-user','verified-user']);
  assert.equal(fixture.quotaCalls.length, 0);
  assert.equal(fixture.fetchCalls.length, 0);
});

test('expired Auth bans allow AI requests, but account-status failures fail closed', async () => {
  const expired = aiDependencies({ bannedUntil:'2026-12-07T11:59:59.000Z' });
  const response = await handleLegalAiRequest(post({ action:'ask', question:'Explain a basic contract under Kazakhstan law.' }), 'verified-user', expired.dependencies);
  assert.equal(response.status, 200);
  assert.deepEqual(expired.quotaCalls, ['verified-user']);
  assert.equal(expired.fetchCalls.length, 1);

  const failed = aiDependencies({ accountStatusError:true });
  const unavailable = await handleLegalAiRequest(post({ action:'ask', question:'Explain a basic contract under Kazakhstan law.' }), 'verified-user', failed.dependencies);
  assert.equal(unavailable.status, 503);
  assert.deepEqual(await unavailable.json(), { error:'account_status_unavailable' });
  assert.equal(failed.quotaCalls.length, 0);
  assert.equal(failed.fetchCalls.length, 0);

  const invalid = aiDependencies({ bannedUntil:'invalid' });
  const invalidStatus = await handleLegalAiRequest(post({ action:'ask', question:'Explain a basic contract under Kazakhstan law.' }), 'verified-user', invalid.dependencies);
  assert.equal(invalidStatus.status, 503);
  assert.equal(invalid.quotaCalls.length, 0);
  assert.equal(invalid.fetchCalls.length, 0);
});

test('mocked provider flow validates identity, consumes quota, keeps the key server-side, and returns bounded content', async () => {
  const fixture = aiDependencies();
  const response = await handleLegalAiRequest(post({ action: 'ask', locale: 'en', question: 'Explain a basic contract under Kazakhstan law.' }), 'verified-user', fixture.dependencies);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const result = await response.json();
  assert.deepEqual(result, { answer: 'Educational answer.', remainingToday: 4 });
  assert.deepEqual(fixture.quotaCalls, ['verified-user']);
  assert.equal(fixture.fetchCalls.length, 1);
  const [url, options] = fixture.fetchCalls[0];
  assert.equal(url, 'https://api.openai.com/v1/responses');
  assert.equal(options.headers.Authorization, 'Bearer test-secret-key-for-mocked-provider');
  const sent = JSON.parse(options.body);
  assert.equal(sent.store, false);
  assert.equal(sent.input, 'Explain a basic contract under Kazakhstan law.');
  assert.equal(sent.instructions, LEGAL_AI_SYSTEM_INSTRUCTIONS.en);
  assert.equal(JSON.stringify(sent).includes('verified-user'), false);
  assert.doesNotMatch(JSON.stringify(result), /test-secret-key/);
});

test('IIN rejection happens before quota and mocked provider invocation', async () => {
  const fixture = aiDependencies();
  const response = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain 123 456 789 012 in a contract.' }), 'verified-user', fixture.dependencies);
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: 'iin_detected' });
  assert.equal(fixture.quotaCalls.length, 0);
  assert.equal(fixture.fetchCalls.length, 0);
});

test('search consent and quota failures stop before the provider call', async () => {
  const consentFixture = aiDependencies({ search: 'false' });
  const consentResponse = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.', searchOfficialSources: true }), 'verified-user', consentFixture.dependencies);
  assert.equal(consentResponse.status, 503);
  assert.deepEqual(await consentResponse.json(), { error: 'search_unavailable' });
  assert.equal(consentFixture.quotaCalls.length, 0);
  assert.equal(consentFixture.fetchCalls.length, 0);

  const quotaFixture = aiDependencies({ quota: { data: [{ allowed: false, user_remaining: 0 }] } });
  const quotaResponse = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.' }), 'verified-user', quotaFixture.dependencies);
  assert.equal(quotaResponse.status, 429);
  assert.deepEqual(await quotaResponse.json(), { error: 'daily_limit' });
  assert.deepEqual(quotaFixture.quotaCalls, ['verified-user']);
  assert.equal(quotaFixture.fetchCalls.length, 0);
});

test('mocked official search returns only filtered Adilet sources and a retrieval timestamp', async () => {
  const fixture = aiDependencies({ search: 'true', fetchImpl: async (_url, options) => {
    const requestBody = JSON.parse(options.body);
    assert.equal(requestBody.tools[0].filters.allowed_domains[0], 'adilet.zan.kz');
    return Response.json({ output: [{ content: [{ type: 'output_text', text: 'Check the current text.', annotations: [
      { type: 'url_citation', url: 'https://adilet.zan.kz/rus/docs/K1400000226', title: 'Code' },
      { type: 'url_citation', url: 'https://other.example/not-law', title: 'Untrusted' }
    ] }] }] });
  } });
  const response = await handleLegalAiRequest(post({ action: 'ask', locale: 'ru', question: 'Explain a basic contract under Kazakhstan law.', searchOfficialSources: true }), 'verified-user', fixture.dependencies);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    answer: 'Check the current text.',
    remainingToday: 4,
    sources: [{ url: 'https://adilet.zan.kz/rus/docs/K1400000226', title: 'Code' }],
    retrievedAt: '2026-12-07T12:00:00.000Z'
  });
});

test('provider errors are normalized and client cancellation reaches the mocked provider', async () => {
  const busyFixture = aiDependencies({ fetchImpl: async () => new Response('', { status: 429 }) });
  const busy = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.' }), 'verified-user', busyFixture.dependencies);
  assert.equal(busy.status, 429);
  assert.deepEqual(await busy.json(), { error: 'provider_busy' });

  const failedFixture = aiDependencies({ fetchImpl: async () => { throw new Error('private transport details'); } });
  const failed = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.' }), 'verified-user', failedFixture.dependencies);
  assert.equal(failed.status, 502);
  const failedResult = await failed.json();
  assert.deepEqual(failedResult, { error: 'provider_unavailable' });
  assert.doesNotMatch(JSON.stringify(failedResult), /private transport details|test-secret/);

  const controller = new AbortController();
  const cancelFixture = aiDependencies({ fetchImpl: async (_url, options) => new Promise((_resolve, reject) => {
    options.signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    controller.abort();
  }) });
  const cancelled = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.' }, controller.signal), 'verified-user', cancelFixture.dependencies);
  assert.equal(cancelled.status, 499);
  assert.deepEqual(await cancelled.json(), { error: 'request_cancelled' });

  const emptyFixture = aiDependencies({ fetchImpl: async () => Response.json({ output: [] }) });
  const empty = await handleLegalAiRequest(post({ action: 'ask', question: 'Explain a basic contract under Kazakhstan law.' }), 'verified-user', emptyFixture.dependencies);
  assert.equal(empty.status, 502);
  assert.deepEqual(await empty.json(), { error: 'empty_answer' });
});

test('ordinary LEGAL AI requests do not include paid search tools', () => {
  const base = { model:'test-model', instructions:'study assistant', input:'What is a contract?' };
  assert.deepEqual(buildLegalAiRequest(base), { ...base, max_output_tokens:400, store:false });
  assert.deepEqual(buildLegalAiRequest({ ...base, searchOfficialSources:true }), {
    ...base,
    max_output_tokens:400,
    store:false,
    tools:[{ type:'web_search', filters:{ allowed_domains:['adilet.zan.kz'] } }],
    include:['web_search_call.action.sources']
  });
});

test('LEGAL AI source extraction accepts only unique HTTPS Adilet legal documents', () => {
  const sources = extractResponseSources({ output:[
    { content:[{ type:'output_text', text:'x', annotations:[
      { type:'url_citation', url:'https://adilet.zan.kz/rus/docs/K1400000226', title:'Criminal Code' },
      { type:'url_citation', url_citation:{ url:'https://adilet.zan.kz/eng/docs/K1400000235#part', title:'Offences Code' } },
      { type:'url_citation', url:'https://evil.example/rus/docs/K1', title:'evil' },
      { type:'url_citation', url:'http://adilet.zan.kz/rus/docs/K2', title:'insecure' },
      { type:'url_citation', url:'https://adilet.zan.kz.evil.example/rus/docs/K3', title:'lookalike' },
      { type:'url_citation', url:'https://adilet.zan.kz/rus/docs/K1400000226', title:'duplicate' }
    ] }] },
    { type:'web_search_call', action:{ sources:[{ url:'https://adilet.zan.kz/kaz/docs/K1400000226', title:'Қылмыстық кодекс' }] } }
  ] });
  assert.deepEqual(sources, [
    { url:'https://adilet.zan.kz/rus/docs/K1400000226', title:'Criminal Code' },
    { url:'https://adilet.zan.kz/eng/docs/K1400000235', title:'Offences Code' },
    { url:'https://adilet.zan.kz/kaz/docs/K1400000226', title:'Қылмыстық кодекс' }
  ]);
  assert.equal(extractResponseSources({ output:[] }).length, 0);
});

test('LEGAL AI pages provide localized, explicit consent and require account sign-in', () => {
  for (const [path, lang] of [['legal-ai-kk.html','kk'], ['legal-ai-ru.html','ru'], ['legal-ai-en.html','en']]) {
    const html = read(path);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.match(html, /id="legalAiForm"/);
    assert.match(html, /id="legalAiConsent" type="checkbox" required/);
    assert.match(html, /id="legalAiSearchConsent" type="checkbox"/);
    assert.match(html, /id="legalAiSearchConsentWrap"[^>]*hidden/);
    assert.match(html, /id="legalAiSearchPricingWrap"[^>]*hidden/);
    assert.match(html, /developers\.openai\.com\/api\/docs\/pricing/);
    assert.match(html, /id="legalAiLogin"/);
    assert.match(html, /id="legalAiChatTools"/);
    assert.match(html, /id="legalAiNewChat"/);
    assert.match(html, /id="legalAiClearHistory"/);
    assert.match(html, /id="legalAiCancel"/);
    assert.match(html, /id="legalAiQuota"/);
    assert.match(html, /data-ai="sourceLimit"/);
    assert.match(html, /legal-ai-client\.js\?v=secure-ai-6/);
    assert.match(html, /legal-ai\.css\?v=secure-ai-4/);
  }
  const client = read('legal-ai-client.js');
  assert.match(client, /result\?\.status === 'restricted'/);
  assert.match(client, /code === 'account_restricted' \? 'accountRestricted'/);
  for (const locale of ['kk','ru','en']) assert.match(client, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ accountRestricted:`));
  const browserPatternText = client.match(/const IIN_LIKE_SEQUENCE = (\/[^\n]+\/u);/)?.[1];
  assert.ok(browserPatternText);
  assert.equal(browserPatternText, new RegExp(IIN_LIKE_SEQUENCE.source, IIN_LIKE_SEQUENCE.flags).toString());
  assert.match(client, /client\.auth\.getUser\(\)/);
  assert.match(client, /client\.functions\.invoke\('legal-ai'/);
  assert.match(client, /Number\.isInteger\(data\.remainingToday\)/);
  assert.match(client, /function setQuota\(count\)/);
  assert.match(client, /quota:'Requests left today \(UTC\): \{count\} of 5'/);
  assert.match(client, /signal:controller\.signal/);
  assert.match(client, /navigator\.clipboard\.writeText/);
  assert.match(client, /data-ai-feedback/);
  assert.match(client, /function clearConversationHistory\(\)/);
  assert.match(client, /conversation\.messages\.forEach\(addMessage\)/);
  assert.match(client, /question\.slice\(0, 64\)/);
  assert.match(client, /consent\.checked = false/);
  assert.match(client, /content\.textContent = message\.text/);
  assert.match(client, /link\.textContent = typeof source\.title/);
  assert.match(client, /url\.hostname === 'adilet\.zan\.kz'/);
  assert.match(client, /const searchRequested = searchConsent\?\.checked === true/);
  assert.match(client, /searchOfficialSources:searchRequested/);
  assert.match(client, /historyList\.replaceChildren\(\)/);
  assert.doesNotMatch(client, /localStorage|sessionStorage/);
});

test('Edge Function uses verified user auth, server-only API secret, no response storage, and bounded quota', () => {
  const fn = server;
  const route = handler;
  const migration = read('supabase/migrations/20261204120000_legal_ai_quota.sql');
  const rollback = read('supabase/rollback/20261204120000_legal_ai_quota.rollback.sql');
  assert.match(fn, /withSupabase\(\{ auth: "user" \}/);
  assert.match(fn, /context\.userClaims\?\.sub/);
  assert.match(fn, /context\.supabaseAdmin\.auth\.admin\.getUserById\(userId\)/);
  assert.match(route, /getAccountBanStatus/);
  assert.ok(route.indexOf('getAccountBanStatus(userId)') < route.indexOf('consumeQuota(userId)'));
  assert.match(fn, /getEnv: \(name: string\) => Deno\.env\.get\(name\)/);
  assert.match(fn, /from "\.\/shared\/legal-ai-handler\.mjs"/);
  assert.match(fn, /buildLegalAiRequest/);
  assert.match(fn, /lc_consume_legal_ai_quota/);
  assert.match(fn, /validateLegalAiQuestion/);
  assert.ok(route.indexOf('validateLegalAiQuestion(body.question)') < route.indexOf('consumeQuota(userId)'));
  assert.ok(route.indexOf('validateLegalAiQuestion(body.question)') < route.indexOf("fetchImpl('https://api.openai.com/v1/responses'"));
  assert.match(fn, /LEGAL_AI_WEB_SEARCH_ENABLED/);
  assert.match(fn, /isOfficialSourceSearchEnabled/);
  assert.match(fn, /search_unavailable/);
  assert.match(route, /extractResponseSources\(response\)/);
  assert.match(fn, /request\.signal\.addEventListener\(['"]abort['"], abortUpstream/);
  assert.match(fn, /const abortUpstream = \(\) => upstreamController\.abort\(request\.signal\.reason\)/);
  assert.match(fn, /signal: upstreamController\.signal/);
  assert.match(fn, /clearTimeout\(upstreamTimeout\)/);
  assert.match(fn, /request\.signal\.removeEventListener\(['"]abort['"], abortUpstream\)/);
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
  assert.match(shell, /legal-case-learning-shell-v174/);
  assert.match(shell, /legal-ai-client\.js\?v=secure-ai-6/);
  assert.match(shell, /legal-ai\.css\?v=secure-ai-4/);
  assert.doesNotMatch(shell, /OPENAI_API_KEY|legal-ai\/.*conversation/i);
});
