import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const handlerMatch = app.match(/resetBtn\.onclick\s*=\s*\(\)\s*=>\s*\{([\s\S]*?)\n\s*\};/);

assert.ok(handlerMatch, 'trainer progress reset click handler must exist');

function runResetHandler(lang, confirmResult) {
  let confirmationMessage = '';
  let writes = 0;
  let listRenders = 0;
  let workspaceRenders = 0;
  const context = {
    state: { lang, progress: { 'lc-1': 2 } },
    confirm(message) {
      confirmationMessage = message;
      return confirmResult;
    },
    saveProgress() { writes += 1; },
    renderCaseList() { listRenders += 1; },
    renderWorkspace() { workspaceRenders += 1; }
  };
  const handler = vm.runInNewContext(`(() => {${handlerMatch[1]}\n})`, context);
  handler();
  return {...context, confirmationMessage, writes, listRenders, workspaceRenders};
}

test('progress reset asks a localized question and cancellation preserves progress', () => {
  const messages = {
    kk: 'Ағымдағы нәтижелерді өшіріп, прогресті қайта бастау керек пе?',
    ru: 'Сбросить текущие результаты и начать заново?',
    en: 'Clear your current results and start over?'
  };

  for (const [language, message] of Object.entries(messages)) {
    const result = runResetHandler(language, false);
    assert.equal(result.confirmationMessage, message, `confirmation should use ${language}`);
    assert.deepEqual({...result.state.progress}, {'lc-1': 2}, `cancel should preserve progress for ${language}`);
    assert.equal(result.writes, 0);
    assert.equal(result.listRenders, 0);
    assert.equal(result.workspaceRenders, 0);
  }
});

test('confirming progress reset clears only the current progress and refreshes the trainer', () => {
  for (const language of ['kk', 'ru', 'en']) {
    const result = runResetHandler(language, true);
    assert.deepEqual({...result.state.progress}, {});
    assert.equal(result.writes, 1);
    assert.equal(result.listRenders, 1);
    assert.equal(result.workspaceRenders, 1);
  }
});
