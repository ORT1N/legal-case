import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {lessons, published} from '../lib/academy.mjs';
import {selectPracticeQuestions} from '../lib/exam.mjs';

test('Arena round uses three real published cases from different legal areas', () => {
  const questions = selectPracticeQuestions(published(lessons), 3);
  assert.equal(questions.length, 3);
  assert.equal(new Set(questions.map(item => item.id)).size, 3);
  assert.equal(new Set(questions.map(item => item.category)).size, 3);
  assert.ok(questions.every(item => ['kk', 'ru', 'en'].every(locale => item.scenario[locale]
    && item.choices[locale].length >= 2 && item.explanation[locale] && item.law[locale])));
});

test('Arena presents a timed localized practice flow and withholds real competition features', async () => {
  const page = await readFile(new URL('../app/community-arena/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /selectPracticeQuestions\(published\(lessons\), 3\)/);
  assert.match(page, /remaining\(deadline, Date\.now\(\)\)/);
  assert.match(page, /current\.scenario\[locale\]/);
  assert.match(page, /current\.choices\[locale\]/);
  assert.match(page, /score\(questions\.map\(item => item\.correct\), answers\)/);
  assert.match(page, /item\.explanation\[locale\]/);
  assert.match(page, /item\.law\[locale\]/);
  assert.match(page, /item\.sourceUrl/);
  assert.match(page, /no official result|ресми нәтижені тіркемейді|официальный результат/);
  assert.match(page, /\/exam/);
  assert.doesNotMatch(page, /contestScore|ratingUpdate|leagueFor|supabase|fetch\(|localStorage|participantId|forum-submit/i);
});
