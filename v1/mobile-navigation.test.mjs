import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('mobile homepage navigation stays available and supports keyboard and outside close', () => {
  const page = read('index.html');
  const styles = read('ed-home.css');
  const app = read('app.js');
  const sharedStyles = read('visual.css');
  assert.match(page, /id="burgerBtn"[^>]*aria-controls="mainNav"[^>]*aria-expanded="false"/);
  assert.doesNotMatch(styles, /\.ed-home-page \.burger\s*\{\s*display:\s*none/);
  assert.match(styles, /\.ed-home-page \.burger\s*\{[^}]*min-width:\s*44px[^}]*min-height:\s*44px/s);
  assert.match(sharedStyles, /\.lang-btn\s*\{[^}]*min-height:\s*44px/);
  assert.match(sharedStyles, /@media\(max-width:420px\)[\s\S]*?lang-switch \.lang-btn\s*\{[^}]*width:44px[^}]*min-height:44px/);
  assert.match(sharedStyles, /\.header-actions \.lc-settings summary\s*\{[^}]*width:44px[^}]*min-width:44px[^}]*height:44px/);
  assert.match(app, /mainNav\.classList\.toggle\('open', !expanded\)/);
  assert.match(app, /event\.key === 'Escape'\) closeMobileNav\(\)/);
  assert.match(app, /!mainNav\.contains\(event\.target\) && !burgerBtn\.contains\(event\.target\)/);
  assert.match(app, /if \(event\.target\.closest\('a'\)\) closeMobileNav\(\)/);
  assert.match(app, /englishDocument = document\.documentElement\.lang === 'en' && !englishAvailable/);
  assert.match(read('en.html'), /aria-controls="mainNav" aria-expanded="false"/);
  assert.match(read('index.html'), /id="statBranches">16</);
});

test('academy mobile navigation avoids duplicate routes and keeps search available without a horizontal bar', () => {
  const academy = read('academy-preview.html');
  const academyStyles = read('academy-preview-v1.1.15.css');
  const visual = read('visual.js');
  assert.match(visual, /hasNavPath\('academy-preview\.html'\)/);
  assert.match(visual, /hasNavPath\('legal-code\.html'\)/);
  assert.match(academyStyles, /@media\(max-width:1280px\)\{\.academy-header\{flex-wrap:wrap\}\.academy-nav\{order:3;width:100%;flex-wrap:nowrap;overflow-x:auto/);
  assert.match(academyStyles, /\.academy-page \.academy-nav \.lc-search-trigger\{width:auto;flex:0 0 auto;min-width:max-content;white-space:nowrap/);
  assert.match(academyStyles, /@media\(max-width:620px\)\{\.academy-page \.academy-nav\{[^}]*overflow:visible[^}]*scrollbar-width:none[^}]*\}\.academy-page \.academy-nav a\{display:none\}/);
  assert.match(academyStyles, /@media\(max-width:360px\)\{\.academy-page \.academy-actions\.header-actions\{[^}]*flex:1 1 100%[^}]*max-width:100%/);
  assert.match(academy, /academy-preview-v1\.1\.15\.css\?v=v1\.1\.15/);
  assert.match(academy, /visual\.js\?v=design-system-15/);
});

test('home navigation collapses into the keyboard-operable menu through 1280px, including 1024px tablets', () => {
  const styles = read('ed-home.css');
  assert.match(styles, /@media \(min-width: 769px\) and \(max-width: 1280px\)/);
  assert.match(styles, /\.ed-home-page \.nav\.open \{ display: flex; \}/);
  assert.match(styles, /\.ed-home-page \.burger \{ display: flex; \}/);
  assert.match(read('index.html'), /aria-controls="mainNav" aria-expanded="false"/);
  assert.match(read('app.js'), /event\.key === 'Escape'\) closeMobileNav\(\)/);
});
