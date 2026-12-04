import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('project page has a distinct localized title and correct active navigation', () => {
  const html = read('project.html');
  assert.match(html, /<title>LEGAL CASE · Жоба туралы<\/title>/);
  assert.match(html, /href="project\.html" class="active" aria-current="page"/);
  assert.doesNotMatch(html, /id="v5Tools"/);
  assert.doesNotMatch(html, /FAQ \/ Вопросы и ответы/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(html, new RegExp(`${locale}: \\{ title:`));
});

test('project page keeps its glossary and developer credit while supporting English', () => {
  const html = read('project.html');
  assert.match(html, /id="v5Glossary"/);
  assert.match(html, /id="v5Search"/);
  assert.match(html, /id="developerCreditLabel"/);
  assert.match(html, /id="projectOfficialSource" href="https:\/\/adilet\.zan\.kz\//);
  assert.match(html, /data-lang="en">EN/);
  assert.match(html, /new MutationObserver\(update\)/);
  assert.match(html, /window\.LEGAL_CASE_GLOSSARY/);
  assert.match(html, /toLocaleLowerCase\(region\)/);
  assert.match(html, /heading\.textContent = entry\[locale\]/);
  assert.match(html, /glossary\.replaceChildren\(fragment\)/);
  assert.match(html, /Website developer/);
  assert.match(html, /About the project/);
});
