# LEGAL CORE alpha.1
Isolated dependency-free foundation in v1/. Run node --test v1/core.test.mjs with Node 22+. No production credentials, network calls, or database writes. All modules disabled by default. This is a preliminary JS module, not the final Next.js application; migrate to TypeScript after build/hosting audit.
Legacy app.js uses browser localStorage for users, admins, progress, bookmarks, certificates and audit. Do not trust these records as server identity or privileges. Do not clear or overwrite legacy keys. Import progress only after authenticated ownership verification and explicit migration design.
Before cloud integration: confirm deployment workflows, backup/restore, isolated test backend and legal data residency. No production migration. No real user data in fixtures.
