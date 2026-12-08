import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const styles = read('card-system.css');

test('shared card system provides all 18 specified card kinds', () => {
  const kinds = ['module', 'case', 'course', 'statute', 'statistic', 'achievement', 'certificate', 'news', 'ai', 'exam', 'tournament', 'recommendation', 'notification', 'user', 'update', 'action', 'help', 'admin'];
  for (const kind of kinds) assert.match(styles, new RegExp(`data-lc-card-kind="${kind}"`), `Missing card kind: ${kind}`);
  for (const file of ['index.html', 'en.html', 'academy-preview-v1.5.3.mjs', 'app.js']) {
    assert.match(read(file), /data-lc-card-kind|dataset\.lcCardKind/);
  }
});

test('cards support loading, empty, error, unavailable and completed states', () => {
  for (const state of ['loading', 'empty', 'error', 'unavailable', 'complete']) {
    assert.match(styles, new RegExp(`data-lc-card-state="${state}"`), `Missing card state: ${state}`);
  }
  assert.match(styles, /\.lc-card\[data-lc-card-state="loading"\][\s\S]*?\.lc-skeleton/);
  assert.match(styles, /\.lc-card\[data-lc-card-state="loading"\] \.lc-card__content\s*\{\s*display:\s*none/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce[\s\S]*?\.lc-skeleton\s*\{\s*animation:\s*none/);
  assert.doesNotMatch(styles, /animation:[^;}]*infinite/);
  assert.match(styles, /\.lc-card\[data-lc-card-state="error"\] \.lc-card__state/);
  assert.match(read('app.js'), /data-lc-card-state="empty"><p class="lc-card__state" role="status">/);
  assert.match(read('academy-preview-v1.5.3.mjs'), /dataset\.lcCardState='empty'[\s\S]*setAttribute\('role','status'\)/);
});

test('card system is loaded consistently and included in the offline shell', () => {
  const pages = ['academy-preview.html', 'cases.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-code.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'methodology.html', 'project.html', 'team.html'];
  for (const page of pages) assert.match(read(page), /card-system\.css\?v=card-system-2/, `${page} must load the shared card system`);
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v173/);
  assert.match(worker, /card-system\.css\?v=card-system-2/);
});

test('card layouts keep keyboard focus visible and action targets touch-sized', () => {
  assert.match(styles, /\.lc-card:focus-within\s*\{\s*outline:/);
  assert.match(styles, /\.lc-card__actions > :where\(a, button\)\s*\{\s*min-height:\s*44px/);
  assert.match(styles, /@media\s*\(max-width:\s*600px\)/);
  assert.match(styles, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});
