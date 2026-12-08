import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ADMIN_ROLE_CATALOG, getAdminRoleCatalog } from '../admin-role-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('role reference contains the 12 approved, stable role identifiers in display order', () => {
  assert.deepEqual(ADMIN_ROLE_CATALOG.map(role => role.id), [
    'owner','super-admin','system-admin','security-admin','content-admin','education-admin',
    'legal-expert','ai-admin','moderator','support-admin','analyst','auditor'
  ]);
  assert.equal(getAdminRoleCatalog().length, 12);
  assert.equal(new Set(ADMIN_ROLE_CATALOG.map(role => role.label)).size, 12);
});

test('the role picker and both database allowlists use the same twelve approved role IDs', () => {
  const script = read('admin.js');
  const grantSchema = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const requestSchema = read('supabase/migrations/20261204121515_admin_access_approval_workflow.sql');
  const extract = source => {
    const constraint = source.match(/role_name text not null check \(role_name in \(([\s\S]*?)\)\)/i);
    assert.ok(constraint, 'role allowlist constraint exists');
    return [...constraint[1].matchAll(/'([^']+)'/g)].map(match => match[1]);
  };
  const expected = ADMIN_ROLE_CATALOG.map(role => role.id);
  assert.deepEqual(extract(grantSchema), expected);
  assert.deepEqual(extract(requestSchema), expected);
  assert.match(script, /configureRoleAccessForm\(getAdminRoleCatalog\(\)\)/);
});

test('every approved role has a localized responsibility in KZ, RU, and EN', () => {
  const script = read('admin.js');
  const locales = {
    kk: ['Жоғары басқару','күнделікті операцияларды','Техникалық баптаулар','Қолжетімділікті','Кейстер, курстар','Оқу бағдарламалары','Құқықтық дұрыстық','AI баптаулары','Шағымдар, өтініштер','Қажеттен тыс деректер','Рұқсат етілген статистика','Әрекет журналдарын'],
    ru: ['Высшее управление','Операционная деятельность','Технические настройки','Доступ, аудит','Кейсы, курсы','Учебные программы','Проверка правовой','Настройки AI','Жалобы, обращения','Помощь без избыточного','Разрешённая статистика','Просмотр журналов'],
    en: ['Highest-level governance','Day-to-day operations','Technical settings','Access, audit','Cases, courses','Education programs','Reviewing legal accuracy','AI configuration','Complaints, reports','Providing help','Permitted statistics','Reviewing activity logs']
  };
  for (const [locale, expected] of Object.entries(locales)) {
    for (const [index, role] of ADMIN_ROLE_CATALOG.entries()) {
      assert.ok(script.includes(`${role.descriptionKey}:'`), `${role.descriptionKey} missing`);
      assert.ok(script.includes(expected[index]), `${locale} description for ${role.label} missing`);
    }
  }
  assert.equal(getAdminRoleCatalog().every(role => !role.description), true);
});

test('role catalog is gated by the server permission and performs no grants or account mutations', () => {
  const script = read('admin.js');
  const cardStart = script.indexOf("if (module.slug === 'role-management')");
  const cardEnd = script.indexOf('\n    return card;', cardStart);
  assert.ok(cardStart >= 0 && cardEnd > cardStart);
  assert.match(script.slice(cardStart, cardEnd), /openRoleCatalog\(action\)/);
  const loaderStart = script.indexOf('async function loadRoleCatalog');
  const loaderEnd = script.indexOf('\n  }', loaderStart);
  assert.ok(loaderStart >= 0 && loaderEnd > loaderStart);
  const loader = script.slice(loaderStart, loaderEnd);
  assert.match(loader, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(loader, /module\.slug === 'role-management'/);
  assert.doesNotMatch(loader, /\.from\(|\.insert\(|\.update\(|\.delete\(|fetch\(/);
  assert.match(script, /roleCatalogIntro:'[^']*(?:обязанности|Responsibilities)/);
});

test('role reference panel is localized, accessible, and clearly read-only', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  assert.match(html, /id="roleCatalogPanel"[^>]*hidden/);
  assert.match(html, /id="roleCatalogList" class="health-list role-catalog-list"/);
  assert.match(html, /role="status" aria-live="polite"/);
  assert.match(script, /action\.dataset\.moduleAction = 'role-management'/);
  assert.match(html, /admin\.js\?v=admin-academy-source-v4/);
});
