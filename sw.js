// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
const V='forge-v4.19',RT='overload-rt-v3',APP=['./','index.html','tzameret.json','exercises.js','content.js','logic.js','i18n.js','he.js','ui.js','tour.js','app.js','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','icon.svg','icon-maskable-512.png'],
  LIBS=['https://cdn.tailwindcss.com/3.4.17','https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js','https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js','https://cdn.jsdelivr.net/npm/htm@3.1.1/dist/htm.umd.js'];
// The libraries load before this worker controls the first visit, so save them here (same URLs as in index.html).
const saveLibs=()=>caches.open(RT).then(c=>Promise.all(LIBS.map(u=>c.match(u).then(hit=>hit||fetch(u).catch(()=>fetch(u,{mode:'no-cors'})).then(r=>r.ok||r.type==='opaque'?c.put(u,r):null)).catch(()=>{}))));
self.addEventListener('install',e=>{e.waitUntil(Promise.all([caches.open(V).then(c=>c.addAll(APP)),saveLibs()]));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==RT).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;const u=new URL(r.url);
  if(u.pathname.endsWith('exercises.json')||u.hostname.endsWith('openfoodfacts.org'))return; // catalog lives in IndexedDB; food lookups stay live
  if(u.origin===location.origin){ // network first so updates show on the next open; cache when offline or slow (4 s)
    e.respondWith(caches.open(V).then(c=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone()).catch(()=>{});
        // A server error is not an update: use the saved copy when there is one.
        return res.status>=500?c.match(r,{ignoreSearch:true}).then(x=>x||res):res});
      const slow=new Promise(ok=>setTimeout(ok,4000)).then(()=>c.match(r,{ignoreSearch:true}));
      return Promise.race([net.catch(()=>null),slow]).then(x=>x||c.match(r,{ignoreSearch:true})).then(x=>x||net).catch(()=>c.match('index.html'))}));return}
  e.respondWith(caches.open(RT).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone()).catch(()=>{});return res}))));
});
// Tapping the "rest is over" notification brings the app back to the front.
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>'focus' in x);return c?c.focus():self.clients.openWindow('./')}))});
// Rest timer while the app is in the background. The page sends the end time when it leaves the screen. A silent
// notification shows the time left and updates every second; when rest ends it is replaced by an alert that buzzes.
// Waiting inside waitUntil keeps this worker running (Chrome allows up to 5 minutes). Coming back closes it.
// iPhone gives web apps no background time, so there the alert may never come and the app shows a popup on return.
let restJob=null;
const restTag='forge-rest',restIcon={icon:'icon-192.png',badge:'icon-192.png'};
const clearRest=()=>self.registration.getNotifications({tag:restTag}).then(ns=>ns.forEach(n=>n.close())).catch(()=>{});
const anyVisible=()=>self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.some(c=>c.visibilityState==='visible'));
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
self.addEventListener('message',e=>{const d=e.data||{};if(d.t!=='rest'&&d.t!=='rest-cancel')return;if(restJob){restJob.stop();restJob=null}
  if(d.t!=='rest'){e.waitUntil(clearRest());return}
  let id,fin,live=true;const job={stop(){live=false;clearTimeout(id);fin()}},wait=new Promise(r=>fin=r);restJob=job;
  const end=Math.min(d.end,Date.now()+10*60*1000);let at='';try{at=new Date(end).toLocaleTimeString(d.lang||undefined,{hour:'numeric',minute:'2-digit'})}catch(err){}
  const show=()=>{if(!live)return;const left=Math.ceil((end-Date.now())/1000);
    if(left<=0){live=false;restJob=null;anyVisible().then(v=>v?clearRest():self.registration.showNotification(d.title||'Rest is over',{body:d.body||'',tag:restTag,renotify:true,requireInteraction:true,vibrate:[200,100,200,100,200],...restIcon})).catch(()=>{}).then(fin);return}
    anyVisible().then(v=>v?null:self.registration.showNotification((d.live||'Rest · {t} left').replace('{t}',mmss(left)),{body:(d.ends||'Ends at {c}').replace('{c}',at),tag:restTag,silent:true,renotify:false,...restIcon})).catch(()=>{});
    id=setTimeout(show,Math.max(50,end-(left-1)*1000-Date.now()+30))};
  show();e.waitUntil(wait)});
