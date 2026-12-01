"use strict";

const cachePrefix = "legal-case-ortaq-demo-";
const cacheVersion = cachePrefix + "2";
const scope = new URL(self.registration.scope);
const shell = new URL("./", scope);
const index = new URL("index.html", scope);
const assets = [
  "demo.css",
  "demo.js",
  "offline.js",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png",
  "../logo.png"
].map(path => new URL(path, scope).href);

self.addEventListener("install", event => {
  const urls = [shell.href, ...assets];
  event.waitUntil(caches.open(cacheVersion).then(cache => cache.addAll(
    urls.map(url => new Request(url, { cache: "reload", credentials: "omit" }))
  )));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(cachePrefix) && key !== cacheVersion)
      .map(key => caches.delete(key))
  )));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const isDemo = request.mode === "navigate" && !url.search &&
    (url.href === shell.href || url.href === index.href);
  const cachedUrl = isDemo ? shell.href : url.href;
  if (!isDemo && !assets.includes(cachedUrl)) return;
  event.respondWith(caches.open(cacheVersion).then(async cache => {
    const cached = await cache.match(cachedUrl);
    return cached ?? fetch(request);
  }));
});
