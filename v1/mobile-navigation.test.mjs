import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('mobile homepage navigation stays available and supports keyboard and outside close', () => {
  const page = read('index.html');
  const styles = read('ed-home.css');
  const app = read('app.js');
  assert.match(page, /id="burgerBtn"[^>]*aria-controls="mainNav"[^>]*aria-expanded="false"/);
  assert.doesNotMatch(styles, /\.ed-home-page \.burger\s*\{\s*display:\s*none/);
  assert.match(styles, /\.ed-home-page \.burger\s*\{[^}]*min-width:\s*44px[^}]*min-height:\s*44px/s);
  assert.match(app, /mainNav\.classList\.toggle\('open', !expanded\)/);
  assert.match(app, /event\.key === 'Escape'\) closeMobileNav\(\)/);
  assert.match(app, /!mainNav\.contains\(event\.target\) && !burgerBtn\.contains\(event\.target\)/);
  assert.match(app, /if \(event\.target\.closest\('a'\)\) closeMobileNav\(\)/);
  assert.match(app, /englishDocument = document\.documentElement\.lang === 'en' && !englishAvailable/);
  assert.match(read('en.html'), /aria-controls="mainNav" aria-expanded="false"/);
  assert.match(read('index.html'), /id="statBranches">16</);
});
