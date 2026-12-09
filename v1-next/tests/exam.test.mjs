import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {types,questions,modes,remaining,grade,selectPracticeQuestions} from '../lib/exam.mjs';
import {lessons,published} from '../lib/academy.mjs';

test('reference catalogs are translated across the three public languages',()=>{
  assert.equal(types.length,20);
  assert.equal(questions.length,16);
  assert.equal(modes.length,10);
  assert.ok([...types,...questions,...modes].every(x=>x.length===3&&x.every(Boolean)));
});

test('timed practice samples valid published cases across the catalog without mutation',()=>{
  const cases=published(lessons);
  const original=cases.map(item=>item.id);
  const selected=selectPracticeQuestions(cases,10);
  assert.equal(selected.length,10);
  assert.equal(new Set(selected.map(item=>item.id)).size,10);
  assert.ok(selected.every(item=>item.status==='published'&&item.question.kk&&item.question.ru&&item.question.en
    &&item.choices.kk.length===item.choices.ru.length&&item.choices.ru.length===item.choices.en.length
    &&item.correct>=0&&item.correct<item.choices.en.length));
  assert.deepEqual(cases.map(item=>item.id),original);
  assert.deepEqual(selectPracticeQuestions(cases,0),[]);
  assert.deepEqual(selectPracticeQuestions(cases,cases.length+1),[]);
  assert.deepEqual(selectPracticeQuestions(null,10),[]);
});

test('timed practice route uses actual localized cases and keeps answers in page memory',async()=>{
  const page=await readFile(new URL('../app/exam/page.tsx',import.meta.url),'utf8');
  assert.match(page,/selectPracticeQuestions\(published\(lessons\), 10\)/);
  assert.match(page,/practiceQuestions\[index\]\.scenario\[locale\]/);
  assert.match(page,/practiceQuestions\[index\]\.choices\[locale\]/);
  assert.match(page,/score\(practiceQuestions\.map\(item => item\.correct\), answers\)/);
  assert.match(page,/practiceQuestions\.length \* 60000/);
  assert.match(page,/item\.sourceUrl/);
  assert.match(page,/Тренировочный результат не является официальной оценкой|practice result is not an official assessment|жаттығу нәтижесі ресми баға/i);
  assert.doesNotMatch(page,/Technical test|Технический тест|Техникалық тест|\.from\(|supabase/);
});

test('timer and score reject invalid values while grading partial attempts',()=>{
  assert.equal(remaining(1500,0),2);
  assert.equal(remaining(0,1000),0);
  assert.equal(remaining(NaN,0),0);
  assert.equal(grade(['A','B'],['A',null]),50);
  assert.equal(grade(['A'],['A']),100);
  assert.equal(grade([],[]),null);
  assert.equal(grade(['A'],[]),null);
  assert.equal(grade(['A'],[1]),null);
});

test('practice offers an untimed route and keyboard focus on question and result transitions', async () => {
  const page = await readFile(new URL('../app/exam/page.tsx', import.meta.url), 'utf8');
  for (const label of ['Без таймера', 'Таймерсіз', 'Untimed practice']) assert.ok(page.includes(label));
  assert.match(page, /start\(false\)\}>\{t\.untimed\}/);
  assert.match(page, /setDeadline\(timed \? Date\.now\(\) \+ practiceQuestions\.length \* 60000 : 0\)/);
  assert.match(page, /deadline !== 0 && Date\.now\(\) >= deadline/);
  assert.match(page, /deadline !== 0 && <p role="timer"/);
  assert.match(page, /start\(deadline !== 0\)\}>\{t\.restart\}/);
  assert.match(page, /questionHeading\.current\?\.focus\(\)/);
  assert.match(page, /if \(done\) resultHeading\.current\?\.focus\(\)/);
  assert.match(page, /ref=\{questionHeading\} tabIndex=\{-1\}/);
  assert.match(page, /ref=\{resultHeading\} tabIndex=\{-1\}/);
});
