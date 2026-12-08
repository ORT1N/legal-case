import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  NAV_PREFERENCES_KEY,
  PUBLIC_NAV_ORDER,
  normalizeNavigationPreferences,
  serializeNavigationPreferences
} from '../navigation-preferences-core.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('navigation preferences accept only known public routes and preserve required destinations', () => {
  assert.deepEqual(normalizeNavigationPreferences({
    version: 1,
    order: ['updates', 'home', 'team', 'home', 'admin.html', 'cases'],
    hidden: ['home', 'cases', 'team', 'team', 'admin.html']
  }), {
    version: 1,
    order: ['updates', 'home', 'team', 'cases', 'academy', 'university', 'arena', 'legal', 'shield', 'index', 'goals', 'methodology', 'help'],
    hidden: ['team']
  });
  assert.deepEqual(normalizeNavigationPreferences('{bad'), { version: 1, order: [...PUBLIC_NAV_ORDER], hidden: [] });
  assert.deepEqual(normalizeNavigationPreferences({ version: 2 }), { version: 1, order: [...PUBLIC_NAV_ORDER], hidden: [] });
  assert.equal(NAV_PREFERENCES_KEY, 'lc_navigation_preferences_v1');
});

test('navigation preference serialization round-trips only the versioned local preference model', () => {
  const preferences = { version: 1, order: ['cases', 'home', 'academy'], hidden: ['help'] };
  assert.deepEqual(normalizeNavigationPreferences(serializeNavigationPreferences(preferences)), {
    version: 1,
    order: ['cases', 'home', 'academy', 'university', 'arena', 'legal', 'shield', 'index', 'goals', 'methodology', 'help', 'team', 'updates'],
    hidden: ['help']
  });
});

test('public navigation settings are localized, keyboard-operable, local-only and cached for offline use', () => {
  const script = read('navigation-preferences.js');
  const worker = read('sw.js');
  const pages = [
    'academy-preview.html', 'university.html', 'arena.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'goals.html',
    'index.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html', 'legal-index.html', 'legal-shield.html',
    'methodology.html', 'project.html', 'team.html', 'updates.html'
  ];

  for (const page of pages) assert.match(read(page), /navigation-preferences\.js\?v=2/);
  for (const label of ['Басты бет', 'Главная', 'Home', 'Әдепкіге қайтару', 'Reset order']) assert.ok(script.includes(label));
  assert.match(script, /setAttribute\('aria-label'/);
  assert.match(script, /checkbox\.disabled = key === 'home' \|\| key === 'cases'/);
  assert.match(script, /document\.querySelector\('\.lc-mobile-nav'\)/);
  assert.match(read('global-design.css'), /\.lc-mobile-nav a\[hidden\]/);
  assert.match(script, /targetNav\.append\(link\)/);
  assert.match(script, /localStorage\.setItem\(NAV_PREFERENCES_KEY/);
  assert.doesNotMatch(script, /fetch\(|supabase|cloud-auth|admin\.html/);
  assert.match(read('global-design.css'), /\.nav a\[hidden\], \.academy-nav a\[hidden\]/);
  assert.match(worker, /legal-case-learning-shell-v178/);
  assert.match(worker, /navigation-preferences\.js\?v=2/);
  assert.match(worker, /navigation-preferences-core\.mjs/);
});
