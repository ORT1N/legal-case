import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

test('candidate keeps the approved dark and gold appearance without theme controls', () => {
  const layout = read('app/layout.tsx');
  const home = read('app/home.tsx');
  const profile = read('app/profile/dashboard.tsx');
  const styles = read('app/globals.css');

  assert.match(layout, /<html lang="kk" data-theme="dark">/);
  assert.doesNotMatch(layout, /ThemeProvider/);
  assert.doesNotMatch(home, /ThemeSelect|profile-appearance/);
  assert.doesNotMatch(profile, /ThemeSelect|profile-appearance/);
  assert.match(styles, /:root\{color-scheme:dark;[^}]*--gold:#d4af37/);
  assert.doesNotMatch(styles, /data-theme=light|prefers-color-scheme:light|--gold:#785a00/);
  assert.equal(existsSync(new URL('app/theme.tsx', root)), false);
});
