import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('Kazakh/Russian and English homepages share the redesign assets', () => {
  const home = read('index.html');
  const english = read('en.html');

  assert.match(home, /global-design\.css\?v=phase1/);
  assert.match(english, /global-design\.css\?v=phase1/);
  assert.match(english, /<html lang="en">/i);
  assert.match(english, /href="en\.html" class="active" aria-current="page">Home/);
});

test('English home is transparent about the available case languages', () => {
  const english = read('en.html');

  assert.match(english, /English case translations are being prepared/);
  assert.match(english, /currently available in Kazakh and Russian/);
  assert.match(english, /practice cases in Kazakh and Russian/);
  assert.doesNotMatch(english, /ORTAQ|December 4|December 10|December 11/i);
});

test('English account and accent controls have English labels', () => {
  const homeScript = read('ed-home.js');
  const designScript = read('visual.js');

  assert.match(homeScript, /translate\('Войти', 'Войти', 'Sign in'\)/);
  assert.match(homeScript, /root\.lang === 'en' \|\| !caseOfTheDay/);
  assert.match(designScript, /language==='en'\?'Accent color'/);
  assert.match(designScript, /'Gold'\],\['emerald'.*'Emerald'\],\['blue'.*'Blue'/);
  assert.match(designScript, /language === 'en' \? 'Toggle theme'/);
  assert.match(designScript, /panel\.append\(themeToggle\)/);
  assert.match(designScript, /panel\.append\(tools\)/);
  assert.match(designScript, /settings\.append\(settingsButton,panel\)/);
});

test('public home menu no longer offers the demo reset action', () => {
  const app = read('app.js');
  const start = app.indexOf('function renderCompetition()');
  const end = app.indexOf('\n', start);

  assert.notEqual(start, -1);
  assert.doesNotMatch(app.slice(start, end), /v5Demo|Демо без ИИН|ЖСН-сыз демо/);
});

test('shared home design supports mobile, visible focus and reduced motion', () => {
  const css = read('global-design.css');

  assert.match(css, /@media \(max-width: 700px\)/);
  assert.match(css, /focus-visible/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});
