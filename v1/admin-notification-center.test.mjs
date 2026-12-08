import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('notification center is wired to a translated, explicit admin workflow', () => {
  const html = read('admin.html');
  const js = read('admin.js');
  assert.match(html, /id="notificationPanel"/);
  assert.match(html, /<p id="notificationIntro"[^>]*data-copy="notificationIntro"/);
  assert.match(html, /notificationTitleKk/);
  assert.match(html, /notificationTitleRu/);
  assert.match(html, /notificationTitleEn/);
  assert.match(html, /data-notification-action="publish"/);
  assert.match(html, /admin\.js\?v=admin-academy-source-v4/);
  assert.match(js, /notification-center/);
  assert.match(js, /lc_admin_notification_list/);
  assert.match(js, /lc_admin_notification_save/);
  assert.match(js, /notificationPublishConfirm/);
  assert.match(js, /notificationArchiveConfirm/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(js, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ notificationTitle:`));
  assert.match(js, /const title=row\[`title_\$\{lang\}`\]/);
  assert.match(js, /notificationBusy=false; await loadNotifications\(\)/);
});

test('every static admin element lookup exists in the admin document', () => {
  const html = read('admin.html');
  const js = read('admin.js');
  const declared = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  const lookedUp = new Set([
    ...[...js.matchAll(/byId\(['"]([^'"]+)['"]\)/g)].map(match => match[1]),
    ...[...js.matchAll(/document\.getElementById\(['"]([^'"]+)['"]\)/g)].map(match => match[1]),
    ...[...js.matchAll(/document\.querySelector(?:All)?\(['"]#([A-Za-z][\w-]*)/g)].map(match => match[1])
  ]);
  assert.deepEqual([...lookedUp].filter(id => !declared.has(id)), []);
});

test('database migration limits public reads to live notices and gates admin writes', () => {
  const sql = read('supabase/migrations/20261205090000_admin_notification_center.sql');
  assert.match(sql, /create table lc_admin\.site_notifications/);
  assert.match(sql, /alter table lc_admin\.site_notifications enable row level security/);
  assert.match(sql, /revoke all on lc_admin\.site_notifications from public, anon, authenticated/);
  assert.match(sql, /create policy public_reads_live_notifications/);
  assert.match(sql, /auth\.jwt\(\)->>'aal' is distinct from 'aal2'/);
  assert.match(sql, /has_active_learner_session\(\)/);
  assert.match(sql, /m\.slug = 'notification-center'/);
  assert.match(sql, /status='published' and starts_at <= now\(\) and ends_at > now\(\)/);
  assert.match(sql, /security_invoker = true/);
  assert.match(sql, /notification\.published/);
  assert.match(sql, /notification\.restored/);
  assert.match(sql, /revision=n\.revision\+1/);
  assert.match(sql, /grant select on public\.site_notifications to anon, authenticated/);
  assert.doesNotMatch(sql, /service_role|iin|email|phone/i);
});

test('same-site notice links support HTML routes without allowing external or traversal paths', () => {
  const sql = read('supabase/migrations/20261207104457_admin_notification_local_paths.sql');
  assert.match(sql, /site_notifications_link_path_check check/);
  assert.match(sql, /A-Za-z0-9\._\/-/);
  assert.ok(sql.includes("link_path !~ '(^|/)([.][.]?)(/|$)'"));
  assert.ok(sql.includes("link_path !~ '^//'"));
  assert.ok(sql.includes("p_link_path !~ '^/[A-Za-z0-9._/-]*"));
  assert.ok(sql.includes("p_link_path ~ '(^|/)([.][.]?)(/|$)'"));
  assert.ok(sql.includes("p_link_path ~ '^//'"));
  assert.match(sql, /revoke all on function public\.lc_admin_notification_save/);
  assert.match(sql, /grant execute on function public\.lc_admin_notification_save/);
});

test('public notice link validation accepts local HTML pages and blocks external or traversal links', () => {
  const visual = read('visual.js');
  const match = visual.match(/function resolveNotificationHref\(path\) \{[\s\S]*?\n  \}/);
  assert.ok(match, 'public notification path validator is present');
  const resolveNotificationHref = new Function('window', `${match[0]}; return resolveNotificationHref;`)({
    location: { href: 'https://ort1n.github.io/legal-case/en.html', origin: 'https://ort1n.github.io' }
  });
  for (const [path, expected] of [
    ['/faq.html', 'https://ort1n.github.io/legal-case/faq.html'],
    ['/index.html', 'https://ort1n.github.io/legal-case/index.html'],
    ['/folder/page-v2.html', 'https://ort1n.github.io/legal-case/folder/page-v2.html']
  ]) {
    assert.equal(resolveNotificationHref(path), expected, `should resolve ${path}`);
  }
  for (const path of ['https://example.com/faq.html', '//example.com/faq.html', '/../../admin.html', '/./index.html', '/\\\\example.com/page', null, 42]) {
    assert.equal(resolveNotificationHref(path), null, `should reject ${path}`);
  }
});

test('public notifications are localized, text-only, and loaded without user credentials', () => {
  const visual = read('visual.js');
  const css = read('visual.css');
  const worker = read('sw.js');
  assert.match(visual, /rest\/v1\/site_notifications/);
  assert.match(visual, /credentials: 'omit'/);
  assert.match(visual, /title\.textContent = String\(row\[`title_\$\{language\}`\]/);
  assert.match(visual, /message\.textContent = String\(row\[`body_\$\{language\}`\]/);
  assert.doesNotMatch(visual, /innerHTML\s*=.*row|Authorization:\s*`Bearer/);
  assert.match(css, /\.lc-public-notification-list/);
  assert.match(worker, /legal-case-learning-shell-v170/);
  assert.match(worker, /visual\.js\?v=design-system-12/);
  assert.match(worker, /visual\.css\?v=global-redesign-11/);
});
