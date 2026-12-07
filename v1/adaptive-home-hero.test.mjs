import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('KZ/RU and English homepages provide separate guest and returning-learner hero states', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /id="homeGuestHero"/);
    assert.match(html, /id="homeMemberHero" hidden/);
    assert.match(html, /id="homeGuestTitle"/);
    assert.match(html, /id="homeMemberTitle"/);
    assert.match(html, /id="homePersonalContinue"[^>]*href="cases\.html"/);
    assert.match(html, /id="homePersonalProgress"/);
  }
});

test('English homepage keeps the same ordered layout blocks and shared layout classes as KZ/RU', () => {
  const layout = (file) => {
    const html = read(file);
    const blocks = [...html.matchAll(/data-home-block="([^"]+)"/g)].map((match) => match[1]);
    const sections = [...html.matchAll(/<(main|section|details)\b([^>]*)>/g)].map(([, tag, attributes]) => {
      const className = attributes.match(/\bclass="([^"]*)"/)?.[1] || '';
      return `${tag}.${className}`;
    });
    return { blocks, sections };
  };

  assert.deepEqual(layout('en.html'), layout('index.html'));
});

test('the hero follows the existing local profile state and returns to the matching accessible heading', () => {
  const app = read('app.js');
  const render = app.match(/function renderPersonalHome\(\) \{[\s\S]*?\n  \}/)?.[0] || '';
  assert.ok(render);
  assert.match(render, /const localMember = Boolean\(state\.currentUser\)/);
  assert.match(render, /const cloudOnlyMember = homeCloudAuthenticated && !localMember/);
  assert.match(render, /guestHero\.hidden = isMember/);
  assert.match(render, /memberHero\.hidden = !isMember/);
  assert.match(render, /isMember \? 'homeMemberTitle' : 'homeGuestTitle'/);
  assert.doesNotMatch(render, /\.iin|email|fetch\(|supabase|localStorage|sessionStorage/i);
  assert.match(app, /homePersonalProgress[\s\S]{0,220}edProfile/);
});

test('personal hero resumes only the last published case and uses versioned offline assets', () => {
  const home = read('ed-home.js');
  assert.match(home, /const personalContinue = \$\('homePersonalContinue'\)/);
  assert.match(home, /personalContinue\.href = link\.href/);
  assert.match(home, /publishedCases\.find\(\(item\) => item\.id === lastCaseId\)/);
  assert.match(read('index.html'), /ed-home\.css\?v=home-24-redesign-1/);
  assert.match(read('en.html'), /ed-home\.css\?v=home-24-redesign-1/);
  assert.match(read('index.html'), /ed-home\.js\?v=global-redesign-6/);
  assert.match(read('en.html'), /ed-home\.js\?v=global-redesign-6/);
  assert.match(read('sw.js'), /legal-case-learning-shell-v160/);
  assert.match(read('sw.js'), /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
});
