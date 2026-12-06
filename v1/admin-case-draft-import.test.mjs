import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseCaseDraftImport } from '../admin-case-draft-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const payload = {
  category:'labor', law:'Example statute', title:{kk:'Атауы',ru:'Название',en:'Title'},
  desc:{kk:'Жағдай',ru:'Ситуация',en:'Scenario'},
  options:{kk:['A','B','C','D'],ru:['А','Б','В','Г'],en:['A','B','C','D']},
  formats:['multiple-choice'], correct:1,
  explanation:{kk:'Түсініктеме',ru:'Пояснение',en:'Explanation'}
};

test('case draft imports accept validated JSON and approved bundles without carrying approval forward', () => {
  const imported = parseCaseDraftImport(JSON.stringify(payload));
  assert.equal(imported.sourceCaseId, null);
  assert.equal(imported.hasSourceCaseId, false);
  assert.deepEqual(imported.payload, payload);

  const bundle = { schemaVersion:1, kind:'legal-case-approved-draft', exportedAt:'2026-12-06T00:00:00Z', draftId:'4f574e61-6b4a-43fb-8888-6b3633f1552c', sourceCaseId:'lc-1', revision:4, approvedAt:'2026-12-05T00:00:00Z', payload };
  const restored = parseCaseDraftImport(JSON.stringify(bundle), ['lc-1']);
  assert.deepEqual(restored, { sourceCaseId:'lc-1', hasSourceCaseId:true, payload });
  assert.equal('approvedAt' in restored, false);
  assert.throws(() => parseCaseDraftImport(JSON.stringify({ ...bundle, draftId:'draft' })), /bundle/);
});

test('case draft imports reject malformed, oversized, personally identifying, and unknown-source JSON', () => {
  assert.throws(() => parseCaseDraftImport('{'), /json/);
  assert.throws(() => parseCaseDraftImport(' '.repeat(40001)), /file-too-large/);
  assert.throws(() => parseCaseDraftImport(JSON.stringify({ ...payload, law:'123 456 789 012' })), /payload/);
  assert.throws(() => parseCaseDraftImport(JSON.stringify({ schemaVersion:2, kind:'legal-case-approved-draft' })), /bundle/);
  const unknownSourceBundle = { schemaVersion:1, kind:'legal-case-approved-draft', exportedAt:'2026-12-06T00:00:00Z', draftId:'4f574e61-6b4a-43fb-8888-6b3633f1552c', sourceCaseId:'unknown', revision:4, approvedAt:'2026-12-05T00:00:00Z', payload };
  assert.throws(() => parseCaseDraftImport(JSON.stringify(unknownSourceBundle), ['lc-1']), /source/);
  assert.throws(() => parseCaseDraftImport(JSON.stringify({ ...payload, html:'<script>alert(1)</script>' })), /payload/);
});

test('admin import is localized, bounded and requires saving after the user confirms replacement', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  assert.match(html, /id="caseDraftImport"/);
  assert.match(html, /id="caseDraftImportFile" type="file" accept="\.json,application\/json" hidden/);
  assert.match(html, /case-import=1/);
  assert.match(script, /file\.size > 40000/);
  assert.match(script, /window\.confirm\(t\('caseDraftImportConfirm'\)\)/);
  assert.match(script, /renderCaseDraftEditor\(imported\.payload\)/);
  assert.match(script, /parseCaseDraftImport\(await file\.text\(\), knownSourceIds\)/);
  assert.match(script, /caseDraftImportLoaded/);
  assert.match(script, /caseDraftSave/);
  for (const locale of ['kk','ru','en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{[\\s\\S]+?caseDraftImport:`));
});
