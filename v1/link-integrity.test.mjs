import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, relative, isAbsolute, sep } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const pages = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
  .map((entry) => entry.name);

test('every local HTML resource reference resolves inside the published site', () => {
  const missing = [];
  for (const page of pages) {
    const source = readFileSync(resolve(root, page), 'utf8');
    for (const [, raw] of source.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) {
      if (/^(?:https?:|mailto:|tel:|data:|javascript:|#)/i.test(raw)) continue;
      const path = decodeURIComponent(raw.split(/[?#]/, 1)[0]);
      if (!path) continue;
      // GitHub Pages serves this standalone error document at the repository mount.
      const deploymentPath = path.startsWith('/legal-case/') ? path.slice('/legal-case/'.length) : path;
      const target = resolve(root, page, '..', deploymentPath.replace(/^[/\\]+/, ''));
      const relativeTarget = relative(root, target);
      if (relativeTarget === '..' || relativeTarget.startsWith(`..${sep}`) || isAbsolute(relativeTarget)) {
        missing.push(`${page} -> ${raw} (outside the site root)`);
      } else if (!existsSync(target)) {
        missing.push(`${page} -> ${raw}`);
      }
    }
  }
  assert.deepEqual(missing, [], `Broken local HTML references:\n${missing.join('\n')}`);
});
