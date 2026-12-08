import assert from 'node:assert/strict';
import {copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const MARKER = 'LEGAL_CASE_GENERATED_PREVIEW_V1';

export function publishPreview({sourceRoot, repositoryRoot, revision = 'unknown'}) {
  const source = path.resolve(sourceRoot);
  const root = path.resolve(repositoryRoot);
  const destination = path.resolve(root, 'candidate');
  const rootPrefix = `${root}${path.sep}`;
  assert.ok(destination.startsWith(rootPrefix) && path.dirname(destination) === root, 'Preview output must be exactly one generated directory inside the repository root.');
  assert.ok(lstatSync(source).isDirectory(), 'Preview source must be a generated static export directory.');

  if (existsSync(destination)) {
    assert.ok(!lstatSync(destination).isSymbolicLink(), 'Preview output cannot be a symbolic link.');
    const markerPath = path.join(destination, '.legal-case-preview-managed');
    assert.ok(existsSync(markerPath) && readFileSync(markerPath, 'utf8') === MARKER, 'Refusing to replace an unmarked candidate directory.');
    rmSync(destination, {recursive: true, force: true});
  }

  mkdirSync(destination, {recursive: true});
  let copied = 0;
  function copyTree(current, relative = '') {
    for (const entry of readdirSync(current, {withFileTypes: true})) {
      const from = path.join(current, entry.name);
      const nextRelative = relative ? path.join(relative, entry.name) : entry.name;
      const to = path.join(destination, nextRelative);
      if (entry.isSymbolicLink()) throw new Error(`Static preview contains an unsupported symbolic link: ${nextRelative}`);
      if (entry.isDirectory()) {
        mkdirSync(to, {recursive: true});
        copyTree(from, nextRelative);
      } else if (entry.isFile()) {
        mkdirSync(path.dirname(to), {recursive: true});
        copyFileSync(from, to);
        copied++;
      }
    }
  }
  copyTree(source);
  writeFileSync(path.join(destination, '.legal-case-preview-managed'), MARKER);
  writeFileSync(path.join(destination, 'preview-build.json'), JSON.stringify({revision, basePath: '/legal-case/candidate'}));
  return {destination, copied, revision};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
  const projectRoot = path.resolve(scriptDirectory, '..');
  const repositoryRoot = path.resolve(projectRoot, '..');
  const sourceRoot = path.join(projectRoot, 'out');
  const revision = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], {cwd: repositoryRoot, encoding: 'utf8'}).trim();
  const result = publishPreview({sourceRoot, repositoryRoot, revision});
  console.log(`Copied ${result.copied} verified static files to /candidate/ from ${revision}.`);
}
