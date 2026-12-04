import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const section = (start, end) => {
  const from = app.indexOf(start);
  assert.notEqual(from, -1, `missing source section: ${start}`);
  const to = app.indexOf(end, from + start.length);
  assert.notEqual(to, -1, `missing source boundary: ${end}`);
  return app.slice(from, to);
};

test('browser-local progress cannot issue a certificate or change saved records', () => {
  const claim = section('function handleAutoCertificateClaim()', '\n  function openCertificateModal');
  assert.match(claim, /Verified certificates are not available yet/);
  assert.doesNotMatch(claim, /certificates\.unshift|saveCertificates\(|certId:/);
  assert.match(section('function updateScoreDisplay()', '\n  function handleAutoCertificateClaim'), /claimBtn\.style\.display = 'none'/);
  assert.match(section('function updateScoreDisplay()', '\n  function handleAutoCertificateClaim'), /claimBtn\.onclick = null/);
});

test('old certificate-like records remain visible only as unverified local records', () => {
  const profile = section('function openProfileModal()', '\n  function initRegistrationAndProfile');
  assert.match(profile, /Earlier local records/);
  assert.match(profile, /not server-verified/);
  assert.match(profile, /These are browser-stored records, not official certificates/);
  assert.doesNotMatch(profile, /profClaimCertBtn|state\.certificates\.(?:unshift|splice|delete)/);

  const viewer = section('function openCertificateModal(cert)', '\n  function renderFAQ');
  assert.match(viewer, /NOT AN OFFICIAL CERTIFICATE/);
  assert.match(viewer, /this browser’s local storage/);
  assert.doesNotMatch(viewer, /state\.certificates\.(?:unshift|splice|filter)|Настоящим подтверждается/);
  assert.match(viewer, /storedIin\.slice\(-4\)/);
});

test('personal profile masks IIN while preserving the legacy stored value', () => {
  const profile = section('function openProfileModal()', '\n  function initRegistrationAndProfile');
  assert.match(profile, /profileIin\.slice\(-4\)/);
  assert.match(profile, /profIinDisplay.*textContent/);
  assert.doesNotMatch(profile, /profIinDisplay'\)\.textContent\s*=\s*state\.currentUser\.iin/);
});
