import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const helper = readFileSync(new URL('../home-cloud-session.js', import.meta.url), 'utf8');
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

function runHelper({ stored = null, getUser = async () => ({ data: { user: { id: 'private-id', email: 'private@example.test' } }, error: null }) } = {}) {
  const events = [];
  const scripts = [];
  const calls = [];
  const window = {
    LEGAL_CASE_CLOUD_CONFIG: { projectUrl: 'https://example.supabase.co', publishableKey: 'publishable-test-key', storageKey: 'legal-case-cloud-production-v1' },
    addEventListener() {},
  };
  const document = {
    addEventListener() {},
    dispatchEvent(event) { events.push(event); },
    createElement() { return {}; },
    head: { append(script) {
      scripts.push(script);
      queueMicrotask(() => {
        window.supabase = {
          createClient(url, key, options) {
            calls.push({ url, key, options });
            return { auth: {
              getUser,
              onAuthStateChange(callback) { calls.push({ callback }); },
            } };
          },
        };
        script.onload();
      });
    } },
  };
  const context = {
    window, document, location: { href: 'https://ort1n.github.io/legal-case/' },
    localStorage: { getItem(key) { assert.equal(key, 'legal-case-cloud-production-v1'); return stored; } },
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init.detail; } },
    URL, Promise, queueMicrotask, Boolean,
  };
  vm.runInNewContext(helper, context);
  return new Promise((resolve) => setImmediate(() => resolve({ events, scripts, calls, window })));
}

test('no cloud session keeps the page guest and does not load the Supabase SDK', async () => {
  const result = await runHelper();
  assert.equal(result.window.LEGAL_CASE_HOME_AUTHENTICATED, false);
  assert.equal(result.window.LEGAL_CASE_HOME_AUTH_STATUS, 'ready');
  assert.equal(result.scripts.length, 0);
  assert.equal(JSON.stringify(result.events.map((event) => event.detail)), '[{"authenticated":false}]');
});

test('valid cloud session is confirmed with getUser and exposes only a boolean to the page', async () => {
  const result = await runHelper({ stored: 'opaque-session-data' });
  assert.equal(result.scripts.length, 1);
  assert.equal(result.calls.length, 2);
  assert.equal(result.calls[0].options.auth.storageKey, 'legal-case-cloud-production-v1');
  assert.equal(result.events.at(-1).detail.authenticated, true);
  assert.equal(result.window.LEGAL_CASE_HOME_AUTH_STATUS, 'ready');
  assert.deepEqual(Object.keys(result.events.at(-1).detail), ['authenticated']);
  assert.doesNotMatch(JSON.stringify(result.events.map((event) => event.detail)), /private-id|private@example/);
  assert.doesNotMatch(helper, /\.from\(|\.rpc\(|\.insert\(|\.update\(|\.delete\(/);
});

test('an existing cloud session remains untrusted while user verification is pending', async () => {
  const result = await runHelper({stored: 'opaque-session-data', getUser: () => new Promise(() => {})});
  assert.equal(result.window.LEGAL_CASE_HOME_AUTH_STATUS, 'checking');
  assert.equal(result.window.LEGAL_CASE_HOME_AUTHENTICATED, undefined);
});

test('failed cloud verification never publishes an authenticated state', async () => {
  const result = await runHelper({ stored: 'opaque-session-data', getUser: async () => ({ data: { user: null }, error: new Error('offline') }) });
  assert.ok(!result.events.some((event) => event.detail.authenticated === true));
});

test('both home languages bind the session helper before app rendering and cache the updated shell', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /home-cloud-session\.js\?v=2/);
    assert.ok(html.indexOf('cloud-config.js?v=production-1') < html.indexOf('home-cloud-session.js?v=2'));
  }
  assert.match(read('sw.js'), /home-cloud-session\.js\?v=2/);
  assert.match(read('sw.js'), /legal-case-learning-shell-v179/);
});
