import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { HOME_BLOCK_IDS, HOME_PUBLIC_BLOCK_IDS } from '../home-layout-core.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('homepages and homepage settings omit the site-updates card', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.doesNotMatch(html, /homeUpdates|ed-updates|View the site update history|Обновления сайта|Соңғы жаңартулар/i);
  }
  assert.ok(HOME_BLOCK_IDS.includes('updates'));
  assert.ok(!HOME_PUBLIC_BLOCK_IDS.includes('updates'));
  const controls = read('home-layout-controls.mjs');
  const settings = read('visual.js');
  const designControls = read('design-controls.js');
  assert.doesNotMatch(controls, /Site updates|Обновления сайта|Сайт жаңартулары/);
  assert.doesNotMatch(settings, /View the site update history|Обновления сайта|Соңғы жаңартулар/i);
  assert.doesNotMatch(designControls, /View the site update history|Обновления сайта|Соңғы жаңартулар/i);
});

test('the update page presents only dated, verified website changes in KZ/RU/EN', () => {
  const html = read('updates.html');
  const js = read('updates.js');
  assert.match(html, /id="updatesList"/);
  assert.match(html, /updates\.css\?v=updates-1/);
  assert.match(html, /updates\.js\?v=updates-16/);
  assert.match(js, /2026-12-03/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(js, new RegExp(`^\\s*${locale}: \\{`, 'm'));
  for (const feature of ['English homepage and Legal Code glossary', 'Английская главная и словарь правовых понятий', 'Ағылшын тіліндегі басты бет және құқықтық ұғымдар сөздігі', 'Кейсы на английском: равенство и понятия римского права', 'English cases: equality and Roman law concepts', 'Ағылшын тіліндегі кейстер: теңдік және рим құқығы ұғымдары', 'Ещё 12 кейсов на английском: товары и услуги', '12 more cases in English: products and services', 'Ағылшын тіліндегі кейстер: тауар және қызмет', 'Ещё 12 учебных кейсов на английском', '12 more practice cases in English', 'Ағылшын тіліндегі тағы 12 оқу кейсі', 'Ещё 14 кейсов на английском', '14 more cases in English', 'Ағылшын тіліндегі 14 жаңа кейс', 'Избранные кейсы', 'Продолжить обучение', 'О проекте', 'Обновления', 'Saved cases', 'Continue learning', 'About the project', 'Кейс о коде 1414', 'The 1414 code case', '1414 кодына қатысты кейс', 'Обновление сохранённых кейсов', 'Refresh for saved case copies', 'Бұрын сақталған кейстерді жаңарту']) assert.ok(js.includes(feature));
  assert.match(js, /Заңнама өзгерістері туралы хабарлама емес/);
  assert.match(js, /не публикует новости об изменениях законодательства/);
  assert.match(js, /does not report legal changes/);
  assert.match(js, /createElement\('li'\)/);
  assert.match(js, /summary\.textContent = description/);
  assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|innerHTML|supabase|iin|service_role/i);
});

test('updates route participates in search, breadcrumbs and the offline shell', () => {
  const search = read('site-search.js');
  const breadcrumbs = read('breadcrumbs-v2.js');
  const sw = read('sw.js');
  const js = read('updates.js');
  assert.match(search, /paths: \['updates\.html'\]/);
  assert.match(breadcrumbs, /'updates\.html': 'updates'/);
  for (const label of ['Жаңартулар', 'Обновления', 'Updates']) assert.ok(breadcrumbs.includes(label));
  assert.match(sw, /legal-case-learning-shell-v178/);
  assert.ok(sw.includes('./updates.html'));
  assert.ok(sw.includes('./updates.css?v=updates-1'));
  assert.ok(sw.includes('./updates.js?v=updates-16'));
  for (const entry of ['Уведомление о новой версии сайта', 'Сайт жаңартулары туралы хабарлама', 'Notice about a new site release']) assert.ok(js.includes(entry));
});
