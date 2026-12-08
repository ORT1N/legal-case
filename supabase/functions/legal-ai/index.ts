import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";
import { handleLegalAiRequest } from "./shared/legal-ai-handler.mjs";

export default {
  fetch: withSupabase({ auth: "user" }, async (request, context) => handleLegalAiRequest(
    request,
    context.userClaims?.sub,
    {
      getEnv: (name: string) => Deno.env.get(name) ?? "",
      getAccountBanStatus: async (userId: string) => {
        const { data, error } = await context.supabaseAdmin.auth.admin.getUserById(userId);
        if (error || !data?.user) throw new Error("account_status_unavailable");
        return data.user.banned_until ?? null;
      },
      consumeQuota: (userId: string) => context.supabaseAdmin.rpc("lc_consume_legal_ai_quota", { p_user_id: userId })
    }
  ))
};
