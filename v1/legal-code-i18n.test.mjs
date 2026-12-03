import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('LEGAL CODE exposes an English interface and educational translations for every glossary entry', () => {
  const page = read('legal-code.html');
  const script = read('legal-code.js');
  const glossarySource = read('glossary.js');
  const sandbox = {};
  vm.runInNewContext(`${glossarySource}; globalThis.entries = LC_GLOSSARY;`, sandbox);
  const entries = Array.from(sandbox.entries);

  assert.match(page, /data-lang="en">EN/);
  assert.match(page, /legal-code\.js\?v=v7-legal-code-4/);
  assert.match(page, /glossary\.js\?v=6\.0/);
  assert.match(script, /en: \{/);
  assert.match(script, /Educational English translations/);
  assert.match(script, /Enter a term or definition in any language/);
  assert.match(script, /entry\.desc\?\.en/);
  assert.match(script, /entry\.en, entry\.desc\?\.ru, entry\.desc\?\.kk, entry\.desc\?\.en/);
  assert.match(script, /const lang = \(\) => \['ru', 'en'\]\.includes\(root\.lang\)/);
  assert.match(script, /entry\[language\] \|\| entry\.ru \|\| entry\.kk/);
  assert.equal(entries.length, 20);
  for (const [index, entry] of entries.entries()) {
    assert.ok(entry.en?.trim(), `missing English title at index ${index}`);
    assert.ok(entry.desc?.en?.trim(), `missing English definition at index ${index}`);
  }
  for (const label of ['Legal Terms Index', 'Search and filter', 'Clear', 'Personal data', 'Intellectual property']) {
    assert.ok(script.includes(label), `missing English label: ${label}`);
  }
});
