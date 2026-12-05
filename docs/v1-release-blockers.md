# v1-next alpha.21 release gate — NO GO

Current local candidate verification: Node test runner 34/34 pass; TypeScript `--noEmit` passes; Next production build generates 165 pages; local production server returns HTTP 200 for `/academy` and `/cases`. No browser automation, live staging auth, database restore, or production deploy verification was performed in this pass. Historical alpha.16 regression notes are superseded by current test results.

## Release blockers
- Confirm CI install, tests, typecheck, build; lock dependencies; browser E2E and accessibility/performance measurements.
- Isolated backend, backup/restore and migration rehearsal; verify RLS and server auth, MFA, role grants, privacy and Kazakhstan data residency.
- The v1-next alpha.21 builds all 150 published legacy cases directly from the canonical KZ/RU and English source files, with catalog consistency checks. Cases and Academy share this set. Academy category filtering, localized search, multiple-choice feedback, and explicit per-case progress are implemented. The records still need subject-matter/legal editorial review; other exercise formats and exam integrity remain incomplete.
- Persistent progress, server-authoritative grading, XP and rating idempotency; exam deadlines and competition integrity.
- Real moderation, age verification, reports/appeals, privacy and minor safeguards; forum remains closed.
- Complete localization, shared navigation, mobile testing, PWA install and offline browser tests; public offline materials limited to fallback page.
- No production release or beta with real personal data until gates pass.
