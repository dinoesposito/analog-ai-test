// tiene l'app sul telefono: si apre anche senza rete; la versione nuova arriva alla riapertura dopo
const NOME='analogai-fc94929d',FILE=['./','manifest.webmanifest','icona-180.png','icona-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NOME).then(c=>c.addAll(FILE.map(f=>new Request(f,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('analogai-')&&n!==NOME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // prima la copia sul telefono: parte subito, anche se il sito e chiuso. Una risposta 404 non la sostituisce mai
  const nuova=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(!r.ok)return r;const c=r.clone();return caches.open(NOME).then(d=>d.put(e.request,c)).then(()=>r);});
  e.waitUntil(nuova.catch(()=>{}));
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):null)).then(r=>r||nuova));});
