import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';

const page = await readFile(new URL('../app/legal/page.tsx', import.meta.url), 'utf8');

test('legal resources explain and link directly to official Kazakhstan services in KZ, RU, and EN', () => {
  for (const locale of ['kk', 'ru', 'en']) {
    const block = page.slice(page.indexOf(`  ${locale}: {`), page.indexOf('\n  },', page.indexOf(`  ${locale}: {`)));
    for (const field of ['adiletText', 'egovText', 'eotinishText', 'consultationText', 'appeals']) assert.match(block, new RegExp(`${field}:`));
  }
  assert.match(page, /href="https:\/\/adilet\.zan\.kz\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /href="https:\/\/egov\.kz\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /href="https:\/\/eotinish\.kz\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /href="https:\/\/advices\.adilet\.zan\.kz\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /the appeal is not sent to LEGAL CASE|обращение не отправляется в LEGAL CASE|өтініш LEGAL CASE-ке жіберілмейді/);
  assert.match(page, /individual legal advice|индивидуальную консультацию юриста|жеке заңгерлік кеңесті алмастырмайды/);
  assert.match(page, /submissions are not sent to LEGAL CASE|обращение не отправляется в LEGAL CASE|өтініш LEGAL CASE-ке жіберілмейді/);
});
