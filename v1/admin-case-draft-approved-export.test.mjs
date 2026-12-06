import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('only the current expert-approved draft revision can be downloaded by an MFA case administrator', () => {
  const migration = read('supabase/migrations/20261206193000_case_draft_approved_export.sql');
  const rollback = read('supabase/rollback/20261206193000_case_draft_approved_export.rollback.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /lc_admin\.require_case_draft_access\(\)/);
  assert.match(migration, /g\.role_name in \('owner', 'content-admin', 'education-admin', 'legal-expert'\)/);
  assert.match(migration, /r\.status = 'approved'/);
  assert.match(migration, /d\.revision = p_revision/);
  assert.match(migration, /select max\(latest\.revision\)/);
  assert.match(migration, /d\.state = 'draft'/);
  assert.match(migration, /revoke all on function public\.lc_admin_case_draft_approved_export\(uuid, integer\) from public, anon, authenticated/);
  assert.match(migration, /grant execute on function public\.lc_admin_case_draft_approved_export\(uuid, integer\) to authenticated/);
  assert.match(rollback, /drop function if exists public\.lc_admin_case_draft_approved_export/);
  assert.match(script, /rpc\('lc_admin_case_draft_approved_export'/);
  assert.match(script, /row\.status === 'approved' && row\.is_latest === true/);
  assert.match(script, /kind: 'legal-case-approved-draft'/);
  assert.match(script, /new Blob\(\[`\$\{JSON\.stringify\(bundle, null, 2\)\}/);
  assert.match(html, /case-export=1/);
  assert.doesNotMatch(migration, /(?:^|\n)\s*(?:insert into|update|delete from)|case_catalog/i);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{[\\s\\S]+?caseDraftApprovedExport:`));
});
