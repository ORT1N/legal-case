import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../cloud-auth.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../cloud-auth.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../cloud-auth.css', import.meta.url), 'utf8');

test('cloud account keeps sign-in primary and collapses optional device-data actions by default', () => {
  const disclosureStart = html.indexOf('<details class="cloud-disclosure">');
  const disclosureEnd = html.indexOf('</details>', disclosureStart);
  assert.ok(disclosureStart >= 0 && disclosureEnd > disclosureStart);
  const disclosure = html.slice(disclosureStart, disclosureEnd);
  assert.match(disclosure, /<summary data-text="localToolsTitle"/);
  assert.match(disclosure, /id="localDataExport"/);
  assert.match(disclosure, /id="localDataImport"/);
  assert.doesNotMatch(disclosure, /<details[^>]*\bopen\b/);
  assert.match(html, /<div id="guest" hidden>/, 'login and registration remain independent of the collapsed data tools');
});

test('signed-in account keeps its main actions visible and groups optional account tools accessibly', () => {
  const accountStart = html.indexOf('<details class="cloud-disclosure cloud-account-tools">');
  const accountEnd = html.indexOf('</details>', accountStart);
  assert.ok(accountStart >= 0 && accountEnd > accountStart);
  const disclosure = html.slice(accountStart, accountEnd);
  for (const id of ['accountDeletionRequest', 'accountDataExport', 'designSync', 'progressSync']) assert.ok(disclosure.includes(`id="${id}"`));
  assert.match(disclosure, /<summary data-text="accountToolsTitle"/);
  assert.match(html, /<a href="cases\.html" class="btn btn-gold" data-text="trainer"/);
  assert.match(html, /<button id="logout"/);
  const locales = [...script.matchAll(/^\s{4}(kk|ru|en): \{/gm)];
  for (const locale of ['kk', 'ru', 'en']) {
    const index = locales.findIndex(match => match[1] === locale);
    const block = script.slice(locales[index].index, locales[index + 1]?.index ?? script.length);
    assert.match(block, /localToolsTitle:/);
    assert.match(block, /accountToolsTitle:/);
  }
  assert.match(css, /\.cloud-disclosure > summary:focus-visible/);
  assert.match(html, /cloud-auth\.css\?v=5\.3\.9/);
  assert.match(html, /cloud-auth\.js\?v=production-13/);
});
