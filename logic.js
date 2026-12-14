const MU={ch:'Chest',ba:'Back',sh:'Shoulders',bi:'Biceps',tr:'Triceps',qu:'Quads',ha:'Hamstrings',gl:'Glutes',ca:'Calves',co:'Core'};
const GRP={push:['ch','sh','tr'],pull:['ba','bi'],lower:['qu','ha','gl','ca']};
const EX=RAW.map((r,i)=>({id:i,n:r[0],m:r[1],s:r[2],e:r[3],t:r[4],k:r[5],f:r[6],how:r[7]}));
const ALLOW={g:['g','d','b'],d:['d','b'],b:['b']};
const PUSH=['Push',['ch','ch','sh','sh','tr','tr']],PULL=['Pull',['ba','ba','ba','bi','bi','sh']],LEGS=['Legs',['qu','qu','ha','gl','ca','co']];
const FB=[['Full Body A',['qu','ch','ba','sh','ha','co']],['Full Body B',['gl','sh','ba','ch','qu','tr']],['Full Body C',['ha','ch','ba','sh','qu','bi']]];
const UL=[['Upper A',['ch','ba','sh','bi','tr']],['Lower A',['qu','ha','gl','ca','co']],['Upper B',['ba','ch','sh','tr','bi']],['Lower B',['ha','qu','gl','ca','co']]];
const SPLITS={2:[FB[0],FB[1]],3:FB,4:UL,5:[PUSH,PULL,LEGS,UL[0],UL[1]],6:[PUSH,PULL,LEGS,PUSH,PULL,LEGS]};

function gen(p){ // weekly split from goal, level, equipment, days
  const ok=EX.filter(x=>ALLOW[p.equip].includes(x.e)),use={};
  const sets=p.level==='beginner'?2:3,rep=p.goal==='strength'?[3,6]:p.goal==='fat'?[12,15]:[8,12];
  return SPLITS[p.days].map(([name,slots])=>{
    const day=new Set(),ex=[];
    slots.forEach(m=>{
      let c=ok.filter(x=>x.m===m);if(!c.length)c=ok.filter(x=>x.s.includes(m));
      c=c.filter(x=>!day.has(x.id)).sort((a,b)=>(use[a.id]||0)-(use[b.id]||0)||(a.t==='c'?0:1)-(b.t==='c'?0:1));
      const x=c[0];if(!x)return;use[x.id]=(use[x.id]||0)+1;day.add(x.id);
      ex.push({id:x.id,sets:x.t==='c'?sets+(p.goal==='strength'&&p.level!=='beginner'?1:0):sets,rep:x.t==='c'?rep:[Math.max(rep[0],10),Math.max(rep[1],15)]});
    });
    return{name,ex};
  });
}
// Strength model: Epley e1RM, scored per muscle vs a bodyweight-relative benchmark (k) per lift.
// score = 55 × (e1RM/bodyweight)/k, capped at 100 → 55 = intermediate benchmark.
const e1=(w,r)=>r<=1?w:w*(1+r/30);
const load=(t,bw)=>t.w+EX[t.ex].f*bw;
function bestMap(sessions,bw){const b={};sessions.forEach(s=>s.sets.forEach(t=>{if(t.wu)return;const v=e1(load(t,bw),t.r);if(v>(b[t.ex]||0))b[t.ex]=v}));return b}
function muscleScores(best,bw){const o={};Object.keys(MU).forEach(m=>{let s=null;EX.forEach(x=>{if(x.m===m&&best[x.id]){const v=Math.min(100,55*(best[x.id]/bw)/x.k);if(s===null||v>s)s=v}});o[m]=s});return o}
const avg=(sc,ms)=>{const v=ms.map(m=>sc[m]).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b)/v.length:null};
const TARGET={beginner:35,intermediate:55,advanced:78};
const tier=s=>s<30?'Novice':s<50?'Beginner':s<70?'Intermediate':s<85?'Advanced':'Elite';
function balance(a,b,na,nb){if(a==null||b==null)return{share:50,msg:'Log both '+na+' and '+nb+' lifts to see balance.'};
  const share=100*a/(a+b),d=share-50;return{share,msg:Math.abs(d)<=8?'Well balanced.':(d>0?na:nb)+' is ahead — add '+(d>0?nb:na)+' volume.'}}
