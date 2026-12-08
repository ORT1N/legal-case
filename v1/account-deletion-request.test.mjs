import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const page = read('cloud-auth.html');
const script = read('cloud-auth.js');

test('signed-in non-anonymous learners can explicitly request account-deletion review in KZ/RU/EN', () => {
  const section = page.match(/<section id="accountDeletionRequest"[\s\S]*?<\/section>/)?.[0] || '';
  assert.ok(section);
  for (const id of ['requestAccountDeletion', 'accountDeletionStatus', 'supportAccountDeletionLink']) assert.match(section, new RegExp(`id="${id}"`));
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`${locale}: \\{`));
  }
  for (const key of ['deletionRequestTitle', 'deletionRequestIntro', 'deletionRequestButton', 'deletionRequestConfirm', 'deletionRequestSuccess', 'deletionRequestFailed', 'deletionSupportLink']) {
    assert.match(script, new RegExp(`${key}:`));
  }
  assert.match(script, /const canRequestDeletionReview = !!session\?\.user\?\.id && session\.user\.is_anonymous !== true/);
  assert.match(script, /el\('accountDeletionRequest'\)\.hidden = !ready \|\| !canRequestDeletionReview/);
  const verifier = script.match(/async function verifiedDeletionRequester\(\) \{[\s\S]*?\n  \}/)?.[0] || '';
  assert.ok(verifier);
  assert.match(verifier, /auth\.getUser\(\)/);
  assert.match(verifier, /user\.is_anonymous === true/);
  assert.doesNotMatch(verifier, /email_confirmed_at/);
  assert.match(page, /cloud-auth\.js\?v=production-12/);
});

test('deletion review submits fixed minimal text through the private support queue and never deletes an account', () => {
  const flow = script.match(/async function requestAccountDeletionReview\(\) \{[\s\S]*?\n  \}/)?.[0] || '';
  assert.ok(flow);
  assert.match(flow, /window\.confirm\(copy\[lang\]\.deletionRequestConfirm\)/);
  assert.match(flow, /await verifiedDeletionRequester\(\)/);
  assert.match(flow, /client\.rpc\('lc_support_ticket_create'/);
  assert.match(flow, /p_category: 'account'/);
  assert.match(flow, /p_subject: copy\[lang\]\.deletionRequestSubject/);
  assert.match(flow, /p_body: copy\[lang\]\.deletionRequestBody/);
  assert.match(flow, /deletionRequestSubmitted = true/);
  assert.doesNotMatch(flow, /deleteUser|\.delete\(|\.from\(/);
  assert.doesNotMatch(flow, /IIN|ЖСН|ИИН|\b\d{12}\b/);
});

test('the account-deletion review route is never cached and its support destination exists', () => {
  const worker = read('sw.js');
  assert.match(worker, /NETWORK_ONLY = .*cloud-auth/);
  assert.match(page, /href="support\.html\?lang=kk"/);
  assert.match(page, /id="supportAccountDeletionLink"[^>]*hidden/);
});
