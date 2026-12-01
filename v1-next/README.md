# Isolated Next.js architecture
This Next.js app runs independently of the static v1 preview. The internal DemoSessions test adapter is separate from STAGING Auth.

## Alpha.19 STAGING

Use Node 22.18 or newer. Run `npm ci`, `npm test`, `npm run typecheck`, and `npm run build` in this directory.

Copy `.env.example` to `.env.local`. Set `LEGAL_TEST_BACKEND=enabled` and supply the publishable key from LEGAL CASE STAGING (`rtnhwidbopocjpaxtnrb`). Start Next.js and open `/account`. Enable email confirmation and allow the app's exact `/account` URL in STAGING Auth URL Configuration to use confirmation and recovery links. Supabase's default SMTP only delivers to project organization members. PKCE links are completed in the same browser that requested them.

Academy, Cases, Simulator, Exam, and Study Tools provide explicit save and restore controls. They store one position per account and exercise. Exam timers, answers, and scores stay local to the current practice attempt. The service checks for a confirmed account and the database uses the active session and row ownership for reads and writes.
