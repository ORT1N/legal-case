# v1-next alpha.22 release gate — NO GO

Current local candidate verification (7 December 2026): Node test runner 38/38 pass; TypeScript `--noEmit` passes; the locked Next.js 16.4.6 production build generates 165 pages; local production server returns HTTP 200 for Academy, Cases, Exam, and Account. The learning-position save compares cloud revisions, asks before replacing a different position, and returns a conflict instead of overwriting a concurrent change. PR #449 added pull-request CI; LEGAL CASE v1 validation run #514 and LEGAL CASE v7 static checks run #463 both passed for commit `5e3283a`. The PR remains draft pending an authenticated STAGING walkthrough. The test backend remains disabled in this local environment. No browser automation, database restore, or production deploy verification was performed in this pass. Historical alpha.16 regression notes are superseded by current test results.

## Release blockers
- Confirm CI install, tests, typecheck, build; lock dependencies; browser E2E and accessibility/performance measurements.
- Isolated backend, backup/restore and migration rehearsal; verify RLS and server auth, MFA, role grants, privacy and Kazakhstan data residency.
- The v1-next alpha.22 builds all 150 published legacy cases directly from the canonical KZ/RU and English source files, with catalog consistency checks. Cases and Academy share this set. Academy category filtering, localized search, multiple-choice feedback, and explicit per-case progress are implemented. The redesigned home now presents localized platform metrics and a shorter responsive route into the learning modules. The records still need subject-matter/legal editorial review; other exercise formats and exam integrity remain incomplete.
- Persistent progress, server-authoritative grading, XP and rating idempotency; exam deadlines and competition integrity.
- Real moderation, age verification, reports/appeals, privacy and minor safeguards; forum remains closed.
- Complete localization, shared navigation, mobile testing, PWA install and offline browser tests; public offline materials limited to fallback page.
- No production release or beta with real personal data until gates pass.
