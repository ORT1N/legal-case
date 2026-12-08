import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('cloud-auth.html');
const app = read('cloud-auth.js');
const css = read('cloud-auth.css');

test('the signed-in cloud account shows only its own UUID and offers localized copy', () => {
  const accountStart = html.indexOf('<div id="account"');
  const account = html.slice(accountStart, html.indexOf('<div class="cloud-actions"', accountStart));
  assert.match(account, /id="accountUidPanel"[^>]*hidden/);
  assert.match(account, /id="accountUidValue" dir="ltr"/);
  assert.match(account, /id="copyAccountUid"[^>]*data-text="copyAccountUid"/);
  assert.match(account, /id="accountUidStatus" role="status" aria-live="polite"/);

  const render = app.slice(app.indexOf('const hasAccountUid'), app.indexOf('const canSyncDesign'));
  assert.match(render, /session\?\.user\?\.id/);
  assert.match(render, /session\.user\.is_anonymous !== true/);
  assert.match(render, /el\('accountUidValue'\)\.textContent = hasAccountUid \? session\.user\.id : ''/);
  assert.match(render, /el\('accountUidPanel'\)\.hidden = !ready \|\| !hasAccountUid \|\| recoveryMode/);

  for (const locale of ['kk', 'ru', 'en']) {
    const entry = app.slice(app.indexOf(`    ${locale}: {`), app.indexOf(`    ${locale === 'kk' ? 'ru' : locale === 'ru' ? 'en' : 'kk'}: {`, app.indexOf(`    ${locale}: {`) + 8));
    for (const key of ['accountUidTitle', 'accountUidIntro', 'copyAccountUid', 'accountUidCopied', 'accountUidCopyFailed']) {
      assert.match(entry, new RegExp(`${key}:\\s*'[^']+'`), `${locale} should translate ${key}`);
    }
  }
});

test('copying the account UID uses the current signed-in ID and never sends or stores it', () => {
  const start = app.indexOf("el('copyAccountUid').onclick");
  const end = app.indexOf('async function requestAccountDeletionReview', start);
  assert.ok(start >= 0 && end > start);
  const handler = app.slice(start, end);
  assert.match(handler, /const accountId = session\?\.user\?\.id/);
  assert.match(handler, /navigator\.clipboard\.writeText\(accountId\)/);
  assert.match(handler, /accountUidCopied/);
  assert.match(handler, /accountUidCopyFailed/);
  assert.doesNotMatch(handler, /fetch\(|localStorage|sessionStorage|sendBeacon/i);
  assert.match(app, /accountUidNotice = ''/);
  assert.match(html, /cloud-auth\.js\?v=production-12/);
  assert.match(html, /cloud-auth\.css\?v=5\.3\.9/);
});

test('the account UID wraps safely and its copy button stays usable on phones', () => {
  assert.match(css, /\.account-uid-row code[^}]*overflow-wrap:\s*anywhere/);
  assert.match(css, /\.account-uid-row code[^}]*user-select:\s*all/);
  assert.match(css, /@media\s*\(max-width:\s*480px\)[\s\S]*\.account-uid-row\s*\{\s*grid-template-columns:\s*1fr/);
  assert.match(css, /\.account-uid-row button\s*\{[^}]*width:\s*100%/);
});
