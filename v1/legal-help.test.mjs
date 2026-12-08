import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const page = read('faq.html');
const app = read('app.js');
const help = read('legal-help.js');
const styles = read('legal-help.css') + read('style.css');
const worker = read('sw.js');
const data = read('legal-help-data.js');
const renderer = app.slice(app.indexOf('function renderFAQ()'), app.indexOf('function openModal', app.indexOf('function renderFAQ()')));

test('LEGAL HELP provides nine localized, topic-tagged answers without adding unverified products', () => {
  assert.equal((data.match(/\bq: \{/g) || []).length, 9);
  for (const topic of ['about', 'learning', 'privacy', 'ai', 'account']) assert.match(data, new RegExp(`topic: '${topic}'`));
  assert.equal((data.match(/\ben:/g) || []).length, 18);
  assert.match(data, /The AI chat feature is disabled/);
  assert.match(data, /not individualized legal advice/);
  assert.match(data, /Some Academy materials may still be available only in Kazakh or Russian/);
  assert.match(data, /Never send an IIN to LEGAL AI/);
});

test('help search and topic filter are localized and combine without discarding FAQ state', () => {
  for (const locale of ['kk', 'ru', 'en']) assert.match(help, new RegExp(`^\\s*${locale}:`, 'm'));
  assert.match(help, /selectedTopic === 'all' \|\| item\.dataset\.helpTopic === selectedTopic/);
  assert.match(help, /matchesTopic && matchesQuery/);
  assert.match(page, /id="legalHelpTopic" aria-controls="faqList"/);
  for (const topic of ['all', 'about', 'learning', 'account', 'privacy', 'ai']) assert.match(page, new RegExp(`data-help-topic="${topic}"`));
  assert.match(page, /legal-help\.js\?v=3/);
});

test('answers use native keyboard-operable disclosure and preserve text-safe rendering', () => {
  assert.match(renderer, /<details class="faq-item" data-help-topic=/);
  assert.match(renderer, /<summary class="faq-q">/);
  assert.match(renderer, /escapeHtml\(item\.q\[state\.lang\]/);
  assert.match(renderer, /escapeHtml\(item\.a\[state\.lang\]/);
  assert.match(styles, /\.faq-item\[open\] \.faq-a/);
  assert.match(styles, /\.faq-q:focus-visible/);
});

test('the offline shell caches the updated FAQ code and styles', () => {
  assert.match(worker, /legal-case-learning-shell-v177/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /legal-help-data\.js\?v=1/);
  assert.match(worker, /legal-help\.js\?v=3/);
  assert.match(worker, /legal-help\.css\?v=2/);
  assert.match(worker, /style\.css\?v=v1-design-3/);
});
