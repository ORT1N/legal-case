import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { classifyUserManagementFailure, createTrainingAccountPage, filterAdminAccounts, normalizeAccountId, normalizeAdminAccount, normalizeAdminAccountPage, normalizeTrainingAccountId, normalizeTrainingAdminAccountPage, TRAINING_ACCOUNT_COUNT } from '../admin-user-core.mjs';
import { ACCOUNT_PAGE_SIZE, projectAdminAccountPage } from '../supabase/functions/user-management/core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('admin account lookup accepts only an exact UUID and normalizes case', () => {
  assert.equal(normalizeAccountId(' AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA '), 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa');
  assert.equal(normalizeAccountId('123456789012'), null);
  assert.equal(normalizeAccountId('not-an-id'), null);
  assert.equal(normalizeAccountId(null), null);
});

test('admin account lookup distinguishes forbidden access, second factor, expired sessions, and service failures', async () => {
  assert.equal(await classifyUserManagementFailure(null, { error:'forbidden' }), 'forbidden');
  assert.equal(await classifyUserManagementFailure(null, { error:'forbidden', code:'user_management_access_required' }), 'module-access');
  assert.equal(await classifyUserManagementFailure(null, { error:'forbidden', code:'owner_access_required' }), 'owner-access');
  assert.equal(await classifyUserManagementFailure({ context:{ status:403 } }, null), 'forbidden');
  assert.equal(await classifyUserManagementFailure({ context:{ status:403, clone:() => ({ json:async () => ({ code:'second_factor_required' }) }) } }, null), 'second-factor');
  assert.equal(await classifyUserManagementFailure({ context:{ status:401 } }, null), 'session');
  assert.equal(await classifyUserManagementFailure({ context:{ status:503 } }, null), 'unavailable');
  assert.equal(await classifyUserManagementFailure(new Error('network'), null), 'unavailable');
});

test('admin account lookup projects only approved fields and rejects identity extras', () => {
  assert.deepEqual(normalizeAdminAccount({
    id:'AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA',
    created_at:'2026-12-01T12:00:00.000Z',
    email_confirmed:true,
    restricted:false
  }), {
    id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    createdAt:'2026-12-01T12:00:00.000Z',
    emailConfirmed:true,
    restricted:false
  });
  assert.throws(() => normalizeAdminAccount({
    id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', created_at:'2026-12-01T12:00:00Z',
    email_confirmed:true, restricted:false, email:'private@example.test'
  }), /Unexpected account fields/);
  assert.throws(() => normalizeAdminAccount({ id:'bad', created_at:'invalid', email_confirmed:1, restricted:false }), /Invalid account fields/);
});

