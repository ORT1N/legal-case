import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');
const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const rule = selector => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `missing CSS rule for ${selector}`);
  return match[1];
};

test('admin module actions sit below title/status and span the available card width', () => {
  const copy = rule('.module-card-copy');
  const action = rule('.module-action');
  assert.match(copy, /grid-row:\s*1\s*;/);
  assert.doesNotMatch(copy, /grid-row:\s*1\s*\/\s*span\s*2/);
  assert.match(action, /grid-row:\s*2\s*;/);
  assert.match(action, /grid-column:\s*2\s*\/\s*-1\s*;/);
  assert.match(action, /width:\s*100%\s*;/);
  assert.match(action, /min-width:\s*0\s*;/);
  assert.match(action, /overflow-wrap:\s*anywhere\s*;/);
});

test('responsive admin module actions retain the non-overlapping full-width layout', () => {
  const media = css.slice(css.indexOf('@media (max-width: 680px)'));
  assert.match(media, /\.module-action\s*\{[^}]*grid-column:\s*2\s*\/\s*-1\s*;[^}]*justify-self:\s*stretch[^}]*width:\s*100%/);
  assert.match(html, /admin\.css\?[^"]*module-card-actions=1/);
});
