const REQUIRED_PUBLIC_ROUTES = Object.freeze(['index.html', 'en.html', 'cases.html', 'academy-preview.html', 'project.html', 'legal-code.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html']);
const PRIVATE_ROUTES = Object.freeze(['admin.html', 'cloud-auth.html']);

function shellEntries(worker) {
  const source = worker.match(/const SHELL\s*=\s*\[([\s\S]*?)\];/)?.[1] || '';
  return [...source.matchAll(/'([^']+)'/g)].map(match => match[1]);
}

export function summarizeResources({ worker = '', manifest = '', origin = 'https://example.test/' } = {}) {
  const entries = shellEntries(worker);
  const urls = entries.map(path => {
    try { return new URL(path, origin); } catch { return null; }
  });
  const sameOrigin = entries.length > 0 && urls.every(url => url && url.origin === new URL(origin).origin && !url.pathname.split('/').includes('..'));
  const shellPaths = new Set(urls.filter(Boolean).map(url => url.pathname.split('/').pop()));
  const missingRoutes = REQUIRED_PUBLIC_ROUTES.filter(route => !shellPaths.has(route));
  const privateRoutesCached = PRIVATE_ROUTES.filter(route => shellPaths.has(route));
  let manifestData = null;
  try { manifestData = JSON.parse(manifest); } catch {}
  const manifestReady = Boolean(manifestData
    && typeof manifestData.name === 'string' && manifestData.name.trim()
    && typeof manifestData.short_name === 'string' && manifestData.short_name.trim()
    && manifestData.start_url === './index.html'
    && manifestData.scope === './'
    && ['standalone', 'minimal-ui', 'fullscreen', 'browser'].includes(manifestData.display)
    && Array.isArray(manifestData.icons) && manifestData.icons.some(icon => typeof icon.src === 'string' && icon.src.startsWith('./')));
  const networkOnly = /const NETWORK_ONLY\s*=\s*\/\(\?:\^\|\\\/\)\(\?:admin\|cloud-auth\|support\)/i.test(worker);
  const noPrivateCache = privateRoutesCached.length === 0
    && !/service_role|secret_key|localStorage|sessionStorage|indexedDB|v1_case_progress|auth\.getSession\(/i.test(worker);
  const publicOffline = REQUIRED_PUBLIC_ROUTES.length - missingRoutes.length;
  const checks = [
    { id:'shell', passed:entries.length > 0 && sameOrigin, value:`${entries.length} assets` },
    { id:'publicRoutes', passed:missingRoutes.length === 0, value:`${publicOffline}/${REQUIRED_PUBLIC_ROUTES.length}` },
    { id:'privateRoutes', passed:privateRoutesCached.length === 0 && networkOnly, value:privateRoutesCached.length ? 'cached' : 'excluded' },
    { id:'manifest', passed:manifestReady, value:manifestReady ? 'ready' : 'incomplete' },
    { id:'noUserData', passed:noPrivateCache, value:noPrivateCache ? 'not found' : 'review' }
  ];
  return { assetCount:entries.length, sameOrigin, missingRoutes, privateRoutesCached, manifestReady, networkOnly, noPrivateCache, checks, passedCount:checks.filter(check=>check.passed).length, totalCount:checks.length, ready:checks.every(check=>check.passed) };
}
