import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { academyTrackHref, buildUniversityTracks, filterUniversityTracks } from '../university-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('learning paths use only published cases and valid localized public categories', () => {
  const categories = [
    { id: 'labor', kk: 'Еңбек', ru: 'Трудовое', en: 'Employment' },
    { id: 'family', kk: 'Отбасы', ru: 'Семейное', en: 'Family' },
    { id: 'all', kk: 'Барлығы', ru: 'Все', en: 'All' },
    { id: '../unsafe', kk: 'Invalid', ru: 'Invalid', en: 'Invalid' },
    { id: 'empty', kk: '', ru: '', en: '' },
    { id: 'labor', kk: 'Duplicate', ru: 'Duplicate', en: 'Duplicate' }
  ];
  const cases = [
    { category: 'labor', status: 'published' },
    { category: 'labor', status: 'published' },
    { category: 'labor', status: 'draft' },
    { category: 'family', status: 'archived' },
    { category: 'empty', status: 'published' }
  ];
  assert.deepEqual(buildUniversityTracks(categories, cases), [{
    id: 'labor', title: { kk: 'Еңбек', ru: 'Трудовое', en: 'Employment' }, publishedCount: 2
  }]);
  assert.equal(buildUniversityTracks(null, cases).length, 0);
});

test('learning path filters and Academy links validate categories and preserve the chosen locale', () => {
  const tracks = buildUniversityTracks([
    { id: 'labor', kk: 'Еңбек құқығы', ru: 'Трудовое право', en: 'Employment law' },
    { id: 'family', kk: 'Отбасы', ru: 'Семейное право', en: 'Family law' }
  ], [{ category: 'labor', status: 'published' }, { category: 'family', status: 'published' }]);
  assert.deepEqual(filterUniversityTracks(tracks, { query: 'employment', locale: 'en' }).map(item => item.id), ['labor']);
  assert.deepEqual(filterUniversityTracks(tracks, { query: 'семейное', locale: 'ru', category: 'family' }).map(item => item.id), ['family']);
  assert.equal(academyTrackHref('labor', 'en'), 'academy-preview.html?category=labor&lang=en');
  assert.equal(academyTrackHref('../admin.html', 'en'), null);
});

test('University page is localized, keyboard reachable, responsive, and makes no unsupported credential claims', () => {
  const page = read('university.html');
  const client = read('university.js');
  const styles = read('university.css');
  for (const locale of ["kk:", "ru:", "en:"]) assert.ok(client.includes(locale));
  for (const key of ['university.html', 'university.css?v=1', 'university.js?v=1', 'university-core.mjs']) assert.ok(read('sw.js').includes(key));
  assert.match(page, /href="#mainContent"/);
  assert.match(page, /aria-live="polite"/);
  assert.match(styles, /@media \(max-width: 600px\)/);
  assert.match(read('university-core.mjs'), /item\?\.status !== 'published'/);
  assert.match(client, /textContent =/);
  assert.match(client, /localStorage\.setItem\('lc_lang'/);
  for (const phrase of ['аккредиттелген ЖОО', 'не аккредитованный вуз', 'not an accredited university']) assert.ok(client.includes(phrase));
  assert.match(read('academy-preview-v1.5.3.mjs'), /new URLSearchParams\(location\.search\)\.get\('category'\)/);
});
