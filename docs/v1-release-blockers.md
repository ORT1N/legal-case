# v1-next alpha.22 release gate — NO GO (rechecked 7 December 2026)

Current candidate verification: the PR #503 main-push workflows passed the lockfile-based `npm ci`, v1-next tests, TypeScript check, and production build (post-merge LEGAL CASE v1 validation run 573). A separate local install without a lockfile passed 36/36 tests and typecheck; Next production build generated 165 pages, and a local production-server smoke check returned HTTP 200 for 14 public routes. The separate local install is supplementary, not the reproducible dependency gate. No browser E2E, real staging account-holder login, database restore rehearsal, or v1-next production deployment was verified. Historical alpha.16 notes are superseded.

## Release blockers
- Deployment/runtime architecture: the live GitHub Pages site still serves the root-level static application. `v1-next` is not its deployment artifact; its progress and account-config API routes are force-dynamic and use a server adapter restricted to the isolated STAGING project. That adapter is disabled by default. Do not publish this candidate by simply copying static assets or exposing a privileged key.
- End-to-end account and data gates: perform a real authorized STAGING login/MFA walkthrough, verify ownership/RLS and cross-device restore, and rehearse backup/restore and reversible migrations with synthetic records. Confirm privacy and Kazakhstan data-residency requirements before production use.
- The candidate builds the same 150 published legacy cases from canonical sources and tests catalog consistency, but those records still need legal/subject-matter editorial review. Additional practice formats, server-authoritative grading, exam deadlines and competition integrity remain incomplete.
- Real moderation, age verification, reports/appeals, and minor safeguards are not complete; the forum remains closed.
- Complete route/localization review, mobile-device and orientation testing, PWA install/offline browser tests, and measured accessibility/performance checks remain outstanding.
- Production release or beta use with real personal data remains NO GO until the runtime, data, content, and user-flow gates above pass.
