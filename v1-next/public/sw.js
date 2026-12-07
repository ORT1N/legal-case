const CACHE = 'legal-public-alpha16';
const PUBLIC_ASSETS = ['/offline.html', '/icon.svg'];
const PUBLIC_PAGES = [
  '/',
  '/academy',
  '/cases',
  '/legal',
  '/study',
  '/study/dictionary',
  '/learning',
  '/simulator',
  '/exam',
];
const MAX_CACHED_CASES = 40;
const MAX_CACHED_ASSETS = 100;

function isPrivatePath(path) {
  return ['/account', '/profile', '/admin', '/admin-demo', '/api', '/rewards']
    .some(prefix => path === prefix || path.startsWith(prefix + '/'));
}

function isPublicPage(path) {
  return PUBLIC_PAGES.includes(path) || /^\/cases\/[A-Za-z0-9_-]{1,80}$/.test(path);
}

async function putPublicResponse(cache, key, response) {
  if (!response?.ok || response.type === 'opaque') return;
  await cache.put(key, response.clone());
  const path = typeof key === 'string' ? key : new URL(key.url).pathname;
  if (isPublicPage(path)) await cachePageAssets(cache, response);
  const keys = await cache.keys();
  const casePages = keys.filter(request => {
    const path = new URL(request.url).pathname;
    return !PUBLIC_PAGES.includes(path) && /^\/cases\/[A-Za-z0-9_-]{1,80}$/.test(path);
  });
  while (casePages.length > MAX_CACHED_CASES) {
    await cache.delete(casePages.shift());
  }
  const assets = (await cache.keys()).filter(request => new URL(request.url).pathname.startsWith('/_next/static/'));
  while (assets.length > MAX_CACHED_ASSETS) await cache.delete(assets.shift());
}

async function cachePageAssets(cache, response) {
  const html = await response.clone().text().catch(() => '');
  const paths = new Set([...html.matchAll(/(?:src|href)=["'](\/_next\/static\/[^"']+)["']/gi)]
    .map(match => match[1]));
  await Promise.allSettled([...paths].map(async path => {
    const asset = await fetch(path, {credentials: 'omit'});
    if (asset.ok && asset.type !== 'opaque') await cache.put(path, asset);
  }));
}

async function precachePublicContent() {
  const cache = await caches.open(CACHE);
  const paths = [...PUBLIC_ASSETS, ...PUBLIC_PAGES];
  await Promise.allSettled(paths.map(async path => {
    const response = await fetch(path, {cache: 'reload', credentials: 'omit'});
    await putPublicResponse(cache, path, response);
  }));
}

self.addEventListener('install', event => {
  event.waitUntil(precachePublicContent().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('legal-public-') && key !== CACHE).map(key => caches.delete(key)),
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || request.headers.has('authorization')) return;

  if (isPrivatePath(url.pathname)) {
    if (request.mode === 'navigate') {
      event.respondWith(fetch(request).catch(async () => {
        const cache = await caches.open(CACHE);
        return await cache.match('/offline.html') || Response.error();
      }));
    }
    return;
  }

  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque') await cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (isPublicPage(url.pathname) && !url.search) {
          const cache = await caches.open(CACHE);
          await putPublicResponse(cache, url.pathname, response);
        }
        return response;
      } catch {
        const cache = await caches.open(CACHE);
        const savedPage = isPublicPage(url.pathname) && !url.search
          ? await cache.match(url.pathname)
          : null;
        return savedPage || await cache.match('/offline.html') || Response.error();
      }
    })());
  }
});
