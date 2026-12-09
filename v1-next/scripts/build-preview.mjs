import {execFileSync, spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const previewBasePath = '/legal-case/candidate';
const repositoryRoot = path.resolve(projectRoot, '..');
const revision = process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], {cwd: repositoryRoot, encoding: 'utf8'}).trim();
const environment = {...process.env, NEXT_PUBLIC_SITE_BASE_PATH: previewBasePath, NEXT_PUBLIC_BUILD_REVISION: revision};

for (const args of [
  ['scripts/generate-case-catalog.mjs'],
  ['node_modules/next/dist/bin/next', 'build'],
  ['scripts/copy-legacy-site.mjs'],
  ['scripts/verify-static-export.mjs'],
  ['scripts/publish-preview.mjs'],
]) {
  const result = spawnSync(process.execPath, args, {cwd: projectRoot, env: environment, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
