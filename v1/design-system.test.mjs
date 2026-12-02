import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

function contrastRatio(foreground, background) {
  const luminance = (hex) => {
    const [r, g, b] = hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16) / 255);
    const linear = (channel) => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
    return .2126 * linear(r) + .7152 * linear(g) + .0722 * linear(b);
  };
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}

test('shared design system provides three accessible accent palettes', () => {
  const css = read('global-design.css');
  const palettes = [
    ['#D4AF37', '#091326'], ['#37AE80', '#062619'], ['#245A9C', '#FFFFFF'],
    ['#805F0D', '#F8F5ED'], ['#176747', '#F8F5ED'], ['#1D4ED8', '#F8F5ED'],
    ['#287C5B', '#FFFFFF'], ['#FFDF00', '#000000']
  ];

  for (const [foreground, background] of palettes) {
    assert.ok(contrastRatio(foreground, background) >= 4.5, `${foreground} on ${background} must meet WCAG AA`);
    assert.ok(css.includes(foreground), `${foreground} must be part of the shared palette`);
  }
  assert.match(css, /family=Inter/);
  assert.match(css, /family=Noto\+Serif/);
  assert.match(css, /--accent-action-ink/);
});

test('design preferences include system theme, readable type, contrast and motion controls', () => {
  const controls = read('design-controls.js');
  const css = read('global-design.css');

  assert.match(controls, /\['dark', 'light', 'system'\]/);
  assert.match(controls, /lc_design_text_scale/);
  assert.match(controls, /lc_design_contrast/);
  assert.match(controls, /lc_design_motion/);
  assert.match(controls, /prefers-color-scheme: dark/);
  assert.match(controls, /prefers-reduced-motion: reduce/);
  assert.match(css, /data-lc-contrast="more"/);
  assert.match(css, /data-lc-motion="off"/);
  assert.match(css, /data-lc-text-scale="112"/);
  assert.match(css, /focus-visible/);
});

test('all redesigned public pages load the shared preference controls', () => {
  const pages = ['academy-preview.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-code.html', 'methodology.html', 'project.html', 'team.html'];

  for (const page of pages) {
    assert.match(read(page), /design-controls\.js\?v=1/, `${page} must load the design controls`);
    assert.match(read(page), /global-design\.css\?v=phase2/, `${page} must load current shared design tokens`);
    assert.match(read(page), /href="favicon\.svg"/, `${page} must use the shared favicon`);
  }
  assert.match(read('favicon.svg'), /viewBox="0 0 64 64"/);
});

test('legal category symbols use the shared SVG icon style instead of emoji', () => {
  const visual = read('visual.js');
  const academy = read('academy-preview.js');

  assert.match(visual, /createElementNS\('http:\/\/www\.w3\.org\/2000\/svg'/);
  assert.match(academy, /function createCategoryIcon\(id\)/);
  assert.doesNotMatch(visual, /\p{Extended_Pictographic}/u);
  assert.doesNotMatch(academy, /\p{Extended_Pictographic}/u);
});
