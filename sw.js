/* Offline-Speicher: Beim ersten Besuch wird alles abgelegt. Danach gilt: erst das Netz fragen (so kommen neue Versionen von selbst an), ohne Netz oder nach 4 Sekunden Warten aus dem Speicher. Neue Dateien hier eintragen */
const CACHE='trashcan-v1';
const FILES=['./','manifest.webmanifest','lizenzen.html','licenses/LGPL-2.1.txt','css/fonts.css','css/style.css','js/art.js','js/grooves.js','js/app.js','js/press3d.js','js/crush-data.js','vendor/three.press.min.js','vendor/mp3enc.min.js',
 ...['banner.jpg','barrel2P.jpg','barrelP.jpg','cap.webp','capd.webp','capy.webp','frame.webp','gauge.webp','hat.webp','knob.webp','lamp0.webp','lamp1.webp','pcb.webp','plate.webp','plateP.jpg','playoff.webp','playon.webp','riff.jpg','rivet.webp','sign.webp','wheel.webp','icon64.png','icon180.png','icon192.png',
  'fonts/barlow-400.woff2','fonts/barlow-500.woff2','fonts/barlow-600.woff2','fonts/barlow-condensed-500.woff2','fonts/barlow-condensed-600.woff2','fonts/barlow-condensed-700.woff2','fonts/caveat-brush-400.woff2','fonts/saira-stencil-one-400.woff2','fonts/vt323-400.woff2'].map(f=>'assets/'+f)];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('trashcan-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 const home=new URL('./',self.registration.scope),key=u.pathname===home.pathname||u.pathname===home.pathname+'index.html'?home.href:q;
 const net=fetch(q,q.mode==='navigate'?undefined:{cache:'no-cache'}).then(async r=>{if(r.ok&&r.status===200){const k=r.clone();await(await caches.open(CACHE)).put(key,k);}return r;});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const alt=()=>caches.match(key,{ignoreSearch:true});try{const r=await Promise.race([net,new Promise(ok=>setTimeout(ok,4000,null))]);if(r&&r.ok)return r;return await alt()||r||await net;}catch(x){return await alt()||Response.error();}})());});
