// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
// ───────── Exercise registry ─────────
const MU={ch:'Chest',ba:'Back',sh:'Shoulders',bi:'Biceps',tr:'Triceps',qu:'Quads',ha:'Hamstrings',gl:'Glutes',ca:'Calves',co:'Core'};
const GRP={push:['ch','sh','tr'],pull:['ba','bi'],lower:['qu','ha','gl','ca']};
const REGION=[['Chest',['ch']],['Back',['ba']],['Shoulders',['sh']],['Legs',['qu','ha','gl','ca']],['Arms',['bi','tr']],['Core',['co']]];
const EQN={g:'Gym',d:'Dumbbell',b:'Bodyweight'};
const EX=[];
function reg(x){if(EX[x.id])return EX[x.id];EX.push(x);EX[x.id]=x;return x}
const X=id=>EX[id]||{id,n:'Unknown exercise',m:'co',s:'',e:'g',t:'i',k:null,f:0,how:[],img:null,mode:'wr',src:'missing',pat:'gen'};
RAW.forEach((r,i)=>reg({id:i,n:r[0],m:r[1],s:r[2],e:r[3],t:r[4],k:r[5],f:r[6],how:r[7].split(/\.\s+/).map(s=>s.replace(/\.$/,'')+'.'),img:SEED_IMG[i]?[SEED_IMG[i]+'/0.jpg',SEED_IMG[i]+'/1.jpg']:null,mode:r[8]||(r[6]?'bw':'wr'),src:'seed',pat:patOf(r[0],'strength','')}));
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
// v4 generator: goal, level, equipment, days, session length, focus muscles and joint limits.
const PLYO=new Set(['Jump Squat','Burpee','Kettlebell Swing']);
// Exercises to leave out for common joint complaints. Users can still add them by hand.
const AVOID={knees:['Jump Squat','Burpee','Walking Lunge','Bulgarian Split Squat','Leg Extension','Hack Squat','Reverse Lunge','Step-Up','Front Squat'],
  back:['Deadlift','Good Morning','Barbell Row','T-Bar Row','Back Squat','Sumo Deadlift','Burpee','Romanian Deadlift','Superman'],
  shoulders:['Overhead Press','Chest Dip','Bench Dip','Pike Push-Up','Arnold Press','Skull Crusher','Barbell Bench Press','Close-Grip Bench Press'],
  wrists:['Push-Up','Diamond Push-Up','Incline Push-Up','Front Squat','Pike Push-Up','Burpee','Mountain Climber','Barbell Curl','Skull Crusher']};
const avoidSet=lim=>new Set((lim||[]).flatMap(k=>AVOID[k]||[]));
const HARD=new Set(['Chest Dip','Pull-Up','Chin-Up','Pike Push-Up','Diamond Push-Up','Deadlift','Front Squat','Hanging Leg Raise','Ab Wheel Rollout','Good Morning','T-Bar Row']);
const REPS={strength:[3,6],muscle:[8,12],fat:[12,15],general:[8,12],athletic:[5,8]};
const SLOTS_BY_MIN=m=>m<=30?4:m<=45?5:m<=60?6:7;
function gen(p){
  const bad=avoidSet(p.limits),cond=p.goal==='fat'||p.goal==='athletic';
  const ok=EX.slice(0,SEED_N).filter(x=>ALLOW[p.equip].includes(x.e)&&!bad.has(x.n)&&(x.mode!=='time'||x.m==='co')&&(cond||!PLYO.has(x.n))),use={};
  const sets=p.level==='beginner'||p.level==='new'?2:3,rep=REPS[p.goal]||REPS.muscle,n=SLOTS_BY_MIN(+p.min||60),focus=(p.focus||[]).filter(m=>MU[m]);
  return SPLITS[p.days].map(([name,base],di)=>{const day=new Set(),ex=[];
    // Session length sets the number of slots; focus muscles get an extra slot near the front.
    let slots=[...base];focus.forEach(m=>{if(slots.some(q=>GRP_OF(q)===GRP_OF(m)||base.length>=6&&q===m))slots.splice(1,0,m)});
    while(slots.length<n)slots.push(['co','sh','bi','tr','gl','ca'][slots.length%6]);slots=slots.slice(0,n);
    if(p.goal==='athletic'&&slots.some(q=>['qu','ha','gl'].includes(q)))slots.unshift('plyo');
    slots.forEach(m=>{let c=m==='plyo'?ok.filter(x=>PLYO.has(x.n)):ok.filter(x=>x.m===m);if(!c.length)c=ok.filter(x=>x.s.includes(m));
      const nw=p.level==='new'||p.level==='beginner'&&p.equip==='b';c=c.filter(x=>!day.has(x.id)).sort((a,b)=>(nw?HARD.has(a.n)-HARD.has(b.n):0)||(use[a.id]||0)-(use[b.id]||0)||(a.t==='c'?0:1)-(b.t==='c'?0:1)||(a.mode==='time')-(b.mode==='time'));
      const x=c[0];if(!x)return;use[x.id]=(use[x.id]||0)+1;day.add(x.id);
      const r=x.mode==='time'?[20,45]:m==='plyo'?[5,8]:x.t==='c'?rep:[Math.max(rep[0],10),Math.max(rep[1],15)];
      ex.push({id:x.id,sets:x.t==='c'?sets+(p.goal==='strength'&&sets>2?1:0):sets,rep:r})});
    return{name,ex}});
}
// One-off workout built around the freshest muscles (or a chosen area) for a given time.
const QAREA={upper:['ch','ba','sh','ba','bi','tr','sh'],lower:['qu','ha','gl','qu','ca','co','gl'],full:['qu','ch','ba','sh','ha','co','bi'],core:['co','co','gl','co','ba','co','co']};
function quickGen(o,rec){const n=SLOTS_BY_MIN(o.min),p={goal:o.goal||'muscle',level:o.level||'beginner',equip:o.equip||'g',limits:o.limits};let slots;
  if(o.area==='fresh'){const big=['ch','ba','qu','ha','sh','gl'],small=['bi','tr','ca','co'];const r=m=>rec?rec[m]:100;
    const ms=[...big].sort((a,b)=>r(b)-r(a)).filter(m=>r(m)>=50).slice(0,Math.max(2,n-2));const sm=[...small].sort((a,b)=>r(b)-r(a)).filter(m=>r(m)>=50);
    slots=[...ms,...sm,...ms,...QAREA.core].slice(0,n)}
  else slots=QAREA[o.area||'full'].slice(0,n);
  const bad=avoidSet(p.limits),cond=p.goal==='fat'||p.goal==='athletic';
  const ok=EX.slice(0,SEED_N).filter(x=>ALLOW[p.equip].includes(x.e)&&!bad.has(x.n)&&(x.mode!=='time'||x.m==='co')&&(cond||!PLYO.has(x.n)));
  const day=new Set(),ex=[],sets=p.level==='new'||p.level==='beginner'?2:3,rep=REPS[p.goal]||REPS.muscle,seed=o.seed||0;
  slots.forEach((m,i)=>{let c=ok.filter(x=>x.m===m&&!day.has(x.id));if(!c.length)return;c.sort((a,b)=>(a.t==='c'?0:1)-(b.t==='c'?0:1));const top=c.filter(x=>x.t===c[0].t);const x=top[(seed+i)%top.length];day.add(x.id);
    ex.push({id:x.id,sets,rep:x.mode==='time'?[20,45]:x.t==='c'?rep:[Math.max(rep[0],10),Math.max(rep[1],15)]})});
  return{name:{fresh:'Quick workout',full:'Quick full body',upper:'Quick upper body',lower:'Quick lower body',core:'Quick core'}[o.area||'full'],ex}}
