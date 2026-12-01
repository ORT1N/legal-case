# Alpha.16 release gate — NO GO

Regression: 89 assertions across academy (10), case engine (11), simulator (8), exam (12), study tools (14), rewards (19), community/arena (17), executed from fetched source in a JS harness, not Node test runner. Seven simulated service-worker request checks passed. Full Next build, TypeScript and browser tests unverified; local GitHub DNS unavailable. CI workflow is push-triggered; connector only lists PR-triggered runs.

## Release blockers
- Confirm CI install, tests, typecheck, build; lock dependencies; browser E2E and accessibility/performance measurements.
- Isolated backend, backup/restore and migration rehearsal; verify RLS and server auth, MFA, role grants, privacy and Kazakhstan data residency.
- Preserve and migrate 150 legacy cases with legal review; academy lessons and other reviewed content missing; most formats are catalogs, not working trainers.
- Persistent progress, server-authoritative grading, XP and rating idempotency; exam deadlines and competition integrity.
- Real moderation, age verification, reports/appeals, privacy and minor safeguards; forum remains closed.
- Complete localization, shared navigation, mobile testing, PWA install and offline browser tests; public offline materials limited to fallback page.
- No production release or beta with real personal data until gates pass.
