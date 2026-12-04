import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

test('privacy notice describes current local learning and optional cloud behavior in KZ/RU/EN', () => {
  assert.equal((app.match(/privacy_notice:/g) || []).length, 3);
  assert.ok(app.includes("if (privacyEl) privacyEl.textContent = I18N[state.lang].privacy_notice"));
  assert.match(app, /privacy_title: 'Дербес деректер туралы ескерту'/);
  assert.match(app, /privacy_title: 'Уведомление о данных и приватности'/);
  assert.match(app, /privacy_title: 'Privacy and data notice'/);
  assert.match(app, /Поддерживаемый учебный прогресс можно отправить в облако только отдельным действием синхронизации/);
  assert.match(app, /кейбір сыртқы түр баптаулары кіргеннен кейін синхрондалуы мүмкін/);
  assert.match(app, /В ранее созданном локальном профиле может храниться ИИН/);
  assert.match(app, /An older local profile may contain an IIN/);
  assert.match(app, /Cloud sign-in uses Supabase Auth with an email address/);
  assert.doesNotMatch(app, /server-side personal-data processing is not configured|серверная обработка персональных данных не настроена|дербес деректерді серверде өңдеу бапталмаған|2013 года № 94-V|2013 жылғы 21 мамырдағы № 94-V/);
});

test('privacy notice uses text content and makes no legal-compliance claim', () => {
  assert.match(app, /privacyEl\.textContent = I18N\[state\.lang\]\.privacy_notice/);
  assert.doesNotMatch(app, /privacyEl\.innerHTML|PRIVACY_TEXT/);
});
