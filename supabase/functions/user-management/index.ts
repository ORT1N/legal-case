import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";
import { ACCOUNT_PAGE_SIZE, projectAdminAccountPage } from "./core.mjs";

const UUID = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (request, context) => {
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    const claims = context.userClaims as { sub?: unknown; aal?: unknown } | undefined;
    const requesterId = typeof claims?.sub === "string" ? claims.sub.toLowerCase() : "";
    if (!UUID.test(requesterId)) return json({ error: "forbidden" }, 403);
    if (claims?.aal !== "aal2") return json({ error: "forbidden", code: "second_factor_required" }, 403);

    const { data: modules, error: moduleError } = await context.supabase.rpc("lc_my_admin_modules");
    if (moduleError) return json({ error: "access_check_unavailable" }, 503);
    if (!Array.isArray(modules) || !modules.some((module: { slug?: unknown }) => module.slug === "user-management")) {
      return json({ error: "forbidden", code: "user_management_access_required" }, 403);
    }

    const { data: grants, error: grantError } = await context.supabase.rpc("lc_role_access_grants");
    if (grantError) return json({ error: "access_check_unavailable" }, 503);
    if (!Array.isArray(grants) || !grants.some((grant: { target_account_id?: unknown; role_name?: unknown; module_slug?: unknown; is_active?: unknown }) =>
      typeof grant.target_account_id === "string"
      && grant.target_account_id.toLowerCase() === requesterId
      && grant.role_name === "owner"
      && grant.module_slug === "user-management"
      && grant.is_active === true
    )) return json({ error: "forbidden", code: "owner_access_required" }, 403);

    let body: Record<string, unknown>;
    try {
      const raw = await request.text();
      if (raw.length > 1024) return json({ error: "invalid_request" }, 413);
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return json({ error: "invalid_request" }, 400);
      body = parsed as Record<string, unknown>;
    } catch {
      return json({ error: "invalid_request" }, 400);
    }
    if (body.action === "list") {
      if (Object.keys(body).some((key) => !["action", "page"].includes(key))
        || !Number.isSafeInteger(body.page) || (body.page as number) < 1 || (body.page as number) > 10000) {
        return json({ error: "invalid_request" }, 400);
      }
      const { data, error } = await context.supabaseAdmin.auth.admin.listUsers({ page: body.page as number, perPage: ACCOUNT_PAGE_SIZE });
      if (error) return json({ error: "service_unavailable" }, 503);
      return json(projectAdminAccountPage(data?.users ?? []));
    }

    if (body.action !== "lookup" || Object.keys(body).some((key) => !["action", "accountId"].includes(key))) {
      return json({ error: "invalid_request" }, 400);
    }
    const accountId = typeof body.accountId === "string" ? body.accountId.trim().toLowerCase() : "";
    if (!UUID.test(accountId)) return json({ error: "invalid_request" }, 400);

    const { data, error } = await context.supabaseAdmin.auth.admin.getUserById(accountId);
    if (error) {
      if (error.status === 404) return json({ error: "not_found" }, 200);
      return json({ error: "service_unavailable" }, 503);
    }
    const user = data?.user;
    if (!user || typeof user.created_at !== "string" || !Number.isFinite(Date.parse(user.created_at))) {
      return json({ error: "not_found" }, 200);
    }

    const bannedUntil = typeof user.banned_until === "string" ? Date.parse(user.banned_until) : Number.NaN;
    return json({ account: {
      id: user.id.toLowerCase(),
      created_at: new Date(user.created_at).toISOString(),
      email_confirmed: Boolean(user.email_confirmed_at),
      restricted: Number.isFinite(bannedUntil) && bannedUntil > Date.now()
    } });
  })
};
