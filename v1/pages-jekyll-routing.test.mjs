import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('GitHub Pages keeps Liquid build metadata and publishes candidate Next assets', () => {
  const config = read('_config.yml');
  const buildInfo = read('build-info.json');
  // Keep the config narrowly scoped to generated Next.js entries.
  const entries = config.split(/\r?\n/).map(line => line.trim())
    .filter(line => line && !line.startsWith('#'));
  assert.deepEqual(entries, [
    'include:', '- _next', "- '__next.*'", '- __PAGE__.txt', '- _not-found',
    '- _buildManifest.js', '- _clientMiddlewareManifest.js', '- _ssgManifest.js',
  ]);
  assert.equal(existsSync(new URL('../.nojekyll', import.meta.url)), false);
  assert.match(buildInfo, /^---\s*\nlayout: null\s*\n---\s*\n\{"revision":"\{\{\s*site\.github\.build_revision\s*\}\}"\}\s*$/);
  assert.match(read('candidate/.nojekyll'), /Next\.js _next asset directory/);
});
