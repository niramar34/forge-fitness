// ───────── Exercise registry ─────────
const MU={ch:'Chest',ba:'Back',sh:'Shoulders',bi:'Biceps',tr:'Triceps',qu:'Quads',ha:'Hamstrings',gl:'Glutes',ca:'Calves',co:'Core'};
const GRP={push:['ch','sh','tr'],pull:['ba','bi'],lower:['qu','ha','gl','ca']};
const REGION=[['Chest',['ch']],['Back',['ba']],['Shoulders',['sh']],['Legs',['qu','ha','gl','ca']],['Arms',['bi','tr']],['Core',['co']]];
const EQN={g:'Gym',d:'Dumbbell',b:'Bodyweight'};
const EX=[];
function reg(x){if(EX[x.id])return EX[x.id];EX.push(x);EX[x.id]=x;return x}
const X=id=>EX[id]||{id,n:'Unknown exercise',m:'co',s:'',e:'g',t:'i',k:null,f:0,how:[],img:null,mode:'wr',src:'missing',pat:'gen'};
RAW.forEach((r,i)=>reg({id:i,n:r[0],m:r[1],s:r[2],e:r[3],t:r[4],k:r[5],f:r[6],how:r[7].split(/\.\s+/).map(s=>s.replace(/\.$/,'')+'.'),img:SEED_IMG[i]?[SEED_IMG[i]+'/0.jpg',SEED_IMG[i]+'/1.jpg']:null,mode:r[6]?'bw':'wr',src:'seed',pat:patOf(r[0],'strength','')}));
const SEED_N=EX.length,byName=n=>EX.slice(0,SEED_N).find(x=>x.n===n);
const SAFE_PATH=/^[\w\-./]+$/;
function regCatalog(list){let n=0;list.forEach(r=>{if(!r||typeof r.id!=='string'||typeof r.name!=='string')return;r.images=(r.images||[]).filter(p=>typeof p==='string'&&SAFE_PATH.test(p));if(!EX['f:'+r.id]){reg(fromFdb(r));n++}});return n}
function regCustom(c){return reg({...c,k:null,f:c.mode==='bw'?.7:0,how:c.how||[],img:null,src:'custom',pat:'gen'})}
const ALLOW={g:['g','d','b'],d:['d','b'],b:['b']};
const imgUrl=p=>IMG_BASE+p;

// ───────── Plan generator ─────────
const PUSH=['Push',['ch','ch','sh','sh','tr','tr']],PULL=['Pull',['ba','ba','ba','bi','bi','sh']],LEGS=['Legs',['qu','qu','ha','gl','ca','co']];
const FB=[['Full Body A',['qu','ch','ba','sh','ha','co']],['Full Body B',['gl','sh','ba','ch','qu','tr']],['Full Body C',['ha','ch','ba','sh','qu','bi']]];
const UL=[['Upper A',['ch','ba','sh','bi','tr']],['Lower A',['qu','ha','gl','ca','co']],['Upper B',['ba','ch','sh','tr','bi']],['Lower B',['ha','qu','gl','ca','co']]];
const SPLITS={2:[FB[0],FB[1]],3:FB,4:UL,5:[PUSH,PULL,LEGS,UL[0],UL[1]],6:[PUSH,PULL,LEGS,PUSH,PULL,LEGS]};
function gen(p){
  const ok=EX.slice(0,SEED_N).filter(x=>ALLOW[p.equip].includes(x.e)),use={};
  const sets=p.level==='beginner'?2:3,rep=p.goal==='strength'?[3,6]:p.goal==='fat'?[12,15]:[8,12];
  return SPLITS[p.days].map(([name,slots])=>{const day=new Set(),ex=[];
    slots.forEach(m=>{let c=ok.filter(x=>x.m===m);if(!c.length)c=ok.filter(x=>x.s.includes(m));
      c=c.filter(x=>!day.has(x.id)).sort((a,b)=>(use[a.id]||0)-(use[b.id]||0)||(a.t==='c'?0:1)-(b.t==='c'?0:1));
      const x=c[0];if(!x)return;use[x.id]=(use[x.id]||0)+1;day.add(x.id);
      ex.push({id:x.id,sets:x.t==='c'?sets+(p.goal==='strength'&&p.level!=='beginner'?1:0):sets,rep:x.t==='c'?rep:[Math.max(rep[0],10),Math.max(rep[1],15)]})});
    return{name,ex}});
}
const progPlan=pg=>pg.w.map(([name,list])=>({name,ex:list.map(([n,sets,a,b])=>({id:byName(n).id,sets,rep:[a,b]}))}));