const GRP_OF=m=>Object.keys(GRP).find(g=>GRP[g].includes(m))||m;
// Replace exercises a user should avoid with the closest safe alternative for the same muscle.
function safePlan(plan,p){const bad=avoidSet(p.limits);if(!bad.size)return plan;const pool=EX.slice(0,SEED_N).filter(x=>!bad.has(x.n)&&ALLOW[p.equip||'g'].includes(x.e));
  return plan.map(d=>{const used=new Set(d.ex.map(e=>e.id));return{...d,ex:d.ex.map(e=>{const x=X(e.id);if(!bad.has(x.n))return e;
    const alt=pool.filter(y=>y.m===x.m&&!used.has(y.id)&&(y.mode==='time')===(x.mode==='time')).sort((a,b)=>(b.t===x.t)-(a.t===x.t))[0];if(!alt)return e;used.add(alt.id);return{...e,id:alt.id}})}})}
// How well a program fits the onboarding answers (higher is better).
function fitScore(pg,p){let s=0;const lv=p.level||'beginner';
  if(pg.eq===p.equip)s+=4;else if(ALLOW[p.equip].includes(pg.eq))s+=1;else s-=8;
  s+=pg.days===+p.days?4:Math.abs(pg.days-p.days)===1?1:-2;
  if((pg.g||[]).includes(p.goal))s+=pg.g[0]===p.goal?4:2;
  if((pg.lv||[]).includes(lv))s+=3;else if(lv==='new'&&(pg.lv||[]).includes('beginner'))s+=1;
  if(p.min){const d=Math.abs((pg.min||60)-p.min);s+=d<=10?2:d<=20?0:-2}
  if(+p.age>=40&&pg.id==='mast3')s+=4;
  const bad=avoidSet(p.limits);s-=pg.w.reduce((a,[,l])=>a+l.filter(e=>bad.has(e[0])).length,0)*.5;return s}
const rankPrograms=p=>[...PROGRAMS].map(pg=>({pg,s:fitScore(pg,p)})).sort((a,b)=>b.s-a.s);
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
// First day of the week: 0 = Sunday (default), 1 = Monday. Set from the profile on every render.
let WEEK0=0;
const mon=d=>{d=new Date(d);d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()-WEEK0+7)%7));return d};
// The first day of next week (Sunday or Monday, as set), as a date key.
const nextWeekStart=(now=new Date())=>{const d=mon(now);d.setDate(d.getDate()+7);return dk(d)};
const DOW=(i)=>(LANG==='he'?'אבגדהוש':'SMTWTFS')[(i+WEEK0)%7];
const WD={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,5,6],6:[1,2,3,4,5,6]};
// Schedule the plan's workouts in order on the chosen weekdays, from `start` (a YYYY-MM-DD key, default today), beginning with workout `first`.
function mkSched(n,days,wd,start,first=0){const W=Array.isArray(wd)&&wd.length?wd:(WD[days]||WD[3]);const s={};if(!(n>0))return s;const d=start?new Date(start+'T12:00:00'):new Date();d.setHours(12,0,0,0);let i=first||0;for(let k=0;k<182;k++){if(W.includes(d.getDay()))s[dk(d)]={d:i++%n};d.setDate(d.getDate()+1)}return s}
// A schedule covers 26 weeks. When less than 4 weeks are left, carry the rotation on from the last planned day.
function extendSched(S,now=new Date()){const ks=Object.keys(S.sched||{}).sort(),last=ks[ks.length-1],p=S.profile,lim=new Date(now);lim.setDate(lim.getDate()+28);
  if(!last||!p||!S.plan.length||last>=dk(lim))return S.sched;
  const nx=new Date(last+'T12:00:00');nx.setDate(nx.getDate()+1);const t=dk(now),start=dk(nx)>t?dk(nx):t;
  return{...S.sched,...mkSched(S.plan.length,p.days,p.wd,start,((+S.sched[last].d||0)+1)%S.plan.length)}}
// Approximate weekly working-set landmarks [MEV, MAV low, MAV high]; secondary muscles count half a set.
const LM={ch:[8,12,20],ba:[8,14,22],sh:[6,12,20],bi:[6,10,18],tr:[4,8,16],qu:[6,10,18],ha:[4,8,14],gl:[0,4,12],ca:[6,10,16],co:[0,6,14]};
function setVol(sets){const v={};Object.keys(MU).forEach(m=>v[m]=0);sets.forEach(t=>{if(t.wu)return;const x=X(t.ex);v[x.m]+=1;x.s&&x.s.split(',').forEach(m=>{if(m in v)v[m]+=.5})});return v}
function weekVol(sessions,ws){const a=dk(ws),b=new Date(ws);b.setDate(b.getDate()+7);const z=dk(b);return setVol(sessions.filter(s=>{const k=dk(s.date);return k>=a&&k<z}).flatMap(s=>s.sets))}
function wkStreak(sessions,goal){goal=Math.max(1,+goal||3);const c={};sessions.forEach(s=>{const k=dk(mon(s.date));c[k]=(c[k]||0)+1});let d=mon(new Date()),n=0;if((c[dk(d)]||0)<goal)d.setDate(d.getDate()-7);while((c[dk(d)]||0)>=goal){n++;d.setDate(d.getDate()-7)}return n}

// ───────── Workout summary & PRs ─────────
function summarize(sess,prior,bw){const work=sess.sets.filter(t=>!t.wu),prs=[];const best=bestMap(prior,bw);
  [...new Set(work.map(t=>t.ex))].forEach(id=>{const x=X(id),ts=work.filter(t=>t.ex===id);
    if(x.mode==='time'){const p=bestSec(prior,id),b=Math.max(...ts.map(t=>t.sec||0));if(p&&b>p)prs.push({ex:id,kind:'time',val:b,prev:p});return}
    let top=null,tv=0;ts.forEach(t=>{const v=e1(load(t,bw),t.r);if(v>tv){tv=v;top=t}});const p=best[id];if(p&&tv>p)prs.push({ex:id,kind:'e1',val:tv,prev:p,w:top.w,r:top.r})});
  return{name:sess.name,date:sess.date,dur:sess.dur,sets:work.length,vol:work.reduce((a,t)=>a+(+t.w||0)*(+t.r||0),0),reps:work.reduce((a,t)=>a+(+t.r||0),0),mv:setVol(work),prs}}

