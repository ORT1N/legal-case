import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { campusLanguages, getCampusContent, getCampusFeedback } from '../campus-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('LEGAL CAMPUS scenario is fully localized and contains no real institution-specific facts', () => {
  assert.deepEqual(campusLanguages, ['kk', 'ru', 'en']);
  const required = ['pageTitle','pageDescription','title','intro','context','question','choiceForward','choicePublic','choicePrivate','feedbackTitle','feedbackSafe','feedbackForward','feedbackPublic','safety1','safety2','safety3','privacyLabel','privacyNote'];
  for (const language of campusLanguages) {
    const copy = getCampusContent(language);
    for (const key of required) assert.ok(copy[key]?.trim(), `${language}.${key} is required`);
  }
  assert.equal(getCampusContent('invalid').pageTitle, getCampusContent('ru').pageTitle);
  assert.equal(getCampusContent('ru').intro.includes('вымышлен'), true);
});

test('choices provide localized feedback without storing a report or learner response', () => {
  for (const language of campusLanguages) {
    assert.ok(getCampusFeedback('privacy-first', language));
    assert.ok(getCampusFeedback('forward-again', language));
    assert.ok(getCampusFeedback('publish-details', language));
    assert.equal(getCampusFeedback('unexpected-choice', language), '');
  }
  const script = read('campus.js');
  assert.doesNotMatch(script, /fetch\s*\(|sendBeacon|localStorage|sessionStorage|indexedDB|supabase|\.rpc\s*\(/i);
});

test('public CAMPUS route exposes an explicitly fictional, input-free decision exercise', () => {
  const html = read('campus.html');
  const script = read('campus.js');
  assert.match(html, /Fictional situation|data-campus-copy="scenarioDisclosure"/);
  assert.match(html, /data-choice="privacy-first"/);
  assert.match(html, /data-campus-copy="privacyNote"/);
  assert.match(script, /querySelectorAll\('\[data-campus-choice\]'\)/);
  assert.doesNotMatch(html, /<form\b|<textarea\b|<input\b|type="file"/i);
  for (const language of campusLanguages) assert.ok(html.includes(`campus.html?lang=${language}`));
  assert.match(html, /pwa\.js\?v=3/);
  assert.ok(html.indexOf('legal-icons.js?v=icons-1') < html.indexOf('mobile-navigation.js?v=2'));
  assert.match(read('index.html'), /href="campus\.html"/);
  assert.match(read('en.html'), /href="campus\.html"/);
});

test('offline shell precaches only the public CAMPUS learning experience', () => {
  const worker = read('sw.js');
  for (const asset of ['./campus.html','./campus.css?v=campus-1','./campus.js?v=campus-1','./campus-core.mjs']) assert.ok(worker.includes(asset));
  assert.match(worker, /legal-case-learning-shell-v135/);
  assert.doesNotMatch(worker, /'\.\/admin\.html'|'\.\/cloud-auth\.html'/);
});
