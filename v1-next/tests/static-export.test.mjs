import assert from 'node:assert/strict';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {createPrecacheManifest} from '../scripts/generate-precache-manifest.mjs';
import {candidateCloudConfigFromEnvironment, copyLegacySite, normalizeLegacyCloudConfig} from '../scripts/copy-legacy-site.mjs';
import {publishPreview} from '../scripts/publish-preview.mjs';
import {verifyNoPrivilegedKeys} from '../scripts/verify-public-bundle-secrets.mjs';
import {verifyStaticReferences} from '../scripts/verify-static-references.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Next build targets a static GitHub Pages project path and has no request-bound API routes', () => {
  const config = read('next.config.ts');
  assert.match(config, /output:\s*'export'/);
  assert.match(config, /basePath:\s*siteBasePath/);
  assert.match(read('lib/site-path.ts'), /NEXT_PUBLIC_SITE_BASE_PATH/);
  assert.match(read('package.json'), /"build:preview": "node scripts\/build-preview\.mjs"/);
  assert.match(read('scripts/build-preview.mjs'), /NEXT_PUBLIC_SITE_BASE_PATH: previewBasePath/);
  assert.match(read('app/layout.tsx'), /index: false, follow: false/);
  assert.match(read('app/home.tsx'), /Предварительная версия|Алдын ала нұсқа/);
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
  assert.match(read('lib/site-path.ts'), /NEXT_PUBLIC_SITE_BASE_PATH \|\| '\/legal-case'/);
  assert.match(read('app/account/auth-client.ts'), /isAccountPath\(callbackUrl\.pathname\)/);
  assert.match(read('app/account/auth-client.ts'), /completeAccountCallback\(/);
  assert.match(read('app/account/page.tsx'), /sitePath\('\/account\/'\)/);
  assert.match(read('app/pwa.tsx'), /sitePath\('\/sw\.js'\)/);
  const manifest = JSON.parse(read('public/manifest.webmanifest'));
  assert.equal(manifest.scope, '/legal-case/');
  assert.equal(manifest.start_url, '/legal-case/');
  assert.deepEqual(manifest.icons.slice(0, 2).map(({src, sizes, type}) => ({src, sizes, type})), [
    {src: '/legal-case/icon-192.png', sizes: '192x192', type: 'image/png'},
    {src: '/legal-case/icon-512.png', sizes: '512x512', type: 'image/png'},
  ]);
  assert.equal(manifest.icons[2].src, '/legal-case/icon.svg');
  for (const size of [192, 512]) {
    const icon = readFileSync(new URL(`../public/icon-${size}.png`, import.meta.url));
    assert.equal(icon.subarray(1, 4).toString('ascii'), 'PNG');
    assert.equal(icon.readUInt32BE(16), size);
    assert.equal(icon.readUInt32BE(20), size);
  }
  assert.ok(existsSync(new URL('../public/.nojekyll', import.meta.url)));
});

test('build script validates the static artifact after Next export', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '1.0.0-alpha.25');
  assert.match(pkg.scripts.build, /next build && node scripts\/copy-legacy-site\.mjs && node scripts\/verify-static-export\.mjs/);
  assert.match(read('scripts/verify-static-export.mjs'), /cases\/lc-1\/index\.html/);
  assert.match(read('scripts/verify-static-export.mjs'), /Next assets must resolve beneath the configured GitHub Pages project path/);
  assert.match(read('scripts/verify-static-export.mjs'), /verifyNoPrivilegedKeys/);
  assert.match(read('scripts/verify-static-export.mjs'), /verifyStaticReferences/);
  assert.match(read('scripts/verify-static-export.mjs'), /writePrecacheManifest/);
  assert.match(read('scripts/verify-static-export.mjs'), /'\.nojekyll'/);
  assert.match(read('scripts/verify-static-export.mjs'), /legacy\/admin\.html/);
  assert.match(read('scripts/verify-static-export.mjs'), /size, 40/);
  assert.match(read('scripts/verify-static-export.mjs'), /length : 0, 12/);
  assert.match(read('app/admin/page.tsx'), /sitePath\('\/legacy\/admin\.html'\)/);
  assert.match(read('app/site-footer.tsx'), /sitePath\('\/admin\/'\)/);
});

