const RECENT_PAGE_ALIASES = Object.freeze({
  'en.html': 'index.html',
  'legal-ai-ru.html': 'legal-ai-kk.html',
  'legal-ai-en.html': 'legal-ai-kk.html',
});

export function canonicalRecentPath(path) {
  return typeof path === 'string' ? RECENT_PAGE_ALIASES[path] ?? path : '';
}

export function normalizeRecentPaths(paths, knownPaths, limit = 5) {
  if (!Array.isArray(paths) || !knownPaths || !Number.isInteger(limit) || limit < 1) return [];
  const seen = new Set();
  const result = [];
  for (const path of paths) {
    if (typeof path !== 'string' || !knownPaths.has(path)) continue;
    const canonical = canonicalRecentPath(path);
    if (!knownPaths.has(canonical) || seen.has(canonical)) continue;
    seen.add(canonical);
    result.push(canonical);
    if (result.length === limit) break;
  }
  return result;
}