// ───────── Correct or delete a finished workout ─────────
// Swaps one workout in the history for `next` (null deletes it) and works out the PR marks again, only for the exercises it touches and only from its date on.
function replaceSession(sessions,old,next,bw){const i=sessions.indexOf(old);if(i<0)return sessions;
  const ids=new Set([...old.sets,...(next?next.sets:[])].map(t=>t.ex)),from=next&&next.date<old.date?next.date:old.date,prior=[];
  const L=[...sessions.slice(0,i),...(next?[next]:[]),...sessions.slice(i+1)].sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
  return L.map(s=>{const sub={...s,sets:s.sets.filter(t=>ids.has(t.ex))};if(!sub.sets.length)return s;
    let out=s;if(s.date>=from){const hit=new Set(summarize(sub,prior.filter(p=>p.date<s.date),bw).prs.map(p=>sub.sets.find(t=>t.ex===p.ex&&!t.wu&&(p.kind==='time'?t.sec===p.val:t.w===p.w&&t.r===p.r))));
      if(sub.sets.some(t=>!!t.pr!==hit.has(t)))out={...s,sets:s.sets.map(t=>{if(!ids.has(t.ex)||!!t.pr===hit.has(t))return t;const{pr,...q}=t;return hit.has(t)?{...q,pr:1}:q})}}
    prior.push(sub);return out})}
// The same time of day on another day (a YYYY-MM-DD key), but never later than now.
function moveDate(iso,day,now=new Date()){if(dk(iso)===day)return iso;const d=new Date(iso),[y,m,q]=day.split('-').map(Number);d.setFullYear(y,m-1,q);return(d>now?new Date(now):d).toISOString()}

// ───────── Nutrition ─────────
const sumDay=a=>(a||[]).reduce((r,e)=>({kcal:r.kcal+e.kcal,p:r.p+e.p,c:r.c+e.c,f:r.f+e.f}),{kcal:0,p:0,c:0,f:0});
// Activity multipliers (Mifflin–St Jeor × activity). Labels in app.js.
const ACT={sed:1.2,light:1.375,mod:1.55,high:1.725,xhigh:1.9};
const actOf=p=>p.act&&ACT[p.act]?p.act:(+p.days||3)<=2?'light':(+p.days||3)>=6?'high':'mod';
// Rate of change, % of bodyweight per week
const RATES={cut:[.25,.5,.75,1],bulk:[.1,.25,.5]},RATE0={cut:.5,bulk:.25};
const rateOf=p=>{const d=p.diet||'maint',r=RATES[d];return r?(r.includes(+p.rate)?+p.rate:RATE0[d]):0};
const bmrOf=p=>+p.ht>=120&&+p.ht<=230&&+p.bw>0?Math.round(10*p.bw+6.25*p.ht-5*(+p.age||30)+(p.sex==='f'?-161:5)):0;
// Maintenance from weigh-in trend + logged intake over the last 21 days
function adaptMaint(S,ref){const now=new Date(),from=new Date(now);from.setDate(from.getDate()-20);const f=dk(from),t=dk(now);
  const ws=(S.weights||[]).filter(w=>w.kg>0&&w.day>=f&&w.day<=t);if(ws.length<4)return null;
  const xs=ws.map(w=>(new Date(w.day+'T12:00')-from)/864e5),span=Math.max(...xs)-Math.min(...xs);if(span<10)return null;
  const days=Object.keys(S.nutrition||{}).filter(d=>d>=f&&d<t).map(d=>sumDay(S.nutrition[d]).kcal).filter(k=>k>=800);if(days.length<10)return null;
  const n=xs.length,mx=xs.reduce((a,b)=>a+b,0)/n,my=ws.reduce((a,w)=>a+w.kg,0)/n,sl=xs.reduce((a,x,i)=>a+(x-mx)*(ws[i].kg-my),0)/xs.reduce((a,x)=>a+(x-mx)**2,0);
  const eat=days.reduce((a,b)=>a+b,0)/days.length;let k=eat-sl*7700;if(ref)k=Math.min(ref*1.25,Math.max(ref*.75,k));
  return{kcal:Math.round(k/10)*10,days:days.length,wi:n,wk:Math.round(sl*7*100)/100,eat:Math.round(eat)}}
// Daily targets. o.ad = adaptMaint result, o.day = 't' (training) | 'r' (rest), o.n = training days a week
function nutT(p,o={}){const d=p.diet||'maint',bw=+p.bw||70,age=+p.age||30,minor=age<18,bmr=bmrOf(p),form=Math.round((bmr?bmr*ACT[actOf(p)]:bw*(p.sex==='f'?31:33))/10)*10;
  const useAd=o.ad&&p.adapt!==false,maint=useAd?o.ad.kcal:form;
  let rate=rateOf(p);if(minor&&d==='cut')rate=0;if(minor&&d==='bulk')rate=Math.min(rate,.25);
  let delta=d==='cut'?-Math.min(rate/100*bw*7700/7,maint*.25):d==='bulk'?Math.min(rate/100*bw*7700/7,maint*.15):d==='recomp'&&!minor?-maint*.05:0;
  const floor=Math.max(p.sex==='f'?1200:1500,minor?maint:0);let k=Math.round((maint+delta)/10)*10,low=false;if(k<floor){k=floor;low=true}
  const ht=+p.ht/100,ref=ht&&bw/(ht*ht)>30?27.5*ht*ht:bw,pr=Math.round(ref*({bulk:2,cut:2.2,recomp:2.2,maint:1.8}[d]||1.8)),fat=Math.round(Math.max(k*.25/9,.6*ref)),c=Math.max(0,Math.round((k-pr*4-fat*9)/4));
  const r={kcal:k,p:pr,f:fat,c,maint,src:useAd?'adapt':bmr?'bmr':'bw',delta:k-maint,rate,minor,low,base:k,day:''};
  if(o.day&&p.split){const n=Math.min(6,Math.max(1,+o.n||3)),A=Math.min(k*.15,c*4*.5),dk2=Math.round((o.day==='t'?A*(7-n)/7:-A*n/7)/10)*10;
    if(k+dk2>=floor){r.kcal=k+dk2;r.c=Math.max(0,c+Math.round(dk2/4));r.day=o.day}}
  return r}
const warm=w=>[[.4,8],[.6,5],[.8,3]].map(([a,r])=>({w:Math.max(0,Math.round(w*a/2.5)*2.5),r,d:0,wu:1}));

