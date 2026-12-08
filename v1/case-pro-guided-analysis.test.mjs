import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('CASE PRO provides a localized five-step analysis without replacing learner records', () => {
  const app = read('app.js');
  const page = read('cases.html');
  const worker = read('sw.js');
  const workspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));

  assert.equal((app.match(/key: '(?:facts|issue|rule|apply|conclusion)'/g) || []).length, 5);
  for (const language of ['ru:', 'kk:', 'en:']) assert.ok(app.includes(language));
  assert.match(workspace, /CASE PRO/);
  assert.match(workspace, /casePro\.step \+= 1; persistCasePro\(\); renderWorkspace\(\)/);
  assert.match(workspace, /casePro\.step -= 1; persistCasePro\(\); renderWorkspace\(\)/);
  assert.match(app, /lc_case_pro_v1:/);
  assert.match(app, /CASE_PRO_MAX_LENGTH = 1500/);
  assert.match(workspace, /escapeHtml\(casePro\.answers\[index\]\)/);
  assert.match(workspace, /Не вводите ИИН или конфиденциальные сведения/);
  assert.doesNotMatch(workspace.slice(workspace.indexOf('const caseProInput'), workspace.indexOf('const hintBtn')), /fetch\(|supabase|saveProgress\(|saveCaseStats\(/i);
  assert.match(page, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /legal-case-learning-shell-v170/);
  assert.match(page, /case-pro-panel/);
});

test('CASE PRO drafts are stored separately from the existing case reasoning draft', () => {
  const app = read('app.js');
  const helpers = app.slice(app.indexOf('function caseProStorageKey'), app.indexOf('function bookmarkKey'));
  assert.match(helpers, /caseDraftStorageKey\(caseId, createScope\)/);
  assert.match(helpers, /replace\('lc_case_draft_v1:', 'lc_case_pro_v1:'\)/);
  assert.match(helpers, /version: 1/);
  assert.match(helpers, /localStorage\.removeItem\(key\)/);
  assert.match(helpers, /slice\(0, CASE_PRO_MAX_LENGTH\)/);
});

test('the generic case memo is localized for all cases and keeps its draft in the existing local CASE PRO record', () => {
  const app = read('app.js');
  const page = read('cases.html');
  const workspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));
  const handlers = workspace.slice(workspace.indexOf('const documentDraftInput'), workspace.indexOf('const hintBtn'));
  const storage = app.slice(app.indexOf('function readCasePro(caseId)'), app.indexOf('function clearCasePro(caseId)'));

  assert.doesNotMatch(workspace.slice(0, workspace.indexOf('id="caseProDocumentDraft"')), /current\.id === 'lc-1'/);
  assert.match(workspace, /id="caseProDocumentDraft"/);
  assert.match(workspace, /verifiedCaseDocumentSourceLink\(current\)/);
  assert.match(workspace, /Учебная записка по кейсу/);
  assert.match(workspace, /Case study memo/);
  assert.match(workspace, /Недостающие сведения и предел вывода/);
  assert.match(workspace, /Не указывайте настоящие ФИО, ИИН, контакты или конфиденциальные сведения/);
  assert.match(handlers, /documentDraftInput\.addEventListener\('input'/);
  assert.match(handlers, /casePro\.documentDraft = ''/);
  assert.doesNotMatch(handlers, /fetch\(|supabase|sendBeacon/i);
  assert.match(storage, /documentDraft: typeof saved\.documentDraft === 'string'/);
  assert.match(storage, /CASE_PRO_DOC_MAX_LENGTH/);
  assert.match(app, /function verifiedCaseDocumentSourceLink\(item\)/);
  assert.match(app, /url\.hostname !== 'adilet\.zan\.kz'/);
  assert.match(app, /Официальный текст кодекса \(англ\.\)/);
  assert.match(page, /\.case-pro-document/);
});

test('CASE PRO role-play supplies localized fictional dialogue for current and general cases', () => {
  const app = read('app.js');
  const page = read('cases.html');
  const worker = read('sw.js');
  const start = app.indexOf('const CASE_PRO_ROLEPLAY_DEFAULT = {');
  const end = app.indexOf('const EXAM_SESSION_KEY', start);
  const sandbox = {};
  vm.runInNewContext(`${app.slice(start, end)}\nglobalThis.roleplays = CASE_PRO_ROLEPLAYS_BY_CASE; globalThis.roleplayFor = caseProRolePlayFor;`, sandbox);

  for (const caseId of ['lc-1', 'lc-2', 'lc-3', 'other']) {
    const entry = sandbox.roleplayFor(caseId);
    for (const field of ['counterpart', 'followUp']) assert.deepEqual(Object.keys(entry[field]).sort(), ['en', 'kk', 'ru']);
  }
  assert.ok(sandbox.roleplayFor('lc-1').counterpart.ru.includes('Работодатель'));
  assert.ok(sandbox.roleplayFor('lc-2').counterpart.en.includes('trial shift'));
  assert.ok(sandbox.roleplayFor('lc-3').counterpart.kk.toLowerCase().includes('сатушы'));
  assert.equal(sandbox.roleplayFor('other'), sandbox.roleplays.__default__ || sandbox.roleplayFor('unknown'));

  const workspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));
  const handlers = workspace.slice(workspace.indexOf('const rolePlayInput'), workspace.indexOf('const caseProBranchPanel'));
  assert.match(workspace, /id="caseProRolePlayPanel"/);
  assert.match(workspace, /id="caseProRolePlayDraft"/);
  assert.match(workspace, /id="caseProRolePlayFollowup"/);
  assert.match(workspace, /escapeHtml\(casePro\.rolePlayDraft\)/);
  assert.match(app, /CASE_PRO_ROLEPLAY_DEFAULT/);
  assert.match(handlers, /casePro\.rolePlayDraft = rolePlayInput\.value\.slice\(0, CASE_PRO_MAX_LENGTH\)/);
  assert.match(handlers, /rolePlayFollowup\.hidden = !casePro\.rolePlayDraft\.trim\(\)/);
  assert.match(handlers, /casePro\.rolePlayDraft = ''/);
  assert.doesNotMatch(handlers, /fetch\(|supabase|saveProgress\(|saveCaseStats\(|sendBeacon/i);
  assert.match(page, /case-pro-roleplay/);
  assert.match(page, /\.case-pro-roleplay button\{min-height:44px\}/);
  assert.match(page, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /legal-case-learning-shell-v170/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
});

test('role-play draft extends only the existing local CASE PRO record and is bounded', () => {
  const app = read('app.js');
  const storage = app.slice(app.indexOf('function readCasePro(caseId)'), app.indexOf('function clearCasePro(caseId)'));
  assert.match(storage, /rolePlayDraft: typeof saved\.rolePlayDraft === 'string' \? saved\.rolePlayDraft\.slice\(0, CASE_PRO_MAX_LENGTH\) : ''/);
  assert.match(storage, /rolePlayDraft: String\(value\.rolePlayDraft \|\| ''\)\.slice\(0, CASE_PRO_MAX_LENGTH\)/);
  assert.match(storage, /data\.branchPath \|\| data\.rolePlayDraft\.trim\(\)/);
  assert.match(storage, /version: 1/);
  assert.match(app, /function writeCasePro\(caseId, value\)/);
  assert.doesNotMatch(storage, /sessionStorage|supabase|fetch\(/i);
});

test('clearing guided analysis preserves the independent document, branch, and role-play drafts', () => {
  const app = read('app.js');
  const workspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));
  const start = workspace.indexOf('const caseProClear = document.getElementById');
  const end = workspace.indexOf('const documentDraftInput', start);
  const steps = [1, 2, 3, 4, 5].map(String);
  const casePro = {
    answers: ['one', 'two', 'three', 'four', 'five'],
    step: 3,
    documentDraft: 'keep document',
    branchPath: 'payment-claimed',
    branchChoice: 1,
    rolePlayDraft: 'keep role-play'
  };
  let saved = false;
  let rendered = false;
  const nodes = {
    caseProClear: { onclick: null },
    caseProPanel: { setAttribute() {} },
    caseProAnswer: { focus() {} }
  };
  const sandbox = {
    CASE_PRO_STEPS: steps,
    casePro,
    current: { id: 'lc-1' },
    document: { getElementById: (id) => nodes[id] || null },
    persistCasePro: () => { saved = true; return true; },
    renderWorkspace: () => { rendered = true; }
  };

  vm.runInNewContext(workspace.slice(start, end), sandbox);
  nodes.caseProClear.onclick();

  assert.deepEqual(Array.from(casePro.answers), ['', '', '', '', '']);
  assert.equal(casePro.step, 0);
  assert.equal(casePro.documentDraft, 'keep document');
  assert.equal(casePro.branchPath, 'payment-claimed');
  assert.equal(casePro.branchChoice, 1);
  assert.equal(casePro.rolePlayDraft, 'keep role-play');
  assert.equal(saved, true);
  assert.equal(rendered, true);
});

test('the branching wage-delay exercise keeps fictional paths and choices local without changing official progress', () => {
  const app = read('app.js');
  const page = read('cases.html');
  const workspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));
  const handlers = workspace.slice(workspace.indexOf('const caseProBranchPanel'), workspace.indexOf('const hintBtn'));
  const storage = app.slice(app.indexOf('function readCasePro(caseId)'), app.indexOf('function clearCasePro(caseId)'));

  assert.equal((app.match(/id: '(?:payment-claimed|period-disputed)'/g) || []).length, 2);
  assert.match(workspace, /Все продолжения вымышлены/);
  assert.match(workspace, /id="caseProBranchPanel"/);
  assert.match(workspace, /data-case-pro-branch/);
  assert.match(workspace, /data-case-pro-choice/);
  assert.match(workspace, /casePro\.branchChoice === 0 \? localized\(branch\.feedback\)/);
  assert.match(handlers, /casePro\.branchPath = caseProBranchesFor\(current\.id\)\.some/);
  assert.match(handlers, /casePro\.branchChoice = null/);
  assert.match(handlers, /data-case-pro-choice/);
  assert.doesNotMatch(handlers, /fetch\(|supabase|saveProgress\(|saveCaseStats\(/i);
  assert.match(storage, /const branches = caseProBranchesFor\(caseId\)/);
  assert.match(storage, /branchPath: validBranch \? saved\.branchPath/);
  assert.match(storage, /branchChoice: Number\.isInteger\(saved\.branchChoice\)/);
  assert.match(storage, /\|\| data\.branchPath/);
  assert.match(page, /\.case-pro-branch-options/);
});

test('branching practice is isolated by case and localized in all supported languages', () => {
  const app = read('app.js');
  const start = app.indexOf('const CASE_PRO_BRANCHES = [');
  const end = app.indexOf('const EXAM_SESSION_KEY', start);
  const data = app.slice(start, end);
  const sandbox = {};
  vm.runInNewContext(`${data}\nglobalThis.branchData = CASE_PRO_BRANCHES_BY_CASE; globalThis.branchesFor = caseProBranchesFor;`, sandbox);
  const caseOne = Array.from(sandbox.branchesFor('lc-1'), branch => branch.id).sort();
  const caseTwo = Array.from(sandbox.branchesFor('lc-2'), branch => branch.id).sort();
  const caseThree = Array.from(sandbox.branchesFor('lc-3'), branch => branch.id).sort();

  assert.deepEqual(caseOne, ['payment-claimed', 'period-disputed']);
  assert.deepEqual(caseTwo, ['minor-contract-later', 'minor-late-shift']);
  assert.deepEqual(caseThree, ['consumer-size-unavailable', 'consumer-store-policy']);
  assert.deepEqual(Array.from(sandbox.branchesFor('unknown')), []);
  for (const branches of Object.values(sandbox.branchData)) {
    for (const branch of branches) {
      for (const field of ['title', 'reply', 'question', 'feedback', ...(branch.retryFeedback ? ['retryFeedback'] : [])]) {
        assert.deepEqual(Object.keys(branch[field]).sort(), ['en', 'kk', 'ru']);
      }
      for (const option of branch.options) assert.deepEqual(Object.keys(option).sort(), ['en', 'kk', 'ru']);
    }
  }
  assert.match(app, /localized\(branch\.retryFeedback \|\| \{/);
  assert.doesNotMatch(data, /fetch\(|supabase/i);

  const cases = read('cases.js');
  const caseThreeSource = cases.slice(cases.indexOf("id: 'lc-3'"), cases.indexOf("id: 'lc-4'"));
  assert.match(caseThreeSource, /formats: \['multiple-choice', 'guided-analysis', 'branching'\]/);
});
