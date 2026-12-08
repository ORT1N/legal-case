import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('shared settings expose a localized accessible full-screen control only when supported', () => {
  const script = read('visual.js');
  const styles = read('visual.css');
  const worker = read('sw.js');
  const control = script.slice(script.lastIndexOf('const fullscreenSupported'));

  assert.match(control, /document\.fullscreenEnabled !== false/);
  assert.match(control, /requestFullscreen/);
  assert.match(control, /exitFullscreen/);
  assert.match(control, /panel\.insertBefore\(button, designTools\)/);
  assert.match(control, /button\.setAttribute\('aria-pressed', String\(isFullscreen\)\)/);
  assert.match(control, /role', 'status'/);
  assert.match(control, /aria-live', 'polite'/);
  for (const copy of [
    'Толық экран режимін қосу', 'Толық экран режимінен шығу',
    'Включить полноэкранный режим', 'Выйти из полноэкранного режима',
    'Enter full screen', 'Exit full screen'
  ]) assert.ok(control.includes(copy), `Missing localized full-screen copy: ${copy}`);
  assert.match(control, /addEventListener\('fullscreenchange'/);
  assert.match(control, /addEventListener\('fullscreenerror'/);
  assert.doesNotMatch(control, /fetch\(|localStorage|supabase|service_role/i);
  assert.match(styles, /\.lc-fullscreen-toggle:focus-visible/);
  assert.match(styles, /\.lc-fullscreen-toggle\[hidden\]/);
  assert.match(worker, /visual\.css\?v=global-redesign-10/);
  assert.match(worker, /legal-case-learning-shell-v164/);
});

test('every public page that loads shared settings also loads the versioned full-screen styles', () => {
  const pages = [
    'accessibility.html', 'academy-preview.html', 'arena.html', 'campus.html', 'cases.html',
    'cloud-auth.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-ai-en.html',
    'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html', 'legal-index.html',
    'legal-shield.html', 'methodology.html', 'project.html', 'responsibility.html',
    'team.html', 'university.html', 'updates.html'
  ];
  for (const page of pages) assert.match(read(page), /visual\.css\?v=global-redesign-10/, page);
});
