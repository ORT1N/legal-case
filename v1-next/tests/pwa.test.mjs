import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const workerSource = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const origin = 'https://legal-case.test';

function workerHarness(initialFetch = async path => Response.json({path})) {
  const handlers = new Map();
  const stores = new Map();
  let networkFetch = initialFetch;
  let skipWaiting = 0;
  let claimed = 0;
  const keyFor = input => {
    const url = typeof input === 'string' ? new URL(input, origin) : new URL(input.url);
    return url.pathname + url.search;
  };
  const caches = {
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const store = stores.get(name);
      return {
        async put(key, response) { store.set(keyFor(key), response.clone()); },
        async match(key) { return store.get(keyFor(key))?.clone(); },
        async delete(key) { return store.delete(keyFor(key)); },
        async keys() { return [...store.keys()].map(key => new Request(new URL(key, origin))); },
      };
    },
    async keys() { return [...stores.keys()]; },
    async delete(name) { return stores.delete(name); },
    async match(key) {
      for (const store of stores.values()) {
        const response = store.get(keyFor(key));
        if (response) return response.clone();
      }
      return undefined;
    },
  };
  const self = {
    location: {origin},
    clients: {async claim() { claimed++; }},
    async skipWaiting() { skipWaiting++; },
    addEventListener(name, handler) { handlers.set(name, handler); },
  };
  runInNewContext(workerSource, {self, caches, URL, Request, Response, Promise,
    fetch: (...args) => networkFetch(...args)});
  const eventFor = request => {
    let responsePromise;
    return {
      request,
      respondWith(value) { responsePromise = Promise.resolve(value); },
      waitUntil(value) { responsePromise = Promise.resolve(value); },
      async response() { return responsePromise ? responsePromise : undefined; },
    };
  };
  return {
    handlers,
    stores,
    eventFor,
    setFetch(value) { networkFetch = value; },
    get skipWaiting() { return skipWaiting; },
    get claimed() { return claimed; },
  };
}

test('install precaches public pages and the multilingual offline shell even when a page fails', async () => {
  const worker = workerHarness(async path => {
    const value = String(path);
    if (value === '/study') throw new Error('offline during install');
    return new Response(value);
  });
  const event = worker.eventFor(null);
  worker.handlers.get('install')(event);
  await event.response();
  const cache = await worker.stores.get('legal-public-alpha16');
  assert.ok(cache.has('/offline.html'));
  assert.ok(cache.has('/icon.svg'));
  assert.ok(cache.has('/'));
  assert.ok(cache.has('/academy'));
  assert.ok(!cache.has('/study'));
  assert.equal(worker.skipWaiting, 1);
});

test('pre-cached public pages include their Next.js JavaScript and stylesheets', async () => {
  const worker = workerHarness(async request => {
    const path = typeof request === 'string' ? request : new URL(request.url).pathname;
    if (path === '/academy') {
      return new Response('<link href="/_next/static/css/site.css" rel="stylesheet"><script src="/_next/static/chunks/app.js"></script>');
    }
    return new Response('asset:' + path);
  });
  const install = worker.eventFor(null);
  worker.handlers.get('install')(install);
  await install.response();
  const cache = worker.stores.get('legal-public-alpha16');
  assert.ok(cache.has('/_next/static/css/site.css'));
  assert.ok(cache.has('/_next/static/chunks/app.js'));
});

test('public case pages are cached after a successful visit and served offline later', async () => {
  const worker = workerHarness(async () => new Response('case page', {status: 200}));
  const install = worker.eventFor(null);
  worker.handlers.get('install')(install);
  await install.response();

  const request = {url: origin + '/cases/lc-17', method: 'GET', mode: 'navigate', headers: new Headers()};
  const online = worker.eventFor(request);
  worker.handlers.get('fetch')(online);
  assert.equal(await (await online.response()).text(), 'case page');

  worker.setFetch(async () => { throw new Error('offline'); });
  const offline = worker.eventFor(request);
  worker.handlers.get('fetch')(offline);
  assert.equal(await (await offline.response()).text(), 'case page');
});

