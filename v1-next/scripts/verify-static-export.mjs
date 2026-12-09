import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {writePrecacheManifest} from './generate-precache-manifest.mjs';
import {verifyNoPrivilegedKeys} from './verify-public-bundle-secrets.mjs';
import {verifyStaticReferences} from './verify-static-references.mjs';

const root = new URL('../out/', import.meta.url);
const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH || '/legal-case';
const precacheFiles = writePrecacheManifest(fileURLToPath(root));
const required = [
  'index.html',
  'cases/index.html',
  'cases/lc-1/index.html',
  'academy/index.html',
  'account/index.html',
  'admin/index.html',
  'legacy/admin.html',
  'legacy/admin.js',
  'legacy/admin.css',
  'legacy/cloud-config.js',
  'legacy/admin-role-core.mjs',
  'legacy/vendor/supabase-js-2.120.0.js',
  'profile/index.html',
  'legal/index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'sw.js',
  'offline.html',
  'precache-manifest.json',
  '.nojekyll',
];

verifyNoPrivilegedKeys(fileURLToPath(root));

for (const path of required) {
  assert.ok(existsSync(new URL(path, root)), `static export is missing ${path}`);
}

const home = readFileSync(new URL('index.html', root), 'utf8');
assert.ok(home.includes(`${siteBasePath}/_next/`), 'Next assets must resolve beneath the configured GitHub Pages project path');
assert.ok(home.includes(`${siteBasePath}/manifest.webmanifest`), 'PWA manifest must resolve beneath the configured project path');
assert.doesNotMatch(home, /(?:src|href)="\/(?:_next|manifest\.webmanifest|sw\.js)/, 'the export must not point to origin-root assets');
const manifest = JSON.parse(readFileSync(new URL('manifest.webmanifest', root), 'utf8'));
assert.equal(manifest.start_url, `${siteBasePath}/`);
assert.equal(manifest.scope, `${siteBasePath}/`);
assert.deepEqual(manifest.icons.slice(0, 2).map(({src, sizes, type}) => ({src, sizes, type})), [
  {src: `${siteBasePath}/icon-192.png`, sizes: '192x192', type: 'image/png'},
  {src: `${siteBasePath}/icon-512.png`, sizes: '512x512', type: 'image/png'},
], 'PWA manifest must include the required 192px and 512px PNG app icons');
assert.equal(manifest.icons[2]?.src, `${siteBasePath}/icon.svg`);
for (const size of [192, 512]) {
  const icon = readFileSync(new URL(`icon-${size}.png`, root));
  assert.equal(icon.subarray(1, 4).toString('ascii'), 'PNG', `icon-${size}.png must be a PNG image`);
  assert.equal(icon.readUInt32BE(16), size, `icon-${size}.png must be ${size}px wide`);
  assert.equal(icon.readUInt32BE(20), size, `icon-${size}.png must be ${size}px high`);
}
const legacyAdmin = readFileSync(new URL('legacy/admin.html', root), 'utf8');
const legacyAdminScript = readFileSync(new URL('legacy/admin.js', root), 'utf8');
const legacyCloudConfig = readFileSync(new URL('legacy/cloud-config.js', root), 'utf8');
const legacyRoleCore = readFileSync(new URL('legacy/admin-role-core.mjs', root), 'utf8');
assert.match(legacyAdmin, /name="robots" content="noindex, nofollow"/);
assert.doesNotMatch(legacyAdmin, /pwa\.js|rel="manifest"/i, 'legacy admin must not register a competing offline worker');
assert.doesNotMatch(legacyCloudConfig, /legal-case-cloud-production-v1/, 'candidate export must not inherit the production admin session namespace');
assert.match(legacyCloudConfig, /window\.LEGAL_CASE_CLOUD_CONFIG\s*=\s*(?:Object\.freeze\(\{[^}]*legal-case-cloud-candidate-v1|null)/, 'admin config must use an isolated candidate session or stay disabled');
const moduleList = legacyAdminScript.match(/const connectedModuleSlugs = new Set\(\[([\s\S]*?)\]\);/);
const moduleNames = moduleList ? [...moduleList[1].matchAll(/'([^']+)'/g)].map(match => match[1]) : [];
moduleNames.push(...[...legacyAdminScript.matchAll(/connectedModuleSlugs\.add\('([^']+)'\)/g)].map(match => match[1]));
assert.equal(new Set(moduleNames).size, 40, 'the legacy compatibility route must retain all 40 connected admin modules');
const roleList = legacyRoleCore.match(/ADMIN_ROLE_CATALOG = Object\.freeze\(\[([\s\S]*?)\]\);/);
assert.equal(roleList ? [...roleList[1].matchAll(/\bid:'[^']+'/g)].length : 0, 12, 'the legacy compatibility route must retain all 12 admin roles');
const referenceReport = verifyStaticReferences(fileURLToPath(root), {basePath: siteBasePath});
assert.deepEqual(referenceReport.failures, [], `static export has unresolved local references: ${JSON.stringify(referenceReport.failures.slice(0, 20))}`);
console.log(`Verified ${required.length} required static files, ${referenceReport.pagesChecked} HTML pages, ${referenceReport.referencesChecked} same-origin references, ${precacheFiles.length} offline assets, and GitHub Pages base-path references.`);
