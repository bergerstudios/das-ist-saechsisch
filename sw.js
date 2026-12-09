// Offline-Betrieb: beim ersten Besuch alle Dateien der Seite sichern, danach zuerst aus dem Speicher laden.
const V='ks-demo-5';
const FILES=['./','index.html','img/brett_farbe.webp','img/brett_weiss.webp','img/brett_teile.png','img/ort_leipzig.webp','img/ort_meissen.webp','img/ort_freiberg.webp','img/ort_bastei.webp','img/ort_bautzen.webp','img/ort_herrnhut.webp','img/wolke_1.webp','img/wolke_2.webp','img/wolke_3.webp','img/wolke_4.webp','fonts/BricolageGrotesque-Bold.ttf','fonts/BricolageGrotesque-ExtraBold.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
