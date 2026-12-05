# Isolated Next.js architecture · alpha.22
This Next.js app runs independently of the static v1 preview. The internal DemoSessions test adapter is separate from STAGING Auth.

The Cases catalog is generated from the canonical root `cases.js` and `case-translations.en.js` data before development, tests, and builds. Generation fails if the 150 published records, localized answer sets, answer indexes, categories, or HTTPS source URLs are inconsistent. Cases and Academy reuse these same 150 records; the Academy adds category filtering, localized search, answer feedback, and per-case account progress. This does not claim legal editorial review or completion of other planned exercise formats or exam integrity. No canonical case content is rewritten by the generator.

## Alpha.19 STAGING

Use Node 22.18 or newer. Run `npm ci`, `npm test`, `npm run typecheck`, and `npm run build` in this directory.

Copy `.env.example` to `.env.local`. Set `LEGAL_TEST_BACKEND=enabled` and supply the publishable key from LEGAL CASE STAGING (`rtnhwidbopocjpaxtnrb`). Start Next.js and open `/account`. Enable email confirmation and allow the app's exact `/account` URL in STAGING Auth URL Configuration to use confirmation and recovery links. Supabase's default SMTP only delivers to project organization members. PKCE links are completed in the same browser that requested them.

Academy, Cases, Simulator, Exam, and Study Tools provide explicit save and restore controls. They store one position per account and exercise. Exam timers, answers, and scores stay local to the current practice attempt. The service checks for a confirmed account and the database uses the active session and row ownership for reads and writes.

Session handling uses the Supabase browser SDK with PKCE. The SDK stores the access and refresh tokens in browser storage and refreshes the session while the application is active. Script running under the app's origin could read the stored session, so script injection remains a security boundary. The progress API requires an explicit Bearer header, verifies the identity with Supabase Auth and checks active-session ownership again via RLS. Logout revokes the current Supabase session. The PKCE redirect uses the current origin and fixed `/account` path, and Supabase must allowlist the deployment URL.