test('static export preserves the existing admin panel as an isolated legacy route', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-legacy-export-'));
  const source = path.join(directory, 'source');
  const output = path.join(directory, 'out');
  try {
    mkdirSync(path.join(source, 'vendor'), {recursive: true});
    mkdirSync(path.join(source, 'v1'), {recursive: true});
    mkdirSync(path.join(source, 'candidate'), {recursive: true});
    mkdirSync(path.join(source, 'node_modules'), {recursive: true});
    mkdirSync(output, {recursive: true});
    writeFileSync(path.join(source, 'admin.html'), '<html><head><link rel="manifest" href="manifest.webmanifest"><script defer src="pwa.js?v=1"></script></head><body>Admin</body></html>');
    writeFileSync(path.join(source, 'pwa.js'), 'register service worker');
    writeFileSync(path.join(source, 'admin.js'), 'admin module');
    writeFileSync(path.join(source, 'admin.css'), '');
    writeFileSync(path.join(source, 'cloud-config.js'), 'publishable config');
    writeFileSync(path.join(source, 'admin-role-core.mjs'), 'export {};');
    writeFileSync(path.join(source, 'vendor/supabase-js-2.120.0.js'), 'vendor sdk');
    writeFileSync(path.join(source, '404.html'), '<base href="/legal-case/"><a href="/legal-case/">Home</a>');
    writeFileSync(path.join(source, 'index.html'), '<html><head><title>Legacy</title></head><body>Site</body></html>');
    writeFileSync(path.join(source, 'v1/private.html'), 'private source');
    writeFileSync(path.join(source, 'candidate/index.html'), 'generated candidate preview must stay outside the legacy bundle');
    writeFileSync(path.join(source, 'node_modules/private.js'), 'dependency source');
    writeFileSync(path.join(output, 'manifest.webmanifest'), JSON.stringify({start_url: '/legal-case/', scope: '/legal-case/', icons: [{src: '/legal-case/icon.svg'}]}));

    const config = {projectUrl: 'https://candidate-stage.supabase.co', publishableKey: `sb_publishable_${'a'.repeat(24)}`};
    const result = copyLegacySite({sourceRoot: source, outputRoot: output, cloudConfig: config, siteBasePath: '/legal-case/candidate'});
    const admin = readFileSync(path.join(result.destination, 'admin.html'), 'utf8');
    const cloudConfig = readFileSync(path.join(result.destination, 'cloud-config.js'), 'utf8');
    const legacyHome = readFileSync(path.join(result.destination, 'index.html'), 'utf8');
    const legacy404 = readFileSync(path.join(result.destination, '404.html'), 'utf8');
    const manifest = JSON.parse(readFileSync(path.join(output, 'manifest.webmanifest'), 'utf8'));
    assert.equal(existsSync(path.join(result.destination, 'admin.js')), true);
    assert.equal(existsSync(path.join(result.destination, 'vendor/supabase-js-2.120.0.js')), true);
    assert.equal(existsSync(path.join(result.destination, 'v1/private.html')), false);
    assert.equal(existsSync(path.join(result.destination, 'candidate/index.html')), false);
    assert.equal(existsSync(path.join(result.destination, 'node_modules/private.js')), false);
    assert.doesNotMatch(admin, /pwa\.js|rel="manifest"/i);
    assert.match(cloudConfig, /candidate-stage\.supabase\.co/);
    assert.match(cloudConfig, /legal-case-cloud-candidate-v1/);
    assert.doesNotMatch(cloudConfig, /publishable config|legal-case-cloud-production-v1/);
    assert.match(admin, /name="robots" content="noindex, nofollow"/);
    assert.match(legacyHome, /name="robots" content="noindex, nofollow"/);
    assert.match(legacy404, /<base href="\/legal-case\/candidate\/">/);
    assert.match(legacy404, /href="\/legal-case\/candidate\/">Home/);
    assert.doesNotMatch(legacy404, /href="\/legal-case\/"/);
    assert.equal(manifest.start_url, '/legal-case/candidate/');
    assert.equal(manifest.scope, '/legal-case/candidate/');
    assert.equal(manifest.icons[0].src, '/legal-case/candidate/icon.svg');
    assert.equal(result.siteBasePath, '/legal-case/candidate');
    assert.equal(result.copied, 9);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});

