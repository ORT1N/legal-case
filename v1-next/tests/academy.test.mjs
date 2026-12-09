import test from 'node:test';
import assert from 'node:assert/strict';
import {academyCategories, countStartedLessons, lessons, published, score, progress} from '../lib/academy.mjs';
import {readFile} from 'node:fs/promises';

test('the academy exposes the 150 published KZ/RU/EN case lessons in 16 translated areas', () => {
  assert.equal(lessons.length, 150);
  assert.equal(published(lessons).length, 150);
  assert.equal(academyCategories.length, 16);
  assert.ok(academyCategories.every(item => item.kk && item.ru && item.en));
  assert.ok(lessons.every(item => ['kk', 'ru', 'en'].every(locale => item.title[locale] && item.scenario[locale] && item.explanation[locale])));
});

test('draft lessons remain excluded without claiming legal editorial review', () => {
  assert.deepEqual(published([{id: 'draft-1', status: 'draft'}]), []);
  assert.equal(lessons.some(item => 'reviewedAt' in item || item.reviewed === true), false);
});

test('Academy answers reveal feedback only after selection and use explicit account-scoped progress', async () => {
  const page = await readFile(new URL('../app/academy/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /result = checked && position > 0/);
  assert.match(page, /LearningProgress module="academy" item=\{selected\.id\}/);
  assert.match(page, /recordLocalAnswerAttempt\(window\.localStorage, 'academy'/);
  assert.match(page, /<SourceStatus locale=\{locale\} url=\{lesson\.sourceUrl\}\/>/);
  assert.match(page, /not individual legal advice|индивидуальную юридическую помощь|жеке заң көмегін алмастырмайды/);
});

test('objective scoring and bounded progress reject malformed values', () => {
  assert.equal(score([1, 2], [1, 3]), 50);
  assert.equal(score([], []), null);
  assert.equal(progress(10, 3), 30);
  assert.equal(progress(0, 0), null);
  assert.equal(progress(2, 3), null);
});

test('Academy progress counts only valid selected answers for published lessons', () => {
  assert.equal(countStartedLessons({[lessons[0].id]: 0, [lessons[1].id]: 99, unknown: 0, [lessons[2].id]: -1}), 1);
  assert.equal(countStartedLessons(null), 0);
  assert.equal(countStartedLessons({[lessons[0].id]: 0}, [{...lessons[0], status: 'draft'}]), 0);
});

test('Academy progress reads only the active profile and labels the count in all three languages', async () => {
  const page = await readFile(new URL('../app/academy/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /readLocalLearningData\(window\.localStorage, undefined, localScope\)/);
  assert.match(page, /legal-case-local-data-updated/);
  assert.match(page, /setStartedCount\(countStartedLessons\(data\.academyAnswers, available\)\)/);
  for (const label of ['Басталған сабақтар', 'Начато уроков', 'Lessons started']) assert.ok(page.includes(label));
});
