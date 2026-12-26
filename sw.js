// Funziona senza internet. Con la rete prende sempre la versione più recente e aggiorna la copia salvata.
const CACHE='scala40-v1';
const FILES=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-180.png',
  'fonts/rokkitt-600.woff2','fonts/rokkitt-700.woff2','fonts/figtree-400.woff2','fonts/figtree-600.woff2','fonts/figtree-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
// si toccano solo le copie di questa app: su github.io altre app condividono lo stesso indirizzo
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('scala40-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const saved=()=>caches.open(CACHE).then(c=>c.match(q,{ignoreSearch:true}));
  if(q.mode==='navigate'){
    const net=fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',k)))}return r});
    const wait=new Promise((_,no)=>setTimeout(no,3000)); // rete lenta: dopo 3 secondi usa la copia
    e.respondWith(Promise.race([net,wait]).catch(async()=>await (await caches.open(CACHE)).match('./')||net));
  }else e.respondWith(saved().then(r=>r||fetch(q)));
});