test('legacy admin Auth accepts only HTTPS candidate URLs and publishable keys', () => {
  const valid = normalizeLegacyCloudConfig({
    projectUrl: 'https://candidate-stage.supabase.co/',
    publishableKey: `sb_publishable_${'b'.repeat(24)}`,
  });
  assert.equal(valid.projectUrl, 'https://candidate-stage.supabase.co');
  assert.equal(valid.storageKey, 'legal-case-cloud-candidate-v1');
  assert.equal(normalizeLegacyCloudConfig({projectUrl: 'http://candidate-stage.supabase.co', publishableKey: `sb_publishable_${'b'.repeat(24)}`}), null);
  assert.equal(normalizeLegacyCloudConfig({projectUrl: 'https://candidate-stage.supabase.co', publishableKey: 'sb_secret_do_not_ship'}), null);
  assert.equal(normalizeLegacyCloudConfig({projectUrl: 'https://user:pass@candidate-stage.supabase.co', publishableKey: `sb_publishable_${'b'.repeat(24)}`}), null);
  const fromFile = candidateCloudConfigFromEnvironment([
    'NEXT_PUBLIC_SUPABASE_URL="https://candidate-stage.supabase.co"',
    `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY='sb_publishable_${'c'.repeat(24)}' # browser-safe key`,
  ].join('\n'), {});
  assert.equal(fromFile.projectUrl, 'https://candidate-stage.supabase.co');
  assert.equal(fromFile.storageKey, 'legal-case-cloud-candidate-v1');
  assert.equal(candidateCloudConfigFromEnvironment('', {}), null);
});

test('offline manifest includes public exports and excludes the generated manifest and service worker', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-precache-'));
  try {
    mkdirSync(path.join(directory, 'cases', 'lc-1'), {recursive: true});
    mkdirSync(path.join(directory, '_next', 'static'), {recursive: true});
    mkdirSync(path.join(directory, 'legacy'), {recursive: true});
    writeFileSync(path.join(directory, 'index.html'), '<main>Home</main>');
    writeFileSync(path.join(directory, 'cases', 'lc-1', 'index.html'), '<main>Case</main>');
    writeFileSync(path.join(directory, '_next', 'static', 'app.js'), '');
    writeFileSync(path.join(directory, 'legacy', 'admin.html'), '<main>Admin</main>');
    writeFileSync(path.join(directory, 'sw.js'), '');
    writeFileSync(path.join(directory, 'precache-manifest.json'), '[]');
    assert.deepEqual(createPrecacheManifest(directory), ['_next/static/app.js', 'cases/lc-1/index.html', 'index.html']);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});

