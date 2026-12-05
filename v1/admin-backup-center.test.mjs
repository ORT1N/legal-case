import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { supabaseBackupDashboardUrl } from '../admin-backup-center-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('backup dashboard URL accepts only a plain HTTPS Supabase project URL', () => {
  assert.equal(
    supabaseBackupDashboardUrl('https://nqjotxsxnnohkixmhnhc.supabase.co'),
    'https://supabase.com/dashboard/project/nqjotxsxnnohkixmhnhc/database/backups'
  );
  for (const value of [
    'http://nqjotxsxnnohkixmhnhc.supabase.co',
    'https://nqjotxsxnnohkixmhnhc.supabase.co.attacker.example',
    'https://user:secret@nqjotxsxnnohkixmhnhc.supabase.co',
    'https://nqjotxsxnnohkixmhnhc.supabase.co/path',
    'https://short.supabase.co',
    null
  ]) assert.throws(() => supabaseBackupDashboardUrl(value), TypeError);
});

test('BACKUP CENTER is a protected guidance entry with honest export and restore limits', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const panel = html.slice(html.indexOf('id="backupCenterPanel"'), html.indexOf('id="caseProReviewPanel"'));
  const opener = script.slice(script.indexOf('async function openBackupCenter'), script.indexOf('function closeBackupCenter'));
  assert.match(script, /operationalModuleSlugs[^;]*'backup-center'/);
  assert.match(script, /module\.slug === 'backup-center'[\s\S]*?void openBackupCenter\(action\)/);
  assert.match(opener, /activeModules\.some\(module => module\.slug === 'backup-center'\)/);
  assert.doesNotMatch(opener, /client\.rpc|\.from\(|fetch\(|localStorage|sessionStorage/);
  assert.match(panel, /hidden data-copy="backupCenterDashboardLink"/);
  assert.match(panel, /target="_blank" rel="noopener noreferrer"/);
  assert.match(script, /backupCenterDumpLimits:'[^']*Auth and Storage schemas/);
  assert.match(script, /backupCenterIntro:'[^']*does not create, download, or restore backups/);
  assert.match(html, /revision=backup-center-1/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ backupCenterTitle:`));
});
