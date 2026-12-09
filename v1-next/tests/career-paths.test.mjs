import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {careerPaths} from '../lib/career-paths.mjs';

test('career pathways use complete KZ/RU/EN copy and only existing internal learning routes', () => {
  const allowed = new Set(['/cases', '/simulator', '/academy', '/legal', '/study', '/study/dictionary']);
  assert.equal(careerPaths.length, 4);
  for (const pathway of careerPaths) {
    assert.ok(pathway.id);
    for (const locale of ['kk', 'ru', 'en']) {
      assert.ok(pathway.title[locale]);
      assert.ok(pathway.summary[locale]);
    }
    assert.equal(pathway.steps.length, 3);
    for (const step of pathway.steps) {
      assert.ok(allowed.has(step.href));
      for (const locale of ['kk', 'ru', 'en']) assert.ok(step.label[locale]);
    }
  }
});

test('career guide is transient, localized, keyboard-operable, and makes no outcome guarantees', async () => {
  const [page, study] = await Promise.all([
    readFile(new URL('../app/study/career/page.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../app/study/page.tsx', import.meta.url), 'utf8'),
  ]);
  assert.match(page, /aria-pressed=\{path\.id === selected\.id\}/);
  assert.match(page, /setSelectedId/);
  assert.match(page, /жұмысқа орналасуға|трудоустройство|employment/);
  assert.doesNotMatch(page, /localStorage|fetch\(|supabase/i);
  assert.match(study, /href="\/study\/career"/);
  assert.doesNotMatch(study, /Career guidance recommendation saved/);
});
