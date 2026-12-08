import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const legalAreas = [
  'labor', 'civil', 'consumer', 'digital', 'admin', 'criminal', 'constitutional', 'roman',
  'family', 'land', 'environment', 'tax', 'procedure', 'international', 'ip', 'business'
];

test('all 16 legal areas have dedicated SVG paths in category filters and Academy cards', () => {
  const icons = read('legal-icons.js');
  for (const area of legalAreas) assert.match(icons, new RegExp(`^    ${area}: 'M`, 'm'), `missing ${area} SVG path`);
  for (const file of ['visual.js', 'academy-preview-v1.5.3.mjs']) {
    const source = read(file);
    assert.match(source, /LEGAL_CASE_ICONS\.createIcon/, `${file} must use the shared icon library`);
    assert.doesNotMatch(source, /(?:const paths=|Object\.assign\(paths)/, `${file} must not duplicate icon paths`);
  }
});

test('shared icons provide fixed sizes and accessible decorative or labeled SVGs', async () => {
  const { runInNewContext } = await import('node:vm');
  const elements = [];
  const document = {
    createElementNS(namespace, name) {
      const element = {
        namespaceURI: namespace,
        name,
        attributes: {},
        children: [],
        setAttribute(key, value) { this.attributes[key] = value; },
        append(child) { this.children.push(child); }
      };
      elements.push(element);
      return element;
    }
  };
  const window = {};
  runInNewContext(read('legal-icons.js'), { document, window });
  for (const size of [16, 20, 24, 32]) {
    const icon = window.LEGAL_CASE_ICONS.createIcon('scale', { size });
    assert.equal(icon.attributes.width, String(size));
    assert.equal(icon.attributes.height, String(size));
    assert.equal(icon.attributes['aria-hidden'], 'true');
    assert.equal(icon.attributes.focusable, 'false');
    assert.ok(icon.children[0].attributes.d);
  }
  const decorative = window.LEGAL_CASE_ICONS.createIcon('scale', { size: 18 });
  assert.equal(decorative.attributes.width, '24');
  assert.equal(decorative.attributes['aria-hidden'], 'true');
  const labeled = window.LEGAL_CASE_ICONS.createIcon('user', { size: 32, label: 'Account profile' });
  assert.equal(labeled.attributes.role, 'img');
  assert.equal(labeled.attributes['aria-label'], 'Account profile');
  assert.equal(labeled.children[0].name, 'title');
  assert.ok(window.LEGAL_CASE_ICONS.has('shield'));
  assert.ok(window.LEGAL_CASE_ICONS.has('accessibility'));
  for (const name of ['sun', 'moon']) assert.equal(window.LEGAL_CASE_ICONS.createIcon(name, { size: 20 }).attributes['aria-hidden'], 'true');
  assert.equal(elements.length, 17);
});

test('public consumers load the original offline-ready icon library before using it', () => {
  const pages = [
    'academy-preview.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'goals.html',
    'index.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html',
    'methodology.html', 'project.html', 'team.html', 'updates.html'
  ];
  for (const file of pages) {
    const html = read(file);
    const iconIndex = html.indexOf('legal-icons.js?v=icons-2');
    const consumer = file === 'academy-preview.html' ? 'academy-preview-v1.5.3.mjs?v=v1.5.4' : 'visual.js?v=design-system-14';
    assert.ok(iconIndex >= 0, `${file} must load the icon library`);
    assert.ok(iconIndex < html.indexOf(consumer), `${file} must load icons before its consumer`);
  }
  assert.match(read('sw.js'), /'\.\/legal-icons\.js\?v=icons-2'/);
});

test('Kazakh/Russian and English home learning cards use named legal SVG icons', () => {
  const keys = ['scale', 'academy', 'certificate', 'index'];
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    for (const key of keys) assert.match(html, new RegExp(`data-icon="${key}"`), `${file} is missing ${key}`);
    assert.match(html, /data-home-block="certificates"[^>]*data-icon="certificate"|data-icon="certificate"[^>]*data-home-block="certificates"|data-icon="certificate"/);
  }
  const library = read('legal-icons.js');
  for (const key of keys) assert.match(library, new RegExp(`^    ${key}: 'M`, 'm'));
  assert.match(read('ed-home.css'), /\.ed-module-icon svg/);
});

test('shared icons also power mobile navigation and public appearance controls', () => {
  const mobile = read('mobile-navigation.js');
  const visual = read('visual.js');
  const library = read('legal-icons.js');
  for (const key of ['home', 'all', 'academy', 'scale', 'sun', 'moon', 'settings']) {
    assert.match(library, new RegExp(`^    ${key}: 'M`, 'm'), `missing shared ${key} icon`);
  }
  assert.match(mobile, /LEGAL_CASE_ICONS\.createIcon\(route\.icon/);
  assert.doesNotMatch(mobile, /createElementNS|setAttribute\('d'/, 'mobile navigation must not define duplicate SVG paths');
  assert.match(visual, /LEGAL_CASE_ICONS\.createIcon\(light\?'moon':'sun'/);
  assert.match(visual, /createIcon\('settings'/);
  assert.doesNotMatch(visual, /settingsButton\.innerHTML=.*<svg/);
  for (const page of ['index.html', 'en.html', 'cases.html', 'academy-preview.html']) {
    const html = read(page);
    assert.ok(html.indexOf('legal-icons.js?v=icons-2') < html.indexOf('mobile-navigation.js?v=2'), `${page} must load icons before mobile navigation`);
  }
});
