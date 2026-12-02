# LEGAL CASE Global Redesign — implementation status

Status reviewed against `main` revision `dbd00c8` on 2026-12-02 and the current cloud-progress work. This report distinguishes observed code from the intended acceptance criteria in `LEGAL-CASE-GLOBAL-REDESIGN.md`. A feature is not considered complete because a route, card, or database module name exists.

## Delivered in this change set

- Replaced the disabled `admin.html` notice with a real sign-in entry for the existing Supabase Auth account.
- Added TOTP enrollment and challenge flows. The application does not bypass the database requirement for an active MFA (`aal2`) session.
- Admin module visibility comes from the server-checked `public.lc_my_admin_modules()` RPC. The browser does not assign roles or read the private grants table.
- Added a responsive access dashboard that categorizes all 40 registered module slugs. It shows permissions only; it does not claim that the underlying module operations have been implemented.
- Centralized the public Supabase client configuration for the account and admin pages. No service-role or secret key is used.
- Added English to the cloud sign-in screen; KZ/RU/EN controls use the existing language preference.
- Added automated checks for the MFA gate, server-side access check, all 40 module names, local page resources, and the three admin languages.
- The additive `public.v1_case_progress` table is enabled in the selected production and staging Supabase projects with row-ownership policies and no DELETE privilege. It currently contains zero learner rows; no local answers have been transferred. Two pre-existing staging learning-position rows remain untouched.
- A data-preserving rollback script revokes table access without deleting the table or learner answers.
- No localStorage reset, paid service, AI provider, or CAMPUS intake was added.

## Design blocks

| Block | Current observed implementation | Status |
|---|---|---|
| 01 Concept | Premium Legal styling exists across the public pages. | Partial |
| 02 Palette | Shared navy/gold tokens and three accent choices exist; full WCAG contrast report is absent. | Partial |
| 03 Themes | Light/dark toggle exists; persistent system theme and all accessibility preferences are not unified. | Partial |
| 04 Typography | Current pages load Montserrat, Inter, and Noto Serif in different combinations; glyph and license review is not recorded. | Partial |
| 05 Identity | Existing logo and favicon are used. The complete adaptive identity/brand asset set is not present. | Partial |
| 06 Home | Responsive hero, learning cards, daily case, and basic counts exist. The specified 24-block guest/personal dashboard is incomplete. | Partial |
| 07 Header | Responsive navigation, language controls, account entry, and settings exist. Several specified header tools are absent. | Partial |
| 08 Navigation | Main routes, mobile menu, browser links, and legal/help routes exist. Global search/Ctrl+K, recent routes, configurable navigation, and breadcrumb behavior are incomplete. | Partial |
| 09 Cards | Shared cards are used on the home and content pages. All 18 card variants and their loading/error states are not implemented. | Partial |
| 10 Interactions | Forms, focus styles, modals, and some loading states exist. Cross-site consistency and operation-specific confirmations need review. | Partial |
| 11 Icons | A small inline SVG set replaces emoji in the main legal category chips. A complete reusable licensed icon library is not present. | Partial |
| 12 Motion | Reduced-motion handling exists. A complete motion system and manual motion preference are not verified. | Partial |
| 13 Case catalog | Search/filter/catalog behavior, URL state, empty state, and regression checks exist. Filter coverage and scale testing against larger datasets remain. | Partial |
| 14 Trainer | Case practice and scoring remain local by default. An account holder can explicitly compare answers, upload cloud-missing answers, replace selected conflicts, or restore missing cloud answers. Other requested exercise formats are incomplete. | Partial |
| 15 LEGAL AI | Local legal-reference pages have official sources and explain that AI is unavailable. There is no model endpoint or secure server-side AI proxy. | Safe fallback |
| 16 Education | Academy preview, lessons, and exam controls exist. Course depth, verified exam results, and certificate issuance are incomplete. | Partial |
| 17 Personal account | Legacy local profile and separate email-based cloud account remain separate. A consent-based transfer tool syncs case answer indexes; IIN, names, email, and contact details stay out of its payload. Full account migration and seamless cross-device synchronization are incomplete. | Partial |
| 18 LEGAL ADMIN | Production has 40 module records and 12 accepted role names. Admin entry now requires Auth + TOTP + the protected RPC. User/role CRUD, operation screens, approval flows, audit trails, and the rest of the 40 module actions are not implemented. | Foundation delivered; modules incomplete |
| 19 Mobile/PWA | Public layouts include responsive rules and a production offline learning shell. The service worker caches static learning assets only and excludes authenticated pages and learner records. A full physical-device matrix remains. | Partial |
| 20 Footer | Public footer contains privacy/help/source links and build revision support. The complete institutional footer and legal document review are incomplete. | Partial |

## Release checks and remaining gates

- `node --test v1/*.test.mjs`: 35 tests pass locally, including consent gates, conflict handling, local restore, payload shape, and RLS migration checks. GitHub Actions validation for the current cloud-progress change is pending.
- `node --check` passes for `admin.js`, `cloud-auth.js`, `cloud-config.js`, `app.js`, and shared scripts.
- At release commit `981c415`, GitHub Actions completed `npm ci`, Next.js tests, TypeScript typecheck, and production build successfully. The local host does not have `npm`, so those package commands were verified in CI.
- GitHub Pages build and deployment completed successfully for `981c415`; the live `build-info.json` reports the same revision, and the live admin/auth pages and client assets return HTTP 200 with the updated controls.
- Browser sign-in and TOTP enrollment with the account holder's authenticator, physical-device checks, screen-reader checks, and measured performance checks remain outstanding.
- The production Supabase security advisory currently reports leaked-password protection disabled and three authenticated-callable `SECURITY DEFINER` functions. Those findings require a deliberate review; no production setting or schema was changed here.
- Admin module access was previously granted to the new account for one year (expires 2027-12-02). The dashboard's real MFA enrollment/sign-in must be completed by the account holder; no password or one-time code is collected by this workflow.
- The TЗ does not define the role-to-module permission matrix, two-person approval rules in executable detail, or legal grounds for processing account/IIN data. These are not invented in this implementation.
- The shared English home and account screens do not mean that the full legal case and learning content has been translated. The English home currently discloses the KZ/RU content limitation.

## Safe rollout and rollback

The implementation is isolated on `codex/global-redesign-secure-admin`. The pre-change source remains on `backup/global-redesign-baseline-cd44fd5`, with the prior `backup/global-redesign-baseline-4f7796f` also retained. The code changes are additive at the app layer; rollback is to revert this change set. No Supabase schema or learner data is altered by this branch.
