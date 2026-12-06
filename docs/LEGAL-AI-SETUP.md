# LEGAL AI activation

The published KZ/RU/EN pages contain a consent-gated chat interface and call the authenticated `legal-ai` Supabase Edge Function. The function is deliberately fail-closed: it returns `not_configured` unless all three server environment values are present and `LEGAL_AI_ENABLED` is exactly `true`.

## Before activation

1. Decide which OpenAI API project and model to use and review its current API pricing, data controls, and budget controls. LEGAL CASE does not set an OpenAI budget for you. The function limits each account to 5 requests per UTC day and all accounts together to 50 requests per UTC day; these request caps are not a monetary spending cap.
2. In Supabase Dashboard → Edge Functions → Secrets, add `OPENAI_API_KEY` and `OPENAI_MODEL`. Never put the key in GitHub, website files, browser storage, or chat.
3. Keep the feature disabled while reviewing the setup. To activate it, add `LEGAL_AI_ENABLED` with the exact value `true` only after the API project, model, and spending controls are ready.
4. Sign in to LEGAL CASE to use the assistant. Every question requires the visible consent checkbox. Only that single question is sent. The UI may keep a conversation in memory while the page is open; it is cleared when the page closes and is never written to storage or learning progress. The provider receives the question text and processes it under its API policies.

The endpoint requires a verified Supabase user session. The question is capped at 1,400 characters, checked for a 12-digit IIN-like sequence, and rejected if one is found. Responses are requested with `store: false` and capped at 400 output tokens. A private database function enforces the account and global daily request limits; the usage table holds only account IDs, UTC dates, and counts, and old rows are removed during later quota checks. No case progress, notes, IIN field, or question text is stored by the quota migration.

The assistant is for general learning, not legal advice. It has no live legal search or verified citation retrieval; check current law in the official links on the page. A missing key, invalid model configuration, quota exhaustion, or unavailable provider keeps the fallback message available. The user can stop an in-flight request; the browser abort is relayed to the provider request. If a request reached the server, the daily quota may still be consumed.

## Rollback

1. Set `LEGAL_AI_ENABLED` to `false` or remove that setting to stop provider calls immediately.
2. Remove the `legal-ai` Edge Function deployment.
3. Apply `supabase/rollback/20261204120000_legal_ai_quota.rollback.sql` only if removing the quota objects is desired. That removes only this feature's daily request counters and helper; it does not affect accounts, learning records, or other schemas.