// ───────── v4 coaching: recovery, next targets, readiness, plates ─────────
// Per-muscle recovery (0–100). Each working set adds fatigue (secondary muscles half) that fades over 72 hours.
function recovery(sessions,now=Date.now()){const f={};Object.keys(MU).forEach(m=>f[m]=0);
  for(let i=sessions.length-1;i>=0;i--){const s=sessions[i],hrs=(now-new Date(s.date))/36e5;if(hrs>96)break;if(hrs<0)continue;const k=Math.max(0,1-hrs/72);
    s.sets.forEach(t=>{if(t.wu)return;const x=X(t.ex);f[x.m]+=k;(x.s||'').split(',').forEach(m=>{if(m in f)f[m]+=k/2})})}
  const o={};Object.keys(MU).forEach(m=>o[m]=Math.max(0,Math.round(100-f[m]*11)));return o}
// Readiness from a 3-question check-in, each answer 1 (poor) to 3 (great). Returns 0–100.
const readyScore=r=>Math.round(((r.sleep||2)+(r.energy||2)+(r.sore||2)-3)/6*100);
const isLowerCompound=x=>x.t==='c'&&['qu','ha','gl'].includes(x.m);
const incOf=x=>x.e==='d'?2:x.e==='b'?2.5:isLowerCompound(x)?5:2.5;
const r25=w=>Math.round(w/2.5)*2.5;
// Next-session target from the last time this exercise was done (double progression), adjusted for readiness.
function nextTarget(last,e,x,ready,g){const L=(last||[]).filter(t=>!t.wu);if(!L.length)return null;const rep=e.rep||[8,12],low=ready!=null&&ready<40;
  if(x.mode==='time'){const sec=Math.max(...L.map(t=>+t.sec||0));const up=L.every(t=>(+t.sec||0)>=rep[1]);return{sec:low?sec:up?sec+5:sec,why:low?'Low readiness: hold what you did last time.':up?'You held the top of the range on every set. Add 5 seconds.':'Match last time and try to add a few seconds.'}}
  const w=Math.max(...L.map(t=>+t.w||0)),minR=Math.min(...L.map(t=>+t.r||0)),allTop=L.every(t=>(+t.r||0)>=rep[1]);
  // Reps in reserve (RIR) logged last time: 3+ on every set means it was easy; 0 or a failure set means it was a grind.
  const rr=L.filter(t=>t.rir!=null&&t.rir!=='').map(t=>+t.rir),easy=rr.length===L.length&&Math.min(...rr)>=3,fail=L.some(t=>t.ty==='fail')||(rr.length>0&&Math.min(...rr)===0);
  let o;if(x.mode==='bw'&&!w)o=allTop?{w:0,r:rep[1]+1,why:'You hit '+rep[1]+' reps on every set. Go for '+(rep[1]+1)+', or add a little weight.'}:{w:0,r:Math.min(rep[1],minR+1),why:'Same as last time, plus one rep per set.'};
  else if(allTop&&easy){const nw=g?nextUp(w,x,g,incOf(x)*2):w+incOf(x)*2,inc=Math.round((nw-w)*100)/100;o={w:nw,r:rep[0],why:'Every set reached '+rep[1]+' reps with 3 or more in reserve. Add '+inc+' kg.'}}
  else if(allTop){const nw=g?nextUp(w,x,g,incOf(x)):w+incOf(x),inc=Math.round((nw-w)*100)/100;o={w:nw,r:rep[0],why:'You hit '+rep[1]+' reps on every set last time. Add '+inc+' kg.'}}
  else if(fail&&minR>=rep[0]-1)o={w,r:Math.max(rep[0],minR),why:'You went to failure last time. Match those reps with 1 to 2 in reserve before adding more.'};
  else if(minR<rep[0]-1)o={w,r:rep[0],why:'Stay at '+w+' kg until every set reaches '+rep[0]+' reps.'};
  else o={w,r:Math.min(rep[1],Math.max(rep[0],minR+1)),why:'Same weight. Aim for '+Math.min(rep[1],Math.max(rep[0],minR+1))+' reps on each set.'};
  if(low&&o.w>0){o.w=Math.max(0,g?snapW(o.w*.9,x,g,'down'):r25(o.w*.9));o.why='Low readiness today: 10% lighter and one set fewer. Quality over load.'}
  return o}
// A personal-record (PR) attempt for the last working set, when today looks like a good day for one
// and today's target alone would not beat the best (then one or two more reps at the same weight would).
// Good day: readiness check-in of 70+, or no check-in and 2+ reps in reserve on every set last time. Never on an easy week.
// Returns {w,r,best,next,ready} where w × r beats the best estimated 1-rep max by at least 0.5%, or null.
const isBest=(tg,x,best)=>!!(tg&&tg.w>0&&x.mode==='wr'&&best>0&&e1(tg.w,tg.r||8)>=best*1.005);
function prChance(last,tg,x,best,ready,deload){const L=(last||[]).filter(t=>!t.wu);if(deload||!tg||!(tg.w>0)||x.mode!=='wr'||!(best>0)||!L.length)return null;
  const rr=L.filter(t=>t.rir!=null&&t.rir!=='').map(t=>+t.rir),slack=rr.length===L.length&&Math.min(...rr)>=2;
  if(ready!=null?ready<70:!slack)return null;const goal=best*1.005,r0=tg.r||8;
  if(e1(tg.w,r0)>=goal)return null; // the target itself is already a new best
  const r=Math.floor(30*(goal/tg.w-1))+1;if(r>r0&&r<=r0+2)return{w:tg.w,r,best:Math.round(best),next:Math.round(e1(tg.w,r)),ready};
  return null}
// ───────── Equipment types and the user's gym ─────────
// Finer equipment than Gym / Dumbbell / Bodyweight, so a quick swap can avoid a busy or missing station.
const EQ_BB=new Set(['Barbell Bench Press','Incline Barbell Press','Barbell Row','T-Bar Row','Overhead Press','Barbell Curl','Close-Grip Bench Press','Skull Crusher','Back Squat','Front Squat','Romanian Deadlift','Deadlift','Barbell Hip Thrust','Sumo Deadlift','Trap Bar Deadlift','Good Morning']);
const EQ_CABLE=new Set(['Cable Fly','Lat Pulldown','Seated Cable Row','Straight-Arm Pulldown','Cable Lateral Raise','Face Pull','Cable Curl','Triceps Pushdown','Cable Pull-Through','Cable Crunch','Pallof Press','Glute Kickback']);
const EQ_MACH=new Set(['Machine Chest Press','Machine Shoulder Press','Leg Press','Hack Squat','Leg Extension','Lying Leg Curl','Standing Calf Raise','Seated Calf Raise','Preacher Curl','Seated Leg Curl','Pec Deck']);
const FDB_EQT={barbell:'barbell','e-z curl bar':'barbell',cable:'cable',machine:'machine',dumbbell:'dumbbell',kettlebells:'kettlebell','body only':'body',bands:'band'};
// barbell | cable | machine | dumbbell | kettlebell | body | band | other
const BAR_RX=/barbell|\bbb\b|back squat|front squat|^deadlift|sumo deadlift|overhead press|good morning|close-grip bench|skull crusher|ez[- ]?bar|smith|bench press|hip thrust|t-bar/i;
function eqT(x){if(!x)return'other';if(x.src==='fdb')return FDB_EQT[x.eqName]||'other';
  if(EQ_BB.has(x.n))return'barbell';if(EQ_CABLE.has(x.n))return'cable';if(EQ_MACH.has(x.n))return'machine';if(x.n==='Kettlebell Swing')return'kettlebell';
  if(x.e==='g'&&BAR_RX.test(x.n||'')&&!/dumbbell|cable|kettlebell|band|(?<!smith )machine/i.test(x.n||''))return'barbell'; // custom exercises and anything named like a barbell lift
  return x.e==='d'?'dumbbell':x.e==='b'?'body':'other'}
