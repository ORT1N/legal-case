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
  const typography = read('typography-fonts.css');
  assert.match(typography, /font-family: 'Inter'/);
  assert.match(typography, /font-family: 'Noto Serif'/);
  assert.match(css, /--accent-action-ink/);
});

test('shared text, accent, button, and focus token pairs meet WCAG contrast thresholds', () => {
  const css = read('global-design.css');
  const pairs = [
    ['dark primary on background', '#FFFFFF', '#0B1528', 4.5],
    ['dark primary on surface', '#FFFFFF', '#10213E', 4.5],
    ['dark muted on background', '#C2CBD8', '#0B1528', 4.5],
    ['dark muted on surface', '#C2CBD8', '#10213E', 4.5],
    ['dark gold on background', '#D4AF37', '#0B1528', 4.5],
    ['dark gold on surface', '#D4AF37', '#10213E', 4.5],
    ['dark emerald accent on background', '#68D5A8', '#0B1528', 4.5],
    ['dark emerald accent on surface', '#68D5A8', '#10213E', 4.5],
    ['dark blue accent on background', '#93C5FD', '#0B1528', 4.5],
    ['dark blue accent on surface', '#93C5FD', '#10213E', 4.5],
    ['gold action text', '#091326', '#D4AF37', 4.5],
    ['emerald action text', '#062619', '#37AE80', 4.5],
    ['blue action text', '#FFFFFF', '#245A9C', 4.5],
    ['light primary on background', '#17243B', '#F8F5ED', 4.5],
    ['light primary on surface', '#17243B', '#FFFFFF', 4.5],
    ['light muted on background', '#4F5C70', '#F8F5ED', 4.5],
    ['light muted on surface', '#4F5C70', '#FFFFFF', 4.5],
    ['light gold on background', '#805F0D', '#F8F5ED', 4.5],
    ['light gold on surface', '#805F0D', '#FFFFFF', 4.5],
    ['light emerald accent on background', '#176747', '#F8F5ED', 4.5],
    ['light blue accent on background', '#1D4ED8', '#F8F5ED', 4.5],
    ['light emerald action text', '#FFFFFF', '#287C5B', 4.5],
    ['light blue action text', '#FFFFFF', '#245A9C', 4.5],
    ['high contrast primary text', '#000000', '#FFFFFF', 4.5],
    ['high contrast muted text', '#171717', '#FFFFFF', 4.5],
    ['dark focus indicator', '#F1CE69', '#0B1528', 3],
    ['dark emerald focus indicator', '#A1F0D0', '#0B1528', 3],
    ['dark blue focus indicator', '#BFDBFE', '#0B1528', 3],
    ['light focus indicator', '#23486F', '#F8F5ED', 3],
    ['light emerald focus indicator', '#176747', '#F8F5ED', 3],
    ['light blue focus indicator', '#1D4ED8', '#F8F5ED', 3],
    ['high contrast focus indicator', '#000000', '#FFFFFF', 3]
  ];

  for (const [name, foreground, background, threshold] of pairs) {
    assert.ok(css.includes(foreground), `${name}: foreground token ${foreground} must exist`);
    assert.ok(css.includes(background), `${name}: background token ${background} must exist`);
    const ratio = contrastRatio(foreground, background);
    assert.ok(ratio >= threshold, `${name} contrast ${ratio.toFixed(2)} must be at least ${threshold}:1`);
  }
});

