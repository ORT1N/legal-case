import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {academyCategories, lessons, published} from '../lib/academy.mjs';

test('case simulator is backed by published exercises in every selected law area', () => {
  const available = published(lessons);
  assert.equal(available.length, 150);
  assert.equal(academyCategories.length, 16);
  for (const area of academyCategories) {
    const cases = available.filter(item => item.category === area.id);
    assert.ok(cases.length > 0, area.id);
    assert.ok(cases.every(item => ['kk', 'ru', 'en'].every(locale => item.scenario[locale]
      && item.choices[locale].length >= 2 && item.explanation[locale] && item.law[locale])));
  }
});

test('simulator uses real case choices and restores the selected lesson from a profile deep link', async () => {
  const page = await readFile(new URL('../app/simulator/page.tsx', import.meta.url), 'utf8');
  const profile = await readFile(new URL('../app/profile/dashboard.tsx', import.meta.url), 'utf8');
  assert.match(page, /published\(lessons\)/);
  assert.match(page, /get\('caseId'\)/);
  assert.match(page, /setCaseId\(requested\.id\)/);
  assert.match(page, /LearningProgress module="simulator" item=\{lesson\.id\}/);
  assert.match(page, /lesson\.choices\[locale\]/);
  assert.match(page, /lesson\.correct/);
  assert.match(page, /lesson\.explanation\[locale\]/);
  assert.match(page, /lesson\.law\[locale\]/);
  assert.match(page, /lesson\.sourceUrl/);
  assert.match(profile, /module: 'simulator', item: id, href: `\/simulator\?caseId=/);
  assert.match(profile, /entry\.href\.includes\('\?'\).*resume=1/);
  assert.doesNotMatch(page, /training-card-v1|institutions|evaluate\(|guess|Technical scenario|Технический сценарий/);
});
