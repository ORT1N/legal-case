import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('case trainer responsive layer is linked and included in the offline shell', () => {
  const page = read('cases.html');
  const styles = read('trainer-responsive.css');
  const worker = read('sw.js');
  assert.match(page, /trainer-responsive\.css\?v=1/);
  assert.match(worker, /legal-case-learning-shell-v168/);
  assert.match(worker, /trainer-responsive\.css\?v=1/);
  assert.match(styles, /grid-template-columns:\s*repeat\(auto-fit, minmax\(min\(100%, 260px\), 1fr\)\)/);
  assert.match(styles, /@media \(max-width: 680px\)/);
  assert.match(styles, /@media \(max-width: 360px\)/);
  assert.match(styles, /min-height:\s*44px/);
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.match(page, /id="caseExplorerGrid"/);
  assert.match(page, /id="caseWorkspace"/);
});
