// Réseau d'abord (pour avoir la dernière version), copie locale si hors ligne
const C='sans-suite-v20',F=['./','index.html','manifest.webmanifest','icon-192.png','lib/three.min.js','lib/special-elite-latin-400-normal.woff2','lib/ibm-plex-mono-latin-500-normal.woff2','lib/reenie-beanie-latin-400-normal.woff2','lib/barlow-condensed-latin-500-normal.woff2',...['main','engine','audio','kit','world','puz','c1','c2','decor','enq','voix','recit','temoin','cine','lieux','aff','gen','scenes','indices'].map(f=>'js/'+f+'.js?v=20')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sans-suite-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request,/\.mp3|lib\//.test(u.pathname)?{}:{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
// Voix : gardées en arrière-plan, sans retarder le premier lancement
const V=[...Array(16).keys()].map(i=>'audio/v'+i+'.mp3?12');
self.addEventListener('message',e=>{if(e.data==='voix')e.waitUntil(caches.open(C).then(async c=>{for(const v of V)if(!await c.match(v))await c.add(v).catch(()=>0)}))});
