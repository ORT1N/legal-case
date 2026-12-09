import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('secondary routes share localized accessible navigation and a main-content skip link', async () => {
  const component = await readFile(new URL('../app/shared-navigation.tsx', import.meta.url), 'utf8');
  const layout = await readFile(new URL('../app/layout.tsx', import.meta.url), 'utf8');
  const styles = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
  for (const label of ['Негізгі навигация', 'Основная навигация', 'Main navigation', 'Кейстер', 'Кейсы', 'Cases', 'Оқу құралдары', 'Учебные инструменты', 'Study tools']) assert.ok(component.includes(label));
  for (const route of ['/', '/cases', '/academy', '/study', '/legal', '/profile']) assert.ok(component.includes(`href: '${route}'`));
  assert.match(component, /aria-current=\{current \? 'page' : undefined\}/);
  assert.match(component, /<svg aria-hidden="true" viewBox="0 0 24 24"/);
  for (const icon of ['home', 'cases', 'academy', 'study', 'legal', 'profile']) assert.ok(component.includes(`icon: '${icon}'`));
  assert.match(component, /href="#main-content"/);
  assert.match(component, /main\.id = 'main-content'/);
  assert.match(component, /pathname === '\/' \|\| pathname === '\/admin'/);
  assert.match(layout, /<Pwa\/><SharedNavigation\/>\{children\}/);
  assert.match(styles, /\.shared-nav-links a\{[^}]*min-height:44px/);
  assert.match(styles, /@media\(max-width:760px\)\{\.shared-nav-header/);
  assert.match(styles, /\.shared-nav-links\{position:fixed;inset:auto 0 0/);
  assert.match(styles, /grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
  assert.match(styles, /env\(safe-area-inset-bottom\)/);
});
