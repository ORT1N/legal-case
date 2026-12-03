import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');
const moduleMigration = readFileSync(new URL('../supabase/migrations/20261202140000_admin_module_access.sql', import.meta.url), 'utf8');

test('system health is visible only through the granted module and rechecks server authorization', () => {
  assert.match(moduleMigration, /\('system-health', 'SYSTEM HEALTH'\)/);
  assert.match(js, /module\.slug === 'system-health'/);
  assert.match(js, /activeModules\.some\(module => module\.slug === 'system-health'\)/);
  assert.match(js, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(js, /module\.slug === 'system-health'/);
  assert.match(html, /id="systemHealthPanel"[^>]*hidden/);
  for (const id of ['healthRows', 'healthStatus', 'healthRefresh', 'closeHealth']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test('system health checks public assets without cookies or learner records', () => {
  assert.match(js, /fetchPublicHealthAsset\('index\.html'\)/);
  assert.match(js, /fetchPublicHealthAsset\('build-info\.json'\)/);
  assert.match(js, /fetchPublicHealthAsset\('sw\.js'\)/);
  assert.match(js, /credentials:\s*'omit'/);
  assert.match(js, /cache:\s*'no-store'/);
  assert.match(js, /redirect:\s*'error'/);
  assert.match(js, /CACHE_NAME\\s\*=/);
  assert.match(js, /\^\[a-f0-9\]\{7,64\}\$/i);
  assert.doesNotMatch(js.slice(js.indexOf('async function checkSystemHealth'), js.indexOf('function translationToken')),
    /\.from\(|service[_-]?role|secret[_-]?key|iin|progress|email/i);
});

test('system health has localized, responsive and text-safe result rendering', () => {
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(js, new RegExp(`\\b${locale}: \\{`));
    assert.match(js, /healthTitle:/);
  }
  assert.match(js, /detail\.textContent =/);
  assert.match(css, /\.health-item\.is-healthy/);
  assert.match(css, /\.health-item\.is-unavailable/);
  assert.match(css, /\.health-item\s*\{[^}]*grid-template-columns/s);
  assert.match(css, /\.health-item\s*\{[^}]*grid-template-columns/s);
  assert.match(css, /@media\s*\(max-width:\s*680px\)/);
});
