import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('shared settings lock color mode and omit full-screen mode', () => {
  const script = read('visual.js');
  const styles = read('visual.css');
  const worker = read('sw.js');
  const casePage = read('cases.html');

  assert.doesNotMatch(script, /fullscreen|полноэкранный режим|толық экран режимі|site-theme-toggle.*onclick/i);
  assert.match(script, /dataset\.lcTheme='dark'/);
  assert.doesNotMatch(styles, /\.lc-fullscreen-/);
  assert.doesNotMatch(casePage, /cleanFull|requestFullscreen|exitFullscreen|Toggle full screen/i);
  assert.match(worker, /visual\.js\?v=design-system-15/);
  assert.match(worker, /design-controls\.js\?v=4/);
  assert.match(worker, /visual\.css\?v=global-redesign-14/);
  assert.match(worker, /legal-case-learning-shell-v179/);
});

test('all shared public settings assets use the current cache versions', () => {
  const pages = [
    'accessibility.html', 'academy-preview.html', 'arena.html', 'campus.html', 'cases.html',
    'cloud-auth.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-ai-en.html',
    'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html', 'legal-index.html',
    'legal-shield.html', 'methodology.html', 'project.html', 'responsibility.html',
    'team.html', 'university.html', 'updates.html'
  ];
  for (const page of pages) {
    const html = read(page);
    if (html.includes('visual.css?v=global-redesign-14')) assert.match(html, /visual\.css\?v=global-redesign-14/, page);
    if (html.includes('visual.js')) assert.match(html, /visual\.js\?v=design-system-15/, page);
    if (html.includes('design-controls.js')) assert.match(html, /design-controls\.js\?v=4/, page);
  }
});
