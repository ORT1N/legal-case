import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('case draft expert review is private, MFA-gated, revision-pinned, and cannot publish', () => {
  const migration = read('supabase/migrations/20261206175319_case_draft_review_workflow.sql');
  const queueMigration = read('supabase/migrations/20261206182743_case_draft_review_queue.sql');
  const rollback = read('docs/sql/rollback-case-draft-review-workflow.sql');
  const draftMigration = read('supabase/migrations/20261205220728_case_draft_workspace.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /create table lc_admin\.case_draft_reviews/);
  assert.match(migration, /alter table lc_admin\.case_draft_reviews enable row level security/);
  assert.match(migration, /revoke all on lc_admin\.case_draft_reviews from public, anon, authenticated/);
  assert.match(migration, /lc_admin\.require_case_draft_access\(\)/);
  assert.match(draftMigration, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(draftMigration, /not legal_case_private\.has_active_learner_session\(\)/);
  assert.match(migration, /g\.role_name in \('owner', 'legal-expert'\)/);
  assert.match(migration, /g\.role_name in \('owner', 'content-admin', 'education-admin'\)/);
  assert.match(migration, /v_actor = v_review\.submitted_by or v_actor = v_author/);
  assert.match(migration, /v_latest is distinct from p_revision/);
  assert.match(migration, /review_note !~ '\(\^\|\[\^0-9\]\)/);
  for (const rpc of ['lc_admin_case_draft_review_capabilities','lc_admin_case_draft_review_list','lc_admin_case_draft_review_submit','lc_admin_case_draft_review_decide']) {
    assert.match(migration, new RegExp(`revoke all on function public\\.${rpc}`));
    assert.match(migration, new RegExp(`grant execute on function public\\.${rpc}[\\s\\S]+to authenticated`));
    assert.match(script, new RegExp(`rpc\\('${rpc}'`));
  }
  assert.doesNotMatch(migration, /lc_admin_case_draft_publish|case_catalog/i);
  assert.match(rollback, /revoke all on function public\.lc_admin_case_draft_review_submit/);
  assert.match(rollback, /retain|preserve/i);
  assert.match(queueMigration, /create function public\.lc_admin_case_draft_review_queue\(\)/);
  assert.match(queueMigration, /role_name in \('owner', 'legal-expert'\)/);
  assert.match(queueMigration, /r\.submitted_by <> v_actor/);
  assert.match(queueMigration, /d\.author_id <> v_actor/);
  assert.match(queueMigration, /max\(latest\.revision\)/);
  assert.match(queueMigration, /limit 100/);
  assert.match(queueMigration, /revoke all on function public\.lc_admin_case_draft_review_queue\(\) from public, anon, authenticated/);
  assert.match(queueMigration, /grant execute on function public\.lc_admin_case_draft_review_queue\(\) to authenticated/);
  assert.match(queueMigration, /case_draft_reviews_pending_queue_idx/);
  assert.match(html, /id="caseDraftSubmitReview"[^>]*hidden/);
  assert.match(html, /id="caseDraftReviewPanel"[^>]*hidden/);
  assert.match(html, /id="caseDraftReviewQueue"[^>]*hidden/);
  assert.match(html, /caseDraftReviewIntro/);
  assert.match(script, /rpc\('lc_admin_case_draft_review_queue'\)/);
  assert.match(script, /open\.dataset\.reviewOpenDraft = row\.draft_id/);
  assert.match(script, /detail\.textContent = `\$\{title\}/);
  assert.match(script, /caseDraftReviewStale/);
  assert.match(script, /textContent = row\.review_note/);
  assert.doesNotMatch(script, /innerHTML\s*=\s*row\.review_note/);
  for (const locale of ['kk','ru','en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{[\\s\\S]+?caseDraftReviewApproved`));
});
