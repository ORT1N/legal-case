const CACHE='legal-public-alpha16';
const scopePath=new URL(self.registration.scope).pathname;
const basePath=scopePath.endsWith('/')?scopePath:`${scopePath}/`;
const publicFiles=['offline.html','icon.svg'];
const publicPaths=publicFiles.map(file=>new URL(file,self.registration.scope).pathname);
const offlinePath=new URL('offline.html',self.registration.scope).pathname;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(publicPaths))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('legal-public-')&&key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(basePath)||request.headers.has('authorization'))return;
  if(publicPaths.includes(url.pathname)){
    event.respondWith(caches.open(CACHE).then(cache=>cache.match(url.pathname)).then(cached=>cached||fetch(request)));
    return;
  }
  if(request.mode==='navigate')event.respondWith(fetch(request).catch(async()=>await caches.match(offlinePath)));
});
