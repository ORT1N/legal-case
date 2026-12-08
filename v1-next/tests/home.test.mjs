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
  assert.match(page, /\['rewards', 'Мой прогресс', 'Оқу үлгерімі', 'My progress'\]/);
});

test('the local ADMIN demo route is removed in every build mode', async () => {
  await assert.rejects(access(new URL('../app/admin-demo/page.tsx', import.meta.url)), {code: 'ENOENT'});
  await assert.rejects(access(new URL('../app/admin-demo/workspace.tsx', import.meta.url)), {code: 'ENOENT'});
});

test('mobile home header wraps its controls and uses a compact four-item navigation', async () => {
  const page = await readFile(new URL('../app/home.tsx', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
  for (const label of ["legalShort: 'Құқық'", "legalShort: 'Право'", "legalShort: 'Law'"]) assert.ok(page.includes(label));
  assert.match(page, /mobile \? \[navItems\[0\], navItems\[1\], \{\.\.\.navItems\[2\], label: home\.legalShort\}, \{label: home\.profile, href: '\/profile'\}\]/);
  assert.match(styles, /@media\(max-width:520px\)\{\.site-header\{display:grid/);
  assert.match(styles, /\.site-header \.controls\{grid-row:2;display:grid;grid-template-columns:minmax\(0,1fr\) minmax\(64px,\.65fr\) minmax\(84px,1fr\)/);
});
