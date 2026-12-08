import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const [page, portal, adminHtml, adminJs, migration, indexMigration, rollback, worker, privacy, breadcrumbs] = await Promise.all([
  read('support.html'), read('support-portal.js'), read('admin.html'), read('admin.js'),
  read('supabase/migrations/20261205133000_admin_support_center.sql'), read('supabase/migrations/20261205140000_support_messages_author_index.sql'),
  read('supabase/rollback/20261205133000_admin_support_center.rollback.sql'), read('sw.js'), read('app.js'), read('breadcrumbs-v3.js')
]);

test('SUPPORT CENTER is a multilingual signed-in platform help portal, separate from CAMPUS', () => {
  assert.match(page, /id="supportAuth"/);
  assert.match(page, /id="supportTicketForm"/);
  assert.match(page, /id="supportTicketList"/);
  assert.match(page, /id="supportReplyForm"/);
  assert.match(page, /id="supportDeleteTicket"/);
  assert.match(portal, /lc_support_ticket_create/);
  assert.match(portal, /lc_support_ticket_list_mine/);
  assert.match(portal, /lc_support_ticket_messages_mine/);
  assert.match(portal, /lc_support_ticket_reply_mine/);
  assert.match(portal, /lc_support_ticket_close_mine/);
  assert.match(portal, /lc_support_ticket_delete_mine/);
  assert.match(portal, /normalizeDigits/);
  assert.match(portal, /CAMPUS/);
  assert.doesNotMatch(portal, /\.functions\.invoke\(['"]legal-ai|fetch\(['"]https?:/i);
  for (const locale of ['kk','ru','en']) assert.match(portal, new RegExp(`${locale}: \\{`));
});

test('support intake warns against sensitive data and sends no email or AI data', () => {
  assert.match(page, /account ID|аккаунт ID|аккаунтымның ID/i);
  assert.match(page, /CAMPUS/);
  assert.match(page, /ИИ-ға берілмейді|не передаются ИИ|not sent to AI/i);
  assert.doesNotMatch(page, /type="file"|type="email"/);
  assert.match(privacy, /delete a closed request/);
  assert.match(privacy, /закрытое обращение можно удалить/);
  assert.match(privacy, /жабылған өтінішті өшіруге болады/);
});

test('support storage is private and all database operations are owner- or module-gated', () => {
  assert.match(migration, /alter table lc_admin\.support_tickets enable row level security/);
  assert.match(migration, /alter table lc_admin\.support_messages enable row level security/);
  assert.match(migration, /revoke all on lc_admin\.support_tickets, lc_admin\.support_messages from public, anon, authenticated/);
  assert.match(migration, /t\.requester_id=auth\.uid\(\)/);
  assert.match(migration, /m\.slug='support-center'/);
  assert.match(migration, /auth\.jwt\(\)->>'aal'.*aal2/s);
  assert.match(migration, /has_active_learner_session/);
  assert.match(migration, /regexp_replace[\s\S]{0,180}>=12/);
  assert.match(migration, /v_count>=5/);
  assert.match(migration, /status<>'closed'\)\s*>=3/);
  assert.match(migration, /v_messages>=200/);
  assert.match(migration, /v_recent>=10/);
  assert.match(migration, /author_kind text not null check \(author_kind in \('requester', 'support'\)\)/);
  assert.match(indexMigration, /create index support_messages_author_id_idx on lc_admin\.support_messages\(author_id\)/);
  assert.match(migration, /status='closed'[\s\S]*Only a closed ticket can be deleted/);
  assert.match(migration, /drop constraint audit_events_action_check/);
  assert.match(migration, /support\.ticket_deleted/);
  assert.match(migration, /set search_path = ''/);
  assert.match(migration, /revoke all on function public\.lc_admin_support_ticket_list\(\) from public,anon/);
  assert.match(rollback, /Preserve support history and audit entries/);
  assert.doesNotMatch(rollback, /drop table|delete from|truncate/i);
});

test('admin queue uses the existing protected support-center module and text-safe rendering', () => {
  assert.match(adminJs, /module\.slug === 'support-center'/);
  assert.match(adminJs, /lc_admin_support_ticket_list/);
  assert.match(adminJs, /lc_admin_support_ticket_messages/);
  assert.match(adminJs, /lc_admin_support_ticket_reply/);
  assert.match(adminJs, /lc_admin_support_ticket_set_status/);
  assert.match(adminJs, /body\.textContent=message\.body/);
  assert.match(adminHtml, /id="supportCenterPanel"/);
  assert.match(adminHtml, /admin\.js\?v=admin-academy-source-v4/);
});

test('support portal is excluded from the offline cache and loaded with the shared release assets', () => {
  assert.match(worker, /NETWORK_ONLY = .*support/);
  assert.doesNotMatch(worker, /support\.html/);
  assert.match(worker, /legal-case-learning-shell-v165/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(page, /cloud-config\.js\?v=production-1/);
  assert.match(page, /support-portal\.js\?v=1/);
  assert.match(page, /breadcrumbs\.css\?v=breadcrumbs-1/);
  assert.match(page, /breadcrumbs-v3\.js/);
  assert.doesNotMatch(worker, /breadcrumbs-v3\.js/);
  assert.match(breadcrumbs, /'support\.html': 'support'/);
  for (const label of ['Қолдау орталығы', 'Центр поддержки', 'Support center']) assert.ok(breadcrumbs.includes(label));
});
