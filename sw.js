// pehle network, net na ho to saved copy
const NAME='finger-magic-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET' || !e.request.url.startsWith('http')) return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok){ const copy=r.clone(); caches.open(NAME).then(c=>c.put(e.request,copy)); }
    return r;
  }).catch(()=>caches.match(e.request)));
});
