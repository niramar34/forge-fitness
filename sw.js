// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
const V='forge-v4.13',RT='overload-rt-v3',APP=['./','index.html','tzameret.json','exercises.js','content.js','logic.js','i18n.js','he.js','ui.js','tour.js','app.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','icon.svg','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(APP)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==RT).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.pathname.endsWith('exercises.json')||u.hostname.endsWith('openfoodfacts.org'))return; // catalog lives in IndexedDB; food lookups stay live
  if(u.origin===location.origin){ // network first so updates show on the next open; cache when offline or slow (4 s)
    e.respondWith(caches.open(V).then(c=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});
      const slow=new Promise(ok=>setTimeout(ok,4000)).then(()=>c.match(r,{ignoreSearch:true}));
      return Promise.race([net.catch(()=>null),slow]).then(x=>x||c.match(r,{ignoreSearch:true})).then(x=>x||net).catch(()=>c.match('index.html'))}));return}
  e.respondWith(caches.open(RT).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));
});
// Tapping the "rest is over" notification brings the app back to the front.
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>'focus' in x);return c?c.focus():self.clients.openWindow('./')}))});
// Rest timer while the app is in the background: the page asks for a "rest is over" notification at a set time.
// Waiting inside waitUntil keeps this worker running (Chrome allows up to 5 minutes). If any Forge window is on
// screen when the time comes, the app shows its own popup instead. iPhone gives web apps no background time, so there
// the notification may never come and the popup shows when you return.
let restJob=null;
self.addEventListener('message',e=>{const d=e.data||{};if(d.t!=='rest'&&d.t!=='rest-cancel')return;if(restJob){restJob.stop();restJob=null}if(d.t!=='rest')return;
  let id,fin;const job={stop(){clearTimeout(id);fin()}},wait=new Promise(r=>fin=r);restJob=job;
  id=setTimeout(()=>{if(restJob!==job)return fin();restJob=null;
    self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.some(c=>c.visibilityState==='visible')?null:self.registration.showNotification(d.title||'Rest is over',{body:d.body||'',tag:'forge-rest',renotify:true,vibrate:[200,100,200],icon:'icon-192.png',badge:'icon-192.png'})).catch(()=>{}).then(fin)},Math.max(0,Math.min(d.end-Date.now(),10*60*1000)));
  e.waitUntil(wait)});
