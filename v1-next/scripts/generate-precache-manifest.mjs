import {readdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';

export function createPrecacheManifest(directory) {
  const root = path.resolve(directory);
  const files = [];

  function collect(current, relative = '') {
    for (const entry of readdirSync(current, {withFileTypes: true})) {
      const filePath = path.join(current, entry.name);
      const fileRelativePath = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        collect(filePath, fileRelativePath);
      } else if (entry.isFile() && fileRelativePath !== 'sw.js' && fileRelativePath !== 'precache-manifest.json'
        && !fileRelativePath.startsWith('legacy/')) {
        files.push(fileRelativePath);
      }
    }
  }

  collect(root);
  return files.sort();
}

export function writePrecacheManifest(directory) {
  const manifest = createPrecacheManifest(directory);
  writeFileSync(path.join(directory, 'precache-manifest.json'), JSON.stringify(manifest));
  return manifest;
}
