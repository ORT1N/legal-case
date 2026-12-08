import {copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const STATIC_EXTENSIONS = new Set([
  '.html', '.js', '.mjs', '.css', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico',
  '.webmanifest', '.json', '.woff', '.woff2', '.ttf', '.otf',
]);
const EXCLUDED_DIRECTORIES = new Set([
  '.git', '.github', 'node_modules', 'v1', 'v1-next', 'docs', 'supabase', 'ortaq2026',
  '.next', 'out', 'dist', 'coverage', 'test', 'tests', '__tests__',
]);

function stripLegacyPwaRegistration(html) {
  return html
    .replace(/<link\b[^>]*\brel=["']?manifest["']?[^>]*>/gi, '')
    .replace(/<script\b[^>]*\bsrc=["'][^"']*\bpwa\.js(?:[?#][^"']*)?["'][^>]*>\s*<\/script\s*>/gi, '');
}

export function copyLegacySite({sourceRoot, outputRoot}) {
  const source = path.resolve(sourceRoot);
  const output = path.resolve(outputRoot);
  const destination = path.join(output, 'legacy');
  const relative = path.relative(output, destination);
  if (!source || !output || relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error('Legacy compatibility bundle must stay inside the generated export directory.');
  }
  if (!statSync(source).isDirectory() || !statSync(output).isDirectory()) {
    throw new Error('Legacy copy source and static export directory must already exist.');
  }

  rmSync(destination, {recursive: true, force: true});
  mkdirSync(destination, {recursive: true});
  let copied = 0;

  function copyTree(current, subpath = '') {
    for (const entry of readdirSync(current, {withFileTypes: true})) {
      if (entry.isDirectory() && EXCLUDED_DIRECTORIES.has(entry.name)) continue;
      const sourcePath = path.join(current, entry.name);
      const relativePath = subpath ? path.join(subpath, entry.name) : entry.name;
      if (entry.isDirectory()) {
        copyTree(sourcePath, relativePath);
        continue;
      }
      if (!entry.isFile() || !STATIC_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) continue;
      const targetPath = path.join(destination, relativePath);
      mkdirSync(path.dirname(targetPath), {recursive: true});
      if (path.extname(entry.name).toLowerCase() === '.html') {
        const html = stripLegacyPwaRegistration(readFileSync(sourcePath, 'utf8'));
        writeFileSync(targetPath, html);
      } else {
        copyFileSync(sourcePath, targetPath);
      }
      copied++;
    }
  }

  copyTree(source);
  for (const required of [
    'admin.html', 'admin.js', 'admin.css', 'cloud-config.js',
    'admin-role-core.mjs', 'vendor/supabase-js-2.120.0.js',
  ]) {
    if (!statSync(path.join(destination, required), {throwIfNoEntry: false})?.isFile()) {
      throw new Error(`Legacy compatibility bundle is missing ${required}.`);
    }
  }
  return {destination, copied};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
  const repositoryRoot = path.resolve(scriptDirectory, '../..');
  const outputRoot = path.resolve(scriptDirectory, '../out');
  const result = copyLegacySite({sourceRoot: repositoryRoot, outputRoot});
  console.log(`Copied ${result.copied} legacy static files to ${path.relative(outputRoot, result.destination)} (without its service-worker registration).`);
}
