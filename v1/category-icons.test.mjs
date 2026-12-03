import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const legalAreas = [
  'labor', 'civil', 'consumer', 'digital', 'admin', 'criminal', 'constitutional', 'roman',
  'family', 'land', 'environment', 'tax', 'procedure', 'international', 'ip', 'business'
];

test('all 16 legal areas have dedicated SVG paths in category filters and Academy cards', () => {
  for (const file of ['visual.js', 'academy-preview.js']) {
    const source = read(file);
    for (const area of legalAreas) {
      assert.match(source, new RegExp(`(?:^|[,{])${area}:'M`), `${file} is missing the ${area} icon`);
    }
  }
});