// ───────── Strength model ─────────
// e1RM (Epley) → relative to bodyweight, allometrically scaled (bw^⅓ vs a reference bodyweight),
// age-adjusted (masters-style coefficients) and compared with a per-lift intermediate benchmark k
// that is scaled for biological sex. 55 = intermediate benchmark, capped at 100.
const e1=(w,r)=>r<=1?w:w*(1+r/30);
const load=(t,bw)=>(+t.w||0)+(X(t.ex).f||0)*bw;
const UPPER=new Set(['ch','ba','sh','bi','tr']);
const AGE=[[14,1.2],[17,1.08],[20,1.02],[23,1],[35,1],[40,1.03],[45,1.07],[50,1.13],[55,1.2],[60,1.3],[65,1.42],[70,1.55],[80,1.9],[90,2.3]];
function ageF(a){a=+a||30;if(a<=AGE[0][0])return AGE[0][1];for(let i=1;i<AGE.length;i++)if(a<=AGE[i][0]){const[x0,y0]=AGE[i-1],[x1,y1]=AGE[i];return y0+(y1-y0)*(a-x0)/(x1-x0)}return AGE[AGE.length-1][1]}
const sexF=(sex,m)=>sex==='f'?(UPPER.has(m)?.58:.72):1;
const REFBW={m:80,f:62};
function liftScore(v,x,P){if(!x.k||!v)return null;const bw=+P.bw||75,ref=REFBW[P.sex==='f'?'f':'m'];return Math.min(100,55*(v/bw)*Math.pow(bw/ref,1/3)*ageF(P.age)/(x.k*sexF(P.sex,x.m)))}
function bestMap(sessions,bw){const b={};sessions.forEach(s=>s.sets.forEach(t=>{if(t.wu||X(t.ex).mode==='time')return;const v=e1(load(t,bw),t.r);if(v>(b[t.ex]||0))b[t.ex]=v}));return b}
function bestSec(sessions,id){let b=0;sessions.forEach(s=>s.sets.forEach(t=>{if(t.ex===id&&!t.wu&&(t.sec||0)>b)b=t.sec}));return b}
function muscleDetail(best,P){const o={};Object.keys(MU).forEach(m=>o[m]={s:null,d:null});Object.keys(best).forEach(k=>{const x=X(isNaN(k)?k:+k),v=liftScore(best[k],x,P);if(v!=null&&(o[x.m].s===null||v>o[x.m].s))o[x.m]={s:v,d:x.id}});return o}
const muscleScores=(best,P)=>{const d=muscleDetail(best,P),o={};Object.keys(d).forEach(m=>o[m]=d[m].s);return o};
const avg=(sc,ms)=>{const v=ms.map(m=>sc[m]).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b)/v.length:null};
const TARGET={beginner:35,intermediate:55,advanced:75};
// Tier colours follow competition bumper plates: 5 kg white, 10 green, 15 yellow, 20 blue, 25 red.
const TIERS=[[30,'Beginner','#E8EDF5',5],[50,'Novice','#10B981',10],[70,'Intermediate','#F59E0B',15],[85,'Advanced','#3B82F6',20],[101,'Elite','#EF4444',25]];
const tierOf=s=>TIERS.find(t=>s<t[0]);
function balance(a,b,na,nb){if(a==null||b==null)return{share:50,msg:'Log both '+na.toLowerCase()+' and '+nb.toLowerCase()+' lifts to see this.'};
  const share=100*a/(a+b),d=share-50;return{share,msg:Math.abs(d)<=8?'Well balanced.':(d>0?na:nb)+' is ahead. Add '+(d>0?nb:na).toLowerCase()+' volume.'}}
function lastSets(sessions,id){for(let i=sessions.length-1;i>=0;i--){const s=sessions[i].sets.filter(t=>t.ex===id);if(s.length)return{date:sessions[i].date,sets:s}}return{sets:[]}}
function trend(sessions,P){const b={},o={};Object.keys(MU).forEach(m=>o[m]=[]);sessions.forEach((s,i)=>{s.sets.forEach(t=>{if(t.wu||X(t.ex).mode==='time')return;const v=e1(load(t,P.bw),t.r);if(v>(b[t.ex]||0))b[t.ex]=v});const sc=muscleScores(b,P);Object.keys(MU).forEach(m=>{if(sc[m]!=null)o[m].push([i,sc[m]])})});return o}
function exHistory(sessions,id,bw){const out=[];sessions.forEach(s=>{const t=s.sets.filter(q=>q.ex===id&&!q.wu);if(!t.length)return;
  out.push({date:s.date,sets:t,e1:Math.max(...t.map(q=>e1(load(q,bw),q.r))),w:Math.max(...t.map(q=>+q.w||0)),vol:t.reduce((a,q)=>a+(+q.w||0)*(+q.r||0),0),r:Math.max(...t.map(q=>+q.r||0)),sec:Math.max(...t.map(q=>+q.sec||0))})});return out}

