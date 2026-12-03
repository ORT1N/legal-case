import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('case answers announce correctness in all supported interface languages', () => {
  assert.match(app, /id="caseAnswerFeedback" class="case-answer-feedback" role="status" aria-live="polite" aria-atomic="true" tabindex="-1"/);
  assert.match(app, /L\('Верно\.', 'Дұрыс\.', 'Correct\.'\)/);
  assert.match(app, /L\('Неверно\.', 'Қате\.', 'Incorrect\.'\)/);
});

test('keyboard focus moves to the answer feedback after a case is answered', () => {
  assert.match(app, /renderCaseList\(\);\s*renderWorkspace\(\);\s*document\.getElementById\('caseAnswerFeedback'\)\?\.focus\(\);/);
});
