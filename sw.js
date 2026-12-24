const PREFIX='rx-';const CACHE=PREFIX+'v9';   // only this app's own caches: other isaymotion apps share this origin
const C=CACHE,F=['data/howto.js','js/tour.js','js/howto-sheet.js','js/offline.js','offline-files.json','./','index.html','app.js','pdf.js','manifest.json','icon-180.png','icon-192.png','icon-512.png','icon-px.png','fonts/PressStart2P-Regular.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