test('contrast remains accessible across every accent in dark, light, and high-contrast themes', () => {
  const css = read('global-design.css');
  const palettes = [
    {
      name: 'dark', surfaces: ['#0B1528', '#10213E'], primary: '#FFFFFF', muted: '#C2CBD8',
      accents: ['#D4AF37', '#68D5A8', '#93C5FD'], actions: [['#091326', '#D4AF37'], ['#062619', '#37AE80'], ['#FFFFFF', '#245A9C']],
      focus: ['#F1CE69', '#A1F0D0', '#BFDBFE']
    },
    {
      name: 'dark high contrast', surfaces: ['#000000', '#080808'], primary: '#FFFFFF', muted: '#F2F2F2',
      accents: ['#D4AF37', '#68D5A8', '#93C5FD'], actions: [['#091326', '#D4AF37'], ['#062619', '#37AE80'], ['#FFFFFF', '#245A9C']],
      focus: ['#F1CE69', '#A1F0D0', '#BFDBFE']
    },
    {
      name: 'light', surfaces: ['#F8F5ED', '#FFFFFF'], primary: '#17243B', muted: '#4F5C70',
      accents: ['#805F0D', '#176747', '#1D4ED8'], actions: [['#091326', '#D4AF37'], ['#FFFFFF', '#287C5B'], ['#FFFFFF', '#245A9C']],
      focus: ['#23486F', '#176747', '#1D4ED8']
    },
    {
      name: 'light high contrast', surfaces: ['#FFFFFF', '#F2F2F2'], primary: '#000000', muted: '#171717',
      accents: ['#4B3900', '#4B3900', '#4B3900'], actions: [['#000000', '#FFDF00'], ['#000000', '#FFDF00'], ['#000000', '#FFDF00']],
      focus: ['#000000', '#000000', '#000000']
    }
  ];

  for (const palette of palettes) {
    for (const surface of palette.surfaces) {
      for (const [role, foreground] of [['primary', palette.primary], ['muted', palette.muted], ...palette.accents.map((value, index) => [`accent ${index + 1}`, value])]) {
        assert.ok(css.includes(foreground), `${palette.name} ${role} token ${foreground} must exist`);
        const ratio = contrastRatio(foreground, surface);
        assert.ok(ratio >= 4.5, `${palette.name} ${role} on ${surface}: ${ratio.toFixed(2)} must be at least 4.5:1`);
      }
      for (const [index, [foreground, background]] of palette.actions.entries()) {
        assert.ok(css.includes(foreground) && css.includes(background), `${palette.name} action ${index + 1} tokens must exist`);
        const ratio = contrastRatio(foreground, background);
        assert.ok(ratio >= 4.5, `${palette.name} action ${index + 1}: ${ratio.toFixed(2)} must be at least 4.5:1`);
      }
      for (const [index, foreground] of palette.focus.entries()) {
        assert.ok(css.includes(foreground), `${palette.name} focus ${index + 1} token ${foreground} must exist`);
        const ratio = contrastRatio(foreground, surface);
        assert.ok(ratio >= 3, `${palette.name} focus ${index + 1} on ${surface}: ${ratio.toFixed(2)} must be at least 3:1`);
      }
    }
  }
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
  assert.match(css, /--lc-motion-fast:\s*120ms/);
  assert.match(css, /--lc-motion-standard:\s*180ms/);
  assert.match(css, /--lc-motion-slow:\s*240ms/);
  assert.doesNotMatch(read('visual.css'), /animation:[^;}]*infinite/);
  assert.match(read('visual.css'), /lc-premium-enter 240ms/);
  assert.match(read('visual.css'), /lc-intro-out 240ms/);
  assert.match(read('visual.css'), /lc-premium-enter 180ms/);
  assert.match(read('style.css'), /transition: width var\(--lc-motion-slow\) ease/);
  assert.match(css, /data-lc-text-scale="112"/);
  assert.match(css, /focus-visible/);
});

test('all redesigned public pages load the shared preference controls', () => {
  const pages = ['academy-preview.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-code.html', 'methodology.html', 'project.html', 'team.html'];

  for (const page of pages) {
    assert.match(read(page), /design-controls\.js\?v=2/, `${page} must load the design controls`);
    assert.match(read(page), /global-design\.css\?v=phase12/, `${page} must load current shared design tokens`);
    assert.match(read(page), /href="favicon\.svg"/, `${page} must use the shared favicon`);
  }
  assert.match(read('favicon.svg'), /viewBox="0 0 64 64"/);
});

test('LEGAL AI fallbacks share the localized navigation and appearance controls', () => {
  const pages = [
    ['legal-ai-kk.html', 'kk'],
    ['legal-ai-ru.html', 'ru'],
    ['legal-ai-en.html', 'en']
  ];

  for (const [page, language] of pages) {
    const html = read(page);
    const visualIndex = html.indexOf('visual.js?v=design-system-12');
    const controlsIndex = html.indexOf('design-controls.js?v=2');
    assert.match(html, new RegExp(`<html lang="${language}">`), `${page} must declare its content language`);
    assert.match(html, /class="header-actions"/, `${page} must expose global settings controls`);
    assert.match(html, /class="nav"[^>]*aria-label=/, `${page} must expose the shared desktop navigation`);
    assert.ok(visualIndex >= 0 && controlsIndex > visualIndex, `${page} must create the settings panel before initializing controls`);
    assert.match(html, new RegExp(`href="${page}"[^>]*aria-current="page"`), `${page} must identify its active language`);
    const homeDestination = language === 'en' ? 'en.html' : 'index.html';
    for (const destination of [homeDestination, 'cases.html', 'academy-preview.html', 'legal-code.html']) {
      assert.ok(html.includes(`href="${destination}`), `${page} must link to ${destination}`);
    }
  }
});

test('legal category symbols use the shared SVG icon style instead of emoji', () => {
  const visual = read('visual.js');
  const academy = read('academy-preview-v1.5.3.mjs');
  const icons = read('legal-icons.js');

  assert.match(icons, /createElementNS\('http:\/\/www\.w3\.org\/2000\/svg'/);
  assert.match(visual, /LEGAL_CASE_ICONS\.createIcon/);
  assert.match(academy, /function createCategoryIcon\(id\)/);
  assert.match(academy, /LEGAL_CASE_ICONS\.createIcon/);
  assert.doesNotMatch(visual, /\p{Extended_Pictographic}/u);
  assert.doesNotMatch(academy, /\p{Extended_Pictographic}/u);
});