// Equipment types the user can mark as missing at their gym (Settings → My gym).
const GYM_KIT=[['barbell','Barbells and racks'],['cable','Cable stations'],['machine','Machines'],['dumbbell','Dumbbells'],['kettlebell','Kettlebells']];
const PLATE_ALL=[25,20,15,10,5,2.5,2,1.25,1,0.5];
const GYM0={plates:[25,20,15,10,5,2.5,1.25],bar:20,db:2,no:[]};
const gymOf=p=>{const g={...GYM0,...((p&&p.gym)||{})};if(!Array.isArray(g.plates)||!g.plates.length)g.plates=GYM0.plates;return g};
const hasKit=(g,x)=>!(g.no||[]).includes(eqT(x));
// Loads per side that the plates can make (any number of each plate), in 0.25 kg units, cached per plate set.
const _sides={};
function sideLoads(set){const k=set.join(',');if(_sides[k])return _sides[k];const N=1000,ok=new Uint8Array(N+1);ok[0]=1;const u=set.map(p=>Math.round(p*4)).filter(v=>v>0);
  for(let i=1;i<=N;i++)for(const v of u)if(v<=i&&ok[i-v]){ok[i]=1;break}const out=[];for(let i=0;i<=N;i++)if(ok[i])out.push(i/4);return _sides[k]=out}
// Round a weight to one this gym can load. mode: 'up' (at least w), 'down' (at most w) or 'near'.
function snapW(w,x,g,mode='near'){w=+w||0;if(!(w>0))return w;g=g||GYM0;const t=eqT(x);
  const pick=(c,step)=>{const lo=Math.floor(c/step+1e-9)*step,hi=Math.ceil(c/step-1e-9)*step;return mode==='up'?hi:mode==='down'?lo:(c-lo<=hi-c?lo:hi)};
  if(t==='barbell'){const bar=g.bar||20;if(w<=bar)return bar;const side=(w-bar)/2,L=sideLoads(g.plates);let lo=0,hi=L[L.length-1];
    for(const s of L){if(s<=side+1e-9)lo=s;if(s>=side-1e-9){hi=s;break}}const s=mode==='up'?hi:mode==='down'?lo:(side-lo<=hi-side?lo:hi);return Math.round((bar+2*s)*100)/100}
  if(t==='dumbbell'||t==='kettlebell')return Math.max(g.db||2,Math.round(pick(w,g.db||2)*100)/100);
  return Math.round(pick(w,2.5)*100)/100}
// The next loadable weight above w (used when a target goes up).
const nextUp=(w,x,g,inc)=>{let n=snapW(w+inc,x,g,'up');if(n<=w)n=snapW(w+inc+.25,x,g,'up');return n};
// ───────── Quick swap when a station is busy ─────────
// Higher is a better stand-in: same movement, different equipment, done before, same type, core exercise.
function altScore(o,x,done){const to=eqT(o),tx=eqT(x);return(x.pat===o.pat?4:0)+(tx!==to&&['barbell','machine','cable'].includes(to)?2:0)+(done&&done.has(x.id)?2:0)+(x.t===o.t?1:0)+(x.mode===o.mode?.5:0)+(x.src==='seed'?1.5:x.src==='custom'?1:0)}
function quickAlts(o,{inW,okEq,g,done,n=3}){const tm=o.mode==='time';
  return EX.filter(x=>x.id!==o.id&&x.m===o.m&&(x.mode==='time')===tm&&okEq(x)&&hasKit(g,x)&&!inW(x.id)&&!['stretching','cardio'].includes(x.cat))
    .map(x=>({x,s:altScore(o,x,done)})).sort((a,b)=>b.s-a.s||(a.x.n<b.x.n?-1:1)).slice(0,n).map(q=>q.x)}
// Rough strength of each equipment type relative to a barbell (dumbbells per hand), for a first-time starting weight.
const EQF={barbell:1,machine:1.1,cable:.7,dumbbell:.42,kettlebell:.42};
function estStart(o,x,e1o,rep,g){const a=EQF[eqT(o)],b=EQF[eqT(x)];if(!a||!b||!(e1o>0)||x.mode!=='wr'||x.pat!==o.pat)return null;
  const r=Math.round(((rep||[8,12])[0]+(rep||[8,12])[1])/2),w=snapW(e1o*b/a*.9/(1+r/30),x,g,'down');return w>0?{w,r}:null}
// Barbell detection for the plate calculator.
const isBarbell=x=>eqT(x)==='barbell';
function plates(total,bar=20,set=[25,20,15,10,5,2.5,1.25]){set=[...set].sort((a,b)=>b-a);let side=(total-bar)/2;const out=[];if(!(side>0))return{out,left:0};for(const p of set){while(side>=p-1e-9){out.push(p);side-=p}}return{out,left:Math.round(side*2*100)/100}}

// ───────── Training blocks, easy (deload) weeks and recaps ─────────
// A block is N weeks; with auto on, the last week is an easy week. S.deloadWk forces an easy week now.
function blockInfo(S,now=new Date()){const b=S.block;const wk=dk(mon(now));const forced=S.deloadWk===wk;if(!b||!b.len)return forced?{n:null,len:null,deload:true,forced:true}:null;
  const w=Math.max(0,Math.round((mon(now)-mon(b.start+'T12:00:00'))/(7*864e5))),n=w%b.len+1;return{n,len:b.len,deload:forced||(b.auto!==false&&n===b.len),forced,left:b.len-n}}
