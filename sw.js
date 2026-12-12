/* أطلس عودة الذكي R3.1 — offline service worker. Cache name carries the SHA-256 prefix of index.html: a new deployment replaces the old cache. */
const CACHE='odeh31-atlas-R3.1-995b936f03e9';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x!==CACHE && /^odeh/i.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(resp=>{if(resp.ok)c.put(r,resp.clone());return resp;}).catch(()=>c.match('./index.html')))));});
