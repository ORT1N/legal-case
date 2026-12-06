import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";
import { buildLegalAiRequest, extractResponseSources, extractResponseText, isLegalAiConfigured, isOfficialSourceSearchEnabled, validateLegalAiQuestion } from "./_shared/legal-ai-core.mjs";

const SYSTEM_INSTRUCTIONS = {
  kk: "Сен Қазақстан құқығын үйренуге арналған оқу көмекшісісің. Бұл заңгердің кеңесі емес. Заң нормасын ойдан шығарма, бап нөміріне сенімді болмасаң оны ашық айт және ресми Әділет дереккөзінен тексеруді ұсын. Жеке іске кепіл нәтиже берме. Тек гипотетикалық, құпия емес сұраққа жауап бер. Қысқа, түсінікті қазақ тілінде жаз.",
  ru: "Ты учебный помощник для изучения права Казахстана, а не юридический консультант. Не выдумывай нормы и номера статей; если не уверен, прямо скажи и предложи проверить норму в официальной системе Әділет. Не гарантируй исход личного дела. Отвечай только на гипотетический вопрос без конфиденциальных сведений, кратко и понятным русским языком.",
  en: "You are an educational assistant for learning Kazakhstan law, not a legal adviser. Do not invent statutes or article numbers; if uncertain, say so and recommend checking the official Adilet system. Never guarantee an outcome in a personal case. Answer only hypothetical questions without confidential information, briefly and in clear English."
};

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (request, context) => {
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    const userId = context.userClaims?.sub;
    if (typeof userId !== "string" || !userId) return json({ error: "unauthorized" }, 401);

    let body: { action?: unknown; locale?: unknown; question?: unknown; searchOfficialSources?: unknown };
    try {
      const raw = await request.text();
      if (raw.length > 5000) return json({ error: "invalid_request" }, 413);
      body = JSON.parse(raw);
    } catch {
      return json({ error: "invalid_request" }, 400);
    }

    const locale = typeof body.locale === "string" && body.locale in SYSTEM_INSTRUCTIONS ? body.locale as keyof typeof SYSTEM_INSTRUCTIONS : "ru";
    if (body.action === "status") {
      return isLegalAiConfigured({ enabled: Deno.env.get("LEGAL_AI_ENABLED") ?? "", apiKey: Deno.env.get("OPENAI_API_KEY") ?? "", model: Deno.env.get("OPENAI_MODEL") ?? "" })
        ? json({ status: "ready", officialSearchAvailable: Deno.env.get("LEGAL_AI_WEB_SEARCH_ENABLED") === "true" })
        : json({ status: "not_configured" });
    }
    if (body.action !== "ask") return json({ error: "invalid_request" }, 400);

    const question = validateLegalAiQuestion(body.question);
    if (!question.ok) return json({ error: question.reason }, 400);

    const apiKey = Deno.env.get("OPENAI_API_KEY") ?? "";
    const model = Deno.env.get("OPENAI_MODEL") ?? "";
    if (!isLegalAiConfigured({ enabled: Deno.env.get("LEGAL_AI_ENABLED") ?? "", apiKey, model })) {
      return json({ error: "not_configured" }, 503);
    }

    const useOfficialSearch = isOfficialSourceSearchEnabled(Deno.env.get("LEGAL_AI_WEB_SEARCH_ENABLED") ?? "", body.searchOfficialSources);
    if (body.searchOfficialSources === true && !useOfficialSearch) return json({ error: "search_unavailable" }, 503);

    const quota = await context.supabaseAdmin.rpc("lc_consume_legal_ai_quota", { p_user_id: userId });
    if (quota.error || !Array.isArray(quota.data) || !quota.data[0]) return json({ error: "service_unavailable" }, 503);
    if (!quota.data[0].allowed) return json({ error: "daily_limit" }, 429);

    let upstream: Response;
    const upstreamController = new AbortController();
    const upstreamTimeout = setTimeout(() => upstreamController.abort(), 25_000);
    const abortUpstream = () => upstreamController.abort(request.signal.reason);
    request.signal.addEventListener("abort", abortUpstream, { once: true });
    try {
      upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify(buildLegalAiRequest({
          model,
          instructions: SYSTEM_INSTRUCTIONS[locale],
          input: question.text,
          searchOfficialSources:useOfficialSearch
        })),
        signal: upstreamController.signal
      });
      if (!upstream.ok) return json({ error: upstream.status === 429 ? "provider_busy" : "provider_unavailable" }, upstream.status === 429 ? 429 : 502);
      const response: unknown = await upstream.json();
      const answer = extractResponseText(response);
      if (!answer) return json({ error: "empty_answer" }, 502);
      return json({ answer, remainingToday: Number(quota.data[0].user_remaining), ...(useOfficialSearch ? { sources:extractResponseSources(response), retrievedAt:new Date().toISOString() } : {}) });
    } catch {
      if (request.signal.aborted) return json({ error: "request_cancelled" }, 499);
      return json({ error: "provider_unavailable" }, 502);
    } finally {
      clearTimeout(upstreamTimeout);
      request.signal.removeEventListener("abort", abortUpstream);
    }
  })
};