// Signs that an easy week would help. Returns reasons; suggest when there are 2 or more.
function deloadSignals(S,now=Date.now()){const out=[],P={bw:S.profile.bw,age:S.profile.age||30,sex:S.profile.sex||'m'};
  const rd=Object.entries(S.ready||{}).filter(([k])=>now-new Date(k+'T12:00:00')<7*864e5).map(([,v])=>v);
  if(rd.length>=2&&rd.reduce((a,b)=>a+b,0)/rd.length<45)out.push('Your readiness has been low this week');
  const recent=S.sessions.filter(s=>now-new Date(s.date)<35*864e5),ids=[...new Set(recent.flatMap(s=>s.sets.filter(t=>!t.wu).map(t=>t.ex)))];let stalled=0;
  ids.forEach(id=>{if(X(id).mode==='time')return;const h=exHistory(recent,id,P.bw).map(q=>q.e1);if(h.length<3)return;const last3=h.slice(-3),before=Math.max(...h.slice(0,-3),0);if(Math.max(...last3)<=Math.max(before,last3[0])*1.005)stalled++});
  if(stalled>=3)out.push(stalled+' lifts have not improved in their last 3 sessions');
  let wks=0,d=mon(new Date(now));const c={};S.sessions.forEach(s=>{const k=dk(mon(s.date));c[k]=(c[k]||0)+1});const last=S.lastDeload||'';
  while((c[dk(d)]||0)>0&&dk(d)>last){wks++;d.setDate(d.getDate()-7)}
  if(wks>=6)out.push('You have trained hard for '+wks+' weeks in a row without an easy week');
  return out}
// Summary of one calendar month for the recap card.
function recap(S,y,m){const P={bw:S.profile.bw,age:S.profile.age||30,sex:S.profile.sex||'m'},a=new Date(y,m,1),b=new Date(y,m+1,1);
  const ss=S.sessions.filter(s=>{const d=new Date(s.date);return d>=a&&d<b}),prior=S.sessions.filter(s=>new Date(s.date)<a),work=ss.flatMap(s=>s.sets.filter(t=>!t.wu));
  const vol=work.reduce((x,t)=>x+(+t.w||0)*(+t.r||0),0),mv=setVol(work),top=Object.keys(mv).sort((p,q)=>mv[q]-mv[p]).filter(k=>mv[k]>0).slice(0,3);
  const before=bestMap(prior,P.bw),now=bestMap(ss,P.bw),gains=Object.keys(now).map(k=>{const id=isNaN(k)?k:+k;return{id,now:now[k],was:before[k]||0}}).filter(g=>g.was&&g.now>g.was).sort((p,q)=>(q.now/q.was)-(p.now/p.was)).slice(0,3);
  const days=new Set(ss.map(s=>dk(s.date))).size,mins=ss.reduce((x,s)=>x+(s.dur||0),0),prs=work.filter(t=>t.pr).length,cardio=(S.cardio||[]).filter(c=>{const d=new Date(c.day+'T12:00:00');return d>=a&&d<b});
  return{y,m,n:ss.length,days,vol,sets:work.length,mins,prs,top,mv,gains,cardio:cardio.length,cardioMin:cardio.reduce((x,c)=>x+c.min,0)}}

// ───────── Meal and snack ideas for what is left today ─────────
// Food preferences: profile.food = {kosher, wait (hours between meat and dairy), eat: any|pesc|veg|vegan, no: [w gluten, l lactose, n nuts, e eggs, f fish]}
const FOOD0={kosher:false,wait:6,eat:'any',no:[]};
const foodOf=p=>({...FOOD0,...((p&&p.food)||{})});
// Meat or dairy from a food's name (for foods logged without a kind), in English or Hebrew.
const MEAT_RX=/chicken|beef|\bmeat|turkey|schnitzel|burger|steak|kebab|shawarma|pargit|lamb|veal|salami|pastrami|hot ?dog|sausage|meatball|liver|עוף|בשר|הודו|שניצל|המבורגר|סטייק|קבב|שווארמה|פרגית|כבש|עגל|סלמי|פסטרמה|נקניק|קציצ|כבד/i;
const DAIRY_RX=/(?<!(?:soy|almond|oat|coconut|rice) )milk|yog(?:h)?urt|cheese|cottage|labneh|whey|cream|(?<!peanut |almond |nut )butter|parmesan|חלב|יוגורט|גבינ|קוטג|לבנה|שמנת|חמאה|מעדן|פרמזן/i;
const kindOf=e=>e.k||(MEAT_RX.test(e.name||e.n||'')&&!/vegan|plant|טבעוני|צמחי/i.test(e.name||e.n||'')?'m':DAIRY_RX.test(e.name||e.n||'')?'d':'p');
// Hours since the last meat food logged today (entry ids are the time they were logged), or null.
function meatAgo(list,now=Date.now()){let t=0;(list||[]).forEach(e=>{if(kindOf(e)==='m'&&+e.id>t&&+e.id<=now)t=+e.id});return t?(now-t)/36e5:null}
const okIdea=(x,F)=>{const t=x.t||'';if(F.eat==='vegan'&&!t.includes('g'))return false;if(F.eat==='veg'&&!/[vg]/.test(t))return false;if(F.eat==='pesc'&&x.k==='m')return false;
  return!(F.no||[]).some(a=>t.includes(a))};
const SLOT_CAP={b:700,l:900,d:900,s:400};
// Rank ideas for the remaining macros. rem = {kcal,p,c,f} left today. Returns [{...idea, m (portion multiplier), kcal,p,c,f scaled}].
// Low on calories but short on protein: only lean, high-protein ideas. Kosher: no dairy until the meat wait has passed.
function mealIdeas(list,rem,slot,F,o={}){F={...FOOD0,...(F||{})};const lean=rem.kcal<150&&rem.p>=15,cap=lean?260:Math.min(rem.kcal+40,SLOT_CAP[slot]||900);if(!lean&&rem.kcal<120)return[];
  const noDairy=F.kosher&&o.meatH!=null&&o.meatH<(+F.wait||6),remP=Math.max(0,rem.p),hiP=rem.kcal>0&&remP*4/rem.kcal>.35;
  const out=[];list.forEach(x=>{if(!x.own&&!okIdea(x,F))return;if(noDairy&&kindOf(x)==='d')return;if(lean&&x.p*4/x.kcal<.45)return;
    const k=[1.5,1.25,1,.75,.5].find(v=>x.kcal*v<=cap&&(v<=1||!x.own));if(!k)return;const q={kcal:Math.round(x.kcal*k),p:Math.round(x.p*k),c:Math.round(x.c*k),f:Math.round(x.f*k)};
    const pf=remP>10?Math.min(q.p,remP)/remP:.3,fill=Math.min(1,q.kcal/cap),over=Math.max(0,q.c-Math.max(0,rem.c))/60+Math.max(0,q.f-Math.max(0,rem.f))/25;
    const sc=1.6*pf+.8*fill+((x.s||'').includes(slot)?.6:0)-over+(hiP?q.p*4/q.kcal:0)+(x.own?.3:0)+(k===1?.1:0);out.push({...x,m:k,...q,sc})});
  return out.sort((a,b)=>b.sc-a.sc).slice(0,o.n||3)}

