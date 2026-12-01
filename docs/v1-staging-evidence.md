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
