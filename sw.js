/* קודם רשת, ואם אין אינטרנט אז העותק השמור */
const C='pushups-1',F=['./','logic.js','manifest.webmanifest','icon-192.png','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(Promise.all([clients.claim(),caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pushups-')&&x!==C).map(x=>caches.delete(x))))])));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?caches.match('./'):Response.error())))});
