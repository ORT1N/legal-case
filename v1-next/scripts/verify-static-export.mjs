import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {writePrecacheManifest} from './generate-precache-manifest.mjs';
import {verifyNoPrivilegedKeys} from './verify-public-bundle-secrets.mjs';
import {verifyStaticReferences} from './verify-static-references.mjs';

const root = new URL('../out/', import.meta.url);
const precacheFiles = writePrecacheManifest(fileURLToPath(root));
const required = [
  'index.html',
  'cases/index.html',
  'cases/lc-1/index.html',
  'academy/index.html',
  'account/index.html',
  'profile/index.html',
  'legal/index.html',
  'manifest.webmanifest',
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
assert.match(home, /\/legal-case\/_next\//, 'Next assets must resolve beneath the GitHub Pages project path');
assert.match(home, /\/legal-case\/manifest\.webmanifest/, 'PWA manifest must resolve beneath the project path');
assert.doesNotMatch(home, /(?:src|href)="\/(?:_next|manifest\.webmanifest|sw\.js)/, 'the export must not point to origin-root assets');
const referenceReport = verifyStaticReferences(fileURLToPath(root));
assert.deepEqual(referenceReport.failures, [], `static export has unresolved local references: ${JSON.stringify(referenceReport.failures.slice(0, 20))}`);
console.log(`Verified ${required.length} required static files, ${referenceReport.pagesChecked} HTML pages, ${referenceReport.referencesChecked} same-origin references, ${precacheFiles.length} offline assets, and GitHub Pages base-path references.`);
