const C='almavia-v4';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png','img/accueil.jpg','img/aquarelle-card.jpg','img/aquarelle.webp','img/camille.jpg','img/care-room.jpg','img/care.jpg','img/circle.jpg','img/facade.jpg','img/home.jpg','img/leaves.jpg','img/lounge.jpg','img/massage.jpg','img/mats.jpg','img/playroom.jpg','img/robes.jpg','img/salt.jpg','img/sofa.jpg','img/studio.jpg','img/teabar.jpg','img/treat.jpg','img/welcome.jpg','img/yoga.jpg','fonts/inter-400.woff2','fonts/inter-500.woff2','fonts/inter-600.woff2','fonts/kalnia-300.woff2','fonts/kalnia-400.woff2','fonts/kalnia-500.woff2','fonts/script.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>m)));
});
