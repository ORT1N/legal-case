import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summarizeHomeLearning} from '../lib/home-dashboard.mjs';

test('homepage summary resumes the latest valid case and counts only published local learning data', () => {
  const result = summarizeHomeLearning({
    caseProgress: {'lc-1': 0, 'unknown-id': 1},
    academyAnswers: {'lc-2': 1, 'lc-3': 99},
    bookmarks: ['lc-1', 'lc-1', 'private-id'],
    answerHistory: [
      {module: 'cases', caseId: 'lc-1', attemptedAt: 100},
      {module: 'academy', caseId: 'lc-2', attemptedAt: 200},
      {module: 'cases', caseId: 'not-published', attemptedAt: 300},
      {module: 'admin', caseId: 'lc-1', attemptedAt: 400},
      {module: 'cases', caseId: 'lc-3', attemptedAt: Number.MAX_SAFE_INTEGER + 1},
    ],
  }, ['lc-1', 'lc-2', 'lc-3']);

  assert.equal(result.answeredCount, 2);
  assert.equal(result.bookmarkCount, 1);
  assert.equal(result.latest.caseId, 'lc-2');
  assert.equal(result.latest.href, '/academy?caseId=lc-2');
  assert.deepEqual(result.recent.map(item => item.caseId), ['lc-2', 'lc-1']);
  assert.deepEqual(result.bookmarks, [{caseId: 'lc-1', href: '/cases/lc-1'}]);
});

test('homepage summary ignores malformed data, encodes IDs, and bounds the recent list', () => {
  const ids = Array.from({length: 12}, (_, index) => `lc-${index + 1}`);
  const result = summarizeHomeLearning({
    answerHistory: ids.map((caseId, index) => ({module: 'cases', caseId, attemptedAt: index})),
  }, ids, 100);

  assert.equal(result.recent.length, 8);
  assert.equal(summarizeHomeLearning({answerHistory: [{module: 'cases', caseId: '../admin', attemptedAt: 1}]}, ids).latest, null);
  assert.equal(summarizeHomeLearning({}, ids, 0).recent.length, 0);
});

test('homepage learning panel reads only browser-local guest data and translates all three languages', () => {
  const panel = readFileSync(new URL('../app/home-learning-panel.tsx', import.meta.url), 'utf8');
  const home = readFileSync(new URL('../app/home.tsx', import.meta.url), 'utf8');
  const styles = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
  assert.match(panel, /readLocalLearningData\(window\.localStorage\)/);
  assert.match(panel, /readLocalLearningData\(null\)/);
  assert.match(panel, /const \[expanded, setExpanded\] = useState\(false\)/);
  assert.match(panel, /if \(!expanded\) return;/);
  assert.match(panel, /aria-expanded=\{expanded\}/);
  assert.match(panel, /aria-controls="home-learning-details"/);
  assert.match(panel, /home-learning-details" hidden=\{!expanded\}/);
  assert.match(styles, /@media\(max-width:520px\).*home-learning-panel/s);
  assert.match(styles, /home-learning-panel a:focus-visible/);
  assert.doesNotMatch(panel, /useAccount|supabase|fetch\(/i);
  assert.match(panel, /kk:\s*\{/);
  assert.match(panel, /ru:\s*\{/);
  assert.match(panel, /en:\s*\{/);
  assert.match(home, /<HomeLearningPanel entries=\{caseTitles\}\/>/);
});
