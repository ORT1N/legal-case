import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

function loadMetadata(catalog = false) {
  const context = { window: {} };
  if (catalog) vm.runInNewContext(read('cases.js'), context);
  vm.runInNewContext(read('case-explorer-metadata.js'), context);
  return context.window.LegalCaseExplorerMetadata;
}

test('public catalog exports tolerate the same bundle loading in isolated script contexts', () => {
  const sharedWindow = {};
  const script = read('cases.js');
  vm.runInNewContext(script, { window: sharedWindow });
  const original = sharedWindow.INITIAL_CASES;
  assert.equal(original.length, 150);
  assert.doesNotThrow(() => vm.runInNewContext(script, { window: sharedWindow }));
  const windowLike = new Proxy({}, {
    getOwnPropertyDescriptor(target, property) {
      return property === 'migrateKnownBundledCaseContent' ? undefined : Reflect.getOwnPropertyDescriptor(target, property);
    },
    defineProperty(target, property, descriptor) {
      if (property === 'migrateKnownBundledCaseContent') throw new TypeError(`Cannot redefine property: ${String(property)}`);
      return Reflect.defineProperty(target, property, descriptor);
    }
  });
  vm.runInNewContext(script, { window: windowLike });
  assert.doesNotThrow(() => vm.runInNewContext(script, { window: windowLike }));
  assert.equal(sharedWindow.INITIAL_CASES, original);
  assert.equal(sharedWindow.LEGAL_CASE_PUBLIC_CATEGORIES.length, 16);
  assert.equal(typeof sharedWindow.migrateKnownBundledCaseContent, 'function');
});

test('case catalog metadata labels only declared difficulty and supported exercise formats', () => {
  const metadata = loadMetadata(true);
  const context = { window: {} };
  vm.runInNewContext(read('cases.js'), context);
  vm.runInNewContext(read('case-explorer-metadata.js'), context);
  const catalog = context.window.INITIAL_CASES;
  assert.equal(catalog.length, 150);
  assert.equal(catalog.filter(item => metadata.getDifficulty(item) === 'intermediate').length, 14);
  assert.equal(catalog.filter(item => metadata.getDifficulty(item) === 'unrated').length, 136);
  const expanded = catalog.find(item => item.id === 'lc-1');
  assert.deepEqual([...metadata.getFormats(expanded)], ['multiple-choice', 'guided-analysis', 'document', 'branching']);
  assert.equal(catalog.filter(item => metadata.getFormats(item).includes('multiple-choice') && !metadata.getFormats(item).some(format => format !== 'multiple-choice')).length, 147);
  assert.equal(catalog.filter(item => metadata.getFormats(item).some(format => format !== 'multiple-choice')).length, 3);
  assert.deepEqual([...metadata.getFormats(catalog.find(item => item.id === 'lc-3'))], ['multiple-choice', 'guided-analysis', 'branching']);
  assert.equal(metadata.getDifficulty({ difficulty: 'invented' }), 'unrated');
});

test('catalog format filters expose and correctly match each published extended practice type', () => {
  const metadata = loadMetadata(true);
  const context = { window: {} };
  vm.runInNewContext(read('cases.js'), context);
  const catalog = context.window.INITIAL_CASES;
  for (const [format, expectedCount] of [['standard', 147], ['extended', 3], ['guided-analysis', 3], ['document', 1], ['branching', 3]]) {
    assert.equal(catalog.filter(item => metadata.matchesFormat(item, format)).length, expectedCount, format);
  }
  assert.equal(catalog.every(item => metadata.matchesFormat(item, 'all')), true);
  assert.equal(catalog.some(item => metadata.matchesFormat(item, 'unsupported-format')), false);

  const page = read('cases.html');
  const app = read('app.js');
  for (const format of ['guided-analysis', 'document', 'branching']) assert.match(page, new RegExp(`value="${format}"`));
  assert.match(app, /metadata\.matchesFormat\(item, state\.formatFilter\)/);
  assert.match(app, /'guided-analysis', 'document', 'branching'/);
  for (const key of ['case_format_guided', 'case_format_document', 'case_format_branching']) {
    assert.equal((app.match(new RegExp(`${key}:`, 'g')) || []).length, 3, key);
  }
});

test('legacy local cases receive new format metadata without replacing their text or learner fields', () => {
  const context = { window: {} };
  vm.runInNewContext(read('cases.js'), context);
  const catalog = context.window.INITIAL_CASES;
  const migrate = context.window.migrateKnownBundledCaseContent;
  const saved = { ...catalog.find(item => item.id === 'lc-1'), learnerNote: 'keep this note' };
  delete saved.formats;
  const originalTitle = saved.title;
  const originalOptions = saved.options;
  const result = migrate([saved]);
  assert.equal(result.changed, true);
  assert.deepEqual([...result.cases[0].formats], ['multiple-choice', 'guided-analysis', 'document', 'branching']);
  assert.equal(result.cases[0].title, originalTitle);
  assert.equal(result.cases[0].options, originalOptions);
  assert.equal(result.cases[0].learnerNote, 'keep this note');
  assert.equal(result.cases[0].correct, saved.correct);
});

test('estimated exercise time uses the longest supported language and separates extended practice', () => {
  const metadata = loadMetadata();
  const item = { title: { kk: 'Short', ru: 'Short text' }, desc: { kk: 'Оқиға', ru: 'Длинное описание правовой ситуации' }, options: { kk: ['Иә', 'Жоқ'], ru: ['Да', 'Нет'] } };
  const standard = metadata.estimateMinutes(item);
  const extended = metadata.estimateMinutes({ ...item, formats: ['document'] });
  assert.ok(standard >= 2);
  assert.equal(extended, standard + 6);
  assert.equal(metadata.getTimeBand(3), 'short');
  assert.equal(metadata.getTimeBand(4), 'long');
  assert.equal(metadata.getTimeBand(7), 'long');
  assert.equal(metadata.getTimeBand(Number.NaN), 'unknown');
});

test('case explorer metadata filters remain localized, URL-addressable, resettable, and offline-cached', () => {
  const page = read('cases.html');
  const app = read('app.js');
  const worker = read('sw.js');
  for (const control of ['caseDifficultyFilter', 'caseFormatFilter', 'caseTimeFilter']) assert.ok(page.includes(`id="${control}"`));
  for (const key of ['case_difficulty_label', 'case_format_label', 'case_time_label', 'case_metadata_note']) assert.equal((app.match(new RegExp(`${key}:`, 'g')) || []).length, 3);
  assert.match(app, /params\.get\('difficulty'\)/);
  assert.match(app, /params\.get\('format'\)/);
  assert.match(app, /params\.get\('time'\)/);
  assert.match(app, /difficulty: state\.difficultyFilter/);
  assert.match(app, /format: state\.formatFilter/);
  assert.match(app, /time: state\.timeFilter/);
  assert.ok(worker.includes('./case-explorer-metadata.js?v=2'));
  assert.match(worker, /legal-case-learning-shell-v156/);
});
