const CACHE = 'legal-public-alpha25';
const scopeURL = new URL(self.registration.scope);
const basePath = scopeURL.pathname.endsWith('/') ? scopeURL.pathname : `${scopeURL.pathname}/`;
const offlineURL = new URL('offline.html', scopeURL);
const manifestURL = new URL('precache-manifest.json', scopeURL);
const publicFiles = ['offline.html', 'icon.svg'];

async function precachePublicSite() {
  const response = await fetch(manifestURL, {cache: 'no-store'});
  if (!response.ok) throw new Error('Public offline asset list is unavailable');
  const files = await response.json();
  if (!Array.isArray(files) || files.some(file => typeof file !== 'string' || file.startsWith('/') || file.includes('..'))) {
    throw new Error('Public offline asset list is invalid');
  }

  const urls = [...new Set([...files, ...publicFiles].map(file => new URL(file, scopeURL).href))];
  const cache = await caches.open(CACHE);
  for (let index = 0; index < urls.length; index += 24) {
    await cache.addAll(urls.slice(index, index + 24));
  }
}

function pageCacheURL(url) {
  const pageURL = new URL(url.href);
  pageURL.search = '';
  pageURL.hash = '';
  if (pageURL.pathname.endsWith('/')) pageURL.pathname += 'index.html';
  return pageURL.href;
}

function routeDataURL(url) {
  const dataURL = new URL(url.href);
  dataURL.search = '';
  return dataURL.href;
}

self.addEventListener('install', event => event.waitUntil(precachePublicSite()));

self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('legal-public-') && key !== CACHE).map(key => caches.delete(key)),
  )),
));

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (!['GET', 'HEAD'].includes(request.method) || url.origin !== self.location.origin || !url.pathname.startsWith(basePath) || request.headers.has('authorization')) return;
  if (url.pathname.startsWith(new URL('legacy/', scopeURL).pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const key = pageCacheURL(url);
      const cachedPage = await cache.match(key);
      try {
        const response = await fetch(request);
        if (response.ok) cache.put(key, response.clone()).catch(() => {});
        return response;
      } catch {
        return cachedPage || await cache.match(offlineURL.href);
      }
    })());
    return;
  }

  if (request.method === 'HEAD') {
    event.respondWith(caches.open(CACHE).then(async cache => {
      const cachedPage = await cache.match(pageCacheURL(url));
      return cachedPage
        ? new Response(null, {status: cachedPage.status, statusText: cachedPage.statusText, headers: cachedPage.headers})
        : fetch(request);
    }));
    return;
  }

  if (request.destination === '' && url.pathname.endsWith('.txt')) {
    event.respondWith(caches.open(CACHE).then(async cache => {
      const key = routeDataURL(url);
      const cached = await cache.match(key);
      if (cached) return cached;
      // Some export versions publish the dynamic segment as nested directories.
      const nested = key.replace('/__next.cases.$d$caseId.__PAGE__.txt', '/__next.cases/$d$caseId/__PAGE__.txt');
      if (nested !== key) {
        const fallback = await cache.match(nested);
        if (fallback) return fallback;
      }
      const response = await fetch(request);
      if (response.ok) cache.put(key, response.clone()).catch(() => {});
      return response;
    }));
    return;
  }

  if (['script', 'style', 'image', 'font', 'manifest', 'worker'].includes(request.destination)) {
    event.respondWith(caches.open(CACHE).then(async cache => await cache.match(request) || fetch(request)));
  }
});
