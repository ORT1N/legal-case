import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('KZ/RU and EN home pages share the same core learning dashboard structure', () => {
  const pages = [read('index.html'), read('en.html')];
  for (const html of pages) {
    assert.match(html, /class="ed-welcome"/);
    assert.match(html, /class="ed-stats"/);
    assert.match(html, /class="ed-learning"/);
    assert.match(html, /class="ed-daily(?: ed-language-note)?"/);
    assert.equal([...html.matchAll(/class="ed-module"/g)].length, 4);
    assert.match(html, /id="edProfile"/);
    assert.match(html, /id="statCasesCount"/);
    assert.match(html, /id="statBranches"/);
    assert.match(html, /ed-home\.css\?v=home-brand-3/);
    assert.match(html, /id="edPersonalHome" class="ed-personal-home"/);
    for (const page of ['goals.html', 'methodology.html', 'cases.html', 'faq.html', 'team.html']) {
      assert.ok(html.includes(`href="${page}"`), `${page} is reachable from both home headers`);
    }
  }

  const english = pages[1];
  assert.ok(english.includes('href="academy-preview.html"'), 'Academy is reachable from the English header');
  assert.ok(english.includes('href="legal-code.html"'), 'Legal concepts are reachable from the English header');
  assert.match(english, /English case translations are being prepared/);
  assert.match(english, /currently available in Kazakh and Russian/);
});
