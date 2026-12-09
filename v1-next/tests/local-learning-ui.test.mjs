import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('case answers, bookmarks, and bounded notes persist on-device in all three languages', () => {
  const practice = read('app/cases/practice.tsx');
  assert.match(practice, /toggleLocalBookmark\(window\.localStorage/);
  assert.match(practice, /writeLocalCaseDraft\(window\.localStorage/);
  assert.match(practice, /maxLength=\{4000\}/);
  assert.match(practice, /noteDirty/);
  assert.match(practice, /noteCleared:/);
  assert.match(practice, /setNoteStatus\(note\.trim\(\) \? 'saved' : 'cleared'\)/);
  assert.match(practice, /Не указывайте ИИН или конфиденциальные сведения/);
  assert.match(practice, /Do not enter IIN or confidential information/);
  assert.match(read('app/learning-progress.tsx'), /writeLocalPosition\(window\.localStorage/);
  assert.match(read('app/account/copy.ts'), /localSaved:/);
});

test('profile provides an explicit validated local import/export flow with no network upload', () => {
  const transfer = read('app/profile/local-data-transfer.tsx');
  assert.match(transfer, /parseLegacyLearningExport\(text\)/);
  assert.match(transfer, /mergeLegacyLearningExport\(window\.localStorage/);
  assert.match(transfer, /buildLocalLearningExport\(window\.localStorage/);
  assert.match(transfer, /window\.confirm\(t\.confirm\)/);
  assert.match(transfer, /clearLocalLearningData\(window\.localStorage, scope\)/);
  assert.match(transfer, /window\.confirm\(t\.clearConfirm\)/);
  assert.match(transfer, /className="danger" type="button" onClick=\{clearLocalData\}/);
  assert.match(transfer, /server data will not change|данные на сервере не изменяются|сервердегі деректер өзгермейді/i);
  assert.match(transfer, /clear: 'Delete learning data from this device'/);
  assert.match(transfer, /accept="application\/json,\.json"/);
  assert.doesNotMatch(transfer, /fetch\(|XMLHttpRequest|sendBeacon|supabase/i);
  assert.match(read('app/profile/dashboard.tsx'), /<LocalDataTransfer scope=\{localScope\}\/\>/);
  assert.match(transfer, /scope === 'guest'/);
});

test('guest profile data is not read or displayed until the visitor explicitly reveals it', () => {
  const profile = read('app/profile/dashboard.tsx');
  const guest = profile.slice(profile.indexOf('function GuestLocalLearning'), profile.indexOf('function ProgressList'));
  assert.match(guest, /useState\(false\)/);
  assert.match(guest, /aria-expanded=\{open\} aria-controls="guest-local-data"/);
  assert.match(guest, /<div id="guest-local-data" hidden=\{!open\}>\s*\{open &&/);
  assert.match(guest, /LocalLearningSummary exercises=\{exercises\} caseOptions=\{caseOptions\} scope="guest"/);
  assert.match(guest, /<LocalDataTransfer scope="guest"\/>/);
  assert.doesNotMatch(guest, /readLocalLearningData|localStorage/);
  assert.match(profile, /Көрсету тек сіздің осы сәттегі таңдауыңызбен іске қосылады/);
  assert.match(profile, /Они будут показаны только по вашему выбору/);
  assert.match(profile, /They are shown only when you choose to reveal them/);
  assert.match(profile, /localScope === 'guest' && <GuestLocalLearning/);
  assert.match(profile, /localScope && localScope !== 'guest'/);
});

test('profile saved positions match real Academy, case, simulator, and exam keys', () => {
  const profile = read('app/profile/dashboard.tsx');
  const academy = read('app/academy/page.tsx');
  assert.match(profile, /module: 'exam', item: 'published-case-practice-v1'/);
  assert.match(profile, /module: 'academy', item: id, href: `\/academy\?caseId=/);
  assert.match(profile, /module: 'cases', item: id, href: '\/cases\/' \+ id/);
  assert.match(profile, /module: 'simulator', item: id, href: `\/simulator\?caseId=/);
  assert.match(profile, /entry\.href\.includes\('\?'\).*resume=1/);
  assert.doesNotMatch(profile, /catalog-v1|classic-demo-v1|practice-questions-v1|learning-path-demo-v1|training-card-v1/);
  assert.match(academy, /get\('caseId'\)/);
  assert.match(academy, /item => item\.id === caseId/);
  assert.match(academy, /setLessonIndex\(index\)/);
});

test('profile surfaces local review cards and opens the selected card directly in Study tools', () => {
  const profile = read('app/profile/dashboard.tsx');
  const study = read('app/study/page.tsx');
  assert.match(profile, /Object\.entries\(data\.reviewSchedule\)/);
  assert.match(profile, /entry\.dueAt <= Date\.now\(\)/);
  assert.match(profile, /href=\{`\/study\?caseId=\$\{encodeURIComponent\(exercise\.id\)\}`\}/);
  assert.match(profile, /reviewRatings/);
  assert.match(study, /new URLSearchParams\(window\.location\.search\)\.get\('caseId'\)/);
  assert.match(study, /setCategory\(target\.category\)/);
  assert.match(study, /setIndex\(Math\.max\(0, categoryCards\.findIndex\(item => item\.id === target\.id\)\)\)/);
});

test('checked Academy and case answers feed a bounded local history on the profile', () => {
  const academy = read('app/academy/page.tsx');
  const practice = read('app/cases/practice.tsx');
  const profile = read('app/profile/dashboard.tsx');
  assert.match(academy, /recordLocalAnswerAttempt\(window\.localStorage, 'academy'/);
  assert.match(practice, /recordLocalAnswerAttempt\(window\.localStorage, 'cases'/);
  assert.match(profile, /data\.answerHistory/);
  assert.match(profile, /История ответов/);
  assert.match(profile, /Answer history/);
  assert.match(profile, /Жауаптар тарихы/);
});
