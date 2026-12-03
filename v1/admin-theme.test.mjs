import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');

test('admin provides independent dark, light, and system appearance choices in all languages', () => {
  assert.match(html, /id="adminThemeSelect"/);
  assert.match(html, /value="system" data-copy="themeSystem"/);
  assert.match(html, /value="light" data-copy="themeLight"/);
  assert.match(html, /value="dark" data-copy="themeDark"/);
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(js, new RegExp(`\\b${locale}: \\{`));
    assert.match(js, /themeSystem:/);
    assert.match(js, /themeLight:/);
    assert.match(js, /themeDark:/);
  }
  assert.match(html, /data-theme="system"/);
});

test('admin theme preference is local, validated, and isolated from learner appearance sync', () => {
  assert.match(js, /const ADMIN_THEME_KEY = 'lc_admin_theme_v1'/);
  assert.match(js, /\['dark', 'light', 'system'\]\.includes\(saved\)/);
  assert.match(js, /localStorage\.setItem\(ADMIN_THEME_KEY, value\)/);
  assert.match(js, /document\.documentElement\.dataset\.theme = value/);
  assert.match(js, /getAdminThemePreference\(\)/);
  assert.match(html, /localStorage\.getItem\('lc_admin_theme_v1'\)/);
  assert.doesNotMatch(js.slice(js.indexOf('function applyAdminTheme'), js.indexOf('function setView')),
    /supabase|client\.auth|lc_design_preferences|lc_lang/i);
});

test('admin motion can be disabled locally and follows the system reduced-motion setting', () => {
  assert.match(html, /id="adminMotionSelect"/);
  assert.match(html, /lc_admin_motion_v1/);
  assert.match(js, /const ADMIN_MOTION_KEY = 'lc_admin_motion_v1'/);
  assert.match(js, /function getAdminMotionPreference\(\)/);
  assert.match(js, /function applyAdminMotion\(motion, \{ persist = false \} = \{\}\)/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /localStorage\.setItem\(ADMIN_MOTION_KEY, value\)/);
  assert.match(html, /data-copy="motionSystem"/);
  assert.match(html, /data-copy="motionOff"/);
  assert.match(css, /\[data-motion="off"\] \*[^}]*animation-duration:[^}]*transition-duration:/);
  assert.doesNotMatch(js, /lc_design_motion|lc_design_preferences/);
});

test('light, dark, and system palettes cover the admin surfaces and preserve responsive layout', () => {
  assert.match(css, /:root\[data-theme="light"\]/);
  assert.match(css, /:root\[data-theme="system"\]/);
  assert.match(css, /@media\s*\(prefers-color-scheme:\s*light\)/);
  assert.match(css, /color-scheme:\s*dark/);
  assert.match(css, /color-scheme:\s*light/);
  for (const selector of ['body', '.topbar', '.panel', 'input', '.module-card', '.health-item']) {
    assert.ok(css.includes(selector), `Missing theme-aware selector: ${selector}`);
  }
  assert.match(css, /background:\s*var\(--input-bg\)/);
  assert.match(css, /@media\s*\(max-width:\s*680px\)/);
  assert.match(css, /\.topbar\s*\{[^}]*flex-wrap:\s*wrap/s);
  assert.match(css, /\.top-actions\s*\{[^}]*flex-wrap:\s*wrap/s);
});
