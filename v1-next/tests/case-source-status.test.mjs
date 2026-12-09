import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('missing official source is explicit and localized in KZ, RU, and EN', async () => {
  const component = await read('app/source-status.tsx');
  for (const notice of [
    'Ресми дереккөзге сілтеме берілмеген.',
    'Ссылка на официальный источник не указана.',
    'No official source link is provided.',
  ]) assert.ok(component.includes(notice));
  assert.match(component, /if \(url\) return <a href=\{url\} target="_blank" rel="noopener noreferrer">/);
  assert.match(component, /className="source-status-missing" role="note"/);
});

test('all published case learning routes show either an official link or the missing-source notice', async () => {
  const routes = [
    'app/cases/page.tsx', 'app/cases/practice.tsx', 'app/academy/page.tsx',
    'app/study/page.tsx', 'app/simulator/page.tsx', 'app/exam/page.tsx', 'app/community-arena/page.tsx',
  ];
  for (const route of routes) {
    const source = await read(route);
    assert.match(source, /import \{SourceStatus\} from ['"][^'"]*source-status['"]/, route);
    assert.match(source, /<SourceStatus locale=\{locale\} url=\{(?:item|lesson|exercise)\.sourceUrl\}\/>/, route);
  }
});
