import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeCertificateSafety } from '../admin-certificate-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('certificate review confirms disabled issuance, preserved local records, masked IIN, and safe rendering', () => {
  const result = summarizeCertificateSafety({ app:read('app.js') });
  assert.equal(result.ready, true);
  assert.equal(result.passedCount, 6);
  assert.equal(result.disabledIssue, true);
  assert.equal(result.legacyRecordsPreserved, true);
  assert.equal(result.viewerTruth, true);
  assert.equal(result.maskedIdentity, true);
  assert.equal(result.escapedFields, true);
  assert.equal(result.noCertificateWrites, true);
});

test('certificate review fails closed if unverifiable issuance or unsafe identity output returns', () => {
  let app = read('app.js');
  app = app.replace("claimBtn.style.display = 'none'", "claimBtn.style.display = 'inline-block'");
  app = app.replace("profileIin.slice(-4)", "profileIin");
  app = app.replace("escapeHtml(String(cert.fio || L('Участник'", "String(cert.fio || L('Участник'");
  const result = summarizeCertificateSafety({ app });
  assert.equal(result.ready, false);
  assert.equal(result.disabledIssue, false);
  assert.equal(result.maskedIdentity, false);
  assert.equal(result.escapedFields, false);
});

test('CERTIFICATE CENTER rechecks protected access and reads only the public app source', () => {
  const migration=read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script=read('admin.js');
  const html=read('admin.html');
  assert.match(migration, /\('certificate-center', 'CERTIFICATE CENTER'\)/);
  assert.match(script, /module\.slug === 'certificate-center'/);
  assert.match(script, /data\.some\(module => module\.slug === 'certificate-center'\)/);
  assert.match(script, /const certificateReviewSourceNames = new Set\(\['app\.js'\]\)/);
  assert.match(script, /admin-certificate-core\.mjs/);
  assert.match(html, /id="certificateReviewPanel"[^>]*hidden/);
  const start=script.indexOf('async function loadCertificateReview');
  const end=script.indexOf('\n  let resourceReviewBackFocus',start);
  assert.ok(start>=0&&end>start);
  assert.match(script.slice(start,end), /client\.rpc\('lc_my_admin_modules'\)/);
  const sourceStart=script.indexOf('async function fetchCertificateReviewSource');
  const sourceEnd=script.indexOf('\n  async function openCertificateReview',sourceStart);
  assert.ok(sourceStart>=0&&sourceEnd>sourceStart);
  assert.match(script.slice(sourceStart,sourceEnd), /credentials:\s*'omit'/);
  assert.match(script.slice(sourceStart,sourceEnd), /redirect:\s*'error'/);
  assert.doesNotMatch(script.slice(start,end), /\.from\(|localStorage|sessionStorage|profileIin|storedIin|\.update\(|\.insert\(|\.delete\(/i);
  for (const locale of ['kk','ru','en']) assert.match(script,new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ certificateReviewTitle:`));
});
