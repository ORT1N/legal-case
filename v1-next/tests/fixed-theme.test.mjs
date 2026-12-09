import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

test('candidate keeps dark and gold as defaults while offering profile accessibility preferences', () => {
  const layout = read('app/layout.tsx');
  const profile = read('app/profile/dashboard.tsx');
  const styles = read('app/globals.css');

  assert.match(layout, /<html lang="kk" data-theme="dark">/);
  assert.match(profile, /<AppearanceSettings\/>/);
  assert.match(styles, /:root\{color-scheme:dark;[^}]*--gold:#d4af37/);
  assert.match(styles, /:root\[data-theme="light"\]/);
  assert.match(styles, /prefers-color-scheme:light/);
  assert.match(styles, /data-contrast="high"/);
  assert.match(styles, /data-reduce-motion="true"/);
  assert.match(styles, /--gold:#d4af37/);
  assert.match(styles, /--gold:#8a6800/);
});
