import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

const UUID = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
const LOCALES = new Set(["kk", "ru", "en"]);

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (request, context) => {
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    const claims = context.userClaims as { sub?: unknown; aal?: unknown; is_anonymous?: unknown } | undefined;
    const actorId = typeof claims?.sub === "string" ? claims.sub.toLowerCase() : "";
    if (!UUID.test(actorId) || claims?.aal !== "aal2" || claims?.is_anonymous === true) {
      return json({ error: "forbidden" }, 403);
    }

    let body: { locale?: unknown };
    try {
      const raw = await request.text();
      if (raw.length > 256) return json({ error: "invalid_request" }, 413);
      body = JSON.parse(raw);
    } catch {
      return json({ error: "invalid_request" }, 400);
    }
    const locale = typeof body.locale === "string" && LOCALES.has(body.locale) ? body.locale : "";
    if (!locale || Object.keys(body).some(key => key !== "locale")) return json({ error: "invalid_request" }, 400);

    const { data: modules, error: moduleError } = await context.supabase.rpc("lc_my_admin_modules");
    if (moduleError || !Array.isArray(modules) || !modules.some((module: { slug?: unknown }) => module.slug === "session-control")) {
      return json({ error: "forbidden" }, 403);
    }

    const jwt = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim() ?? "";
    if (!jwt) return json({ error: "forbidden" }, 403);

    const { error: auditError } = await context.supabase.rpc("lc_admin_session_control_audit", { p_locale: locale });
    if (auditError) return json({ error: "audit_unavailable" }, 503);

    const { error: revokeError } = await context.supabaseAdmin.auth.admin.signOut(jwt, "others");
    if (revokeError) return json({ error: "session_revoke_failed" }, 503);
    return json({ ok: true });
  })
};
