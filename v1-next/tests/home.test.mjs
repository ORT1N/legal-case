import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';

test('home has localized copy and derives its public case count from the catalog', async () => {
  const page = await readFile(new URL('../app/home.tsx', import.meta.url), 'utf8');
  for (const label of ['ҚАЗАҚСТАН ҚҰҚЫҒЫ', 'ПРАВО КАЗАХСТАНА', 'KAZAKHSTAN LAW']) assert.ok(page.includes(label));
  assert.match(page, /<strong>\{caseTitles\.length\}<\/strong>/);
  assert.match(page, /<strong>16<\/strong>/);
  assert.match(page, /<strong>3<\/strong>/);
  assert.match(page, /href="\/learning"/);
  assert.match(page, /href="\/account"/);
  assert.match(page, /href="#sections"/);
  assert.doesNotMatch(page, /ORTAQ\s+2026|Дедлайн|Deadline/i);
  assert.doesNotMatch(page, /Admin Demo|Администрирование\s*\(демо\)/i);
});

test('the local ADMIN demo route is removed in every build mode', async () => {
  await assert.rejects(access(new URL('../app/admin-demo/page.tsx', import.meta.url)), {code: 'ENOENT'});
  await assert.rejects(access(new URL('../app/admin-demo/workspace.tsx', import.meta.url)), {code: 'ENOENT'});
});
