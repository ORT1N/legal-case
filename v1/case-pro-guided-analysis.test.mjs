import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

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
  assert.match(page, /app\.js\?v=global-redesign-35-progress-reset-locale/);
  assert.match(worker, /app\.js\?v=global-redesign-35-progress-reset-locale/);
  assert.match(worker, /legal-case-learning-shell-v147/);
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

test('the branching wage-delay exercise keeps fictional paths and choices local without changing official progress', () => {
  const app = read('app.js');
  const page = read('cases.html');
  const workspace = app.slice(app.indexOf('function renderWorkspace()'), app.indexOf('function updateScoreDisplay()'));
  const handlers = workspace.slice(workspace.indexOf('const caseProBranchPanel'), workspace.indexOf('const hintBtn'));
  const storage = app.slice(app.indexOf('function readCasePro(caseId)'), app.indexOf('function clearCasePro(caseId)'));

  assert.equal((app.match(/id: '(?:payment-claimed|period-disputed)'/g) || []).length, 2);
  assert.match(workspace, /Оба продолжения вымышлены/);
  assert.match(workspace, /id="caseProBranchPanel"/);
  assert.match(workspace, /data-case-pro-branch/);
  assert.match(workspace, /data-case-pro-choice/);
  assert.match(workspace, /casePro\.branchChoice === 0 \? localized\(branch\.feedback\)/);
  assert.match(handlers, /casePro\.branchPath = CASE_PRO_BRANCHES\.some/);
  assert.match(handlers, /casePro\.branchChoice = null/);
  assert.match(handlers, /data-case-pro-choice/);
  assert.doesNotMatch(handlers, /fetch\(|supabase|saveProgress\(|saveCaseStats\(/i);
  assert.match(storage, /branchPath: validBranch \? saved\.branchPath/);
  assert.match(storage, /branchChoice: Number\.isInteger\(saved\.branchChoice\)/);
  assert.match(storage, /\|\| data\.branchPath/);
  assert.match(page, /\.case-pro-branch-options/);
});
