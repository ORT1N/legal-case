import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { HOME_BLOCK_IDS } from '../home-layout-core.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('both homepages expose the project block with the specified developer credit', () => {
  const home = read('index.html');
  const english = read('en.html');
  assert.match(home, /id="homeAbout"[^>]*data-home-block="about"/);
  assert.match(home, /data-home-kk="Сайтты әзірлеуші: Оспанов Әділет\." data-home-ru="Разработчик сайта: Оспанов Әділет\."/);
  assert.match(home, /href="project\.html"/);
  assert.match(english, /About the project/);
  assert.match(english, /Website developer: Adilet Ospanov\./);
  assert.match(english, /href="project\.html"/);
  assert.ok(HOME_BLOCK_IDS.includes('about'));
});

test('project block is keyboard visible, localizable, and part of the offline shell', () => {
  const css = read('ed-home.css');
  const controls = read('home-layout-controls.mjs');
  const sw = read('sw.js');
  assert.match(css, /\.ed-about-link:focus-visible/);
  assert.match(controls, /about: 'Жоба туралы'/);
  assert.match(controls, /about: 'О проекте'/);
  assert.match(controls, /about: 'About the project'/);
  assert.match(sw, /legal-case-learning-shell-v36/);
  assert.match(sw, /ed-home\.css\?v=home-recommendations-1/);
  assert.match(sw, /home-layout-controls\.mjs\?v=8/);
});
