import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const pages = readdirSync(root).filter(name => name.endsWith('.html'));

test('redesigned public pages do not load the superseded Montserrat stylesheet', () => {
  const redesignedPages = pages
    .map(name => ({ name, html: readFileSync(new URL(`../${name}`, import.meta.url), 'utf8') }))
    .filter(({ html }) => html.includes('global-design.css'));
  assert.ok(redesignedPages.length >= 15, 'Expected the shared design system on all shared-design root pages');
  for (const { name, html } of redesignedPages) {
    assert.doesNotMatch(html, /fonts\.googleapis\.com\/css2\?family=Montserrat/i, `${name} still loads Montserrat`);
  }
  const typography = readFileSync(new URL('../typography-fonts.css', import.meta.url), 'utf8');
  assert.match(typography, /font-family: 'Inter'/);
  assert.match(typography, /font-family: 'Noto Serif'/);
  assert.equal((typography.match(/@font-face/g) || []).length, 8);
  assert.doesNotMatch(typography, /fonts\.googleapis\.com|fonts\.gstatic\.com|https?:\/\//i);
  assert.match(typography, /font-display: swap/);
  for (const family of ['Inter', 'Noto Serif']) {
    for (const locale of ['cyrillic-ext', 'cyrillic', 'latin-ext', 'latin']) {
      assert.match(typography, new RegExp(`${family} ${locale}`));
      const asset = new URL(`../fonts/${family === 'Inter' ? 'inter' : 'notoserif'}-${locale}.woff2`, import.meta.url);
      assert.ok(statSync(asset).size > 0 && statSync(asset).size < 250_000, `${family} ${locale} subset must be locally bundled and bounded`);
    }
  }
  for (const { name, html } of pages.map(name => ({ name, html: readFileSync(new URL(`../${name}`, import.meta.url), 'utf8') }))) {
    if (html.includes('global-design.css') || name === 'admin.html') {
      assert.match(html, /typography-fonts\.css\?v=local-fonts-1/, `${name} must load bundled fonts`);
      assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/, `${name} must not contact Google Fonts`);
    }
  }
  const globalCss = readFileSync(new URL('../global-design.css', import.meta.url), 'utf8');
  assert.doesNotMatch(globalCss, /@import\s+url\(['"]https?:/i);
  assert.match(globalCss, /--font-body:\s*Inter/);
  assert.match(globalCss, /--font-display:\s*'Noto Serif'/);
});

test('the bundled font subsets include all upper- and lower-case Kazakh Cyrillic letters', () => {
  const typography = readFileSync(new URL('../typography-fonts.css', import.meta.url), 'utf8');
  const kazakh = 'ӘҒҚҢӨҰҮҺІәғқңөұүһі';
  const codepoints = [...kazakh].map(character => character.codePointAt(0));
  const unicodeValues = (family, subset) => {
    const start = typography.indexOf(`/* ${family} ${subset} */`);
    assert.ok(start >= 0, `Expected ${family} ${subset}`);
    const end = typography.indexOf('\n/* ', start + 4);
    const block = typography.slice(start, end < 0 ? undefined : end);
    const ranges = [...block.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)];
    return ranges.map(([, first, last]) => [parseInt(first, 16), parseInt(last || first, 16)]);
  };
  for (const family of ['Inter', 'Noto Serif']) {
    const ranges = [...unicodeValues(family, 'cyrillic-ext'), ...unicodeValues(family, 'cyrillic')];
    for (const codepoint of codepoints) {
      assert.ok(ranges.some(([first, last]) => codepoint >= first && codepoint <= last), `${family} must contain U+${codepoint.toString(16).toUpperCase()}`);
    }
  }
});

test('redistributed Inter and Noto Serif font binaries include their OFL 1.1 licenses', () => {
  const inter = readFileSync(new URL('../fonts/OFL-Inter.txt', import.meta.url), 'utf8');
  const noto = readFileSync(new URL('../fonts/OFL-NotoSerif.txt', import.meta.url), 'utf8');
  assert.match(inter, /Copyright 2020 The Inter Project Authors/);
  assert.match(noto, /Copyright 2022 The Noto Project Authors/);
  assert.match(inter, /SIL OPEN FONT LICENSE Version 1\.1/);
  assert.match(noto, /SIL OPEN FONT LICENSE Version 1\.1/);
});
