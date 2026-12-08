import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://static-export.invalid';
const DEFAULT_SITE_BASE_PATH = '/legal-case';

function collectFiles(directory) {
  const files = [];
  const visit = current => {
    for (const entry of readdirSync(current, {withFileTypes: true})) {
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) visit(absolute);
      else files.push({absolute, relative: path.relative(directory, absolute).split(path.sep).join('/')});
    }
  };
  visit(directory);
  return files;
}

function pageUrl(relative, siteBasePath) {
  const normalized = relative.replace(/\\/g, '/');
  const route = normalized === 'index.html'
    ? `${siteBasePath}/`
    : normalized.endsWith('/index.html')
      ? `${siteBasePath}/${normalized.slice(0, -'index.html'.length)}`
      : `${siteBasePath}/${normalized}`;
  return new URL(route, SITE_ORIGIN);
}

function localReference(value, baseUrl, source, failures, siteBasePath) {
  const raw = value.trim();
  if (!raw || /^(?:#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) return null;
  let target;
  try {
    target = new URL(raw, baseUrl);
  } catch {
    failures.push({source, reference: raw, reason: 'invalid URL'});
    return null;
  }
  if (target.origin !== SITE_ORIGIN) return null;
  if (target.pathname !== siteBasePath && !target.pathname.startsWith(`${siteBasePath}/`)) {
    failures.push({source, reference: raw, reason: `missing ${siteBasePath} base path`});
    return null;
  }
  let relative;
  try {
    relative = decodeURIComponent(target.pathname.slice(siteBasePath.length).replace(/^\//, ''));
  } catch {
    failures.push({source, reference: raw, reason: 'invalid path encoding'});
    return null;
  }
  relative = path.posix.normalize(relative);
  if (relative === '.' || relative === '') relative = 'index.html';
  else if (relative.endsWith('/')) relative += 'index.html';
  else if (!path.posix.extname(relative)) {
    const candidates = [`${relative}/index.html`, `${relative}.html`, relative];
    return {source, reference: raw, candidates};
  }
  return {source, reference: raw, candidates: [relative]};
}

function markupReferences(source, text) {
  const refs = [];
  const attribute = /(?:^|\s)(?:href|src|poster|action)\s*=\s*(["'])(.*?)\1/gi;
  for (const match of text.matchAll(attribute)) refs.push(match[2]);
  const srcset = /(?:^|\s)srcset\s*=\s*(["'])(.*?)\1/gi;
  for (const match of text.matchAll(srcset)) {
    for (const item of match[2].split(',')) refs.push(item.trim().split(/\s+/)[0]);
  }
  return refs;
}

function cssReferences(text) {
  const refs = [];
  for (const match of text.matchAll(/url\(\s*(?:["']([^"']+)["']|([^)'"\s]+))\s*\)/gi)) refs.push(match[1] || match[2]);
  for (const match of text.matchAll(/@import\s+(?:url\()?\s*["']([^"']+)["']/gi)) refs.push(match[1]);
  return refs;
}

export function verifyStaticReferences(directory, {basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH || DEFAULT_SITE_BASE_PATH} = {}) {
  const siteBasePath = typeof basePath === 'string' ? basePath.replace(/\/+$/, '') : '';
  if (!/^\/legal-case(?:\/[a-z0-9-]+)*$/.test(siteBasePath)) throw new Error('Static export base path must stay under /legal-case.');
  const files = collectFiles(directory);
  const exactFiles = new Set(files.map(file => file.relative));
  const lowerFiles = new Map(files.map(file => [file.relative.toLowerCase(), file.relative]));
  const pages = files.filter(file => file.relative.endsWith('.html'));
  const failures = [];
  let referencesChecked = 0;

  for (const file of files) {
    const extension = path.posix.extname(file.relative).toLowerCase();
    if (extension !== '.html' && extension !== '.css') continue;
    const sourceText = readFileSync(file.absolute, 'utf8');
    const baseUrl = extension === '.html' ? pageUrl(file.relative, siteBasePath) : new URL(`${siteBasePath}/${file.relative}`, SITE_ORIGIN);
    const refs = extension === '.html' ? markupReferences(file.relative, sourceText) : cssReferences(sourceText);
    for (const ref of refs) {
      const resolved = localReference(ref, baseUrl, file.relative, failures, siteBasePath);
      if (!resolved) continue;
      referencesChecked += 1;
      const found = resolved.candidates.find(candidate => exactFiles.has(candidate));
      if (found) continue;
      const caseMatch = resolved.candidates.map(candidate => lowerFiles.get(candidate.toLowerCase())).find(Boolean);
      failures.push({
        source: resolved.source,
        reference: resolved.reference,
        reason: caseMatch ? `case mismatch; exported file is ${caseMatch}` : 'target is missing from the static export'
      });
    }
  }

  return {pagesChecked: pages.length, filesChecked: files.length, referencesChecked, failures};
}
