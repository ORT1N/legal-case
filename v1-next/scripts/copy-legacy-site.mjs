import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const STATIC_EXTENSIONS = new Set([
  '.html', '.js', '.mjs', '.css', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico',
  '.webmanifest', '.json', '.woff', '.woff2', '.ttf', '.otf',
]);
const EXCLUDED_DIRECTORIES = new Set([
  '.git', '.github', 'node_modules', 'v1', 'v1-next', 'candidate', 'docs', 'supabase', 'ortaq2026',
  '.next', 'out', 'dist', 'coverage', 'test', 'tests', '__tests__',
]);

function stripLegacyPwaRegistration(html) {
  let result = html
    .replace(/<link\b[^>]*\brel=["']?manifest["']?[^>]*>/gi, '')
    .replace(/<script\b[^>]*\bsrc=["'][^"']*\bpwa\.js(?:[?#][^"']*)?["'][^>]*>\s*<\/script\s*>/gi, '');
  if (!/<meta\b[^>]*\bname=["']robots["']/i.test(result)) result = result.replace(/<head\b[^>]*>/i, match => `${match}<meta name="robots" content="noindex, nofollow">`);
  return result;
}

function scopeLegacyHtml(html, siteBasePath) {
  return html.replace(/(["'(])\/legal-case(?=\/|[?#"'])/g, `$1${siteBasePath}`);
}

export function normalizeSiteBasePath(value = '/legal-case') {
  const basePath = typeof value === 'string' ? value.replace(/\/+$/, '') : '';
  if (!/^\/legal-case(?:\/[a-z0-9-]+)*$/.test(basePath)) {
    throw new Error('Site base path must stay under the GitHub Pages /legal-case path.');
  }
  return basePath;
}

function rewriteManifest(outputRoot, siteBasePath) {
  const manifestPath = path.join(outputRoot, 'manifest.webmanifest');
  if (!existsSync(manifestPath)) throw new Error('Static export is missing manifest.webmanifest.');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  manifest.id = `${siteBasePath}/`;
  manifest.start_url = `${siteBasePath}/`;
  manifest.scope = `${siteBasePath}/`;
  manifest.icons = Array.isArray(manifest.icons) ? manifest.icons.map(icon => ({
    ...icon,
    src: `${siteBasePath}/${path.posix.basename(String(icon.src || 'icon.svg'))}`,
  })) : [];
  writeFileSync(manifestPath, JSON.stringify(manifest));
}

export function normalizeLegacyCloudConfig(value) {
  if (!value || typeof value.projectUrl !== 'string' || typeof value.publishableKey !== 'string') return null;
  try {
    const project = new URL(value.projectUrl);
    const publishableKey = value.publishableKey.trim();
    if (project.protocol !== 'https:' || project.username || project.password || project.search || project.hash
      || !['', '/'].includes(project.pathname) || !/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(publishableKey)) return null;
    return {
      projectUrl: project.origin,
      publishableKey,
      storageKey: 'legal-case-cloud-candidate-v1',
    };
  } catch {
    return null;
  }
}

export function candidateCloudConfigFromEnvironment(envText = '', environment = process.env) {
  const local = Object.create(null);
  for (const line of String(envText).split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match) continue;
    let value = match[2];
    const quoted = value.match(/^(["'])(.*?)\1(?:\s+#.*)?$/);
    if (quoted) value = quoted[2];
    else value = value.replace(/\s+#.*$/, '').trim();
    local[match[1]] = value;
  }
  return normalizeLegacyCloudConfig({
    projectUrl: environment.NEXT_PUBLIC_SUPABASE_URL || local.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: environment.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || local.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
}

function legacyCloudConfigScript(config) {
  if (!config) return 'window.LEGAL_CASE_CLOUD_CONFIG = null;';
  return `window.LEGAL_CASE_CLOUD_CONFIG = Object.freeze(${JSON.stringify(config)});`;
}

export function copyLegacySite({sourceRoot, outputRoot, cloudConfig = null, siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH || '/legal-case'}) {
  const source = path.resolve(sourceRoot);
  const output = path.resolve(outputRoot);
  const normalizedBasePath = normalizeSiteBasePath(siteBasePath);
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
      if (relativePath === 'cloud-config.js') {
        writeFileSync(targetPath, legacyCloudConfigScript(normalizeLegacyCloudConfig(cloudConfig)));
      } else if (path.extname(entry.name).toLowerCase() === '.html') {
        const html = scopeLegacyHtml(stripLegacyPwaRegistration(readFileSync(sourcePath, 'utf8')), normalizedBasePath);
        writeFileSync(targetPath, html);
      } else {
        copyFileSync(sourcePath, targetPath);
      }
      copied++;
    }
  }

  copyTree(source);
  rewriteManifest(output, normalizedBasePath);
  for (const required of [
    'admin.html', 'admin.js', 'admin.css', 'cloud-config.js',
    'admin-role-core.mjs', 'vendor/supabase-js-2.120.0.js',
  ]) {
    if (!statSync(path.join(destination, required), {throwIfNoEntry: false})?.isFile()) {
      throw new Error(`Legacy compatibility bundle is missing ${required}.`);
    }
  }
  return {destination, copied, siteBasePath: normalizedBasePath};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
  const repositoryRoot = path.resolve(scriptDirectory, '../..');
  const outputRoot = path.resolve(scriptDirectory, '../out');
  const localEnvPath = path.resolve(scriptDirectory, '../.env.local');
  const localEnvText = existsSync(localEnvPath) ? readFileSync(localEnvPath, 'utf8') : '';
  const cloudConfig = candidateCloudConfigFromEnvironment(localEnvText);
  const siteBasePath = normalizeSiteBasePath(process.env.NEXT_PUBLIC_SITE_BASE_PATH || '/legal-case');
  const result = copyLegacySite({sourceRoot: repositoryRoot, outputRoot, cloudConfig, siteBasePath});
  console.log(`Copied ${result.copied} legacy static files to ${path.relative(outputRoot, result.destination)} (without its service-worker registration).`);
  console.log(cloudConfig ? 'Legacy admin Auth uses the candidate Supabase project with an isolated session key.' : 'Legacy admin Auth is disabled because candidate Supabase public configuration is missing or invalid.');
  console.log(`Static routes use ${result.siteBasePath}.`);
}
