import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('admin module notice explains permission-scoped tools and draft-only limits in KZ/RU/EN', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  assert.match(html, /data-copy="moduleRoadmap"/);
  assert.match(html, /module-copy=1/);
  for (const phrase of [
    'Панели модулей открывают инструменты в пределах проверенных прав',
    'Модуль панельдері тексерілген құқықтарға сай қолжетімді құралдарды ашады',
    'Module panels open tools allowed by verified permissions'
  ]) assert.ok(script.includes(phrase), `Missing localized notice: ${phrase}`);
  assert.match(html, /Панели модулей открывают инструменты в пределах проверенных прав/);
  assert.doesNotMatch(script, /Working tools for each module are being connected in stages|Most cards only show permissions|публикация пока не подключена/);
});
