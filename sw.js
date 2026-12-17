const CACHE='godmed-app-v1';
const ASSETS=['./app.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('godmed-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url), app=new URL('./app.html',self.registration.scope);
 if(url.origin!==app.origin||!ASSETS.some(path=>new URL(path,self.registration.scope).pathname===url.pathname))return;
 e.respondWith(fetch(e.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(url.pathname,copy));}return response;}).catch(async()=>await caches.match(url.pathname)||await caches.match(e.request,{ignoreSearch:true})||new Response('Sin conexión. Abre GodMed cuando tengas Internet.',{status:503})));
});
