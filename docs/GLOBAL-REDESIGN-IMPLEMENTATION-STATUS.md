# LEGAL CASE Global Redesign — implementation status

Implementation reviewed against live release revision `16ae63b` on 2026-12-02. This report distinguishes observed code from the intended acceptance criteria in `LEGAL-CASE-GLOBAL-REDESIGN.md`. A feature is not considered complete because a route, card, or database module name exists.

## Delivered in this change set

- Replaced the disabled `admin.html` notice with a real sign-in entry for the existing Supabase Auth account.
- Added TOTP enrollment and challenge flows. The application does not bypass the database requirement for an active MFA (`aal2`) session.
- Admin module visibility comes from the server-checked `public.lc_my_admin_modules()` RPC. The browser does not assign roles or read the private grants table.
- Added the first operational admin module, Translation Center: authorized users can create versioned KZ/RU/EN translation drafts and review prior revisions. Drafts do not publish or alter the live site. Writes require an active module grant, AAL2, active-session validation, a non-banned account, a valid resource key and locale, a 1–4,000-character body, and an expected revision; concurrent writes are serialized. Production currently has zero draft revisions, so no existing text was changed.
- Added a responsive access dashboard that categorizes all 40 registered module slugs. It shows permissions only; it does not claim that the underlying module operations have been implemented.
- Centralized the public Supabase client configuration for the account and admin pages. No service-role or secret key is used.
- Added English to the cloud sign-in screen; KZ/RU/EN controls use the existing language preference.
- Added an English interface option for the case catalog and trainer controls. Case descriptions, answer options, explanations, and legal citations remain in Kazakh/Russian and are disclosed as such.
- Added an English interface for LEGAL CODE search, filters, notices, and legal-area labels. Glossary terms and definitions remain in Kazakh/Russian and the page says so explicitly.
- Added English UI and content for Goals, Methodology, FAQ, and Team pages. The FAQ now explains the legacy IIN form, email-based cloud sign-in, and the inactive official certificate verification status without claiming those features are complete.
- Updated the methodology and FAQ to match the 16 categories in the current catalog. The PWA shell now reloads once after an offline-shell update so users do not remain on a mixed old/new interface.
- Restored the mobile menu button on both homepages, with a 44 px touch target, expanded-state announcements, and close-on-selection, outside click, or Escape behavior. Both homepages display the 16 categories present in the case catalog.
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
| 06 Home | Responsive hero, learning cards, daily case, and count of 16 catalog categories exist. The specified 24-block guest/personal dashboard is incomplete. | Partial |
| 07 Header | The mobile menu is visible and keyboard dismissible, with 44 px touch target. Language controls and account entry exist; several specified header tools are absent. | Partial |
| 08 Navigation | Main routes, mobile menu, browser links, and legal/help routes exist. A local KZ/RU/EN section search is available from the navigation and with Ctrl/Command+K. Search now shows up to five recently opened public sections on this device, with an explicit clear action; account pages are excluded. Configurable navigation and breadcrumb behavior remain incomplete. | Partial |
| 09 Cards | Shared cards are used on the home and content pages. All 18 card variants and their loading/error states are not implemented. | Partial |
| 10 Interactions | Forms, focus styles, modals, and some loading states exist. Cross-site consistency and operation-specific confirmations need review. | Partial |
| 11 Icons | A small inline SVG set replaces emoji in the main legal category chips. A complete reusable licensed icon library is not present. | Partial |
| 12 Motion | Reduced-motion handling exists. A complete motion system and manual motion preference are not verified. | Partial |
| 13 Case catalog | Search/filter/catalog behavior, URL state, empty state, and regression checks exist. English controls and area labels are available, with a clear KZ/RU content notice. LEGAL CODE now also has an English interface but retains KZ/RU definitions. Filter coverage and scale testing against larger datasets remain. | Partial |
| 14 Trainer | Case practice and scoring remain local by default. An account holder can explicitly compare answers, upload cloud-missing answers, replace selected conflicts, or restore missing cloud answers. Other requested exercise formats are incomplete. | Partial |
| 15 LEGAL AI | Local legal-reference pages have official sources and explain that AI is unavailable. There is no model endpoint or secure server-side AI proxy. | Safe fallback |
| 16 Education | Academy preview, lessons, and exam controls exist. Course depth, verified exam results, and certificate issuance are incomplete. | Partial |
| 17 Personal account | Legacy local profile and separate email-based cloud account remain separate. A consent-based transfer tool syncs case answer indexes; IIN, names, email, and contact details stay out of its payload. Full account migration and seamless cross-device synchronization are incomplete. | Partial |
| 18 LEGAL ADMIN | Production has 40 module records and 12 accepted role names. Admin entry now requires Auth + TOTP + the protected RPC. User/role CRUD, operation screens, approval flows, audit trails, and the rest of the 40 module actions are not implemented. | Foundation delivered; modules incomplete |
| 19 Mobile/PWA | Public layouts include responsive rules and a production offline learning shell. The service worker caches static learning assets only and excludes authenticated pages and learner records. A full physical-device matrix remains. | Partial |
| 20 Footer | Public footer contains privacy/help/source links and build revision support. The complete institutional footer and legal document review are incomplete. | Partial |