// ───────── Calendar, volume, streaks ─────────
const dk=d=>{d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mon=d=>{d=new Date(d);d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const WD={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,5,6],6:[1,2,3,4,5,6]};
function mkSched(n,days){const s={},d=new Date();d.setHours(12,0,0,0);let i=0;for(let k=0;k<182;k++){if((WD[days]||WD[3]).includes(d.getDay()))s[dk(d)]={d:i++%n};d.setDate(d.getDate()+1)}return s}
// Approximate weekly working-set landmarks [MEV, MAV low, MAV high]; secondary muscles count half a set.
const LM={ch:[8,12,20],ba:[8,14,22],sh:[6,12,20],bi:[6,10,18],tr:[4,8,16],qu:[6,10,18],ha:[4,8,14],gl:[0,4,12],ca:[6,10,16],co:[0,6,14]};
function setVol(sets){const v={};Object.keys(MU).forEach(m=>v[m]=0);sets.forEach(t=>{if(t.wu)return;const x=X(t.ex);v[x.m]+=1;x.s&&x.s.split(',').forEach(m=>{if(m in v)v[m]+=.5})});return v}
function weekVol(sessions,ws){const a=dk(ws),b=new Date(ws);b.setDate(b.getDate()+7);const z=dk(b);return setVol(sessions.filter(s=>{const k=dk(s.date);return k>=a&&k<z}).flatMap(s=>s.sets))}
function wkStreak(sessions,goal){const c={};sessions.forEach(s=>{const k=dk(mon(s.date));c[k]=(c[k]||0)+1});let d=mon(new Date()),n=0;if((c[dk(d)]||0)<goal)d.setDate(d.getDate()-7);while((c[dk(d)]||0)>=goal){n++;d.setDate(d.getDate()-7)}return n}

// ───────── Workout summary & PRs ─────────
function summarize(sess,prior,bw){const work=sess.sets.filter(t=>!t.wu),prs=[];const best=bestMap(prior,bw);
  [...new Set(work.map(t=>t.ex))].forEach(id=>{const x=X(id),ts=work.filter(t=>t.ex===id);
    if(x.mode==='time'){const p=bestSec(prior,id),b=Math.max(...ts.map(t=>t.sec||0));if(p&&b>p)prs.push({ex:id,kind:'time',val:b,prev:p});return}
    let top=null,tv=0;ts.forEach(t=>{const v=e1(load(t,bw),t.r);if(v>tv){tv=v;top=t}});const p=best[id];if(p&&tv>p)prs.push({ex:id,kind:'e1',val:tv,prev:p,w:top.w,r:top.r})});
  return{name:sess.name,date:sess.date,dur:sess.dur,sets:work.length,vol:work.reduce((a,t)=>a+(+t.w||0)*(+t.r||0),0),reps:work.reduce((a,t)=>a+(+t.r||0),0),mv:setVol(work),prs}}

// ───────── Nutrition ─────────
function nutT(p){const k=Math.round(p.bw*(p.sex==='f'?31:33)*({bulk:1.1,cut:.8,recomp:1,maint:1}[p.diet||'maint'])),pr=Math.round(p.bw*({bulk:2,cut:2.2,recomp:2.2,maint:1.8}[p.diet||'maint'])),f=Math.round(k*.25/9);return{kcal:k,p:pr,f,c:Math.max(0,Math.round((k-pr*4-f*9)/4))}}
const sumDay=a=>(a||[]).reduce((r,e)=>({kcal:r.kcal+e.kcal,p:r.p+e.p,c:r.c+e.c,f:r.f+e.f}),{kcal:0,p:0,c:0,f:0});
const warm=w=>[[.4,8],[.6,5],[.8,3]].map(([a,r])=>({w:Math.max(0,Math.round(w*a/2.5)*2.5),r,d:0,wu:1}));

// ───────── Storage: IndexedDB (overload_db) with in-memory fallback ─────────
const DB=(()=>{let db=null;const mem={kv:{},photos:{}};
  const open=()=>new Promise(res=>{try{const r=indexedDB.open('overload_db',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('photos'))d.createObjectStore('photos',{keyPath:'id'})};r.onsuccess=()=>{db=r.result;res(true)};r.onerror=()=>res(false);r.onblocked=()=>res(false)}catch(e){res(false)}});
  const tx=(st,mode,fn)=>new Promise((res,rej)=>{const t=db.transaction(st,mode),q=fn(t.objectStore(st));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)});
  return{open,ok:()=>!!db,
    get:(st,k)=>db?tx(st,'readonly',s=>s.get(k)):Promise.resolve(mem[st][k]),
    put:(st,v,k)=>db?tx(st,'readwrite',s=>k===undefined?s.put(v):s.put(v,k)):(mem[st][k===undefined?v.id:k]=v,Promise.resolve()),
    del:(st,k)=>db?tx(st,'readwrite',s=>s.delete(k)):(delete mem[st][k],Promise.resolve()),
    all:st=>db?tx(st,'readonly',s=>s.getAll()):Promise.resolve(Object.values(mem[st])),
    clear:st=>db?tx(st,'readwrite',s=>s.clear()):(mem[st]={},Promise.resolve())}})();
