import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeLegalCode } from '../admin-legal-code-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

const term = (kk, ru, en, desc) => ({ kk, ru, en, desc });

test('Legal Code summary lists complete localized terms and filters safely', () => {
  const glossary = [
    term('Еңбек қауіпсіздігі', 'Безопасность труда', 'Occupational safety', {
      kk: 'Өндірістік тәуекелдердің алдын алу.', ru: 'Предупреждение производственных рисков.', en: 'Preventing workplace risks.'
    }),
    term('Өкілдік', 'Представительство', 'Agency', {
      kk: 'Басқа тұлға атынан әрекет ету құқығы.', ru: 'Право действовать от имени другого лица.', en: 'The right to act on behalf of another person.'
    }),
    term('', 'Missing Kazakh definition', 'Missing English definition', { kk: '', ru: 'Definition', en: '' })
  ];
  assert.deepEqual(summarizeLegalCode(glossary, 'kk'), {
    total: 2,
    missing: 1,
    entries: [
      { term: 'Еңбек қауіпсіздігі', definition: 'Өндірістік тәуекелдердің алдын алу.' },
      { term: 'Өкілдік', definition: 'Басқа тұлға атынан әрекет ету құқығы.' }
    ]
  });
  assert.deepEqual(summarizeLegalCode(glossary, 'en', 'agency').entries, [
    { term: 'Agency', definition: 'The right to act on behalf of another person.' }
  ]);
  assert.equal(summarizeLegalCode(glossary, 'de').total, 0);
});

test('published Legal Code glossary is complete in all three supported languages', () => {
  const source = read('glossary.js');
  const match = source.match(/const LC_GLOSSARY\s*=\s*(\[[\s\S]*?\]);/);
  assert.ok(match, 'public glossary data is present');
  const glossary = JSON.parse(match[1]);
  for (const locale of ['kk', 'ru', 'en']) {
    const summary = summarizeLegalCode(glossary, locale);
    assert.equal(summary.total, 20);
    assert.equal(summary.missing, 0);
  }
});

test('Legal Code Center appears only with server-verified module access and reads public glossary only', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const css = read('admin.css');
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const moduleCode = script.slice(script.indexOf('let legalCodeBackFocus'), script.indexOf('let academyReviewBackFocus'));

  assert.match(migration, /'legal-code-center'/);
  assert.match(script, /'legal-code-center'/);
  assert.match(moduleCode, /activeModules\.some\(module => module\.slug === 'legal-code-center'\)/);
  assert.match(moduleCode, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(moduleCode, /glossary\.js\?v=6\.0/);
  assert.match(moduleCode, /window\.LEGAL_CASE_GLOSSARY/);
  assert.match(moduleCode, /textContent/);
  assert.doesNotMatch(moduleCode, /\.from\(|localStorage|sessionStorage|iin|email/i);
  assert.match(html, /id="legalCodePanel"[^>]*hidden/);
  assert.match(html, /id="legalCodeEntries"[^>]*aria-live="polite"/);
  assert.match(css, /\.legal-code-entry/);
  assert.match(script, /legalCodeOpen/);
});

test('both admin glossary reports load the shared English glossary revision', () => {
  const script = read('admin.js');
  const reportCode = script.slice(script.indexOf('let reportBackFocus'), script.indexOf('function openSystemHealth'));
  const legalCodeCode = script.slice(script.indexOf('let legalCodeBackFocus'), script.indexOf('function openSystemHealth'));
  assert.match(reportCode, /glossary\.js\?v=6\.0/);
  assert.match(legalCodeCode, /glossary\.js\?v=6\.0/);
});