test('admin account directory accepts bounded pages with minimal fields and rejects unsafe payloads', () => {
  const account = { id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', created_at:'2026-12-01T12:00:00Z', email_confirmed:true, restricted:false };
  assert.deepEqual(normalizeAdminAccountPage({ accounts:[account], has_next:true }), {
    accounts:[{ id:account.id, createdAt:'2026-12-01T12:00:00.000Z', emailConfirmed:true, restricted:false }], hasNext:true
  });
  assert.deepEqual(normalizeAdminAccountPage({ accounts:[], has_next:false }), { accounts:[], hasNext:false });
  assert.throws(() => normalizeAdminAccountPage({ accounts:[{ ...account, email:'private@example.test' }], has_next:false }), /Unexpected account fields/);
  assert.throws(() => normalizeAdminAccountPage({ accounts:Array(26).fill(account), has_next:true }), /Invalid account page/);
  assert.throws(() => normalizeAdminAccountPage({ accounts:[account, account], has_next:false }), /Duplicate account/);
  assert.throws(() => normalizeAdminAccountPage({ accounts:[account], has_next:1 }), /Invalid account page/);
});

test('account directory filters only a loaded page by UUID and approved status fields', () => {
  const accounts = [
    { id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', createdAt:'2026-12-01T12:00:00Z', emailConfirmed:true, restricted:false },
    { id:'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', createdAt:'2026-12-02T12:00:00Z', emailConfirmed:false, restricted:true }
  ];
  assert.deepEqual(filterAdminAccounts(accounts, 'confirmed').map(account => account.id), [accounts[0].id]);
  assert.deepEqual(filterAdminAccounts(accounts, 'restricted').map(account => account.id), [accounts[1].id]);
  assert.deepEqual(filterAdminAccounts(accounts, 'all', ' BBBB ').map(account => account.id), [accounts[1].id]);
  assert.deepEqual(filterAdminAccounts(accounts, 'unrestricted').map(account => account.id), [accounts[0].id]);
  assert.throws(() => filterAdminAccounts(accounts, 'invalid'), /Invalid account filter/);
  assert.throws(() => filterAdminAccounts(accounts, 'all', 'x'.repeat(37)), /Invalid account filter/);
});

test('USER MANAGEMENT training mode produces exactly 100 synthetic accounts across four local pages', () => {
  const pages = [1, 2, 3, 4].map(page => normalizeTrainingAdminAccountPage(createTrainingAccountPage(page)));
  const accounts = pages.flatMap(page => page.accounts);
  assert.equal(TRAINING_ACCOUNT_COUNT, 100);
  assert.equal(accounts.length, 100);
  assert.equal(new Set(accounts.map(account => account.id)).size, 100);
  assert.deepEqual(pages.map(page => page.accounts.length), [25, 25, 25, 25]);
  assert.deepEqual(pages.map(page => page.hasNext), [true, true, true, false]);
  assert.equal(accounts.filter(account => account.emailConfirmed).length, 50);
  assert.equal(accounts.filter(account => account.restricted).length, 10);
  assert.ok(accounts.every(account => normalizeAccountId(account.id) === null));
  assert.ok(accounts.every(account => normalizeTrainingAccountId(account.id) === account.id));
  assert.equal(normalizeTrainingAccountId('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'), null);
  assert.throws(() => createTrainingAccountPage(0), /Invalid training account page/);
  assert.throws(() => createTrainingAccountPage(5), /Invalid training account page/);
});

test('training mode is localized, clearly synthetic, and uses local fixtures instead of Auth APIs', () => {
  const html = read('admin.html');
  const app = read('admin.js');
  assert.match(html, /id="userDirectoryTraining"[^>]*data-copy="userDirectoryTraining"/);
  assert.match(html, /id="userDirectoryTrainingBanner"[^>]*hidden[^>]*data-copy="userDirectoryTrainingBanner"/);
  assert.match(html, /Учебный режим: 100 синтетических аккаунтов созданы только в этой странице\. Для показа учебных данных Supabase Auth не вызывается; реальные аккаунты не читаются и не изменяются\./);
  for (const locale of ['kk', 'ru', 'en']) {
    const source = app.slice(app.indexOf(`Object.assign(copy.${locale}, { userDirectoryTraining:`));
    assert.match(source, /userDirectoryTrainingExit:/);
    assert.match(source, /userDirectorySampleLoaded:/);
  }
  const lookup = app.slice(app.indexOf('async function loadUserManagement'), app.indexOf('function renderUserDirectory'));
  assert.ok(lookup.indexOf('if (userDirectoryTrainingMode)') < lookup.indexOf("client.functions.invoke('user-management'"));
  assert.match(lookup, /trainingMode\s*\?\s*normalizeTrainingAccountId/);
  assert.match(lookup, /admin-user-core\.mjs\?v=training-id-boundary-1/);
  const directory = app.slice(app.indexOf('async function loadUserDirectory'), app.indexOf('function closeRoleCatalog'));
  assert.match(directory, /createTrainingAccountPage\(page\)/);
  assert.match(directory, /userDirectoryRequestId/);
  assert.match(directory, /if \(trainingMode\)/);
  assert.match(directory, /normalizeTrainingAdminAccountPage\(createTrainingAccountPage\(page\)\)/);
  assert.match(app, /userDirectoryTrainingMode = false/);
  assert.match(app, /byId\('userDirectoryTraining'\)\.addEventListener\('click', toggleUserDirectoryTraining\)/);
  const languageRenderer = app.slice(app.indexOf('function renderLanguage'), app.indexOf('function setBusy'));
  assert.match(languageRenderer, /userManagementTrainingSearchLabel/);
  assert.match(languageRenderer, /TRAINING-ACCOUNT-0001/);
  assert.match(app, /userManagementTrainingSearchLabel:'ID учебного аккаунта'/);
  assert.match(html, /user-directory-training=1/);
  const clear = app.slice(app.indexOf('function clearUserDirectory'), app.indexOf('function toggleUserDirectoryTraining'));
  assert.match(clear, /byId\('userLookupId'\)\.value = ''/);
});

test('Edge Function projects account pages without email, phone, or metadata', () => {
  const users = [
    { id:'AAAAAAAA-AAAA-4AAA-8AAA-AAAAAAAAAAAA', created_at:'2026-12-01T12:00:00Z', email_confirmed_at:null, banned_until:'2026-12-10T12:00:00Z', email:'private@example.test', phone:'+000000000', user_metadata:{ name:'private' } },
    { id:'invalid', created_at:'2026-12-01T12:00:00Z', email_confirmed_at:'2026-12-01T12:00:00Z' }
  ];
  assert.equal(ACCOUNT_PAGE_SIZE, 25);
  assert.deepEqual(projectAdminAccountPage(users, Date.parse('2026-12-02T12:00:00Z')), {
    accounts:[{ id:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', created_at:'2026-12-01T12:00:00.000Z', email_confirmed:false, restricted:true }],
    has_next:false
  });
  assert.equal(projectAdminAccountPage(Array(25).fill(users[0]), Date.parse('2026-12-02T12:00:00Z')).has_next, true);
  assert.throws(() => projectAdminAccountPage(null), /Invalid account page/);
});

test('USER MANAGEMENT lookup is localized and calls only the protected Edge Function', () => {
  const html = read('admin.html');
  const app = read('admin.js');
  assert.match(html, /admin\.js\?v=admin-academy-source-v5/);
  assert.match(html, /account-errors=3&amp;user-gate-codes=1/);
  assert.match(html, /id="userLookupForm"/);
  assert.match(html, /id="loadUserDirectory"/);
  assert.match(html, /id="userDirectorySearch"/);
  assert.match(html, /id="userDirectoryFilter"/);
  assert.match(html, /id="userDirectoryPrevious"/);
  assert.match(html, /id="userDirectoryNext"/);
  assert.match(html, /maxlength="36"/);
  assert.match(app, /client\.functions\.invoke\('user-management'/);
  assert.match(app, /classifyUserManagementFailure\(error, data\)/);
  for (const locale of ['kk','ru','en']) {
    const source = app.slice(app.indexOf(`Object.assign(copy.${locale}, { userManagementTitle:`));
    assert.match(source, /userManagementAccessDenied:/);
    assert.match(source, /userManagementSessionRequired:/);
    assert.match(app, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ userManagementAccessDenied:`));
    assert.match(app, new RegExp(`userManagementModuleRequired:`));
    assert.match(app, new RegExp(`userManagementOwnerRequired:`));
  }
  assert.match(app, /failure === 'module-access'/);
  assert.match(app, /failure === 'owner-access'/);
  assert.match(app, /body:\{ action:'list', page \}/);
  assert.match(app, /filterUserAccounts\(userDirectoryAccounts/);
  assert.match(html, /user-directory=1/);
  assert.doesNotMatch(app, /lc_admin_user_metrics/);
  for (const locale of ['kk','ru','en']) assert.match(app, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ userManagementTitle:`));
});

test('account directory can copy the visible account UUID in all supported languages', () => {
  const app = read('admin.js');
  const html = read('admin.html');
  const css = read('admin.css');
  const start = app.indexOf('function renderUserDirectory');
  const end = app.indexOf('function clearUserDirectory', start);
  assert.ok(start >= 0 && end > start);
  const directory = app.slice(start, end);
  assert.match(directory, /if \(!navigator\.clipboard\?\.writeText\)/);
  assert.match(directory, /await navigator\.clipboard\.writeText\(account\.id\)/);
  assert.match(directory, /userDirectoryIdCopied/);
  assert.match(directory, /userDirectoryCopyFailed/);
  assert.match(directory, /actions\.append\(open, copyId\)/);
  for (const locale of ['kk','ru','en']) {
    const source = app.slice(app.indexOf(`Object.assign(copy.${locale}, { userDirectoryOpen:`));
    assert.match(source, /userDirectoryCopyId:/);
    assert.match(source, /userDirectoryIdCopied:/);
    assert.match(source, /userDirectoryCopyFailed:/);
  }
  assert.match(html, /directory-copy-id=1/);
  assert.match(css, /\.user-directory-actions \{ display: flex; flex-wrap: wrap;/);
});

test('account lookup Edge Function requires a live OWNER session and returns no email or user metadata', () => {
  const fn = read('supabase/functions/user-management/index.ts');
  assert.match(fn, /withSupabase\(\{ auth: "user" \}/);
  assert.match(fn, /claims\?\.aal !== "aal2"/);
  assert.match(fn, /code: "second_factor_required"/);
  assert.match(fn, /code: "user_management_access_required"/);
  assert.match(fn, /code: "owner_access_required"/);
  assert.match(fn, /access_check_unavailable/);
  assert.match(fn, /rpc\("lc_my_admin_modules"\)/);
  assert.match(fn, /rpc\("lc_role_access_grants"\)/);
  assert.match(fn, /grant\.role_name === "owner"/);
  assert.match(fn, /grant\.module_slug === "user-management"/);
  assert.match(fn, /auth\.admin\.getUserById\(accountId\)/);
  assert.match(fn, /auth\.admin\.listUsers\(\{ page: body\.page as number, perPage: ACCOUNT_PAGE_SIZE \}\)/);
  assert.match(fn, /projectAdminAccountPage\(data\?\.users \?\? \[\]\)/);
  const projector = read('supabase/functions/user-management/core.mjs');
  assert.match(projector, /export const ACCOUNT_PAGE_SIZE = 25/);
  assert.match(projector, /has_next: users\.length === ACCOUNT_PAGE_SIZE/);
  assert.doesNotMatch(projector, /return \{[^}]*email\s*:|user_metadata|user\.phone/);
  assert.ok(fn.indexOf('module.slug === "user-management"') < fn.indexOf('auth.admin.listUsers'));
  assert.match(fn, /Cache-Control": "no-store"/);
  assert.match(fn, /email_confirmed: Boolean\(user\.email_confirmed_at\)/);
  assert.match(fn, /restricted: Number\.isFinite\(bannedUntil\)/);
  assert.doesNotMatch(fn, /user\.email[\s,}:]|user\.phone|raw_user_meta_data|user_metadata/);
  assert.doesNotMatch(fn, /user\.email[\s,}:]|user\.phone|raw_user_meta_data|user_metadata|return \{[^}]*email\s*:/);
});

test('retiring the public aggregate RPC changes no tables or records', () => {
  const migration = read('supabase/migrations/20261204231200_admin_user_metrics_edge_function.sql');
  assert.match(migration, /drop function public\.lc_admin_user_metrics\(\)/i);
  assert.doesNotMatch(migration, /drop table|truncate|delete from|update\s+auth\./i);
});