const LS_OLD=['forge:v2','forge:v1'],LS_FALLBACK='overload:state';
async function loadState(){
  const ok=await DB.open();let s=null;
  if(ok){try{s=await DB.get('kv','state')}catch(e){}}
  else{try{s=JSON.parse(localStorage.getItem(LS_FALLBACK))}catch(e){}}
  if(!s){for(const k of LS_OLD){try{const v=JSON.parse(localStorage.getItem(k));if(v&&v.profile){s=v;s._migratedFrom=k;break}}catch(e){}}
    if(s){try{ok?await DB.put('kv',s,'state'):localStorage.setItem(LS_FALLBACK,JSON.stringify(s));localStorage.setItem('overload:migrated',new Date().toISOString())}catch(e){}}}
  return s}
async function saveState(s){try{if(DB.ok())await DB.put('kv',s,'state');else localStorage.setItem(LS_FALLBACK,JSON.stringify(s))}catch(e){console.warn('save failed',e)}}
async function loadCatalog(force){
  if(!force){try{const raw=await DB.get('kv','catalog');if(raw&&raw.length){regCatalog(raw);return{ok:1,n:raw.length}}}catch(e){}}
  for(const u of CATALOG_URLS){try{const r=await fetch(u,{cache:'no-store'});if(!r.ok)continue;const j=await r.json();if(!Array.isArray(j)||j.length<50)continue;
    const slim=j.map(e=>({id:e.id,name:e.name,force:e.force,level:e.level,mechanic:e.mechanic,equipment:e.equipment,primaryMuscles:e.primaryMuscles,secondaryMuscles:e.secondaryMuscles,instructions:e.instructions,category:e.category,images:e.images}));
    try{await DB.put('kv',slim,'catalog')}catch(e){}regCatalog(slim);return{ok:1,n:slim.length}}catch(e){}}
  return{ok:0}}

// ───────── Photos & backup ─────────
async function compressImage(file,max=1280,q=.8){const url=URL.createObjectURL(file);try{
  const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Not an image'));i.src=url});
  const sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*sc);c.height=Math.round(img.naturalHeight*sc);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',q))}finally{URL.revokeObjectURL(url)}}
const blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
const dataToBlob=async d=>(await fetch(d)).blob();
async function buildBackup(S){const ph=await DB.all('photos');return{app:'overload',v:3,exported:new Date().toISOString(),state:S,photos:await Promise.all(ph.map(async p=>({id:p.id,day:p.day,pose:p.pose,data:await blobToData(p.blob)})))}}
async function readBackup(d){let state,photos=null;
  if(d&&d.app==='overload'&&d.state){state=d.state;photos=d.photos||[]}else if(d&&d.profile&&d.sessions&&d.plan)state=d;else throw new Error('bad');
  if(photos){await DB.clear('photos');for(const p of photos){if(typeof p.data==='string'&&p.data.startsWith('data:image/'))await DB.put('photos',{id:p.id,day:p.day,pose:p.pose||'Front',blob:await dataToBlob(p.data)})}}
  return state}

if(typeof module!=='undefined')module.exports={gen,EX,X,e1,liftScore,ageF,bestMap,muscleScores,summarize,progPlan,mkSched,weekVol,dk};