## Release checks and remaining gates

- `node --test v1/*.test.mjs`: 46 tests pass on the reviewed change set, covering admin access gates, translation draft safeguards, cloud progress safeguards, content languages, the 16-category count, PWA update behavior, mobile navigation, and local recent-section history/navigation.
- `node --check` passes for `admin.js`, `cloud-auth.js`, `cloud-config.js`, `app.js`, and shared scripts.
- At release commit `7da2e83`, GitHub Actions completed the Node regression suite, `npm ci`, Next.js tests, TypeScript typecheck, and production build successfully. The local host does not have `npm`, so package commands were verified in CI.
- GitHub Pages deployment completed successfully for `16ae63b77d984f8c9f8a42eedd77eb5abb06b641`; the live `build-info.json` reports that full revision. The live `admin.html` responds with HTTP 200 and contains the Translation Center panel and cache-busted asset version. The public offline shell is v7 and loads search script v2. The live homepage opens the KZ/RU/EN recent-section search, and Academy now has the same visible search trigger. Goals and FAQ pages render translated English content after initialization. The mobile menu opens and closes using Escape at a 390 px viewport. The case catalog contains 16 categories and both homepage counts match.
- GitHub Actions reported no PR workflow runs for #30. The 46 local regression tests, JavaScript syntax check, database checks, and direct Pages revision check were used for this release; no Actions result is claimed.
- Browser sign-in and TOTP enrollment with the account holder's authenticator, physical-device checks, screen-reader checks, and measured performance checks remain outstanding.
- The public section search and recent history use browser storage only, allowlist public page paths, exclude the account route, cap history at five, and provide a clear action. Browser verification on a local preview confirmed visit recording and clearing.
- PR #26, merged as `60e3980`, updates the service-worker shell to v7 and loads the revised search script; PR #28, merged as `a031f78`, adds the visible search button to Academy. Both revisions are confirmed live.
- Supabase migration `admin_session_parity` is applied to production (`20261202165414`) and staging (`20261202165243`). Direct read-only checks confirmed both `lc_my_admin_modules()` definitions require AAL2, validate the active session, and reject banned accounts. The production translation-center owner grant is active; staging has no owner grant. The production translation revision table remains RLS-enabled and empty.
- Supabase migration `translation_input_validation` is applied to production (`20261202165659`) and staging (`20261202165712`). Direct read-only checks confirmed server-side key, locale, revision, and body-size validation in both projects; translation revision rows remain zero.
- The production Supabase security advisor reports three private `lc_admin` tables with RLS and no policies (INFO), three authenticated-callable `SECURITY DEFINER` RPCs (WARN; each has explicit in-function authorization and restricted execute grants), and leaked-password protection disabled (WARN). Performance INFO findings: an unindexed module foreign key and an unused learning-position index. These advisor results were checked after the production migration; no unrelated advisor remediation was applied.
- Translation editing was verified in a local browser using a fake session and in-memory mock RPC only. The account holder still needs to test real Auth + authenticator sign-in; no credentials or one-time codes were collected.
- Admin module access was previously granted to the new account for one year (expires 2027-12-02). The dashboard's real MFA enrollment/sign-in must be completed by the account holder; no password or one-time code is collected by this workflow.
- The TЗ does not define the role-to-module permission matrix, two-person approval rules in executable detail, or legal grounds for processing account/IIN data. These are not invented in this implementation.
- The shared English home and account screens do not mean that the full legal case and learning content has been translated. The English home currently discloses the KZ/RU content limitation.

## Safe rollout and rollback

Cloud progress shipped in PR #15 at `7447a17`; the English catalog shipped in PR #16 at `7da2e83`; accessible mobile navigation shipped in PR #18 at `b3709a7`; count consistency shipped in PR #19 at `74ba105`; the LEGAL CODE English interface shipped in PR #20 at `8143617`; English public content plus the service-worker refresh fix shipped in PR #21 at `28c3b56`; multilingual local section search shipped in PR #22 at `4e82339`; the search layout adjustment shipped in PR #23 at `1aa9bb3`; the offline cache/CSS refresh shipped in PR #24 at `e6d55a8`; recent-section history shipped in PR #26 at `60e3980`; the status report was refreshed in PR #27; the Academy search trigger shipped in PR #28 at `a031f78`; and Translation Center draft editing plus production/staging admin-session parity shipped in PR #30 at `16ae63b` and are confirmed live. The pre-change source remains on `backup/global-redesign-baseline-cd44fd5`, with the prior `backup/global-redesign-baseline-4f7796f` retained. Revert application code to roll back the interface; `rollback-translation-owner-draft-access.sql` restores content-admin-only draft writes and retains all revisions; `rollback-translation-input-validation.sql` restores the prior owner/content-admin RPC while the table constraints continue to enforce key, locale, and body limits. Reverting the admin session migration would weaken production security and is not part of the ordinary UI rollback. Keep the Supabase tables and any future learner rows. No account data, localStorage, case content, or progress was migrated or deleted.
