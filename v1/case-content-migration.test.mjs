import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

function loadCases() {
  const sandbox = { window: {} };
  runInNewContext(read('cases.js') + '; globalThis.cases = INITIAL_CASES;', sandbox);
  return sandbox;
}

test('known prior bundled case revisions refresh from the current legal source', () => {
  const sandbox = loadCases();
  const current = sandbox.cases.find((item) => item.id === 'lc-6');
  const previous = {
    ...current,
    law: 'ҚР Қылмыстық кодексі, 190-бап (2-бөлік) / Уголовный кодекс РК, ст. 190 ч. 2',
    title: { kk: '1414 SMS-коды арқылы интернет-алаяқтық', ru: 'Интернет-мошенничество через SMS-код от 1414' },
    desc: {
      kk: 'Белгісіз адам өзін пошта қызметкері ретінде таныстырып, «сәлемдемені жеткізу үшін 1414 нөмірінен келген кодты айтыңыз» деді. Бұл әрекет қалай сараланады?',
      ru: 'Неизвестный представился сотрудником почты и попросил продиктовать код от номера 1414 «для подтверждения доставки». Как квалифицируется это деяние?'
    },
    options: {
      kk: ['Бұл жай ғана техникалық қателік, құқық бұзушылық жоқ', 'Ақпараттық жүйені пайдаланушыны алдау арқылы жасалған алаяқтыққа дайындалу/оқталу (ҚР ҚК 190-бабы)', 'Әкімшілік ескерту ғана беріледі', 'Пошта қызметкерінің заңды құқығы'],
      ru: ['Это техническая ошибка, правонарушения нет', 'Покушение на мошенничество путём обмана пользователя информационной системы (ст. 190 УК РК)', 'Влечёт только устное предупреждение', 'Законное право сотрудника службы доставки']
    },
    explanation: {
      kk: '1414 коды eGov жүйесіне және ЭЦҚ/несие рәсімдеуге қол жеткізуге мүмкіндік береді. Кодты сұрау — алаяқтық (ҚР ҚК 190-бап).',
      ru: 'Код от 1414 открывает доступ к сервисам eGov и биометрии. Выманивание кода квалифицируется как мошенничество по ст. 190 УК РК.'
    },
    savedNote: 'keep',
    localFlag: true
  };
  const result = sandbox.window.migrateKnownBundledCaseContent([previous]);
  assert.equal(result.changed, true);
  assert.equal(result.cases[0].title.ru, current.title.ru);
  assert.equal(result.cases[0].explanation.ru, current.explanation.ru);
  assert.equal(result.cases[0].correct, current.correct);
  assert.equal(result.cases[0].savedNote, 'keep');
  assert.equal(result.cases[0].localFlag, true);
});

test('custom case edits and unrelated local records remain unchanged', () => {
  const sandbox = loadCases();
  const current = sandbox.cases.find((item) => item.id === 'lc-6');
  const custom = { ...current, title: { ...current.title, ru: 'Мой собственный текст' } };
  const customRecord = { id: 'my-case', status: 'draft', title: { ru: 'Мой кейс' } };
  const result = sandbox.window.migrateKnownBundledCaseContent([custom, customRecord]);
  assert.equal(result.changed, false);
  assert.equal(result.cases[0], custom);
  assert.equal(result.cases[1], customRecord);
});

test('case content migration is wired into the existing local load path', () => {
  assert.match(read('app.js'), /window\.migrateKnownBundledCaseContent\?\.\(state\.cases\)/);
  assert.match(read('app.js'), /contentMigration\.cases\)\) state\.cases = contentMigration\.cases/);
});
