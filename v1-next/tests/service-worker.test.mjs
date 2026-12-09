import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const workerSource = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const pwaSource = readFileSync(new URL('../app/pwa.tsx', import.meta.url), 'utf8');
const scope = 'https://legal-case.example/legal-case/candidate/';

function createWorkerHarness() {
  const listeners = new Map();
  const cacheData = new Map([
    ['legal-public-alpha25', new Map()],
    ['legal-candidate-public-alpha25', new Map()],
  ]);
  const deletedCaches = [];
  const manifest = ['index.html', 'cases/lc-1/index.html'];
  let networkAvailable = true;
  let skipWaitingCalls = 0;
  let claimCalls = 0;

  const cacheStorage = {
    async open(name) {
      if (!cacheData.has(name)) cacheData.set(name, new Map());
      const values = cacheData.get(name);
      return {
        async addAll(urls) {
          for (const url of urls) values.set(String(url), new Response(`cached:${url}`));
        },
        async match(request) {
          const url = typeof request === 'string' ? request : request.url;
          return values.get(url)?.clone();
        },
        async put(request, response) {
          const url = typeof request === 'string' ? request : request.url;
          values.set(url, response.clone());
        },
      };
    },
    async keys() {
      return [...cacheData.keys()];
    },
    async delete(name) {
      deletedCaches.push(name);
      return cacheData.delete(name);
    },
  };

  const self = {
    location: new URL(scope),
    registration: {scope},
    clients: {async claim() { claimCalls++; }},
    async skipWaiting() { skipWaitingCalls++; },
    addEventListener(type, listener) { listeners.set(type, listener); },
  };

  const sandbox = {
    self,
    caches: cacheStorage,
    URL,
    Response,
    fetch: async request => {
      const url = typeof request === 'string' ? request : request instanceof URL ? request.href : request.url;
      if (url === new URL('precache-manifest.json', scope).href) {
        return new Response(JSON.stringify(manifest), {headers: {'content-type': 'application/json'}});
      }
      if (!networkAvailable) throw new TypeError('Network unavailable in the test harness');
      return new Response(`network:${url}`, {status: 200});
    },
  };

  vm.runInNewContext(workerSource, sandbox, {filename: 'candidate-sw.js'});

  return {
    deletedCaches,
    async dispatch(type, event) {
      listeners.get(type)?.(event);
      await event.pending;
    },
    async fetch(request) {
      let responsePromise;
      const event = {request, respondWith(value) { responsePromise = value; }};
      listeners.get('fetch')?.(event);
      return responsePromise ? await responsePromise : null;
    },
    setNetworkAvailable(value) { networkAvailable = value; },
    get skipWaitingCalls() { return skipWaitingCalls; },
    get claimCalls() { return claimCalls; },
  };
}

test('candidate registers the Service Worker with the GitHub Pages base path in production', () => {
  assert.match(pwaSource, /process\.env\.NODE_ENV === 'production' && 'serviceWorker' in navigator && window\.isSecureContext/);
  assert.match(pwaSource, /navigator\.serviceWorker\.register\(sitePath\('\/sw\.js'\), \{scope: sitePath\('\/'\)\}\)/);
});

test('candidate service worker precaches public routes, removes old candidate caches, and activates', async () => {
  const harness = createWorkerHarness();
  const install = {waitUntil(value) { this.pending = value; }};
  await harness.dispatch('install', install);
  assert.equal(harness.skipWaitingCalls, 1);

  const activate = {waitUntil(value) { this.pending = value; }};
  await harness.dispatch('activate', activate);
  assert.deepEqual(harness.deletedCaches, ['legal-public-alpha25', 'legal-candidate-public-alpha25']);
  assert.equal(harness.claimCalls, 1);
});

test('candidate service worker serves a cached route offline and falls back for uncached pages', async () => {
  const harness = createWorkerHarness();
  await harness.dispatch('install', {waitUntil(value) { this.pending = value; }});
  await harness.dispatch('activate', {waitUntil(value) { this.pending = value; }});
  harness.setNetworkAvailable(false);

  const cachedRoute = await harness.fetch({
    method: 'GET',
    mode: 'navigate',
    url: new URL('cases/lc-1/?lang=en', scope).href,
    headers: new Headers(),
  });
  assert.equal(await cachedRoute.text(), `cached:${new URL('cases/lc-1/index.html', scope).href}`);

  const uncachedRoute = await harness.fetch({
    method: 'GET',
    mode: 'navigate',
    url: new URL('legal/?lang=ru', scope).href,
    headers: new Headers(),
  });
  assert.equal(await uncachedRoute.text(), `cached:${new URL('offline.html', scope).href}`);
});

test('candidate service worker never intercepts authenticated or cross-origin requests', async () => {
  const harness = createWorkerHarness();
  await harness.dispatch('install', {waitUntil(value) { this.pending = value; }});
  await harness.dispatch('activate', {waitUntil(value) { this.pending = value; }});

  assert.equal(await harness.fetch({
    method: 'GET', mode: 'cors', url: new URL('progress', scope).href,
    headers: new Headers({authorization: 'Bearer synthetic-test-token'}),
  }), null);
  assert.equal(await harness.fetch({
    method: 'GET', mode: 'navigate', url: 'https://accounts.example/private',
    headers: new Headers(),
  }), null);
});
