# STAGING verification

## Alpha.18

Applied the reviewed learning-position SQL to Supabase STAGING (`rtnhwidbopocjpaxtnrb`). A transaction with synthetic users and simulated JWT claims verified own reads and updates, cross-user write denial and anonymous isolation. The transaction was rolled back. The security advisor reported no findings at that point.

## Alpha.19 — 2026-12-01

- A separate rollback-only SQL check verified own-row visibility with an active session and no visibility with an expired or revoked session.
- Local Next.js connected to STAGING. Without sign-in, the progress API returned HTTP 401. The live Supabase Auth and Data API endpoints also rejected anonymous access to the user and progress resources.
- Both authorized test mailboxes completed email confirmation. Manual password sign-in worked for both accounts. Automatic sign-in through the confirmation callback was not verified.
- In the browser, the first account saved a position in case `lc-1` and restored it after a reload. After sign-out and account change, the second account initially saw an empty position, then saved a different position and restored it after a reload. Both accounts signed out successfully. Browser tests used real STAGING sessions.
- The password recovery request was rate-limited. Mail receipt, the recovery callback, password change and sign-in with the replacement password remain unverified. Live direct REST cross-owner writes were not tested.

The backend is disabled by default and pinned to STAGING when enabled. Production Supabase was not changed.

## Alpha.25 — 2026-12-08 read-only API and policy recheck

- The local candidate build is configured for the active STAGING project (`rtnhwidbopocjpaxtnrb`); the configured public key matched the enabled STAGING publishable key. The key value was not logged or included in this report.
- The STAGING Auth health endpoint returned HTTP 200. Direct unauthenticated requests to `v1_case_progress` and `v1_learning_position` with `limit=0` returned permission denied; no learner rows were read. The anonymous OpenAPI root also rejected access. These are unauthenticated permission checks, not proof of a successful signed-in flow.
- Read-only catalog checks of `v1_case_progress`, `v1_learning_position`, and `v1_academy_exam_result` found RLS enabled and three policies per table in both STAGING and PRODUCTION. `anon` has no SELECT grant. `authenticated` has SELECT and INSERT grants on all three; UPDATE is granted only on case progress and learning position. This confirms matching table-level grants and RLS presence, not the full semantics of each policy or an active-session browser flow.
- A follow-up inspected all nine live policies and the helper they call. Every policy is restricted to `authenticated`, checks `auth.uid() = user_id`, and requires `legal_case_private.has_active_learner_session()`. In both projects that helper is `SECURITY DEFINER` with an empty `search_path`, cannot be executed by `anon`, and checks the JWT session against `auth.sessions`, session expiry, confirmed email, non-anonymous account status, and active ban status. This closes the apparent anonymous-session gap from a text-only policy scan; no RLS change is needed.
- A fresh static candidate build passed 71/71 candidate tests, TypeScript checking, and static-export verification (193 HTML pages, 3,578 same-origin references, 702 offline assets). A scan found no privileged Supabase key patterns. The canonical generator reported all 150 published cases unchanged. No database, account, learner row, or production setting was changed.

Account-holder verification of confirmation, sign-in, recovery, progress save/restore, and the candidate callback URL remains outstanding. The direct REST permission denials above are expected for anonymous requests and should not be treated as a signed-in API outage.
