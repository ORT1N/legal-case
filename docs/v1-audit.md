# LEGAL CASE 1.0 — baseline audit

2026-12-01. Development branch: develop/legal-case-1.0, based on main. No production database writes.

## Observed baseline
- Existing index.html uses static HTML/CSS/JS, Montserrat, KZ/RU navigation and existing logo.png. README.md and package.json were not found at root.
- Supabase project active, PostgreSQL 17, eu-central-1.
- 150 cases; 1 auth user; profiles, progress, bookmarks and attempts report 0 rows. RLS enabled on all five public tables. Migration legal_case_core_rls exists.
- Security advisor warns leaked password protection disabled. RLS policies still require verification. Investigate missing profile without altering account.

## Safety gates
- Preserve main and all existing data, including browser-local progress. Branch isolation is not database isolation.
- Before migrations: inventory repository, deployment workflows, auth integration and storage; verify backup and restore; establish isolated test backend with synthetic users; review Kazakhstan data residency requirements.
- No production migrations or paid services until prerequisites are satisfied. Never expose privileged keys.
- New UI: Premium Legal, KZ/RU/EN, accessible navigation, modular TypeScript architecture subject to hosting audit. Existing static deployment may require a separate build pipeline.
- Release only after functional, security, migration, legal content and accessibility acceptance. No placeholders presented as working features.

## Status
Initial read-only audit complete; full audit, backup, build and acceptance tests pending.