// ───────── Weekly check-in (last full week) ─────────
function weekCheck(S,now=new Date()){const b=mon(now),a=new Date(b);a.setDate(a.getDate()-7);const pa=new Date(a);pa.setDate(pa.getDate()-7);const A=dk(a),B=dk(b),PA=dk(pa),inW=k=>k>=A&&k<B;
  const p=S.profile||{},ss=S.sessions.filter(s=>inW(dk(s.date))),work=ss.flatMap(s=>s.sets.filter(t=>!t.wu)),done=new Set(ss.map(s=>dk(s.date))).size;
  const planned=Object.keys(S.sched||{}).filter(inW).length,prs=work.filter(t=>t.pr).length;
  const rd=Object.entries(S.ready||{}).filter(([k])=>inW(k)).map(([,v])=>v),ready=rd.length?Math.round(rd.reduce((x,y)=>x+y,0)/rd.length):null;
  const avgW=f=>{const w=(S.weights||[]).filter(q=>q.kg&&f(q.day));return w.length?w.reduce((x,q)=>x+q.kg,0)/w.length:null},wNow=avgW(inW),wBefore=avgW(k=>k>=PA&&k<A);
  const dw=wNow!=null&&wBefore!=null?Math.round((wNow-wBefore)*10)/10:null,nWi=(S.weights||[]).filter(q=>q.kg&&inW(q.day)).length;
  const tg=nutT(p),days=Object.keys(S.nutrition||{}).filter(k=>inW(k)&&(S.nutrition[k]||[]).length),tot=days.map(k=>sumDay(S.nutrition[k]));
  const kcal=tot.length?Math.round(tot.reduce((x,t)=>x+t.kcal,0)/tot.length):null,pHit=tot.filter(t=>t.p>=tg.p*.9).length;
  const hl=(S.habits&&S.habits.list)||[],hd=hl.length?Math.round(100*Object.entries((S.habits&&S.habits.log)||{}).filter(([k])=>inW(k)).reduce((x,[,l])=>x+l.filter(id=>hl.some(q=>q.id===id)).length,0)/(hl.length*7)):null;
  const any=ss.length>0||tot.length>0||nWi>0||rd.length>0;
  // Up to 4 tips, most useful first.
  const tips=[],d=p.diet||'maint',exp=Math.round(rateOf(p)/100*(+p.bw||70)*10)/10,sm=p.adapt!==false;
  if(planned>0)tips.push(done>=planned?'All '+planned+' planned workouts done. Great consistency.':'You trained '+done+' of '+planned+' planned days. If that is too many, pick fewer days in your Profile, or do a 30-minute Quick workout on busy days.');
  if(prs>0)tips.push(prs===1?'A new personal record last week. Nice work.':prs+' new personal records last week. Nice work.');
  if(ready!=null&&rd.length>=2&&ready<50)tips.push('Readiness averaged '+ready+'. Put sleep first this week, and take an easy week if it stays low.');
  if((d==='cut'||d==='bulk')&&dw!=null){const a2=Math.abs(dw);
    if(d==='cut')tips.push(dw>-.1?(sm?'Your weight did not drop this week. One week can be water. If it holds, Smart adjust lowers your target.':'Your weight did not drop this week. One week can be water. If it holds for another week, eat about 150 kcal less a day.')
      :dw<-exp*1.6&&a2>=.5?'You lost '+a2+' kg, faster than your plan of '+exp+' kg a week. Eat a little more to protect your strength.':'You lost '+a2+' kg. Right on pace.');
    else tips.push(dw<.05?'Your weight did not go up this week. Add about 150 kcal a day, for example a banana with peanut butter.':dw>exp*1.8&&dw>=.4?'You gained '+dw+' kg, faster than planned. Trim about 150 kcal a day to keep the gain lean.':'You gained '+dw+' kg. Right on pace.')}
  else if((d==='cut'||d==='bulk')&&nWi<2)tips.push('Weigh in at least twice a week, in the morning, to see your trend.');
  if(tot.length>=3&&pHit<tot.length-1)tips.push('Protein reached your target on '+pHit+' of '+tot.length+' logged days. A protein snack such as Greek yogurt, cottage cheese or tuna closes the gap.');
  else if(tot.length<3)tips.push(tot.length?'You logged food on '+tot.length+(tot.length===1?' day':' days')+'. Log at least 4 days a week so your calorie target can learn from you.':'Log your food on at least 4 days a week so your calorie target can learn from you.');
  return{from:A,to:B,key:B,any,done,planned,sets:work.length,prs,ready,dw,nWi,kcal,tk:tg.kcal,logged:tot.length,pHit,habits:hd,tips:tips.slice(0,4)}}

// ───────── Storage: IndexedDB (overload_db) with in-memory fallback ─────────
// Phones can drop the database connection while the app is in the background. tx() reopens it and tries once more.
const DB=(()=>{let db=null;const mem={kv:{},photos:{}};
  const open=()=>new Promise(res=>{const id=setTimeout(()=>res(false),8000),end=v=>{clearTimeout(id);res(v)};
    try{const r=indexedDB.open('overload_db',1);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('photos'))d.createObjectStore('photos',{keyPath:'id'})};
      r.onsuccess=()=>{db=r.result;db.onversionchange=()=>db.close();end(true)};r.onerror=()=>end(false);r.onblocked=()=>end(false)}catch(e){end(false)}});
  const run=(st,mode,fn)=>new Promise((res,rej)=>{const t=db.transaction(st,mode),q=fn(t.objectStore(st));if(mode==='readwrite'&&t.commit)t.commit(); // finishes even if the page is closing
    t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)});
  const tx=async(...a)=>{try{return await run(...a)}catch(e){if(e&&e.name==='QuotaExceededError'||!await open())throw e;return run(...a)}};
  return{open,ok:()=>!!db,
    get:(st,k)=>db?tx(st,'readonly',s=>s.get(k)):Promise.resolve(mem[st][k]),
    put:(st,v,k)=>db?tx(st,'readwrite',s=>k===undefined?s.put(v):s.put(v,k)):(mem[st][k===undefined?v.id:k]=v,Promise.resolve()),
    del:(st,k)=>db?tx(st,'readwrite',s=>s.delete(k)):(delete mem[st][k],Promise.resolve()),
    all:st=>db?tx(st,'readonly',s=>s.getAll()):Promise.resolve(Object.values(mem[st])),
    clear:st=>db?tx(st,'readwrite',s=>s.clear()):(mem[st]={},Promise.resolve()),
    // One transaction, so either everything is written or nothing changes.
    putState:(v,stamp)=>tx('kv','readwrite',s=>{s.put(stamp,'stamp');return s.put(v,'state')}),
    replaceAll:(st,list)=>db?tx(st,'readwrite',s=>{s.clear();list.forEach(v=>s.put(v))}):(mem[st]=Object.fromEntries(list.map(v=>[v.id,v])),Promise.resolve())}})();