test('case cache is bounded without evicting the core learning pages', async () => {
  const worker = workerHarness(async request => new Response(String(request)));
  const install = worker.eventFor(null);
  worker.handlers.get('install')(install);
  await install.response();

  for (let index = 1; index <= 41; index++) {
    const request = {url: `${origin}/cases/lc-${index}`, method: 'GET', mode: 'navigate', headers: new Headers()};
    const visit = worker.eventFor(request);
    worker.handlers.get('fetch')(visit);
    await visit.response();
  }

  const cache = worker.stores.get('legal-public-alpha16');
  const casePaths = [...cache.keys()].filter(path => /^\/cases\/[A-Za-z0-9_-]{1,80}$/.test(path));
  assert.equal(casePaths.length, 40);
  assert.ok(!cache.has('/cases/lc-1'));
  assert.ok(cache.has('/cases/lc-41'));
  for (const path of ['/', '/academy', '/cases', '/legal', '/study', '/study/dictionary', '/learning', '/simulator', '/exam']) {
    assert.ok(cache.has(path), `${path} should remain cached`);
  }
});

test('static asset cache is capped at one hundred files', async () => {
  const worker = workerHarness(async request => {
    const path = typeof request === 'string' ? request : new URL(request.url).pathname;
    if (path === '/academy') {
      const assets = Array.from({length: 101}, (_, index) => `<script src="/_next/static/chunks/${index}.js"></script>`).join('');
      return new Response(assets);
    }
    return new Response('asset');
  });
  const install = worker.eventFor(null);
  worker.handlers.get('install')(install);
  await install.response();

  const assets = [...worker.stores.get('legal-public-alpha16').keys()]
    .filter(path => path.startsWith('/_next/static/'));
  assert.equal(assets.length, 100);
});

test('private account and admin pages are never cached and offline requests use only the generic shell', async () => {
  const worker = workerHarness(async request => {
    const path = typeof request === 'string' ? request : new URL(request.url).pathname;
    return new Response(path === '/offline.html' ? 'Offline fallback' : path);
  });
  const install = worker.eventFor(null);
  worker.handlers.get('install')(install);
  await install.response();

  const privatePaths = ['/account', '/profile', '/admin', '/admin-demo', '/api/progress', '/rewards'];
  for (const path of privatePaths) {
    const request = {url: origin + path, method: 'GET', mode: path.startsWith('/api/') ? 'cors' : 'navigate', headers: new Headers()};
    const event = worker.eventFor(request);
    worker.handlers.get('fetch')(event);
    if (path !== '/api/progress') assert.equal(await (await event.response()).text(), path);
    assert.ok(!worker.stores.get('legal-public-alpha16').has(path));
  }

  worker.setFetch(async () => { throw new Error('offline'); });
  const privateRequest = {url: origin + '/account', method: 'GET', mode: 'navigate', headers: new Headers()};
  const offline = worker.eventFor(privateRequest);
  worker.handlers.get('fetch')(offline);
  assert.match(await (await offline.response()).text(), /Offline/);
});

test('authorized, API, query-string, and cross-origin requests are not placed in page cache', async () => {
  const worker = workerHarness(async () => new Response('network', {status: 200}));
  const install = worker.eventFor(null);
  worker.handlers.get('install')(install);
  await install.response();
  const cases = [
    {url: origin + '/cases?bookmark=1', method: 'GET', mode: 'navigate', headers: new Headers()},
    {url: origin + '/api/progress', method: 'GET', mode: 'cors', headers: new Headers()},
    {url: origin + '/cases', method: 'GET', mode: 'navigate', headers: new Headers({Authorization: 'Bearer test'})},
    {url: 'https://other.test/cases', method: 'GET', mode: 'navigate', headers: new Headers()},
  ];
  for (const request of cases) {
    const event = worker.eventFor(request);
    worker.handlers.get('fetch')(event);
    if (event.response()) await event.response();
  }
  const cache = worker.stores.get('legal-public-alpha16');
  assert.ok(!cache.has('/cases?bookmark=1'));
  assert.ok(!cache.has('/api/progress'));
});

test('activation removes only prior LEGAL CASE public caches', async () => {
  const worker = workerHarness();
  worker.stores.set('legal-public-alpha15', new Map());
  worker.stores.set('other-app-cache', new Map());
  const event = worker.eventFor(null);
  worker.handlers.get('activate')(event);
  await event.response();
  assert.equal(worker.stores.has('legal-public-alpha15'), false);
  assert.equal(worker.stores.has('other-app-cache'), true);
  assert.equal(worker.claimed, 1);
});
