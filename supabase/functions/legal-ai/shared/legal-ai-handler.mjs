import { buildLegalAiRequest, extractResponseSources, extractResponseText, isLegalAiConfigured, isOfficialSourceSearchEnabled, LEGAL_AI_SYSTEM_INSTRUCTIONS, validateLegalAiQuestion } from './legal-ai-core.mjs';

function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function handleLegalAiRequest(request, userId, { getEnv, getAccountBanStatus, consumeQuota, fetchImpl = globalThis.fetch, now = () => new Date() } = {}) {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (typeof userId !== 'string' || !userId) return json({ error: 'unauthorized' }, 401);
  if (typeof getEnv !== 'function' || typeof getAccountBanStatus !== 'function' || typeof consumeQuota !== 'function' || typeof fetchImpl !== 'function') {
    return json({ error: 'service_unavailable' }, 503);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 5000) return json({ error: 'invalid_request' }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'invalid_request' }, 400);
  }

  const locale = typeof body.locale === 'string' && ['kk', 'ru', 'en'].includes(body.locale) ? body.locale : 'ru';
  if (body.action !== 'status' && body.action !== 'ask') return json({ error: 'invalid_request' }, 400);
  let bannedUntil;
  try {
    bannedUntil = await getAccountBanStatus(userId);
  } catch {
    return json({ error: 'account_status_unavailable' }, 503);
  }
  let hasActiveBan = false;
  if (bannedUntil !== null && bannedUntil !== undefined && bannedUntil !== '') {
    const until = typeof bannedUntil === 'string' ? Date.parse(bannedUntil) : Number.NaN;
    const currentTime = now();
    if (!Number.isFinite(until) || !(currentTime instanceof Date) || !Number.isFinite(currentTime.getTime())) {
      return json({ error: 'account_status_unavailable' }, 503);
    }
    hasActiveBan = until > currentTime.getTime();
  }
  if (body.action === 'status') {
    if (hasActiveBan) return json({ status: 'restricted' });
    const ready = isLegalAiConfigured({ enabled: getEnv('LEGAL_AI_ENABLED'), apiKey: getEnv('OPENAI_API_KEY'), model: getEnv('OPENAI_MODEL') });
    return ready
      ? json({ status: 'ready', officialSearchAvailable: getEnv('LEGAL_AI_WEB_SEARCH_ENABLED') === 'true' })
      : json({ status: 'not_configured' });
  }
  if (hasActiveBan) return json({ error: 'account_restricted' }, 403);

  const question = validateLegalAiQuestion(body.question);
  if (!question.ok) return json({ error: question.reason }, 400);

  const apiKey = getEnv('OPENAI_API_KEY') || '';
  const model = getEnv('OPENAI_MODEL') || '';
  if (!isLegalAiConfigured({ enabled: getEnv('LEGAL_AI_ENABLED'), apiKey, model })) return json({ error: 'not_configured' }, 503);

  const useOfficialSearch = isOfficialSourceSearchEnabled(getEnv('LEGAL_AI_WEB_SEARCH_ENABLED') || '', body.searchOfficialSources);
  if (body.searchOfficialSources === true && !useOfficialSearch) return json({ error: 'search_unavailable' }, 503);

  let quota;
  try { quota = await consumeQuota(userId); } catch { return json({ error: 'service_unavailable' }, 503); }
  if (quota?.error || !Array.isArray(quota?.data) || !quota.data[0]) return json({ error: 'service_unavailable' }, 503);
  if (!quota.data[0].allowed) return json({ error: 'daily_limit' }, 429);

  const upstreamController = new AbortController();
  const upstreamTimeout = setTimeout(() => upstreamController.abort(), 25_000);
  const abortUpstream = () => upstreamController.abort(request.signal.reason);
  request.signal.addEventListener('abort', abortUpstream, { once: true });
  try {
    const upstream = await fetchImpl('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(buildLegalAiRequest({
        model,
        instructions: LEGAL_AI_SYSTEM_INSTRUCTIONS[locale],
        input: question.text,
        searchOfficialSources: useOfficialSearch
      })),
      signal: upstreamController.signal
    });
    if (!upstream.ok) return json({ error: upstream.status === 429 ? 'provider_busy' : 'provider_unavailable' }, upstream.status === 429 ? 429 : 502);
    const response = await upstream.json();
    const answer = extractResponseText(response);
    if (!answer) return json({ error: 'empty_answer' }, 502);
    return json({ answer, remainingToday: Number(quota.data[0].user_remaining), ...(useOfficialSearch ? { sources: extractResponseSources(response), retrievedAt: now().toISOString() } : {}) });
  } catch {
    if (request.signal.aborted) return json({ error: 'request_cancelled' }, 499);
    return json({ error: 'provider_unavailable' }, 502);
  } finally {
    clearTimeout(upstreamTimeout);
    request.signal.removeEventListener('abort', abortUpstream);
  }
}
