import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('goals, methodology, FAQ, and team pages expose complete English UI entries', () => {
  const app = read('app.js');
  const englishStart = app.indexOf('    en: {', app.indexOf('const I18N'));
  const englishEndMatch = /\r?\n    \}\r?\n  \};/.exec(app.slice(englishStart));
  const englishEnd = englishEndMatch ? englishStart + englishEndMatch.index : -1;
  const englishBlock = englishStart < 0 || englishEnd < 0 ? '' : app.slice(englishStart, englishEnd);
  const englishKeys = new Set([...englishBlock.matchAll(/\b([a-z0-9_]+):/g)].map((match) => match[1]));

  for (const pageName of ['goals.html', 'methodology.html', 'faq.html', 'team.html']) {
    const page = read(pageName);
    assert.match(page, /data-lang="en">EN/, `${pageName} needs an English switch`);
    const pageKeys = [...page.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]);
    for (const key of pageKeys) assert.ok(englishKeys.has(key), `${pageName} is missing English text for ${key}`);
  }

  assert.match(read('goals.html'), /page_goals_title/);
  assert.match(read('methodology.html'), /page_method_title/);
  assert.match(read('faq.html'), /page_faq_title/);
  assert.match(read('team.html'), /page_team_title/);
});

test('English FAQ text is available and IIN handling is described without overstating security', () => {
  const app = read('app.js');
  const faqData = app.slice(app.indexOf('const FAQ_DATA'), app.indexOf('const PRIVACY_TEXT'));
  assert.equal((faqData.match(/\ben:/g) || []).length, 18);
  assert.match(faqData, /Never send an IIN to LEGAL AI/);
  assert.match(faqData, /official certificate verification is active/);
  assert.match(faqData, /150 learning cases across 16 areas/);

  const help = read('legal-help.js');
  assert.match(help, /Search questions/);
  assert.match(help, /Showing \$\{n\} of \$\{total\}/);
  assert.match(read('faq.html'), /data-help-en=/);
});
