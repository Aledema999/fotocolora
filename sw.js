// prima la rete (sempre la versione più recente), poi la copia salvata: funziona anche senza connessione
const C='fotocolora-2',F=['./','motore.js','gioco.js','gatto-a.js','gatto-b.js','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.protocol.startsWith('http')||u.pathname.endsWith('version.json'))return;
  const mine=u.origin===self.location.origin,key=mine?u.origin+u.pathname:e.request;
  e.respondWith((mine?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r}).catch(()=>caches.match(key)))});
