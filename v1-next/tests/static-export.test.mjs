import assert from 'node:assert/strict';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {verifyNoPrivilegedKeys} from '../scripts/verify-public-bundle-secrets.mjs';
import {verifyStaticReferences} from '../scripts/verify-static-references.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Next build targets a static GitHub Pages project path and has no request-bound API routes', () => {
  const config = read('next.config.ts');
  assert.match(config, /output:\s*'export'/);
  assert.match(config, /basePath:\s*'\/legal-case'/);
  assert.match(config, /trailingSlash:\s*true/);
  assert.equal(existsSync(new URL('../app/api/progress/route.ts', import.meta.url)), false);
  assert.equal(existsSync(new URL('../app/api/account/config/route.ts', import.meta.url)), false);
  assert.doesNotMatch(read('app/account/auth-client.ts'), /fetch\(['"]\/api\//);
  assert.doesNotMatch(read('app/learning-progress.tsx'), /fetch\(['"]\/api\//);
  assert.doesNotMatch(read('app/profile/dashboard.tsx'), /fetch\(['"]\/api\//);
  const guide = read('README.md');
  assert.match(guide, /static export/i);
  assert.match(guide, /no progress API route or server-side session adapter/i);
  assert.match(guide, /directly from the browser through Supabase's Data API under the active user session and RLS/i);
  assert.doesNotMatch(guide, /LEGAL_TEST_BACKEND=enabled|progress API requires an explicit Bearer header/i);
});

test('browser Supabase configuration only accepts HTTPS project URLs and publishable keys', () => {
  const client = read('lib/supabase-browser.ts');
  assert.match(client, /NEXT_PUBLIC_SUPABASE_URL/);
  assert.match(client, /NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY/);
  assert.match(client, /sb_publishable_/);
  assert.doesNotMatch(client, /service_role|sb_secret_/i);
  assert.match(client, /parsed\.protocol !== 'https:'/);
});

test('static export rejects privileged Supabase keys and allows publishable keys', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-export-check-'));
  const chunks = path.join(directory, '_next', 'static');
  mkdirSync(chunks, {recursive: true});
  const bundle = path.join(chunks, 'app.js');
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const token = role => `eyJhbGciOiJub25lIn0.${encode({role})}.signature_12345678`;
  try {
    writeFileSync(bundle, 'const key="sb_publishable_example-safe"; const userToken="' + token('authenticated') + '";');
    assert.doesNotThrow(() => verifyNoPrivilegedKeys(directory));

    writeFileSync(bundle, 'const key="sb_secret_' + 'A'.repeat(32) + '";');
    assert.throws(() => verifyNoPrivilegedKeys(directory), /privileged Supabase key.*_next[\\/]static[\\/]app\.js/i);

    writeFileSync(bundle, 'const token="' + token('service_role') + '";');
    assert.throws(() => verifyNoPrivilegedKeys(directory), /privileged Supabase key.*_next[\\/]static[\\/]app\.js/i);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});

test('account callback and PWA paths include the GitHub Pages project prefix', () => {
  assert.match(read('lib/site-path.ts'), /SITE_BASE_PATH = '\/legal-case'/);
  assert.match(read('app/account/auth-client.ts'), /isAccountPath\(callbackUrl\.pathname\)/);
  assert.match(read('app/account/auth-client.ts'), /completeAccountCallback\(/);
  assert.match(read('app/account/page.tsx'), /sitePath\('\/account'\)/);
  assert.match(read('app/pwa.tsx'), /sitePath\('\/sw\.js'\)/);
  const manifest = JSON.parse(read('public/manifest.webmanifest'));
  assert.equal(manifest.scope, '/legal-case/');
  assert.equal(manifest.start_url, '/legal-case/');
  assert.equal(manifest.icons[0].src, '/legal-case/icon.svg');
});

test('build script validates the static artifact after Next export', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.build, /next build && node scripts\/verify-static-export\.mjs/);
  assert.match(read('scripts/verify-static-export.mjs'), /cases\/lc-1\/index\.html/);
  assert.match(read('scripts/verify-static-export.mjs'), /Next assets must resolve beneath the GitHub Pages project path/);
  assert.match(read('scripts/verify-static-export.mjs'), /verifyNoPrivilegedKeys/);
  assert.match(read('scripts/verify-static-export.mjs'), /verifyStaticReferences/);
});

test('static reference verifier resolves project-prefixed routes and CSS assets', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-static-links-'));
  try {
    mkdirSync(path.join(directory, 'cases', 'sample'), {recursive: true});
    mkdirSync(path.join(directory, 'styles'), {recursive: true});
    mkdirSync(path.join(directory, 'assets'), {recursive: true});
    writeFileSync(path.join(directory, 'index.html'), '<a href="/legal-case/cases/sample/"><img src="/legal-case/assets/icon.svg"></a><link href="/legal-case/styles/site.css"><script src="/legal-case/app.js"></script>');
    writeFileSync(path.join(directory, 'cases', 'sample', 'index.html'), '<a href="/legal-case/">Home</a>');
    writeFileSync(path.join(directory, 'styles', 'site.css'), '.icon{background-image:url("../assets/icon.svg")}');
    writeFileSync(path.join(directory, 'assets', 'icon.svg'), '<svg/>');
    writeFileSync(path.join(directory, 'app.js'), '');

    const report = verifyStaticReferences(directory);
    assert.equal(report.pagesChecked, 2);
    assert.equal(report.failures.length, 0);
    assert.ok(report.referencesChecked >= 6);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});

test('static reference verifier reports missing files and links that omit the GitHub Pages base path', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-broken-links-'));
  try {
    writeFileSync(path.join(directory, 'index.html'), '<a href="/cases/missing/">Broken route</a><script src="/legal-case/_next/missing.js"></script>');
    const report = verifyStaticReferences(directory);
    assert.equal(report.failures.length, 2);
    assert.ok(report.failures.some(item => item.reason === 'missing /legal-case base path'));
    assert.ok(report.failures.some(item => item.reason === 'target is missing from the static export'));
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});

test('static reference verifier catches case mismatches on case-sensitive Pages hosts', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-case-links-'));
  try {
    writeFileSync(path.join(directory, 'index.html'), '<script src="/legal-case/App.js"></script>');
    writeFileSync(path.join(directory, 'app.js'), '');
    const report = verifyStaticReferences(directory);
    assert.equal(report.failures.length, 1);
    assert.match(report.failures[0].reason, /case mismatch/);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});
