import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeSecuritySources } from '../admin-security-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const currentSources = () => ({
  cloudConfig:read('cloud-config.js'),
  adminPage:read('admin.html'),
  serviceWorker:read('sw.js'),
  aiPages:{ kk:read('legal-ai-kk.html'), ru:read('legal-ai-ru.html'), en:read('legal-ai-en.html') },
  aiClient:read('legal-ai-client.js')
});

test('security baseline accepts public-only config, consent, IIN guard, and network-only admin routes', () => {
  const summary = summarizeSecuritySources(currentSources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 5);
  assert.deepEqual(summary.consent, { kk:true, ru:true, en:true });
  assert.equal(summary.iinGuardBeforeSend, true);
  assert.equal(summary.adminNetworkOnly, true);
});

test('security baseline fails if privileged key material or missing consent/guard appears in public source', () => {
  const sources = currentSources();
  sources.cloudConfig += "\nconst leaked = 'sb_secret_1234567890';";
  sources.aiPages.en = '<p>Assistant</p>';
  sources.aiClient = sources.aiClient.replace("setStatus('iin', 'error')", "setStatus('warning', 'error')");
  const summary = summarizeSecuritySources(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.noPrivilegedKeys, false);
  assert.equal(summary.consent.en, false);
  assert.equal(summary.iinGuardBeforeSend, false);
});

test('security-center is server-grant gated and only reads fixed same-origin public files', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const readiness = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="securityReviewPanel"/);
  assert.match(html, /admin\.js\?v=admin-certificate-review-1/);
  assert.match(script, /module\.slug === 'security-center'/);
  assert.match(script, /data\.some\(module => module\.slug === 'security-center'\)/);
  assert.match(script, /const securityReviewSourceNames = new Set\(\[/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /admin-security-core\.mjs/);
  assert.match(readiness, /security-center/);
  const start = script.indexOf('async function loadSecurityReview');
  const end = script.indexOf('let responsibilityReviewBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});