const LS_OLD=['forge:v2','forge:v1'],LS_FALLBACK='overload:state';
// Fill in anything missing or of the wrong type, so damaged or very old data cannot stop the app from opening.
const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),list=v=>Array.isArray(v)?v.filter(isObj):[];
// First exercise, from k onwards (then from the top), that still has a set to do; -1 when all are done.
const openFrom=(ex,k)=>{for(let j=0;j<ex.length;j++){const i=(k+j)%ex.length;if(ex[i].sets.some(q=>!q.d))return i}return -1};
// The exercise you are on. It is kept in the workout (active.cur), so both views, leaving and reopening share it.
// A workout saved without it continues from the last exercise with a ticked set.
const curEx=a=>{if(Number.isInteger(a.cur)&&a.ex[a.cur])return a.cur;let k=a.ex.length-1;while(k>0&&!a.ex[k].sets.some(q=>q.d))k--;return Math.max(0,openFrom(a.ex,Math.max(0,k)))};
// Tick a set and move on: stay while sets are left here, else the partner in a superset or the next exercise with sets left.
function tickSet(a,ei,si){const e=a.ex[ei],q=e.sets[si],sets=e.sets.map((t,j)=>j!==si?t:{...t,d:1});
  // An empty weight on the next set takes the weight just lifted.
  const ns=sets.findIndex(t=>!t.d);if(ns>=0&&X(e.id).mode!=='time'&&sets[ns].w===''&&!q.wu===!sets[ns].wu)sets[ns]={...sets[ns],w:q.w};
  const ex=a.ex.map((o,k)=>k!==ei?o:{...o,sets}),left=k=>ex[k].sets.some(t=>!t.d);let cur=ei;
  if(e.ss){const g=ex.map((o,k)=>o.ss===e.ss?k:-1).filter(k=>k>=0),p=g.indexOf(ei),n=g.map((_,j)=>g[(p+j+1)%g.length]).find(left);if(n!=null)return{...a,ex,cur:n}}
  if(!left(ei)){const k=openFrom(ex,ei+1);if(k>=0)cur=k}
  return{...a,ex,cur}}
function cleanState(s){if(!isObj(s))return null;const o={...s};
  ['sched','nutrition','notes','lessons','ready','myFoods'].forEach(k=>{if(!isObj(o[k]))o[k]={}});
  ['cardio','weights','meals'].forEach(k=>o[k]=list(o[k]));
  o.custom=list(o.custom).filter(c=>c.id!=null&&typeof c.n==='string'&&MU[c.m]);
  o.plan=list(o.plan).map(d=>({...d,ex:list(d.ex).map(e=>Array.isArray(e.rep)?e:{...e,rep:[8,12]})}));
  o.sessions=list(o.sessions).filter(q=>Array.isArray(q.sets)&&!isNaN(new Date(q.date))).map(q=>({...q,sets:list(q.sets)}));
  o.nutrition=Object.fromEntries(Object.entries(o.nutrition).map(([k,v])=>[k,list(v)]));
  if(!isObj(o.habits)||!Array.isArray(o.habits.list)||!isObj(o.habits.log))delete o.habits;
  if(o.active&&!(isObj(o.active)&&Array.isArray(o.active.ex)&&o.active.ex.every(e=>isObj(e)&&Array.isArray(e.sets))))o.active=null;
  if(!isObj(o.profile))o.profile=null;return o}
// Has this phone used Forge before? Then a database that will not open is a fault, not a new user.
const usedBefore=()=>{try{return['gym_app_tutorial_completed','forge:seen','overload:migrated'].some(k=>localStorage.getItem(k))}catch(e){return false}};
// Throws when saved data exists but cannot be read. The caller must not start empty then: that would overwrite it.
async function loadState(){
  const ok=await DB.open();let s=null;
  if(ok)s=await DB.get('kv','state');
  else{try{s=JSON.parse(localStorage.getItem(LS_FALLBACK))}catch(e){}if(!s&&usedBefore())throw new Error('storage unavailable')}
  if(!s){for(const k of LS_OLD){try{const v=JSON.parse(localStorage.getItem(k));if(v&&v.profile){s=v;s._migratedFrom=k;break}}catch(e){}}
    if(s){try{ok?await DB.put('kv',s,'state'):localStorage.setItem(LS_FALLBACK,JSON.stringify(s));localStorage.setItem('overload:migrated',new Date().toISOString())}catch(e){}}}
  _seen=ok?await DB.get('kv','stamp'):undefined;return cleanState(s)}
// Every save carries a stamp. A stamp this window has not seen means another open window (or the browser tab) saved since.
let _seen;const WIN=Math.random().toString(36).slice(2);let _n=0;
const savedElsewhere=async()=>{try{return DB.ok()&&(await DB.get('kv','stamp'))!==_seen}catch(e){return false}};
// Resolves to false when the data could not be written.
async function saveState(s){try{if(DB.ok()){const st=WIN+(++_n),old=_seen;_seen=st;try{await DB.putState(s,st)}catch(e){if(_seen===st)_seen=old;throw e}}else localStorage.setItem(LS_FALLBACK,JSON.stringify(s));return true}catch(e){console.warn('save failed',e);return false}}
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
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);return await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error('Could not encode')),'image/jpeg',q))}finally{URL.revokeObjectURL(url)}}
const blobToData=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});
const dataToBlob=async d=>(await fetch(d)).blob();
async function buildBackup(S){const ph=await DB.all('photos');return{app:'overload',v:3,exported:new Date().toISOString(),state:S,photos:await Promise.all(ph.map(async p=>({id:p.id,day:p.day,pose:p.pose,data:await blobToData(p.blob)})))}}
async function readBackup(d){let state,photos=null;
  if(d&&(d.app==='overload'||d.app==='forge')&&d.state){state=d.state;photos=d.photos||[]}else if(d&&d.profile&&d.sessions&&d.plan)state=d;else throw new Error('bad');
  state=cleanState(state);if(!state)throw new Error('bad');
  // Decode every photo first. Only then replace the ones on the phone, so a damaged file changes nothing.
  if(photos){const ph=[];for(const p of photos){if(p&&p.id!=null&&typeof p.data==='string'&&p.data.startsWith('data:image/'))ph.push({id:p.id,day:p.day,pose:p.pose||'Front',blob:await dataToBlob(p.data)})}await DB.replaceAll('photos',ph)}
  return state}

if(typeof module!=='undefined')module.exports={prChance,isBest,mealIdeas,weekCheck,kindOf,meatAgo,foodOf,nutT,adaptMaint,bmrOf,actOf,rateOf,sumDay,quickAlts,estStart,eqT,snapW,nextUp,gymOf,sideLoads,altScore,gen,blockInfo,deloadSignals,recap,quickGen,safePlan,rankPrograms,recovery,nextTarget,plates,readyScore,EX,X,e1,liftScore,ageF,bestMap,muscleScores,summarize,progPlan,mkSched,weekVol,wkStreak,extendSched,cleanState,dk,curEx,tickSet,replaceSession,moveDate};
