import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
const root = css.match(/:root\{([^}]*)\}/)?.[1] ?? '';

function token(name) {
  const value = root.match(new RegExp(`--${name}:(#[0-9a-f]{6})`, 'i'))?.[1];
  assert.ok(value, `missing --${name} design token`);
  return value;
}

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255);
  const linear = channels.map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('design text and gold accents meet WCAG AA contrast on both dark surfaces', () => {
  const backgrounds = [token('bg'), token('panel')];
  for (const foreground of [token('ink'), token('muted'), token('gold')]) {
    for (const background of backgrounds) {
      assert.ok(contrastRatio(foreground, background) >= 4.5,
        `${foreground} on ${background} must meet 4.5:1`);
    }
  }
  assert.ok(contrastRatio(token('bg'), token('gold')) >= 4.5,
    'primary button text on gold must meet 4.5:1');
});

test('interactive boundaries and focus accents meet 3:1 non-text contrast', () => {
  const surfaces = [token('bg'), token('panel')];
  for (const surface of surfaces) {
    assert.ok(contrastRatio(token('line'), surface) >= 3,
      `component boundary on ${surface} must meet 3:1`);
    assert.ok(contrastRatio(token('gold'), surface) >= 3,
      `focus accent on ${surface} must meet 3:1`);
  }
});
