import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

const UUID = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (request, context) => {
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > 1024) return json({ error: "invalid_request" }, 413);
    let body: unknown;
    try {
      const raw = await request.text();
      if (raw.length > 1024) return json({ error: "invalid_request" }, 413);
      body = JSON.parse(raw);
    } catch {
      return json({ error: "invalid_request" }, 400);
    }
    if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length !== 0) {
      return json({ error: "invalid_request" }, 400);
    }

    const claims = context.userClaims as { sub?: unknown; aal?: unknown } | undefined;
    const requesterId = typeof claims?.sub === "string" ? claims.sub.toLowerCase() : "";
    if (!UUID.test(requesterId) || claims?.aal !== "aal2") return json({ error: "forbidden" }, 403);

    const { data: modules, error: moduleError } = await context.supabase.rpc("lc_my_admin_modules");
    if (moduleError || !Array.isArray(modules) || !modules.some((module: { slug?: unknown }) => module.slug === "analytics-center")) {
      return json({ error: "forbidden" }, 403);
    }

    const { data, error } = await context.supabaseAdmin.rpc("lc_admin_analytics_summary");
    if (error || !data || typeof data !== "object" || Array.isArray(data)) return json({ error: "service_unavailable" }, 503);
    return json({ analytics: data });
  })
};
