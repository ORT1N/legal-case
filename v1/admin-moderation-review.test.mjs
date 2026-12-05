import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { reviewPublishedContent } from '../admin-moderation-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('public content review flags likely IIN, email, and phone text without returning the content', () => {
  const result = reviewPublishedContent([
    { status: 'published', title: { ru: 'ИИН 123456789012' }, desc: { ru: 'contact@example.kz' }, options: { ru: ['+7 701 123 45 67'] } },
    { status: 'draft', title: { ru: 'draft@example.kz' } },
    { status: 'published', title: { ru: 'Без личных данных' }, id: '123456789012' }
  ]);
  assert.deepEqual(result, { published: 2, iinSignals: 1, emailSignals: 1, phoneSignals: 1, flaggedItems: 3 });
  assert.equal(JSON.stringify(result).includes('123456789012'), false);
});

test('published case corpus has a privacy-scan baseline without changing its content', () => {
  const sandbox = { window: {} };
  runInNewContext(read('cases.js'), sandbox);
  runInNewContext(read('case-translations.en.js'), sandbox);
  const before = JSON.stringify(sandbox.window.INITIAL_CASES);
  const result = reviewPublishedContent(sandbox.window.INITIAL_CASES);
  assert.equal(result.published, 150);
  assert.equal(JSON.stringify(sandbox.window.INITIAL_CASES), before);
  assert.equal(result.iinSignals, 0);
});

test('admin moderation review is explicitly source-only and checks its server grant', () => {
  const script = read('admin.js');
  assert.match(script, /module\.slug === 'moderation-center'/);
  assert.match(script, /lc_my_admin_modules/);
  assert.match(read('admin.html'), /moderationReviewPanel/);
  assert.match(read('admin.html'), /не доказывает|does not prove/i);
});
