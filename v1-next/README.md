# Isolated Next.js architecture · alpha.25
This Next.js app runs independently of the legacy static v1 site. The internal DemoSessions adapter is test-only and is not connected to STAGING Auth.

The Cases catalog is generated from the canonical root `cases.js` and `case-translations.en.js` data before development, tests, and builds. Generation fails if the 150 published records, localized answer sets, answer indexes, categories, or HTTPS source URLs are inconsistent. Cases and Academy reuse these same 150 records; the Academy adds category filtering, localized search, answer feedback, and per-case account progress. This does not claim legal editorial review or completion of other planned exercise formats or exam integrity. No canonical case content is rewritten by the generator.

## Static candidate and STAGING checks

Use Node 22.18 or newer. Run `npm ci`, `npm test`, `npm run typecheck`, and `npm run build` in this directory.

Copy `.env.example` to `.env.local` and set the STAGING project URL and publishable key. There is no `LEGAL_TEST_BACKEND` setting in the current app. Run `npm run dev` and open `/legal-case/account/`. Before testing confirmation or recovery, enable email confirmation and allow the exact local callback URL in STAGING Auth URL Configuration. Supabase's default SMTP only delivers to project organization members. PKCE links are completed in the same browser that requested them.

Academy, Cases, Simulator, Exam, and Study Tools provide explicit save and restore controls. They store one position per account and exercise. Exam timers, answers, and scores stay local to the current practice attempt. The browser checks for a confirmed account; Supabase Data API requests carry that account's session, and database grants plus row-level security enforce ownership for reads and writes.

Session handling uses the Supabase browser SDK with PKCE. The SDK stores the access and refresh tokens in browser storage and refreshes the session while the application is active. Script running under the app's origin could read the stored session, so script injection remains a security boundary. This is a static export: it has no progress API route or server-side session adapter. Progress reads and writes go directly from the browser through Supabase's Data API under the active user session and RLS. Logout revokes the current Supabase session. The PKCE redirect uses the current origin and fixed `/legal-case/account/` path, and Supabase must allowlist the deployment URL.

## Offline public site

After Next.js exports the site, the build creates `out/precache-manifest.json` from the generated static files and verifies that the HTML, local assets, `/legal-case/` base path, and `.nojekyll` deployment marker are present. The Service Worker downloads the public export in small batches on the first online visit, then serves cached pages, Next.js route data, scripts, styles, fonts, and images while offline. It handles only same-origin public files and bypasses requests with an `Authorization` header. Supabase progress and account data are fetched from Supabase and are not added to this cache. The browser must finish the online Service Worker install before this offline copy is available.

This candidate is not the production release. Do not replace the legacy site until an account-holder verifies registration, confirmation, login, logout, recovery, progress save/restore, local-data transfer, and backup/recovery against the intended project, and the remaining product modules pass their acceptance checks. Never put a service-role or secret key in this build.
