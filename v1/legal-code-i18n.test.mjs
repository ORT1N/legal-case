import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('LEGAL CODE exposes an English interface without claiming translated legal definitions', () => {
  const page = read('legal-code.html');
  const script = read('legal-code.js');

  assert.match(page, /data-lang="en">EN/);
  assert.match(page, /legal-code\.js\?v=v7-legal-code-3/);
  assert.match(script, /en: \{/);
  assert.match(script, /English translations are not yet available/);
  assert.match(script, /legal terms and definitions below are currently in Kazakh and Russian/);
  assert.match(script, /const lang = \(\) => \['ru', 'en'\]\.includes\(root\.lang\)/);
  assert.match(script, /entry\[language\] \|\| entry\.ru \|\| entry\.kk/);
  for (const label of ['Legal Terms Index', 'Search and filter', 'Clear', 'Personal data', 'Intellectual property']) {
    assert.ok(script.includes(label), `missing English label: ${label}`);
  }
});
