import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('public homepages expose one selected language and no obsolete competition dates', () => {
  const local = read('index.html');
  const english = read('en.html');
  const obsoleteCompetitionCopy = /ORTAQ\s+2026|deadline|дедлайн|срок\s+сдачи|10\s*[-–]\s*11\s+(?:декабря|december)|4\s+декабря|4\s+december/i;

  assert.doesNotMatch(local, obsoleteCompetitionCopy);
  assert.doesNotMatch(english, obsoleteCompetitionCopy);
  assert.match(local, /class="lang-btn active" data-lang="kk" aria-pressed="true"/);
  assert.match(local, /class="lang-btn" data-lang="ru" aria-pressed="false"/);
  assert.equal([...local.matchAll(/class="lang-btn active"/g)].length, 1);
  assert.equal([...english.matchAll(/class="lang-btn active"/g)].length, 1);
  assert.match(english, /class="lang-btn active" href="en\.html"[^>]*aria-current="page"/);

  const app = read('app.js');
  assert.match(app, /btn\.classList\.toggle\('active', selected\)/);
  assert.match(app, /btn\.setAttribute\('aria-pressed', String\(selected\)\)/);
});