test('PWA caches same-origin public pages while bypassing authenticated requests', () => {
  const worker = read('public/sw.js');
  assert.match(worker, /legal-candidate-public-alpha26/);
  assert.match(worker, /legal-public-alpha25/);
  assert.match(worker, /self\.skipWaiting\(\)/);
  assert.match(worker, /self\.clients\.claim\(\)/);
  assert.match(worker, /key\.startsWith\('legal-candidate-public-'\)/);
  assert.match(worker, /precache-manifest\.json/);
  assert.match(worker, /for \(let index = 0; index < urls\.length; index \+= 24\)/);
  assert.match(worker, /request\.mode === 'navigate'/);
  assert.match(worker, /const cachedPage = await cache\.match\(key\)/);
  assert.match(worker, /return cachedPage \|\| await cache\.match\(offlineURL\.href\)/);
  assert.match(worker, /request\.method === 'HEAD'/);
  assert.match(worker, /request\.destination === '' && url\.pathname\.endsWith\('\.txt'\)/);
  assert.match(worker, /dataURL\.search = ''/);
  assert.ok(worker.includes("dataURL.pathname = dataURL.pathname.replace('/__next.cases.$d$caseId.__PAGE__.txt', '/__next.cases/$d$caseId/__PAGE__.txt')"));
  assert.match(worker, /request\.headers\.has\('authorization'\)/);
  assert.match(worker, /url\.origin !== self\.location\.origin/);
  assert.match(worker, /url\.pathname\.startsWith\(new URL\('legacy\/', scopeURL\)\.pathname\)\) return/);
});

test('static reference verifier resolves project-prefixed routes and CSS assets', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-static-links-'));
  try {
    mkdirSync(path.join(directory, 'cases', 'sample'), {recursive: true});
    mkdirSync(path.join(directory, 'styles'), {recursive: true});
    mkdirSync(path.join(directory, 'assets'), {recursive: true});
    writeFileSync(path.join(directory, 'index.html'), '<a href="/legal-case/cases/sample/"><img src="/legal-case/assets/icon.svg"></a><link href="/legal-case/styles/site.css"><script src="/legal-case/app.js"></script><button data-notification-action="draft" data-action="publish">Save</button>');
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

test('static reference verifier supports an isolated nested Pages preview path', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-preview-links-'));
  try {
    mkdirSync(path.join(directory, 'academy'), {recursive: true});
    writeFileSync(path.join(directory, 'index.html'), '<a href="/legal-case/candidate/academy/">Academy</a><link href="/legal-case/candidate/site.css">');
    writeFileSync(path.join(directory, 'academy', 'index.html'), '<a href="/legal-case/candidate/">Home</a>');
    writeFileSync(path.join(directory, 'site.css'), 'body{background:url("/legal-case/candidate/icon.svg")}');
    writeFileSync(path.join(directory, 'icon.svg'), '<svg/>');
    const report = verifyStaticReferences(directory, {basePath: '/legal-case/candidate'});
    assert.equal(report.failures.length, 0);
    assert.ok(report.referencesChecked >= 4);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});

test('preview publisher only replaces its own marked export directory', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'legal-case-preview-publish-'));
  const source = path.join(directory, 'out');
  try {
    mkdirSync(source, {recursive: true});
    writeFileSync(path.join(source, 'index.html'), '<main>Preview</main>');
    const first = publishPreview({sourceRoot: source, repositoryRoot: directory, revision: 'test-commit'});
    assert.equal(first.copied, 1);
    assert.equal(readFileSync(path.join(first.destination, 'index.html'), 'utf8'), '<main>Preview</main>');
    assert.equal(JSON.parse(readFileSync(path.join(first.destination, 'preview-build.json'), 'utf8')).revision, 'test-commit');
    writeFileSync(path.join(source, 'index.html'), '<main>Updated preview</main>');
    const second = publishPreview({sourceRoot: source, repositoryRoot: directory, revision: 'next-commit'});
    assert.equal(readFileSync(path.join(second.destination, 'index.html'), 'utf8'), '<main>Updated preview</main>');
    const unmarked = path.join(directory, 'unmarked-root');
    mkdirSync(path.join(unmarked, 'candidate'), {recursive: true});
    assert.throws(() => publishPreview({sourceRoot: source, repositoryRoot: unmarked}), /unmarked candidate directory/);
  } finally {
    rmSync(directory, {recursive: true, force: true});
  }
});
