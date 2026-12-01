# Alpha.18 isolated integration gate
No production changes. Do not use real personal data.
Docker and Supabase CLI are required for a local disposable Supabase stack; alternatively use a separately approved free test project. Never link the production project.
For a separate hosted test project, set LEGAL_TEST_BACKEND=enabled, LEGAL_TEST_PROJECT_REF and LEGAL_TEST_PUBLISHABLE_KEY in untracked server environment only. Known production ref is rejected. Leave disabled until review.
Apply docs/sql/v1-learning-position-review.sql only after confirming target identity. Create two synthetic confirmed email accounts A/B. Obtain their access tokens through the test project's Auth UI. Use separate browser sessions.
Acceptance: A saves academy/test-a position 1, B saves same item position 2. A reads only 1; B reads only 2. Direct REST attempts by A to insert or update B's user_id must fail or affect zero rows; B's record remains unchanged. Anonymous requests must fail. Repeat after logout and token expiry. Test both API and direct REST, since RLS must protect against bypassing the application.
No official grades, XP or certificates are stored in this table. Do not use user-supplied position as proof of completion.
No production release until actual SQL/RLS tests, MFA, backup/restore, browser tests and privacy review pass.