function lastSets(sessions,id){for(let i=sessions.length-1;i>=0;i--){const s=sessions[i].sets.filter(t=>t.ex===id);if(s.length)return{date:sessions[i].date,sets:s}}return{sets:[]}}
const dk=d=>{d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mon=d=>{d=new Date(d);d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const WD={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,5,6],6:[1,2,3,4,5,6]};
function mkSched(n,days){const s={},d=new Date();d.setHours(12,0,0,0);let i=0;for(let k=0;k<182;k++){if(WD[days].includes(d.getDay()))s[dk(d)]={d:i++%n};d.setDate(d.getDate()+1)}return s}
function muscleDetail(best,bw){const o={};Object.keys(MU).forEach(m=>{let s=null,d=null;EX.forEach(x=>{if(x.m===m&&best[x.id]){const v=Math.min(100,55*(best[x.id]/bw)/x.k);if(s===null||v>s){s=v;d=x.id}}});o[m]={s,d}});return o}
function trend(sessions,bw){const b={},o={};Object.keys(MU).forEach(m=>o[m]=[]);sessions.forEach((s,i)=>{s.sets.forEach(t=>{if(t.wu)return;const v=e1(load(t,bw),t.r);if(v>(b[t.ex]||0))b[t.ex]=v});const sc=muscleScores(b,bw);Object.keys(MU).forEach(m=>{if(sc[m]!=null)o[m].push([i,sc[m]])})});return o}
// Approximate weekly working-set landmarks [MEV, MAV low, MAV high]; secondary muscles count half a set.
const LM={ch:[8,12,20],ba:[8,14,22],sh:[6,12,20],bi:[6,10,18],tr:[4,8,16],qu:[6,10,18],ha:[4,8,14],gl:[0,4,12],ca:[6,10,16],co:[0,6,14]};
function weekVol(sessions,ws){const v={};Object.keys(MU).forEach(m=>v[m]=0);const a=dk(ws),b=new Date(ws);b.setDate(b.getDate()+7);const z=dk(b);sessions.forEach(s=>{const k=dk(s.date);if(k>=a&&k<z)s.sets.forEach(t=>{if(t.wu)return;const x=EX[t.ex];v[x.m]+=1;x.s&&x.s.split(',').forEach(m=>v[m]+=.5)})});return v}
function wkStreak(sessions,goal){const c={};sessions.forEach(s=>{const k=dk(mon(s.date));c[k]=(c[k]||0)+1});let d=mon(new Date()),n=0;if((c[dk(d)]||0)<goal)d.setDate(d.getDate()-7);while((c[dk(d)]||0)>=goal){n++;d.setDate(d.getDate()-7)}return n}
function nutT(p){const k=Math.round(p.bw*33*({bulk:1.1,cut:.8,recomp:1,maint:1}[p.diet||'maint'])),pr=Math.round(p.bw*({bulk:2,cut:2.2,recomp:2.2,maint:1.8}[p.diet||'maint'])),f=Math.round(k*.25/9);return{kcal:k,p:pr,f,c:Math.max(0,Math.round((k-pr*4-f*9)/4))}}
const sumDay=a=>(a||[]).reduce((r,e)=>({kcal:r.kcal+e.kcal,p:r.p+e.p,c:r.c+e.c,f:r.f+e.f}),{kcal:0,p:0,c:0,f:0});
const warm=w=>[[.4,8],[.6,5],[.8,3]].map(([a,r])=>({w:Math.round(w*a/2.5)*2.5,r,d:0,wu:1}));
if(typeof module!=='undefined')module.exports={gen,muscleScores,bestMap,e1,EX,balance,GRP,MU,avg,mkSched,weekVol,wkStreak,nutT,warm,trend,dk};
