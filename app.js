// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
const COPY_YEAR=2026;
const DH=[{id:'h1',name:'Water (2.5 L)'},{id:'h2',name:'8,000 steps'},{id:'h3',name:'Creatine'},{id:'h4',name:'Sleep 7h+'}];
const fresh={profile:null,plan:[],sessions:[],active:null,sched:{},cardio:[],nutrition:{},weights:[],habits:{list:DH,log:{}},notes:{},custom:[],lessons:{},programId:null,ready:{},meals:[],myFoods:{}};
const today=()=>dk(new Date());
// Builds a live exercise with today's target (double progression, adjusted for readiness) pre-filled.
const mkEx=(s,e,ready,deload)=>{const x=X(e.id),g=gymOf(s.profile),pv=lastSets(s.sessions,e.id).sets.filter(t=>!t.wu);let tg=nextTarget(pv,e,x,ready,g);const n=e.sets||3;let cnt=ready!=null&&ready<40&&n>2?n-1:n;
  if(deload){cnt=Math.max(1,Math.ceil(n/2));const lw=Math.max(0,...pv.map(t=>+t.w||0));tg=pv.length?{...(tg||{}),w:lw?snapW(lw*.9,x,g,'near'):(tg?tg.w:0),r:e.rep?e.rep[0]:(tg?tg.r:8),sec:tg&&tg.sec,why:'Easy week: half the sets and about 10% lighter so fatigue can clear.'}:tg}
  const best=bestMap(s.sessions,+s.profile.bw||75)[e.id],pc=prChance(pv,tg,x,best,ready,deload),nb=!deload&&isBest(tg,x,best);
  return{id:e.id,ss:e.ss,rep:e.rep,rest:e.rest,tg,pc,nb,sets:Array.from({length:cnt},(_,j)=>{const q=pv[j]||pv[pv.length-1];return x.mode==='time'?{sec:tg?tg.sec:q?q.sec:(e.rep?e.rep[0]:30),d:0}:{w:tg&&tg.w?tg.w:q?q.w:'',r:tg?tg.r:q?q.r:(e.rep?e.rep[1]:10),d:0}})}};
const defEx=id=>({id,sets:3,rep:X(id).t==='c'?[8,12]:[10,15]});
const togHabit=(setS,day,id)=>setS(s=>{const l=s.habits.log[day]||[];return{...s,habits:{...s.habits,log:{...s.habits.log,[day]:l.includes(id)?l.filter(x=>x!==id):[...l,id]}}}});
const habStreak=(S,id)=>{let d=new Date(),n=0;d.setHours(12);if(!(S.habits.log[dk(d)]||[]).includes(id))d.setDate(d.getDate()-1);while((S.habits.log[dk(d)]||[]).includes(id)){n++;d.setDate(d.getDate()-1)}return n};
const P_=S=>({bw:S.profile.bw,age:S.profile.age||30,sex:S.profile.sex||'m'});
const Thumb=({x,s=44})=>x.img&&x.img.length?h`<img src=${imgUrl(x.img[0])} alt="" loading="lazy" className="rounded-lg bg-white object-cover shrink-0" style=${{width:s,height:s}} onError=${e=>{e.target.style.visibility='hidden'}}/>`:h`<div className="rounded-lg bg-well shrink-0 flex items-center justify-center text-[11px] font-bold" style=${{width:s,height:s,color:PRI}}>${T(MU[x.m]).slice(0,2)}</div>`;

// ───────── Onboarding ─────────
const Q_GOAL=[['muscle','Build muscle','Grow and shape muscle with moderate reps','body'],['strength','Get stronger','Lift heavier on the big barbell lifts','trophy'],['fat','Lose fat and get fit','Higher reps, circuits and conditioning','flame'],['general','Stay healthy and active','Balanced training that fits a busy life','check'],['athletic','Athletic performance','Power, speed and strength for sport','up']];
const Q_LEVEL=[['new','Brand new','I have never followed a training plan'],['beginner','Under a year','I know the basics'],['intermediate','1–3 years','I train consistently'],['advanced','3+ years','I know my numbers and how to progress']];
const Q_EQUIP=[['g','gym','Full gym','Barbells, machines and cables'],['g','homegym','Home gym','Barbell, rack, bench and dumbbells'],['d','db','Dumbbells or kettlebells','A few weights and maybe a bench'],['b','min','Minimal or none','Bodyweight, bands or a pull-up bar']];
const Q_FOCUS=[['ch','Chest'],['ba','Back'],['sh','Shoulders'],['bi','Biceps'],['tr','Triceps'],['qu','Quads'],['gl','Glutes'],['ha','Hamstrings'],['co','Core']];
const Q_LIMIT=[['knees','Knees'],['back','Lower back'],['shoulders','Shoulders'],['wrists','Wrists']];
const WDN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const OptBtn=({on,act,t,d,icon})=>h`<button onClick=${on} aria-pressed=${act} className=${cls('tap w-full text-left rounded-2xl border p-4 mb-2 flex items-center gap-3',act?'border-brand bg-brand/10':'border-line bg-card')}>${icon&&h`<span className=${cls('w-10 h-10 rounded-xl flex items-center justify-center shrink-0',act?'bg-brand text-onb':'bg-well text-mute')}><${Ic} n=${icon} s=${20}/></span>`}<span className="flex-1 min-w-0"><span className="block font-semibold">${t}</span><span className="block text-sm text-mute">${d}</span></span>${act&&h`<span className="text-brand shrink-0"><${Ic} n="check" s=${20} w=${3}/></span>`}</button>`;
function Onboard({init,onDone,cancel}){const[st,setSt]=useState(init?1:0);const[choice,setChoice]=useState(null);
  useBack(()=>st>(init?1:0)?setSt(st-1):cancel&&cancel(),st>(init?1:0)||!!cancel);
  const[p,setP]=useState(()=>{const i=init||{};return{goal:'muscle',level:'beginner',equip:'g',days:3,min:60,focus:[],limits:[],bw:75,age:30,sex:'m',...i,kit:i.kit||{g:'gym',d:'db',b:'min'}[i.equip||'g'],wd:i.wd||WD[i.days||3]}});
  const up=o=>setP(q=>({...q,...o})),tog=(k,v)=>setP(q=>({...q,[k]:q[k].includes(v)?q[k].filter(x=>x!==v):[...q[k],v]}));
  const valid=+p.bw>25&&+p.bw<350&&+p.age>=13&&+p.age<=100&&+p.ht>=120&&+p.ht<=230,N=8,dv=p.diet||DIET0[p.goal]||'maint';
  const[all,setAll]=useState(false);const ranked=useMemo(()=>st===N?rankPrograms({...p,age:+p.age}):[],[st]);
  const sel=choice||'custom';
  const H=({t,s})=>h`<h1 className="d text-[34px] leading-[1.02] mb-1">${t}</h1>${s&&h`<p className="text-mute mb-5">${s}</p>`}`;
  const next=()=>st<N?setSt(st+1):onDone({...p,name:(p.name||'').trim(),bw:+p.bw,age:+p.age,ht:Math.round(+p.ht),diet:dv,days:(p.wd||[]).length||p.days},sel);
  let body;
  if(st===0)body=h`<div className="flex-1 flex flex-col justify-center"><div className="flex items-start justify-between"><${Logo} s=${84}/><div className="flex bg-card hair rounded-full p-1 text-sm font-semibold" role="group" aria-label="Language">${[['en','English'],['he','עברית']].map(([k,l])=>h`<button key=${k} translate="no" aria-pressed=${LANG===k} onClick=${()=>LANG!==k&&setLang(k)} className=${cls('tap px-3 py-1.5 rounded-full',LANG===k?'bg-well text-fg':'text-mute')}>${l}</button>`)}</div></div><h1 className="d text-[56px] leading-[.92] mt-6 mb-3">Train smarter.<br/><span className="text-brand">Lift more.</span></h1><p className="text-mute text-lg mb-6">Answer a few questions and Forge builds your plan, sets your targets every session and tracks your progress.</p>
    ${[['cal','28 coach-built programs, or a plan made just for you'],['up','Smart weight and rep targets each workout'],['body','Muscle recovery and readiness check-ins'],['chart','Strength score, PRs and volume tracking']].map(([i,t])=>h`<div key=${t} className="flex items-center gap-3 mb-3"><span className="w-9 h-9 rounded-xl bg-brand/15 text-brand flex items-center justify-center shrink-0"><${Ic} n=${i} s=${18}/></span><span>${t}</span></div>`)}
    <p className="text-xs text-dim mt-4">Everything stays on this device. No account needed.</p><p className="text-xs text-dim mt-1">© ${COPY_YEAR} Nir Amar. All rights reserved.</p></div>`;
  else if(st===1)body=h`<${H} t="What is your main goal?" s="We use this to pick rep ranges, exercises and programs."/>${Q_GOAL.map(([v,t,d,i])=>h`<${OptBtn} key=${v} act=${p.goal===v} on=${()=>up({goal:v})} t=${t} d=${d} icon=${i}/>`)}`;
  else if(st===2)body=h`<${H} t="How experienced are you?" s="Beginners get fewer sets and simpler exercises to learn first."/>${Q_LEVEL.map(([v,t,d])=>h`<${OptBtn} key=${v} act=${p.level===v} on=${()=>up({level:v})} t=${t} d=${d}/>`)}`;
  else if(st===3)body=h`<${H} t="Where do you train?" s="Every exercise in your plan will match what you have."/>${Q_EQUIP.map(([e,k,t,d])=>h`<${OptBtn} key=${k} act=${p.kit===k} on=${()=>up({equip:e,kit:k})} t=${t} d=${d}/>`)}`;
  else if(st===4)body=h`<${H} t="When can you train?" s="Pick your days. You can move any workout later."/>
    <${Lbl}>Days per week<//><div className="grid grid-cols-5 gap-2 mb-5">${[2,3,4,5,6].map(n=>h`<button key=${n} onClick=${()=>up({days:n,wd:WD[n]})} className=${cls('tap rounded-xl py-3 d text-2xl',p.wd.length===n?'bg-brand text-onb':'bg-card hair text-fg')}>${n}</button>`)}</div>
    <${Lbl}>Training days<//><div className="grid grid-cols-7 gap-1.5 mb-1">${[0,1,2,3,4,5,6].map(i=>(i+WEEK0)%7).map(d=>{const on=p.wd.includes(d);return h`<button key=${d} aria-pressed=${on} onClick=${()=>{const w=on?p.wd.filter(x=>x!==d):[...p.wd,d].sort();if(w.length>=2&&w.length<=6)up({wd:w,days:w.length})}} className=${cls('tap rounded-xl py-2.5 text-xs font-bold',on?'bg-brand/20 text-brand border border-brand/50':'bg-card hair text-mute')}>${WDN[d]}</button>`})}</div><p className="text-xs text-dim mb-5">${p.wd.length} days selected (2 to 6).</p>
    <${Lbl}>Time per workout<//><div className="grid grid-cols-4 gap-2">${[[30,'30 min'],[45,'45 min'],[60,'60 min'],[75,'75+ min']].map(([v,l])=>h`<button key=${v} onClick=${()=>up({min:v})} className=${cls('tap rounded-xl py-3 font-semibold text-sm',p.min===v?'bg-brand text-onb':'bg-card hair text-fg')}>${l}</button>`)}</div>
    <div className="mt-5"><${Lbl}>Start date<//><${StartPick} v=${p.start||today()} set=${v=>up({start:v})}/></div>`;
  else if(st===5)body=h`<${H} t="Anything to focus on or avoid?" s="Optional. Skip if nothing applies."/>
    <${Lbl}>Muscles to prioritise<//><div className="flex flex-wrap gap-1.5 mb-6">${Q_FOCUS.map(([m,l])=>h`<${Chip} key=${m} act=${p.focus.includes(m)} on=${()=>tog('focus',m)}>${l}<//>`)}</div>
    <${Lbl}>Joints that need care<//><div className="flex flex-wrap gap-1.5 mb-2">${Q_LIMIT.map(([k,l])=>h`<${Chip} key=${k} act=${p.limits.includes(k)} on=${()=>tog('limits',k)}>${l}<//>`)}</div>
    <p className="text-xs text-dim">We leave out exercises that commonly bother these joints and swap in alternatives. This is not medical advice; see a professional for pain or injury.</p>`;
  else if(st===6)body=h`<${H} t="About you" s="Used for your calorie targets and to compare your lifts with strength standards for your bodyweight, age and sex."/>
      <${Lbl}>Biological sex<//><${Seg} v=${p.sex} set=${v=>up({sex:v})} o=${[['m','Male'],['f','Female']]}/>
      <label className="block mb-4"><${Lbl}>Your first name (optional)<//><input className=${sm} autoComplete="given-name" placeholder="So we can greet you" value=${p.name||''} maxLength=${30} onChange=${e=>up({name:e.target.value})}/></label>
      <div className="grid grid-cols-3 gap-2"><label><${Lbl}>Age<//><input type="number" inputMode="numeric" className=${inp} value=${p.age} onChange=${e=>up({age:e.target.value})}/></label><label><${Lbl}>Weight (kg)<//><input type="number" inputMode="decimal" className=${inp} value=${p.bw} onChange=${e=>up({bw:e.target.value})}/></label><label><${Lbl}>Height (cm)<//><input type="number" inputMode="numeric" className=${inp} placeholder="175" value=${p.ht||''} onChange=${e=>up({ht:e.target.value})}/></label></div>
      ${!valid&&h`<div className="text-sm text-bad mt-3">Enter an age from 13 to 100, your weight in kg and your height from 120 to 230 cm.</div>`}
      ${+p.age>=40&&valid&&h`<div className="rounded-xl bg-brand/10 border border-brand/25 text-sm p-3 mt-4">Training over 40? We will suggest joint-friendly programs and show the Masters 40+ plan.</div>`}`;
  else if(st===7){const q={...p,diet:dv,bw:+p.bw,age:+p.age,ht:+p.ht,days:p.wd.length},tg=nutT(q),r=rateOf(q),kg=Math.round(r/100*q.bw*20)/20;
    body=h`<${H} t="What about your weight?" s="This sets your daily calories and protein. You can change it any time in Body → Nutrition."/>
    ${Q_DIET.map(([v,t,d])=>h`<${OptBtn} key=${v} act=${dv===v} on=${()=>up({diet:v})} t=${t} d=${d}/>`)}
    ${RATEL[dv]&&!(tg.minor&&dv==='cut')&&h`<div className="mt-3"><${Lbl}>${dv==='cut'?'How fast do you want to lose?':'How fast do you want to gain?'}<//><${Seg} v=${String(r)} set=${v=>up({rate:+v})} o=${RATEL[dv].map(([v,l])=>[String(v),l])} c="!mb-1"/><div className="text-xs text-dim num">${'About '+kg+' kg a week ('+r+'% of bodyweight)'}</div></div>`}
    <label className="block mt-4"><${Lbl}>Daily activity<//><select className=${sm} value=${actOf(q)} onChange=${e=>up({act:e.target.value})}>${ACTL.map(([k,l])=>h`<option key=${k} value=${k}>${l}</option>`)}</select></label>
    <div className="rounded-2xl bg-card hair p-4 mt-4"><div className="text-sm text-mute">Your daily target</div><div className="d text-4xl num mt-1">${tg.kcal+' kcal'}</div><div className="text-xs text-mute num mt-1">${tg.p+' g protein · '+tg.c+' g carbs · '+tg.f+' g fat'}</div>
      ${tg.minor&&dv==='cut'&&h`<div className="text-xs text-bad mt-2">Under 18: no calorie deficit. Talk to a doctor or dietitian before dieting.</div>`}${tg.low&&h`<div className="text-xs text-mute mt-2">${'Raised to a safe minimum of '+tg.base+' kcal. A slower rate is easier to keep.'}</div>`}</div>`}
  else{const mine=gen({...p,days:p.wd.length});body=h`<${H} t="Choose your plan" s="Best matches for your answers. You can switch any time in Plan → Programs."/>
    <button onClick=${()=>setChoice('custom')} className=${cls('tap w-full text-left rounded-2xl border p-4 mb-2',sel==='custom'?'border-brand bg-brand/10':'border-line bg-card')}><div className="flex items-center gap-2 mb-1"><span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand text-onb">Made for you</span><span className="text-xs text-mute">${p.wd.length} days · ~${p.min} min</span></div><div className="font-bold text-lg">Personalised plan</div><div className="text-sm text-mute">${mine.map(d=>d.name).join(' · ')}</div><div className="text-xs text-dim mt-1">Built from your goal, equipment, focus and joints.</div></button>
    ${(all?ranked:ranked.slice(0,4)).map(({pg,s},i)=>h`<button key=${pg.id} onClick=${()=>setChoice(pg.id)} className=${cls('tap w-full text-left rounded-2xl border p-4 mb-2',sel===pg.id?'border-brand bg-brand/10':'border-line bg-card')}><div className="flex items-center gap-2 mb-1"><span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-well text-fg">${pg.tag}</span><span className="text-xs text-mute">${pg.days} days · ~${pg.min} min · ${pg.lvl}</span></div><div className="font-bold text-lg">${pg.n}</div><div className="text-sm text-mute">${pg.d}</div>${i===0&&h`<div className="text-xs text-ok mt-1 font-semibold">Best program match</div>`}</button>`)}
    ${!all&&h`<${Btn} v="s" c="w-full mt-1" on=${()=>setAll(true)}>See all ${PROGRAMS.length} programs<//>`}`}
  return h`<div className="p-5 pt-6 max-w-md mx-auto min-h-screen flex flex-col">
    <div className="flex items-center gap-2 mb-1">${st>0&&h`<${Logo} s=${28}/><span className="d text-xl tracking-wide">FORGE</span>`}${cancel&&h`<button className="tap ml-auto text-sm text-mute px-2 py-2" onClick=${cancel}>Cancel</button>`}</div>
    ${st>0&&h`<div className="flex gap-1 my-5" aria-label=${'Step '+st+' of '+N}>${[...Array(N)].map((_,i)=>h`<div key=${i} className=${cls('h-1 flex-1 rounded-full transition-colors',i<st?'bg-brand':'bg-well')}></div>`)}</div>`}
    <div key=${st} className="fadein flex-1 flex flex-col">${body}</div>
    <div className="pt-6 flex gap-2 sticky bottom-0 pb-4" style=${{background:'linear-gradient(transparent,'+TH.ink+' 30%)'}}>${st>(init?1:0)&&h`<${Btn} v="s" on=${()=>setSt(st-1)}>${LANG==='he'?'חזרה':'Back'}<//>`}${st===5&&h`<${Btn} v="g" on=${()=>{up({focus:[],limits:[]});setSt(6)}}>Skip<//>`}<${Btn} c="flex-1 !py-4" dis=${st===6&&!valid} on=${next}>${st===0?'Get started':st<N?'Continue':'Start training'}<//></div></div>`}

// ───────── Exercise picker ─────────
// Where an exercise change applies. day: this session only; tpl: this workout in the plan from now on; all: every workout in the plan that has it.
const SCOPE_HINT={day:'Only this session changes. Your plan stays the same.',tpl:'This workout changes from now on. Past workouts stay as logged.',all:'Every workout in your plan that has this exercise changes. Past workouts stay as logged.'};
function ScopePick({v,set,o}){if(!o||o.length<2)return null;return h`<div className="mb-3"><${Seg} c="!mb-1.5" v=${v} set=${set} o=${o}/><p className="text-xs text-dim px-1">${SCOPE_HINT[v]}</p></div>`}
function Picker({t,list,pick,close,scope,setScope,scopes}){const[q,setQ]=useState(''),[mf,setMf]=useState(''),[lim,setLim]=useState(40);
  const L=list.filter(x=>(!mf||x.m===mf)&&x.n.toLowerCase().includes(q.trim().toLowerCase()));
  return h`<${Sheet} t=${t} x=${close} tall>${setScope&&h`<${ScopePick} v=${scope} set=${setScope} o=${scopes}/>`}
    <input type="search" aria-label="Search exercises" className=${sm+' mb-2'} placeholder=${'Search '+list.length+' exercises'} value=${q} onChange=${e=>{setQ(e.target.value);setLim(40)}}/>
    <div className="flex gap-2 overflow-x-auto noscroll pb-2 mb-2">${['',...Object.keys(MU)].map(m=>h`<${Chip} key=${m} act=${mf===m} on=${()=>setMf(m)}>${m?MU[m]:'All'}<//>`)}</div>
    ${L.length?L.slice(0,lim).map(x=>h`<button key=${x.id} onClick=${()=>pick(x.id)} className="tap w-full text-left rounded-xl bg-well p-2.5 mb-2 flex items-center gap-3"><${Thumb} x=${x}/><div className="min-w-0"><div className="font-semibold truncate">${x.n}</div><div className="text-xs truncate"><${Meta} x=${x}/></div></div></button>`):h`<div className="text-mute py-6 text-center">No exercises match. Try another muscle or search term.</div>`}
    ${L.length>lim&&h`<${Btn} v="s" c="w-full mb-2" on=${()=>setLim(lim+60)}>Show more (${L.length-lim} left)<//>`}<//>`}

// ───────── Exercise history chart (shared by detail sheet and Progress → Lifts) ─────────
function ExHistory({S,id}){const x=X(id),bw=S.profile.bw,hi=exHistory(S.sessions,id,bw);const timed=x.mode==='time';const[m,setM]=useState(timed?'sec':'e1');
  const M=timed?[['sec','Longest hold']]:[['e1','Est. 1RM'],['w','Max weight'],['vol','Max volume'],['r','Max reps']];
  const unit=m==='r'?' reps':m==='sec'?' s':' kg';
  if(!hi.length)return h`<div className="text-sm text-mute">No sessions logged for this exercise yet.</div>`;
  const best=Math.max(...hi.map(q=>q[m]));
  return h`<div><div className="flex gap-1.5 overflow-x-auto noscroll mb-3">${M.map(([k,l])=>h`<${Chip} key=${k} act=${m===k} on=${()=>setM(k)}>${l}<//>`)}</div>
    <div className="flex items-baseline gap-2 mb-1"><span className="d text-3xl num">${kg(best)}${unit}</span><span className="text-xs text-mute">best · ${hi.length} session${hi.length>1?'s':''}</span></div>
    <${Line} s=${[{p:hi.map((q,i)=>[i,q[m]]),c:TH.brand}]}/>
    <div className="mt-3">${[...hi].reverse().slice(0,8).map((q,i)=>h`<div key=${i} className="flex justify-between text-sm py-2 border-b border-line"><span className="text-mute">${fd(q.date)}</span><span className="num">${q.sets.map(t=>timed?t.sec+'s':(t.w||0)+'×'+t.r).join('  ')}</span></div>`)}</div></div>`}

// ───────── Exercise detail sheet ─────────
function ExSheet({S,setS,id,close}){const x=X(id),g=GUIDE[x.pat]||GUIDE.gen,steps=Array.isArray(x.how)?x.how:String(x.how||'').split(/\.\s+/);const[tab,setTab]=useState('guide');
  return h`<${Sheet} t=${x.n} x=${close} tall>
    <div className="text-sm -mt-2 mb-3"><${Meta} x=${x} type/></div>
    <${Player} x=${x}/>
    <${Seg} v=${tab} set=${setTab} o=${[['guide','Guide'],['muscles','Muscles'],['history','History']]}/>
    ${tab==='guide'&&h`<div><h3 className="font-bold mb-2">Step by step</h3><ol className="mb-4">${steps.filter(Boolean).map((s,i)=>h`<li key=${i} className="flex gap-3 mb-2 text-[15px] leading-snug"><span className="w-6 h-6 rounded-full bg-brand/15 text-brand text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${i+1}</span><span>${s}</span></li>`)}</ol>
      <h3 className="font-bold mb-2">Coach tips</h3><ul className="mb-4">${g.t.map((s,i)=>h`<li key=${i} className="flex gap-2 mb-2 text-[15px]"><span className="text-ok shrink-0"><${Ic} n="check" s=${18}/></span>${s}</li>`)}</ul>
      <h3 className="font-bold mb-2">Common mistakes</h3><ul className="mb-4">${g.x.map((s,i)=>h`<li key=${i} className="flex gap-2 mb-2 text-[15px]"><span className="text-bad shrink-0"><${Ic} n="x" s=${18}/></span>${s}</li>`)}</ul>
      <h3 className="font-bold mb-2">Your notes</h3><textarea className=${sm+' text-sm mb-4'} rows="2" placeholder="Seat height, grip, cues… (shown in every workout)" value=${S.notes[id]||''} onChange=${e=>setS(s=>({...s,notes:{...s.notes,[id]:e.target.value}}))}></textarea></div>`}
    ${tab==='muscles'&&h`<div className="mb-4"><${MuscleMap} p=${[x.m]} s=${(x.s||'').split(',').filter(Boolean)}/><div className="text-xs text-dim mt-3 text-center">${x.k?'Counts toward your Strength Score.':'Logged in your history and volume, but not part of the Strength Score.'}</div></div>`}
    ${tab==='history'&&h`<div className="mb-4"><${ExHistory} S=${S} id=${id}/></div>`}
    ${x.src==='fdb'&&h`<div className="text-[11px] text-dim mb-2">Instructions and images: free-exercise-db (public domain).</div>`}<//>`}

// ───────── Custom exercise builder ─────────
function CustomSheet({setS,close,note}){const[f,sF]=useState({n:'',m:'ch',s:[],e:'g',mode:'wr',t:'c'});
  const save=()=>{if(!f.n.trim())return note('Give the exercise a name');const c={id:'c:'+Date.now(),n:f.n.trim(),m:f.m,s:f.s.filter(m=>m!==f.m).join(','),e:f.e,t:f.t,mode:f.mode};regCustom(c);setS(s=>({...s,custom:[...s.custom,c]}));note('Exercise created');close()};
  return h`<${Sheet} t="New exercise" x=${close}>
    <${Lbl}>Name<//><input className=${sm+' mb-4'} placeholder="e.g. Landmine press" value=${f.n} onChange=${e=>sF({...f,n:e.target.value})}/>
    <${Lbl}>Primary muscle<//><div className="flex flex-wrap gap-1.5 mb-4">${Object.keys(MU).map(m=>h`<${Chip} key=${m} act=${f.m===m} on=${()=>sF({...f,m})}>${MU[m]}<//>`)}</div>
    <${Lbl}>Secondary muscles<//><div className="flex flex-wrap gap-1.5 mb-4">${Object.keys(MU).filter(m=>m!==f.m).map(m=>h`<${Chip} key=${m} act=${f.s.includes(m)} on=${()=>sF({...f,s:f.s.includes(m)?f.s.filter(q=>q!==m):[...f.s,m]})}>${MU[m]}<//>`)}</div>
    <${Lbl}>Equipment<//><${Seg} v=${f.e} set=${e=>sF({...f,e})} o=${[['g','Gym'],['d','Dumbbell'],['b','Bodyweight']]}/>
    <${Lbl}>Tracking<//><${Seg} v=${f.mode} set=${mode=>sF({...f,mode})} o=${[['wr','Weight + reps'],['bw','Bodyweight'],['time','Time']]}/>
    <${Lbl}>Type<//><${Seg} v=${f.t} set=${t=>sF({...f,t})} o=${[['c','Compound'],['i','Isolation']]}/>
    <${Btn} c="w-full mb-2" on=${save}>Create exercise<//><//>`}

// ───────── Set options sheet ─────────
function SetSheet({q,n,timed,upd,del,close}){return h`<${Sheet} t=${'Set '+n} x=${close}>
  <${Lbl}>Set type<//><${Seg} v=${q.wu?'wu':q.ty||'work'} set=${v=>upd({wu:v==='wu'?1:0,ty:v==='drop'||v==='fail'?v:undefined})} o=${[['work','Working'],['wu','Warm-up'],['drop','Drop'],['fail','Failure']]}/>
  <p className="text-xs text-dim -mt-2 mb-4">Warm-up sets are left out of PRs, volume and your Strength Score. A drop set follows the previous set with no rest at a lighter weight. A failure set is taken until no more clean reps are possible.</p>
  ${!timed&&h`<${Lbl}>Reps in reserve<//><div className="grid grid-cols-6 gap-1.5 mb-2">${['',0,1,2,3,4].map(v=>h`<button key=${v} onClick=${()=>upd({rir:v})} className=${cls('tap py-2.5 rounded-xl font-bold num',(q.rir===undefined?'':q.rir)===v?'bg-pri text-onb':'bg-well text-mute')}>${v===''?'–':v===4?'4+':v}</button>`)}</div><p className="text-xs text-dim mb-4">How many more good reps you could have done. 0 = failure.</p>`}
  <${Btn} v="d" c="w-full mb-2" on=${()=>{del();close()}}><${Ic} n="trash" s=${18}/>Delete set<//><//>`}

// Set-type badges: Warm-up, Drop, Failure. Single letters cannot go through the dictionary (F is also fat).
const SETL=LANG==='he'?['ח','ד','כ']:['W','D','F'];
const defRest=x=>x.mode==='time'?60:x.t==='c'?120:75;
const fmtRest=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function RestSheet({cur,set,close}){return h`<${Sheet} t="Rest time" x=${close}><p className="text-sm text-mute -mt-2 mb-4">Rest after each set of this exercise. Saved to your plan for next time.</p>
  <div className="grid grid-cols-4 gap-2 mb-2">${[30,45,60,75,90,120,150,180,210,240,300,0].map(s=>h`<button key=${s} onClick=${()=>{set(s);close()}} className=${cls('tap py-3 rounded-xl font-bold num',cur===s?'bg-brand text-onb':'bg-well text-fg')}>${s?fmtRest(s):'Off'}</button>`)}</div><//>`}

// ───────── Cardio & food logging ─────────
function CardioSheet({date,setS,close,note}){const[f,sF]=useState({type:'Run',min:'',km:'',kcal:''}),TY=['Run','Walk','Cycling','Rowing','Swimming','Elliptical','Mobility / stretching','Other'],mob=f.type.startsWith('Mob');const set=k=>e=>sF({...f,[k]:e.target.value});
  return h`<${Sheet} t="Log cardio or mobility" x=${close}><div className="text-sm text-mute mb-3">${fmtDay(date)}</div>
    <div className="flex flex-wrap gap-1.5 mb-4">${TY.map(t=>h`<${Chip} key=${t} act=${f.type===t} on=${()=>sF({...f,type:t})}>${t}<//>`)}</div>
    <div className="grid grid-cols-3 gap-2 mb-4"><input type="number" inputMode="decimal" className=${inp} aria-label="Minutes" placeholder="min" value=${f.min} onChange=${set('min')}/>${!mob&&h`<input type="number" inputMode="decimal" className=${inp} aria-label="Distance in km" placeholder="km" value=${f.km} onChange=${set('km')}/><input type="number" inputMode="decimal" className=${inp} aria-label="Calories burned" placeholder="kcal" value=${f.kcal} onChange=${set('kcal')}/>`}</div>
    <${Btn} c="w-full mb-2" on=${()=>{if(!(+f.min>0))return note('Enter the duration in minutes');setS(s=>({...s,cardio:[...s.cardio,{id:Date.now(),day:date,type:f.type,min:+f.min,km:+f.km||0,kcal:+f.kcal||0}]}));note('Logged '+f.type.toLowerCase());close()}}>Save<//><//>`}
// ───────── Food: manual entry and barcode scan (Open Food Facts) ─────────
const r1=v=>Math.round(v*10)/10;
async function offLookup(code){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);try{const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(code)+'.json?fields=product_name,product_name_he,product_name_en,brands,nutriments,serving_quantity',{signal:ac.signal});
  if(r.status===404)return null;if(!r.ok)throw new Error('http '+r.status);const j=await r.json();if(!j||!j.product||j.status===0)return null;const p=j.product,n=p.nutriments||{};
  const kc=n['energy-kcal_100g']!=null?+n['energy-kcal_100g']:n.energy_100g!=null?n.energy_100g/4.184:null;
  return{code,name:((LANG==='he'&&p.product_name_he)||p.product_name||p.product_name_en||'').trim(),brand:(p.brands||'').split(',')[0].trim(),kcal:kc,p:+n.proteins_100g||0,c:+n.carbohydrates_100g||0,f:+n.fat_100g||0,serv:+p.serving_quantity||0}}finally{clearTimeout(tm)}}
// Native BarcodeDetector where the browser has it (Chrome on Android); otherwise a ZXing WebAssembly ponyfill, loaded on first use.
let _bd=null;const BF=['ean_13','ean_8','upc_a','upc_e'];
async function barcodeDetector(){if(_bd)return _bd;
  if('BarcodeDetector' in window){try{const f=await BarcodeDetector.getSupportedFormats();const ok=BF.filter(x=>f.includes(x));if(ok.length)return _bd=new BarcodeDetector({formats:ok})}catch(e){}}
  if(!window.BarcodeDetectionAPI)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/barcode-detector@3.2.6/dist/iife/ponyfill.js';s.onload=ok;s.onerror=()=>no(new Error('scanner'));document.head.appendChild(s)});
  return _bd=new BarcodeDetectionAPI.BarcodeDetector({formats:BF})}
function Scanner({onCode}){const v=useRef(null),[st,setSt]=useState('start');
  useEffect(()=>{let stream,tm,dead=false;
    (async()=>{try{const det=await barcodeDetector();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nocam');
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280}},audio:false});if(dead)return stream.getTracks().forEach(t=>t.stop());
      v.current.srcObject=stream;await v.current.play();setSt('on');
      const tick=async()=>{if(dead)return;try{if(v.current&&v.current.readyState>=2){const r=await det.detect(v.current);if(r&&r[0]&&!dead){dead=true;buzz(60);onCode(r[0].rawValue);return}}}catch(e){}tm=setTimeout(tick,180)};tick()}
    catch(e){if(!dead)setSt(e&&e.name==='NotAllowedError'?'denied':'fail')}})();
    return()=>{dead=true;clearTimeout(tm);stream&&stream.getTracks().forEach(t=>t.stop())}},[]);
  return h`<div className="relative rounded-2xl overflow-hidden bg-black aspect-[4/3] mb-3"><video ref=${v} muted playsInline className="w-full h-full object-cover"></video>
    <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-24 rounded-xl border-2 border-brand" style=${{boxShadow:'0 0 0 999px rgba(0,0,0,.35)'}}></div>
    ${st!=='on'&&h`<div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-white/85">${st==='start'?'Starting the camera…':st==='denied'?'Camera access is blocked. Allow it in your browser settings, or type the number below.':'The camera could not start. Take a photo of the barcode or type the number below.'}</div>`}</div>`}
const PickPhoto=({on,children,c=''})=>h`<label className=${'tap rounded-xl px-4 py-3 font-semibold inline-flex items-center justify-center gap-2 cursor-pointer '+c}><input type="file" accept="image/*" capture="environment" className="hidden" onChange=${e=>{const f=e.target.files&&e.target.files[0];e.target.value='';f&&on(f)}}/>${children}</label>`;
const Macros=({v})=>h`<div className="grid grid-cols-4 gap-2 text-center mb-4">${[[v.kcal,'kcal'],[v.p,'Protein g'],[v.c,'Carbs g'],[v.f,'Fat g']].map(([x,l])=>h`<div key=${l} className="rounded-xl bg-well py-2"><div className="font-bold num">${x}</div><div className="text-[11px] text-mute">${l}</div></div>`)}</div>`;
// Meal slots. Entries logged before slots existed have none and show under "Other".
const SLOTS=[['b','Breakfast'],['l','Lunch'],['d','Dinner'],['s','Snacks']];
const slotNow=()=>{const hr=new Date().getHours();return hr<11?'b':hr<15?'l':hr<18?'s':hr<22?'d':'s'};
const ago=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return dk(d)};
const kcalOf=l=>Math.round(l.reduce((a,x)=>a+(+x.kcal||0),0));
const scaleF=(x,k)=>({name:x.name,kcal:Math.round((+x.kcal||0)*k),p:r1((+x.p||0)*k),c:r1((+x.c||0)*k),f:r1((+x.f||0)*k)});
// Foods logged in the last 30 days, newest first, one row per name and amount.
function recentFoods(S,n=12){const out=[],seen=new Set();Object.keys(S.nutrition||{}).filter(k=>k>=ago(30)).sort().reverse().forEach(k=>[...(S.nutrition[k]||[])].reverse().forEach(e=>{const nm=(e.name||'').trim();if(!nm)return;const key=nm.toLowerCase()+'|'+e.kcal;if(seen.has(key))return;seen.add(key);out.push(e)}));return out.slice(0,n)}
const FoodRow=({name,sub,kcal,on,del})=>h`<div className="flex items-center gap-2 mb-2"><button onClick=${on} className="tap flex-1 min-w-0 text-left rounded-xl bg-well p-3 flex items-center gap-3"><span className="flex-1 min-w-0"><span className="block font-semibold truncate">${name}</span>${sub&&h`<span className="block text-xs text-mute truncate num">${sub}</span>`}</span><span className="text-sm font-semibold num shrink-0">${kcal+' kcal'}</span><span className="text-brand shrink-0"><${Ic} n="plus" s=${18}/></span></button>${del&&h`<button aria-label="Delete" className="tap w-10 h-10 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${del}><${Ic} n="trash" s=${16}/></button>`}</div>`;
function QuickTab({S,setS,log,note,ask,openFood}){const[k,setK]=useState(1),y=ago(1),yl=S.nutrition[y]||[],meals=S.meals||[],rec=useMemo(()=>recentFoods(S),[S.nutrition]),mine=Object.values(S.myFoods||{});
  const P=[[.5,'½'],[1,'1×'],[1.5,'1½'],[2,'2×']].map(([v,l])=>[v,h`<span className="ltr" translate="no">${l}</span>`]);
  return h`<div>
    ${yl.length>0&&h`<button className="tap w-full text-left rounded-2xl bg-brand/10 border border-brand/25 p-3.5 mb-4 flex items-center gap-3" onClick=${()=>log(yl.map(e=>({...scaleF(e,1),slot:e.slot})),'Copied yesterday')}><span className="w-10 h-10 rounded-xl bg-brand/20 text-brand flex items-center justify-center shrink-0"><${Ic} n="cal" s=${20}/></span><span className="flex-1 min-w-0"><span className="block font-semibold">Copy yesterday</span><span className="block text-xs text-mute num">${yl.length+(yl.length===1?' item':' items')+' · '+kcalOf(yl)+' kcal'}</span></span></button>`}
    <${Lbl}>Portion<//><${Seg} v=${k} set=${setK} o=${P}/>
    <${Lbl}>Saved meals<//>
    ${meals.length?meals.map(m=>h`<${FoodRow} key=${m.id} name=${m.name} sub=${m.items.length+(m.items.length===1?' item':' items')+' · P '+r1(m.items.reduce((a,x)=>a+(+x.p||0),0)*k)+' g'} kcal=${Math.round(kcalOf(m.items)*k)} on=${()=>log(m.items.map(x=>scaleF(x,k)),'Logged '+m.name)} del=${async()=>{if(await ask('Delete the saved meal "'+m.name+'"? Days you already logged stay as they are.',{yes:'Delete',danger:true}))setS(s=>({...s,meals:(s.meals||[]).filter(q=>q.id!==m.id)}))}}/>`)
      :h`<p className="text-sm text-mute mb-3">No saved meals yet. In Body → Nutrition, tap "Save as meal" on any meal you log often.</p>`}
    ${rec.length>0&&h`<div className="mt-4"><${Lbl}>Recent foods<//>${rec.map(e=>h`<${FoodRow} key=${e.id} name=${e.name} sub=${'P '+r1((+e.p||0)*k)+' · C '+r1((+e.c||0)*k)+' · F '+r1((+e.f||0)*k)} kcal=${Math.round(e.kcal*k)} on=${()=>log([scaleF(e,k)])}/>`)}</div>`}
    ${mine.length>0&&h`<div className="mt-4"><${Lbl}>My foods<//>${mine.map(p=>h`<${FoodRow} key=${p.code} name=${p.name||p.code} sub=${(p.brand?p.brand+' · ':'')+'per 100 g'} kcal=${Math.round(p.kcal)} on=${()=>openFood(p)}/>`)}</div>`}
    ${!yl.length&&!meals.length&&!rec.length&&!mine.length&&h`<p className="text-xs text-dim">Foods you log show up here for one-tap logging next time.</p>`}</div>`}
// Per 100 g form for a product Open Food Facts does not have (or has without nutrition). Saved on this device only.
function MyFoodForm({init,save,cancel,why}){const[f,sF]=useState(()=>({name:'',brand:'',kcal:'',p:'',c:'',f:'',serv:'',...Object.fromEntries(Object.entries(init||{}).map(([k,v])=>[k,v==null||v===0?'':String(v)]))})),set=k=>e=>sF({...f,[k]:e.target.value});
  const est=Math.round(4*(+f.p||0)+4*(+f.c||0)+9*(+f.f||0));
  const ok=()=>{const kcal=+f.kcal||est;if(!f.name.trim())return'Give the product a name';if(!kcal)return'Enter calories or macros per 100 g';save({code:init.code,name:f.name.trim(),brand:f.brand.trim(),kcal,p:+f.p||0,c:+f.c||0,f:+f.f||0,serv:+f.serv||0,mine:1});return null};
  const[err,setErr]=useState('');
  return h`<div className="fadein"><div className="rounded-2xl bg-well p-3 mb-3"><div className="font-semibold">${init.name&&init.kcal?'Edit product':'Add this product'}</div><div className="text-xs text-mute">${why}</div><div className="text-xs text-dim num mt-0.5 ltr">${init.code}</div></div>
    <input className=${sm+' mb-2'} aria-label="Product name" placeholder="Product name, e.g. Cottage cheese 5%" value=${f.name} onChange=${set('name')}/>
    <input className=${sm+' mb-3'} aria-label="Brand" placeholder="Brand (optional)" value=${f.brand} onChange=${set('brand')}/>
    <${Lbl}>Per 100 g (from the label)<//><div className="grid grid-cols-4 gap-2 mb-1">${[['kcal','kcal'],['p','Protein g'],['c','Carbs g'],['f','Fat g']].map(([k,l])=>h`<label key=${k} className="text-center"><input type="number" inputMode="decimal" className=${inp+' !px-1'} placeholder=${k==='kcal'&&est?String(est):'0'} value=${f[k]} onChange=${set(k)}/><span className="text-[11px] text-mute">${l}</span></label>`)}</div>
    <p className="text-xs text-dim mb-3">For drinks, use the values per 100 ml.</p>
    <label className="block mb-4"><${Lbl}>One serving (g, optional)<//><input type="number" inputMode="decimal" className=${inp} value=${f.serv} onChange=${set('serv')}/></label>
    ${err&&h`<div className="text-sm text-bad mb-2">${err}</div>`}
    <${Btn} c="w-full mb-2" on=${()=>setErr(ok()||'')}>Save to My foods<//><${Btn} v="g" c="w-full" on=${cancel}>Cancel<//>
    <p className="text-[11px] text-dim text-center mt-2">Saved only on this device. The next scan of this barcode works offline.</p></div>`}
function BarcodeTab({S,setS,log,manual,note,init}){const[code,setCode]=useState(init?init.code:''),[st,setSt]=useState(init?'found':'scan'),[pr,setPr]=useState(init?{...init,mine:1}:null),[g,setG]=useState(String(init&&init.serv||100)),[why,setWhy]=useState('');
  const look=async c=>{c=String(c||'').replace(/\D/g,'');if(c.length<8)return note('Enter the full barcode number');setCode(c);
    const mine=(S.myFoods||{})[c];if(mine){setPr({...mine,mine:1});setG(String(mine.serv||100));setSt('found');return}
    setSt('busy');try{const p=await offLookup(c);if(!p){setPr({code:c});setWhy('Not in Open Food Facts yet. Add it once and Forge remembers it.');setSt('none');return}
      if(p.kcal==null&&!(p.p+p.c+p.f)){setPr(p);setWhy('Open Food Facts has this product but no nutrition values. Copy them from the label.');setSt('add');return}
      setPr(p);setG(String(p.serv||100));setSt('found')}catch(e){setPr({code:c});setSt('err')}};
  const fromPhoto=async f=>{setSt('busy');try{const det=await barcodeDetector(),r=await det.detect(await createImageBitmap(f));if(r&&r[0])return look(r[0].rawValue);note('No barcode found in that photo');setSt('scan')}catch(e){note('No barcode found in that photo');setSt('scan')}};
  const save=p=>{setS(s=>({...s,myFoods:{...(s.myFoods||{}),[p.code]:p}}));setPr(p);setG(String(p.serv||100));setSt('found');note('Saved to My foods')};
  if(st==='add')return h`<${MyFoodForm} init=${pr} why=${why} save=${save} cancel=${()=>{setPr(null);setSt('scan')}}/>`;
  if(st==='found'){const k=(+g||0)/100,kc=pr.kcal!=null?pr.kcal:4*pr.p+4*pr.c+9*pr.f,v={kcal:Math.round(kc*k),p:r1(pr.p*k),c:r1(pr.c*k),f:r1(pr.f*k)};
    return h`<div className="fadein"><div className="rounded-2xl bg-well p-3 mb-3"><div className="flex items-start justify-between gap-2"><div className="font-semibold">${pr.name||'Unnamed product'}</div>${pr.mine&&h`<span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand/15 text-brand shrink-0">My foods</span>`}</div><div className="text-xs text-mute">${pr.brand?pr.brand+' · ':''}<span className="num">${pr.code}</span></div><div className="text-xs text-dim mt-1 num">${Math.round(kc)} kcal · P ${r1(pr.p)} · C ${r1(pr.c)} · F ${r1(pr.f)}</div><div className="text-[11px] text-dim">per 100 g</div>
        <button className="text-xs text-brand font-semibold mt-1" onClick=${()=>{setWhy(pr.mine?'Fix the values saved on this device.':'Save your own values for this barcode on this device.');setSt('add')}}>${pr.mine?'Edit values':'Values look wrong? Save your own'}</button></div>
      <${Lbl}>How much did you have? (grams)<//><div className="flex gap-2 mb-3"><input type="number" inputMode="decimal" className=${inp} aria-label="Grams" value=${g} onChange=${e=>setG(e.target.value)}/>${pr.serv?h`<${Btn} v="s" c="shrink-0" on=${()=>setG(String(pr.serv))}>1 serving<//>`:null}<${Btn} v="s" c="shrink-0" on=${()=>setG('100')}>100 g<//></div>
      <${Macros} v=${v}/><${Btn} c="w-full mb-2" dis=${!(+g>0)} on=${()=>log([{name:(pr.name||'Product')+' · '+g+' g',...v}])}>Add to today<//><${Btn} v="g" c="w-full" on=${()=>{setPr(null);setSt('scan')}}>Scan another<//></div>`}
  return h`<div>${st==='scan'?h`<${Scanner} key="cam" onCode=${look}/>`:h`<div className="rounded-2xl bg-well aspect-[4/3] mb-3 flex flex-col items-center justify-center gap-3 p-6 text-center text-sm text-mute">${st==='busy'?'Looking it up…':st==='none'?h`<div><div className="font-semibold text-fg mb-1">Product not found</div><div>Code <span className="num">${code}</span> is not in Open Food Facts yet.</div></div>`:'Could not reach Open Food Facts. Check your connection.'}${st!=='busy'&&h`<div className="flex flex-wrap justify-center gap-2">${(st==='none'||st==='err')&&h`<${Btn} on=${()=>{setWhy(st==='none'?'Not in Open Food Facts yet. Add it once and Forge remembers it.':'Add it now from the label. Forge will remember it.');setSt('add')}}>Add it to My foods<//>`}<${Btn} v="s" on=${()=>setSt('scan')}>Scan again<//></div>`}</div>`}
    <div className="flex gap-2 mb-2"><input inputMode="numeric" className=${sm+' num'} aria-label="Barcode number" placeholder="Or type the barcode number" value=${code} onChange=${e=>setCode(e.target.value)} onKeyDown=${e=>e.key==='Enter'&&look(code)}/><${Btn} v="s" c="shrink-0" on=${()=>look(code)}>Look up<//></div>
    <${PickPhoto} c="w-full bg-transparent text-mute text-sm" on=${fromPhoto}><${Ic} n="camera" s=${16}/>Read a barcode from a photo<//>
    <p className="text-[11px] text-dim text-center mt-1">Your saved products first, then Open Food Facts, a free community database.</p></div>`}
// Offline food search over the Israeli Ministry of Health Tzameret database (tzameret.json, per 100 g).
const MEAS_EN={100:'unit',101:'very small unit',102:'small unit',103:'medium unit',104:'large unit',105:'very large unit',200:'cup',201:'measuring cup',202:'mug',203:'soup mug',204:'wine glass',205:'cup, cubed',206:'cup, sliced',207:'cup, chopped',208:'cup, mashed',209:'small wine glass',300:'tablespoon',301:'level tablespoon',302:'heaped tablespoon',307:'large ladle',308:'measuring tablespoon',400:'teaspoon',401:'level teaspoon',402:'heaped teaspoon',500:'slice',501:'thin slice',502:'medium slice',503:'thick slice',600:'tub',601:'very small tub',602:'small tub',603:'medium tub',604:'large tub',605:'divided tub',800:'serving',801:'small serving',802:'medium serving',803:'large serving',900:'package',901:'pack',902:'bar',903:'bag',904:'carton',905:'single pack',906:'box',907:'tube',908:'jar',909:'small carton',910:'large carton',911:'small pack or bag',912:'large pack',1001:'small plate',1002:'medium plate',1003:'large plate',1004:'soup plate',1005:'soup bowl',1006:'dessert bowl',1100:'bottle',1101:'small bottle',1102:'medium bottle',1103:'large bottle',1104:'can',1106:'large can',1201:'stalk',1202:'stick',1203:'leaf',1204:'ball',1205:'segment',1206:'triangle',1207:'cube',1208:'finger',1209:'roll',1210:'square',1211:'clove',1212:'floret',1213:'thick stick',1214:'thin stick',1215:'head',1216:'drop',1217:'cob',1229:'small fillet',1230:'medium fillet',1231:'large fillet',1232:'small, boneless',1235:'small, whole',1236:'medium, whole',1237:'large, whole'};
const FIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
const nz=s=>String(s).toLowerCase().replace(/[֑-ׇ]/g,'').replace(/[ךםןףץ]/g,c=>FIN[c]).replace(/["'`״׳.,()/%+\-]/g,' ').replace(/\s+/g,' ').trim();
let TZP=null;
const loadTZ=()=>TZP||(TZP=fetch('tzameret.json').then(r=>{if(!r.ok)throw new Error('http');return r.json()}).then(d=>{d.f.forEach(x=>{x.k=nz(x[0]+' '+x[1]);x.h=nz(x[0].split(',')[0]+' '+x[1].split(',')[0])});return d}).catch(e=>{TZP=null;throw e}));
function tzFind(d,q,n=40){const tk=nz(q).split(' ').filter(Boolean);if(!tk.length)return[];const out=[];
  for(const x of d.f){if(!tk.every(t=>x.k.includes(t)))continue;let s=0;for(const t of tk){s+=x.k.startsWith(t)||x.h.startsWith(t)?4:(' '+x.k).includes(' '+t)?2:1;if((' '+x.h).includes(' '+t))s+=2}out.push([s-x[0].length/40,x])}
  return out.sort((a,b)=>b[0]-a[0]).slice(0,n).map(a=>a[1])}
const tzName=x=>LANG==='he'?x[0]:x[1];
function SearchTab({log}){const[d,setD]=useState(null),[err,setErr]=useState(false),[q,setQ]=useState(''),[sel,setSel]=useState(null),[g,setG]=useState(100);
  const get=()=>{setErr(false);loadTZ().then(setD).catch(()=>setErr(true))};useEffect(get,[]);
  const res=useMemo(()=>d&&q.trim().length>=2?tzFind(d,q):[],[d,q]);
  const pick=x=>{setSel(x);setG(x[6]&&x[6].length?x[6][0][1]:100)};
  const mName=c=>LANG==='he'?d.m[c]:MEAS_EN[c]||d.m[c];
  if(sel){const k=g/100,v={kcal:Math.round(sel[2]*k),p:r1(sel[3]*k),c:r1(sel[4]*k),f:r1(sel[5]*k)},nm=tzName(sel);
    return h`<div><button className="tap text-sm text-mute mb-2 flex items-center gap-1" onClick=${()=>setSel(null)}><${Ic} n="prev" s=${16}/>Back to results</button>
      <div className="font-bold mb-1" translate="no">${nm}</div><div className="text-xs text-mute mb-3 num">${sel[2]+' kcal · P '+sel[3]+' · C '+sel[4]+' · F '+sel[5]+' per 100 g'}</div>
      <${Lbl}>Amount<//><div className="flex flex-wrap gap-1.5 mb-3"><${Chip} act=${g===100} on=${()=>setG(100)}>${'100 g'}<//>${(sel[6]||[]).map(([c,gr])=>h`<${Chip} key=${c} act=${g===gr} on=${()=>setG(gr)}><span className="num" translate="no">${mName(c)+' · '+gr+(LANG==='he'?' ג׳':' g')}</span><//>`)}</div>
      <label className="block mb-4"><${Lbl}>Grams<//><${NumField} inputMode="decimal" className=${inp} value=${g} min=${1} max=${3000} commit=${setG}/></label>
      <div className="grid grid-cols-4 gap-2 mb-4 text-center">${[['kcal','kcal'],['p','Protein g'],['c','Carbs g'],['f','Fat g']].map(([k2,l])=>h`<div key=${k2} className="rounded-xl bg-well py-2"><div className="text-lg font-bold num">${v[k2]}</div><div className="text-[11px] text-mute">${l}</div></div>`)}</div>
      <${Btn} c="w-full mb-2" on=${()=>log([{name:nm+' · '+g+(LANG==='he'?' ג׳':' g'),...v}])}>Add to today<//></div>`}
  return h`<div><input className=${sm+' mb-3'} type="search" aria-label="Search foods" placeholder="Search foods in Hebrew or English" value=${q} onChange=${e=>setQ(e.target.value)} autoFocus/>
    ${err?h`<div className="text-sm text-mute mb-3">The food list could not load. Connect once to download it, then it works offline. <button className="text-brand font-semibold" onClick=${get}>Try again</button></div>`
      :!d?h`<div className="text-sm text-mute mb-3">Loading the food list…</div>`
      :q.trim().length<2?h`<p className="text-sm text-mute mb-3">${'Over '+Math.floor(d.f.length/100)*100+' Israeli foods with household measures. Works offline.'}</p>`
      :res.length?h`<div>${res.map((x,i)=>h`<${FoodRow} key=${i} name=${tzName(x)} sub=${'P '+x[3]+' · C '+x[4]+' · F '+x[5]+' · per 100 g'} kcal=${x[2]} on=${()=>pick(x)}/>`)}</div>`
      :h`<p className="text-sm text-mute mb-3">No matches. Try fewer or shorter words.</p>`}
    <p className="text-[11px] text-dim mt-3">Food data: Israel Ministry of Health, Tzameret national nutrient database (data.gov.il), used under the Israeli Open Government Data licence. Values are per 100 g and may differ from a specific brand.</p></div>`}
function FoodSheet({S,setS,close,note,ask,slot0}){const[m,setM]=useState('quick'),[slot,setSlot]=useState(slot0||slotNow()),[a,sA]=useState({name:'',kcal:'',p:'',c:'',f:''}),[mf,setMf]=useState(null),t=today();
  const est=Math.round(4*(+a.p||0)+4*(+a.c||0)+9*(+a.f||0));
  const log=(list,msg)=>{const id=Date.now();setS(s=>({...s,nutrition:{...s.nutrition,[t]:[...(s.nutrition[t]||[]),...list.map((x,i)=>({id:id+i,name:x.name,kcal:Math.round(x.kcal),p:+x.p||0,c:+x.c||0,f:+x.f||0,slot:x.slot||slot}))]}}));note(msg||'Added '+list.reduce((q,x)=>q+Math.round(x.kcal),0)+' kcal');close()};
  const add=()=>{const p=+a.p||0,c=+a.c||0,f=+a.f||0,kcal=+a.kcal||est;if(!kcal)return note('Enter calories or macros');log([{name:a.name.trim(),kcal,p,c,f}])};
  return h`<${Sheet} t="Log food" x=${close} tall><${Lbl}>Meal<//><div className="flex flex-wrap gap-1.5 mb-4">${SLOTS.map(([k,l])=>h`<${Chip} key=${k} act=${slot===k} on=${()=>setSlot(k)}>${l}<//>`)}</div>
    <${Seg} v=${m} set=${v=>{setMf(null);setM(v)}} o=${[['quick','Quick'],['find','Search'],['scan','Barcode'],['manual','Type it']]}/>
    ${m==='find'&&h`<${SearchTab} log=${log}/>`}
    ${m==='quick'&&h`<${QuickTab} S=${S} setS=${setS} log=${log} note=${note} ask=${ask} openFood=${p=>{setMf(p);setM('scan')}}/>`}
    ${m==='scan'&&h`<${BarcodeTab} key=${mf?mf.code:'scan'} S=${S} setS=${setS} init=${mf} log=${log} note=${note} manual=${()=>setM('manual')}/>`}
    ${m==='manual'&&h`<div><input className=${sm+' mb-3'} aria-label="Food name" placeholder="What did you eat? (optional)" value=${a.name} onChange=${e=>sA({...a,name:e.target.value})}/>
    <div className="grid grid-cols-4 gap-2 mb-1">${[['kcal','kcal'],['p','Protein g'],['c','Carbs g'],['f','Fat g']].map(([k,l])=>h`<label key=${k} className="text-center"><input type="number" inputMode="decimal" className=${inp+' !px-1'} placeholder=${k==='kcal'&&est?String(est):'0'} value=${a[k]} onChange=${e=>sA({...a,[k]:e.target.value})}/><span className="text-[11px] text-mute">${l}</span></label>`)}</div>
    <p className="text-xs text-dim mb-4">Leave calories empty to calculate them from the macros.</p><${Btn} c="w-full mb-2" on=${add}>Add to today<//></div>`}<//>`}
// Save the foods logged in one meal as a one-tap saved meal.
function SaveMealSheet({items,slot,setS,close,note}){const[n,setN]=useState(()=>T((SLOTS.find(x=>x[0]===slot)||[0,'My meal'])[1]));
  const save=()=>{if(!n.trim())return note('Give the meal a name');setS(s=>({...s,meals:[...(s.meals||[]),{id:'m'+Date.now(),name:n.trim(),slot,items:items.map(x=>scaleF(x,1))}]}));note('Meal saved');close()};
  return h`<${Sheet} t="Save as meal" x=${close}><p className="text-sm text-mute -mt-2 mb-3">Log all of this again in one tap from Log food → Quick.</p>
    <div className="rounded-xl bg-well p-3 mb-3">${items.map((x,i)=>h`<div key=${i} className="flex justify-between text-sm py-1"><span className="truncate pr-2">${x.name||'Food'}</span><span className="num shrink-0">${x.kcal+' kcal'}</span></div>`)}<div className="flex justify-between text-sm pt-2 mt-1 border-t border-line font-semibold"><span>Total</span><span className="num">${kcalOf(items)+' kcal'}</span></div></div>
    <${Lbl}>Meal name<//><input className=${sm+' mb-4'} aria-label="Meal name" maxLength=${40} value=${n} onChange=${e=>setN(e.target.value)}/>
    <${Btn} c="w-full mb-2" on=${save}>Save meal<//><//>`}

// ───────── Start date and first workout ─────────
// Choosing a start date lines the rotation up with the week (for example Push, Pull, Legs from Sunday).
function StartPick({v,set}){const t=today(),nw=nextWeekStart();
  return h`<div className="flex gap-2 mb-2"><${Chip} act=${v===t} on=${()=>set(t)}>Today<//><${Chip} act=${v===nw} on=${()=>set(nw)}>${'Next '+WDN[WEEK0]}<//></div>
    <input type="date" className=${sm+' mb-1'} aria-label="Start date" min=${t} value=${v} onChange=${e=>e.target.value&&set(e.target.value<t?t:e.target.value)}/><p className="text-xs text-dim">${fmtDay(v)}</p>`}
function SchedSheet({S,setS,fresh,close,note}){const t=today(),[st,setSt]=useState(t),[first,setFirst]=useState(0);
  const save=()=>{setS(s=>{const keep=Object.fromEntries(Object.entries(s.sched).filter(([k])=>k<t));return{...s,sched:{...keep,...mkSched(s.plan.length,s.profile.days,s.profile.wd,st,first)}}});note('Schedule updated');close()};
  return h`<${Sheet} t="When do you start?" x=${close}><p className="text-sm text-mute mb-4">${fresh?'Pick the day your new plan begins and the workout to start with.':'Your plan runs in order on your training days from this date. Past workouts stay in your history.'}</p>
    <${Lbl}>Start date<//><div className="mb-5"><${StartPick} v=${st} set=${setSt}/></div>
    <${Lbl}>First workout<//><div className="flex flex-wrap gap-1.5 mb-5">${S.plan.map((d,i)=>h`<${Chip} key=${i} act=${first===i} on=${()=>setFirst(i)}>${d.name}<//>`)}</div>
    <${Btn} c="w-full mb-2" on=${save}>Save schedule<//><//>`}

// ───────── Calendar day sheet ─────────
function DaySheet({S,setS,date:k,start,close,openCardio,edit}){const[pd,setPd]=useState(0),[mv,setMv]=useState(k);
  const ss=S.sessions.filter(s=>dk(s.date)===k),cs=S.cardio.filter(c=>c.day===k),e=S.sched[k],d=e&&S.plan[e.d],td=today();
  return h`<${Sheet} t=${fmtDay(k)} x=${close}>
    ${ss.map(s=>h`<button key=${s.id} onClick=${()=>edit(s)} className="tap w-full text-start rounded-xl bg-ok/10 border border-ok/30 p-3 mb-2 flex items-center gap-3"><div className="flex-1 min-w-0"><div className="font-semibold text-ok flex items-center gap-1.5"><${Ic} n="check" s=${16}/>${s.name}</div><div className="text-sm text-mute num">${s.sets.filter(t=>!t.wu).length} working sets · ${kg(s.sets.filter(t=>!t.wu).reduce((a,t)=>a+(t.w||0)*(t.r||0),0))} kg${s.dur?' · '+s.dur+' min':''}</div></div><span className="text-sm font-semibold text-brand flex items-center gap-1 shrink-0"><${Ic} n="edit" s=${16}/>Edit</span></button>`)}
    ${cs.map(c=>h`<div key=${c.id} className="rounded-xl bg-[#2DD4BF]/10 border border-[#2DD4BF]/30 p-3 mb-2 flex justify-between items-center"><span className="num">${c.type} · ${c.min} min${c.km?' · '+c.km+' km':''}${c.kcal?' · '+c.kcal+' kcal':''}</span><button aria-label="Delete" className="tap w-10 h-10 -my-2 -mr-2 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${()=>setS(s=>({...s,cardio:s.cardio.filter(x=>x.id!==c.id)}))}><${Ic} n="trash" s=${18}/></button></div>`)}
    ${d&&!ss.length&&h`<div className="rounded-xl bg-well p-3 mb-3"><div className="font-semibold mb-1">${k<td?'Missed: ':''}${d.name}</div>${d.ex.map((x,i)=>h`<div key=${i} className="text-sm flex justify-between py-0.5"><span>${X(x.id).n}</span><span className="text-mute num ltr">${x.sets}×${x.rep[0]}–${x.rep[1]}</span></div>`)}
      ${k<=td?h`<${Btn} c="w-full mt-3" on=${()=>{start(e.d,k);close()}}>${k===td?'Start workout':'Log this workout'}<//>`:h`<div className="text-xs text-dim mt-2">Upcoming. Preview only.</div>`}
      <div className="flex gap-2 mt-3"><input type="date" className=${sm} value=${mv} onChange=${x=>setMv(x.target.value)}/><${Btn} v="s" on=${()=>{if(!mv||mv===k)return;setS(s=>{const n={...s.sched};delete n[k];n[mv]={d:e.d};return{...s,sched:n}});close()}}>Move<//></div>
      <button className="text-sm text-bad mt-3" onClick=${()=>{setS(s=>{const n={...s.sched};delete n[k];return{...s,sched:n}});close()}}>Remove from schedule</button></div>`}
    ${!e&&S.plan.length>0&&h`<div className="rounded-xl bg-well p-3 mb-3"><div className="text-sm mb-2">${ss.length?'Add another workout':'Rest day. Add a workout?'}</div><select className=${sm+' mb-2 !bg-card'} value=${pd} onChange=${x=>setPd(+x.target.value)}>${S.plan.map((p,i)=>h`<option key=${i} value=${i}>${p.name}</option>`)}</select>
      <div className="flex gap-2"><${Btn} v="s" c="flex-1 !bg-card" on=${()=>{setS(s=>({...s,sched:{...s.sched,[k]:{d:pd}}}));close()}}>Schedule<//>${k<=td&&h`<${Btn} c="flex-1" on=${()=>{start(pd,k);close()}}>Log it now<//>`}</div></div>`}
    <${Btn} v="s" c="w-full mb-2" on=${()=>openCardio(k)}><${Ic} n="plus" s=${18}/>Log cardio or mobility<//><//>`}

// ───────── Correct or delete a finished workout ─────────
// Works on a copy; nothing in the history changes until Save. Sets are kept flat in a session, so group them by exercise here.
const groupSets=ss=>{const g=[];ss.forEach(({ex,pr,...q})=>{const l=g[g.length-1];l&&l.id===ex?l.sets.push(q):g.push({id:ex,sets:[q]})});return g};
function SessSheet({S,setS,s0,close,note}){const[f,sF]=useState(()=>({name:s0.name||'',day:dk(s0.date),dur:s0.dur==null?'':s0.dur,ex:groupSets(s0.sets)})),[first]=useState(f),[sub,setSub]=useState(null),[rk,setRk]=useState(0);
  const upE=(ei,fn)=>sF(f=>({...f,ex:f.ex.map((e,i)=>i!==ei?e:{...e,sets:fn(e.sets)})})),upd=(ei,si,pa)=>upE(ei,l=>l.map((q,j)=>j!==si?q:{...q,...pa})),drop=ei=>sF(f=>({...f,ex:f.ex.filter((_,i)=>i!==ei)}));
  const blank=id=>X(id).mode==='time'?{sec:''}:{w:'',r:''},lastOf=id=>{const l=lastSets(S.sessions.filter(s=>s!==s0),id).sets.filter(q=>!q.wu);return l.length?l.map(({w,r,sec})=>X(id).mode==='time'?{sec}:{w,r}):[blank(id)]};
  // Replacing keeps the logged numbers, unless one exercise is timed and the other is not.
  const pick=id=>{const n=X(id);sF(f=>sub.k==='add'?{...f,ex:[...f.ex,{id,sets:lastOf(id)}]}:{...f,ex:f.ex.map((e,i)=>i!==sub.ei?e:{id,sets:(X(e.id).mode==='time')===(n.mode==='time')?e.sets:e.sets.map(q=>({...blank(id),...(q.wu?{wu:1}:{})}))})});setSub(null)};
  const leave=async()=>{if(JSON.stringify(f)!==JSON.stringify(first)&&!await ask('Your changes to this workout are not saved.',{yes:'Leave',danger:true,title:'Leave without saving?'}))return setRk(k=>k+1);close()};
  const put=n=>setS(s=>({...s,sessions:replaceSession(s.sessions,s0,n,s.profile.bw)}));
  const save=()=>{const ex=f.ex.filter(e=>e.sets.length);if(!ex.length)return note('Add at least one set, or delete the workout');
    const bad=ex.find(e=>{const x=X(e.id);return e.sets.some(q=>x.mode==='time'?!(+q.sec>0):!(+q.r>0)||+q.w<0||(x.mode==='wr'&&!(+q.w>0)))});if(bad)return note('Fill in every set of '+X(bad.id).n);
    if(!f.day||f.day>today())return note('Choose today or an earlier date');
    const sets=ex.flatMap(e=>e.sets.map(q=>({ex:e.id,...(X(e.id).mode==='time'?{w:0,r:0,sec:+q.sec}:{w:+q.w||0,r:+q.r}),...(q.wu?{wu:1}:{}),...(q.ty?{ty:q.ty}:{}),...(q.rir!==undefined&&q.rir!==''?{rir:+q.rir}:{})})));
    put({...s0,name:f.name.trim()||s0.name,date:moveDate(s0.date,f.day),dur:f.dur===''?s0.dur:Math.max(0,Math.round(+f.dur)||0),sets});note('Workout updated');close()};
  const del=async()=>{if(await ask('It will be removed from your history, and your records and targets will be worked out again without it.',{yes:'Delete',danger:true,title:'Delete this workout?'})){put(null);note('Workout deleted');close()}};
  const ib='tap w-10 h-10 rounded-xl bg-well flex items-center justify-center shrink-0',cur=sub&&f.ex[sub.ei],sq=sub&&sub.k==='set'&&cur&&cur.sets[sub.si];
  const list=()=>{const m=sub.k==='swap'&&cur?X(cur.id).m:'',us=new Set(f.ex.map(e=>e.id));return EX.filter(x=>!us.has(x.id)).sort((a,b)=>(b.m===m)-(a.m===m)||(a.src==='fdb')-(b.src==='fdb'))};
  return h`<${React.Fragment}><${Sheet} key=${rk} t="Edit workout" x=${leave} tall>
    <${Lbl}>Workout name<//><input aria-label="Workout name" className=${sm+' mb-3'} value=${f.name} onChange=${e=>sF({...f,name:e.target.value})}/>
    <div className="grid grid-cols-[1fr_7rem] gap-2 mb-5"><div className="min-w-0"><${Lbl}>Date<//><input aria-label="Date" type="date" className=${sm} max=${today()} value=${f.day} onChange=${e=>sF({...f,day:e.target.value})}/></div><div><${Lbl}>Minutes<//><input aria-label="Minutes" type="number" inputMode="numeric" min="0" className=${sm+' text-center num'} value=${f.dur} onChange=${e=>sF({...f,dur:e.target.value})}/></div></div>
    ${f.ex.map((e,ei)=>{const x=X(e.id),timed=x.mode==='time',cols=timed?'2.75rem 1fr 2.75rem':'2.75rem 1fr 1fr 2.75rem';let wn=0;return h`<div key=${ei+'-'+e.id} className="rounded-2xl hair p-3 mb-3">
      <div className="flex items-center gap-2 mb-2"><${Thumb} x=${x} s=${36}/><div className="flex-1 min-w-0 font-bold leading-tight">${x.n}</div><button aria-label="Replace exercise" className=${ib+' text-brand'} onClick=${()=>setSub({k:'swap',ei})}><${Ic} n="swap" s=${16}/></button><button aria-label="Remove exercise" className=${ib+' text-bad'} onClick=${()=>drop(ei)}><${Ic} n="trash" s=${16}/></button></div>
      <div className="grid gap-1.5 text-[11px] text-dim mb-1 px-0.5 text-center" style=${{gridTemplateColumns:cols}}><span>Set</span>${timed?h`<span>Seconds</span>`:h`<span>${x.mode==='bw'?'+kg':'kg'}</span><span>Reps</span>`}<span></span></div>
      ${e.sets.map((q,si)=>{if(!q.wu)wn++;return h`<div key=${si} className="grid gap-1.5 mb-1.5" style=${{gridTemplateColumns:cols}}><button aria-label="Set options" onClick=${()=>setSub({k:'set',ei,si,n:q.wu?'warm-up':wn})} className=${cls('tap h-11 rounded-xl text-sm font-bold',q.wu?'bg-warn/15 text-warn':q.ty==='drop'?'bg-brand/15 text-brand':q.ty==='fail'?'bg-bad/15 text-bad':'bg-well text-fg')}>${q.wu?SETL[0]:q.ty==='drop'?SETL[1]:q.ty==='fail'?SETL[2]:wn}</button>
        ${timed?h`<input aria-label="Seconds" type="number" inputMode="numeric" className=${inp+' !py-2'} value=${q.sec} onChange=${v=>upd(ei,si,{sec:v.target.value})}/>`:h`<input aria-label="Weight" type="number" inputMode="decimal" className=${inp+' !py-2'} placeholder=${x.mode==='bw'?'0':'kg'} value=${q.w} onChange=${v=>upd(ei,si,{w:v.target.value})}/><input aria-label="Reps" type="number" inputMode="numeric" className=${inp+' !py-2'} placeholder="reps" value=${q.r} onChange=${v=>upd(ei,si,{r:v.target.value})}/>`}
        <button aria-label="Delete set" className="tap h-11 rounded-xl text-mute flex items-center justify-center" onClick=${()=>e.sets.length>1?upE(ei,l=>l.filter((_,j)=>j!==si)):drop(ei)}><${Ic} n="x" s=${16}/></button></div>`})}
      <button className="tap text-sm font-semibold px-3.5 min-h-[40px] rounded-lg bg-well mt-1" onClick=${()=>upE(ei,l=>{const{wu,ty,rir,...q}=l[l.length-1];return[...l,q]})}>+ Set</button></div>`})}
    <${Btn} v="s" c="w-full mb-5" on=${()=>setSub({k:'add'})}><${Ic} n="plus" s=${18}/>Add exercise<//>
    <${Btn} v="d" c="w-full mb-3" on=${del}><${Ic} n="trash" s=${18}/>Delete workout<//>
    <div className="sticky -mx-4 px-4 pt-3 bg-card border-t border-line" style=${{bottom:'calc(-16px - env(safe-area-inset-bottom))',paddingBottom:'calc(16px + env(safe-area-inset-bottom))',marginBottom:'calc(-16px - env(safe-area-inset-bottom))'}}><${Btn} c="w-full" on=${save}>Save changes<//></div><//>
    ${sub&&(sub.k==='add'||(sub.k==='swap'&&cur))&&h`<${Picker} t=${sub.k==='add'?'Add exercise':'Replace: '+X(cur.id).n} close=${()=>setSub(null)} pick=${pick} list=${list()}/>`}
    ${sq&&h`<${SetSheet} q=${sq} n=${sub.n} timed=${X(cur.id).mode==='time'} upd=${pa=>upd(sub.ei,sub.si,pa)} del=${()=>cur.sets.length>1?upE(sub.ei,l=>l.filter((_,j)=>j!==sub.si)):drop(sub.ei)} close=${()=>setSub(null)}/>`}<//>`}

// ───────── Post-workout summary ─────────
function Summary({sum,close,note}){const[busy,setBusy]=useState(false);
  const share=async()=>{setBusy(true);try{const b=await drawShareCard(sum);const r=await shareBlob(b,'forge-'+dk(sum.date)+'.png');if(r==='saved')note('Image saved')}catch(e){note('Could not create the image')}setBusy(false)};
  return h`<${Sheet} t=${sum.prs.length?'New records!':'Workout complete'} x=${close} tall>
    <div className="pop text-center mb-4"><div className=${cls('w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-2',sum.prs.length?'bg-ok/15 text-ok':'bg-brand/15 text-brand')}><${Ic} n=${sum.prs.length?'trophy':'check'} s=${32}/></div><div className="d text-2xl">${sum.name}</div><div className="text-sm text-mute">${fmtDay(dk(sum.date))}</div></div>
    <div className="grid grid-cols-3 gap-2 mb-4">${[[kg(sum.vol),'kg volume'],[Math.max(1,sum.dur),'min'],[sum.sets,sum.sets===1?'set':'sets']].map(([v,l])=>h`<div key=${l} className="rounded-2xl bg-well p-3 text-center"><div className="d text-2xl num">${v}</div><div className="text-xs text-mute">${l}</div></div>`)}</div>
    ${sum.prs.length>0&&h`<h3 className="font-bold mb-2">Personal records</h3>${sum.prs.map((p,i)=>h`<div key=${i} className="pop rounded-2xl bg-ok/10 border border-ok/30 p-3 mb-2 flex items-center gap-3" style=${{animationDelay:i*80+'ms'}}><div className="w-10 h-10 rounded-full bg-ok/20 text-ok flex items-center justify-center shrink-0"><${Ic} n="trophy" s=${20}/></div><div className="flex-1 min-w-0"><div className="font-semibold truncate">${X(p.ex).n}</div><div className="text-xs text-mute num">${p.kind==='time'?'Previous best '+p.prev+' s':p.w+' kg × '+p.r+' · previous e1RM '+Math.round(p.prev)+' kg'}</div></div><div className="text-right"><div className="d text-xl text-ok num">${p.kind==='time'?p.val+'s':Math.round(p.val)}</div><div className="text-[11px] text-mute">${p.kind==='time'?'hold':'kg e1RM'}</div></div></div>`)}`}
    <h3 className="font-bold mt-4 mb-2">Muscles trained</h3><div className="rounded-2xl bg-well p-3 mb-4"><${MuscleMap} heat=${sum.mv}/></div>
    <div className="grid grid-cols-2 gap-2 mb-2"><${Btn} v="s" dis=${busy} on=${share}><${Ic} n="share" s=${18}/>${busy?'Creating…':'Share / save image'}<//><${Btn} on=${close}>Done<//></div><//>`}

// ───────── Academy ─────────
function LessonSheet({S,setS,id,close}){const L=LESSONS.find(l=>l.id===id),i=LESSONS.indexOf(L),read=!!S.lessons[id];
  return h`<${Sheet} t=${L.t} x=${close} tall><div className="text-sm text-mute -mt-2 mb-4">Lesson ${i+1} of ${LESSONS.length} · ${L.min} min read</div>
    <div className="rounded-2xl bg-brand/10 border border-brand/25 p-4 mb-4"><div className="font-bold mb-2 text-brand">Key takeaways</div><ul>${L.k.map((k,j)=>h`<li key=${j} className="flex gap-2 mb-1.5 text-[15px]"><span className="text-brand shrink-0 mt-0.5"><${Ic} n="check" s=${16}/></span>${k}</li>`)}</ul></div>
    ${L.b.map((p,j)=>h`<p key=${j} className="text-[15px] leading-relaxed mb-3 text-fg/90">${p}</p>`)}
    <div className="rounded-2xl bg-well p-4 mb-4"><div className="text-xs font-bold text-mute mb-1">In Forge</div><div className="text-[15px]">${L.a}</div></div>
    <${Btn} v=${read?'s':'ok'} c="w-full mb-2" on=${()=>{setS(s=>{const l={...s.lessons};if(read)delete l[id];else l[id]=today();return{...s,lessons:l}});if(!read)close()}}>${read?'Mark as unread':'Mark as read'}<//><//>`}
function AcademyList({S,open,close}){const n=Object.keys(S.lessons).length;return h`<${Sheet} t="Forge Academy" x=${close} tall><div className="text-sm text-mute -mt-2 mb-3">${n} of ${LESSONS.length} lessons read</div><div className="h-1.5 rounded-full bg-well mb-4"><div className="h-full rounded-full bg-ok" style=${{width:100*n/LESSONS.length+'%'}}></div></div>
  ${LESSONS.map((l,i)=>h`<button key=${l.id} onClick=${()=>open(l.id)} className="tap w-full text-left rounded-xl bg-well p-3 mb-2 flex items-center gap-3"><div className=${cls('w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0',S.lessons[l.id]?'bg-ok text-onb':'bg-card text-mute')}>${S.lessons[l.id]?h`<${Ic} n="check" s=${16}/>`:i+1}</div><div className="flex-1"><div className="font-semibold">${l.t}</div><div className="text-xs text-mute">${l.min} min · ${l.k[0]}</div></div></button>`)}<//>`}

// ───────── Programs ─────────
const GOALN={strength:'Strength',muscle:'Muscle',fat:'Fat loss',general:'General fitness',athletic:'Athletic'};
const EQL={g:'Full gym',d:'Dumbbells',b:'Bodyweight'};
function ProgramSheet({S,pg,close,apply}){const miss=!ALLOW[S.profile.equip].includes(pg.eq),bad=avoidSet(S.profile.limits),sw=pg.w.reduce((a,[,l])=>a+l.filter(e=>bad.has(e[0])).length,0);
  return h`<${Sheet} t=${pg.n} x=${close} tall>
    <div className="flex flex-wrap gap-1.5 -mt-1 mb-3">${[pg.tag,pg.days+' days/week','~'+pg.min+' min',pg.lvl,EQL[pg.eq]].map(t=>h`<span key=${t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-well text-fg/90">${t}</span>`)}</div>
    <p className="mb-3">${pg.d}</p>
    <div className="rounded-2xl bg-brand/10 border border-brand/25 p-3 mb-3"><div className="text-xs font-bold text-brand mb-1 flex items-center gap-1"><${Ic} n="up" s=${14}/>How to progress</div><div className="text-sm">${pg.pr}</div></div>
    <div className="text-xs text-mute mb-3">Good for: ${pg.g.map(g=>GOALN[g]).join(', ')}</div>
    ${miss&&h`<div className="rounded-xl bg-warn/10 border border-warn/30 text-warn text-sm p-3 mb-3">This program uses more equipment than you set in your profile. You can swap exercises during workouts.</div>`}
    ${sw>0&&h`<div className="rounded-xl bg-well text-sm p-3 mb-3">${sw} exercise${sw>1?'s':''} that can bother your ${S.profile.limits.join(' and ')} will be swapped for safer alternatives.</div>`}
    ${pg.w.map(([n,list],i)=>h`<div key=${i} className="rounded-2xl bg-well p-3 mb-2"><div className="font-bold mb-1">${/^Day \d/.test(n)?n:'Day '+(i+1)+' · '+n}</div>${list.map(([e,s,a,b],j)=>{const x=byName(e);return h`<div key=${j} className=${cls('text-sm flex justify-between py-0.5',bad.has(e)&&'line-through text-dim')}><span>${e}</span><span className="text-mute num ltr">${s}×${a===b?a:a+'–'+b}${x&&x.mode==='time'?' s':''}</span></div>`})}</div>`)}
    <${Btn} c="w-full mt-2 mb-2 !py-4" on=${apply}>${S.programId===pg.id?'Restart this program':'Use this program'}<//><//>`}
const PFILT=[['fit','Best for you'],['all','All'],['strength','Strength'],['muscle','Muscle'],['fat','Fat loss'],['general','General'],['athletic','Athletic'],['home','Home / no gym'],['short','≤ 45 min'],['new','Beginner']];
function ProgramList({S,sheet,start}){const[f,setF]=useState(start||'fit');const pr=S.profile;
  const rk=useMemo(()=>rankPrograms(pr),[pr]),top=rk[0]&&rk[0].pg.id;
  const L=f==='fit'?rk.map(q=>q.pg):PROGRAMS.filter(pg=>f==='all'||(f==='home'?pg.eq!=='g':f==='short'?pg.min<=45:f==='new'?pg.lv.includes('new')||pg.lv.includes('beginner'):pg.g.includes(f)));
  return h`<p className="text-sm text-mute mb-3">${PROGRAMS.length} coach-built programs. Applying one replaces your workouts and schedule; your history is kept.</p>
    <div className="flex gap-2 overflow-x-auto noscroll pb-2 mb-2 -mx-4 px-4">${PFILT.map(([k,l])=>h`<${Chip} key=${k} act=${f===k} on=${()=>setF(k)}>${l}<//>`)}</div>
    ${L.length?h`<div>${L.map(pg=>{const on=S.programId===pg.id;return h`<button key=${pg.id} onClick=${()=>sheet({k:'prog',id:pg.id})} className=${cls('tap w-full text-left flex gap-4 p-4 mb-2 rounded-2xl border',on?'border-brand/60 bg-brand/5':'border-line bg-card')}>
      <div className="w-12 shrink-0 text-center"><div className=${cls('d text-[44px] leading-[.9] num',on&&'text-brand')}>${pg.days}</div><div className="text-[11px] text-mute">days</div></div>
      <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-1.5 mb-0.5"><span className="font-bold">${pg.n}</span>${on&&h`<span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand text-onb">Active</span>`}${f==='fit'&&pg.id===top&&!on&&h`<span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-ok/15 text-ok">Top match</span>`}</div>
        <div className="text-sm text-fg/75 line-clamp-2">${pg.d}</div><div className="text-xs text-dim mt-1">${pg.tag} · ~${pg.min} min · ${pg.lvl} · ${EQL[pg.eq].toLowerCase()}</div></div></button>`})}</div>`:h`<div className="text-mute text-center py-8">No programs match this filter.</div>`}`}

// ───────── Weekly check-in: last week in numbers, with tips ─────────
function WeekBody({w}){const st=[[w.planned?w.done+'/'+w.planned:w.done,'workouts'],[w.prs,'PRs'],[w.ready!=null?w.ready:'–','avg readiness'],[w.dw!=null?(w.dw>0?'+':w.dw<0?'−':'')+Math.abs(w.dw)+' kg':'–','weight change'],[w.kcal!=null?w.kcal:'–','avg kcal'],[w.logged?w.pHit+'/'+w.logged:'–','protein days']];
  return h`<div><div className="grid grid-cols-3 gap-2 mb-3">${st.map(([v,l])=>h`<div key=${l} className="rounded-xl bg-well p-2.5"><div className="d text-[22px] leading-none num ltr text-start whitespace-nowrap">${v}</div><div className="text-[11px] text-mute mt-1">${l}</div></div>`)}</div>
    ${w.tips.map(t=>h`<div key=${t} className="flex gap-2 text-sm mb-2"><span className="text-brand shrink-0 mt-0.5"><${Ic} n="check" s=${15} w=${2.5}/></span><span>${t}</span></div>`)}</div>`}
function WeekCard({S,setS}){const w=useMemo(()=>weekCheck(S),[S.sessions,S.weights,S.nutrition,S.ready,S.profile,S.sched,S.habits]),t=today(),m=mon(new Date()),d3=new Date(m);d3.setDate(d3.getDate()+3);
  if(!w.any||S.checkin===w.key||t>=dk(d3))return null;
  return h`<section className="rounded-2xl bg-card hair p-4 mb-6"><div className="flex items-start justify-between gap-2 mb-3"><div><div className="font-bold text-lg">Weekly check-in</div><div className="text-sm text-mute">Week of <span className="num">${fd(w.from+'T12:00:00')}</span></div></div><span className="w-10 h-10 rounded-xl bg-brand/15 text-brand flex items-center justify-center shrink-0"><${Ic} n="cal" s=${20}/></span></div>
    <${WeekBody} w=${w}/><${Btn} c="w-full mt-2 !py-2.5" on=${()=>setS(s=>({...s,checkin:w.key}))}>Got it<//></section>`}
function WeekSheet({S,close}){const w=useMemo(()=>weekCheck(S),[S]);
  return h`<${Sheet} t="Weekly check-in" x=${close}><div className="text-sm text-mute -mt-2 mb-3">Week of <span className="num">${fd(w.from+'T12:00:00')}</span></div>${w.any?h`<${WeekBody} w=${w}/>`:h`<p className="text-sm text-mute mb-4">Nothing logged last week yet. Your check-in appears here after a week of workouts, food or weigh-ins.</p>`}<${Btn} c="w-full mt-2" on=${close}>Done<//><//>`}
// ───────── Training block & easy weeks ─────────
function BlockCard({S,setS,note}){const bi=blockInfo(S),wk=dk(mon(new Date())),sig=useMemo(()=>deloadSignals(S),[S.sessions,S.ready,S.lastDeload]);
  const easy=()=>{setS(s=>({...s,deloadWk:wk}));note('This week is now an easy week')};
  if(bi&&bi.deload)return h`<section className="rounded-2xl p-4 mb-6 border border-ok/30 bg-ok/10"><div className="flex items-center gap-2 font-bold text-ok mb-1"><${Ic} n="flame" s=${18}/>Easy week${bi.n?' · week '+bi.n+' of '+bi.len:''}</div><p className="text-sm">Half the sets and about 10% lighter. Fatigue clears, and you come back stronger next week.</p>${bi.forced&&h`<button className="text-sm text-mute mt-2 underline" onClick=${()=>setS(s=>({...s,deloadWk:null}))}>Undo, train normally this week</button>`}</section>`;
  if(sig.length>=2&&S.deloadSkip!==wk)return h`<section className="rounded-2xl p-4 mb-6 border border-warn/30 bg-warn/10"><div className="font-bold text-warn mb-1">Time for an easy week?</div><ul className="text-sm mb-3">${sig.map(r=>h`<li key=${r} className="flex gap-2 mb-1"><span className="text-warn">•</span>${r}.</li>`)}</ul><div className="flex gap-2"><${Btn} c="flex-1 !py-2.5" on=${easy}>Make this week easy<//><${Btn} v="s" c="!py-2.5" on=${()=>setS(s=>({...s,deloadSkip:wk}))}>Not now<//></div></section>`;
  if(bi)return h`<section className="rounded-2xl bg-card hair p-4 mb-6"><div className="flex justify-between items-baseline mb-2"><div className="font-bold">Training block</div><div className="text-sm text-mute num">Week ${bi.n} of ${bi.len}</div></div>
    <div className="flex gap-1 mb-2">${[...Array(bi.len)].map((_,i)=>h`<div key=${i} className=${cls('h-2 flex-1 rounded-full',i<bi.n?(i===bi.len-1?'bg-ok':'bg-brand'):i===bi.len-1?'bg-ok/25':'bg-well')}></div>`)}</div>
    <div className="text-sm text-mute">${S.block.auto===false?'No automatic easy week in this block.':'Easy week in '+bi.left+(bi.left===1?' week':' weeks')+'. Push hard until then.'}</div></section>`;
  return h`<section className="rounded-2xl bg-card hair p-4 mb-6"><div className="font-bold mb-1">Train in blocks</div><p className="text-sm text-mute mb-3">Work hard for 4 weeks, then take one easy week to recover. Most lifters keep progressing longer this way.</p><${Btn} v="s" c="w-full !py-2.5" on=${()=>{setS(s=>({...s,block:{start:wk,len:5,auto:true}}));note('5-week blocks are on')}}>Turn on 5-week blocks<//></section>`}

// ───────── Monthly recap ─────────
function RecapSheet({S,close,note}){const d=new Date();const[o,setO]=useState(()=>{const has=S.sessions.some(s=>{const x=new Date(s.date);return x.getFullYear()===d.getFullYear()&&x.getMonth()===d.getMonth()});const t=new Date(d.getFullYear(),d.getMonth()-(has||d.getDate()>7?0:1),1);return{y:t.getFullYear(),m:t.getMonth()}});
  const r=useMemo(()=>recap(S,o.y,o.m),[o,S.sessions]),title=new Date(o.y,o.m,1).toLocaleDateString(LOCALE(),{month:'long',year:'numeric'}),[busy,setBusy]=useState(false),cur=o.y===d.getFullYear()&&o.m===d.getMonth();
  const mv=k=>{const t=new Date(o.y,o.m+k,1);setO({y:t.getFullYear(),m:t.getMonth()})};
  const share=async()=>{setBusy(true);try{const b=await drawRecapCard(r,title);const x=await shareBlob(b,'forge-recap-'+o.y+'-'+String(o.m+1).padStart(2,'0')+'.png');if(x==='saved')note(T('Image saved'))}catch(e){note(T('Could not create the image'))}setBusy(false)};
  return h`<${Sheet} t="Monthly recap" x=${close} tall>
    <div className="flex justify-between items-center mb-4"><button aria-label="Previous month" className="tap w-10 h-10 rounded-full bg-well flex items-center justify-center" onClick=${()=>mv(-1)}><${Ic} n="prev" s=${18}/></button><div className="d text-2xl">${title}</div><button aria-label="Next month" className="tap w-10 h-10 rounded-full bg-well flex items-center justify-center disabled:opacity-30" disabled=${cur} onClick=${()=>mv(1)}><${Ic} n="next" s=${18}/></button></div>
    ${r.n===0?h`<div className="text-mute text-center py-10">No workouts logged this month.</div>`:h`<div>
      <div className="grid grid-cols-3 gap-2 mb-4">${[[r.n,'workouts'],[r.days,'days trained'],[kg(r.vol),'kg lifted'],[r.sets,'sets'],[Math.round(r.mins/60*10)/10,'hours'],[r.prs,'PRs']].map(([v,l],i)=>h`<div key=${l} className="rounded-2xl bg-well p-3"><div className=${cls('d text-3xl num',i===5&&'text-ok')}>${v}</div><div className="text-xs text-mute">${l}</div></div>`)}</div>
      ${r.gains.length>0&&h`<h3 className="font-bold mb-2">Biggest gains</h3>${r.gains.map(q=>h`<div key=${q.id} className="flex justify-between text-sm py-2 border-b border-line"><span>${X(q.id).n}</span><span className="text-ok font-semibold num">+${Math.round(q.now-q.was)} kg e1RM</span></div>`)}`}
      <h3 className="font-bold mt-4 mb-2">Muscles trained</h3><div className="rounded-2xl bg-well p-3 mb-3"><${MuscleMap} heat=${Object.fromEntries(Object.entries(r.mv).map(([k,v])=>[k,v/4]))}/></div>
      ${r.cardio>0&&h`<p className="text-sm text-mute mb-3">Plus ${r.cardio} cardio sessions, ${r.cardioMin} minutes.</p>`}
      <${Btn} c="w-full mb-2" dis=${busy} on=${share}><${Ic} n="share" s=${18}/>${busy?'Creating…':'Share recap image'}<//></div>`}<//>`}

// ───────── Today ─────────
const READY_Q=[['sleep','Sleep last night',['Poor','OK','Great']],['energy','Energy',['Low','Normal','High']],['sore','Muscle soreness',['Very sore','A little','Fresh']]];
const readyMsg=s=>s<40?'Take it easier today. Targets are 10% lighter with one set fewer per exercise.':s<70?'A normal day. Stick to your targets.':'You are primed. Push for your targets and go after PRs.';
const readyCol=s=>s<40?'#F43F5E':s<70?'#F5B83D':'#22C55E';
function ReadySheet({go,close}){const[r,setR]=useState({sleep:2,energy:2,sore:2}),sc=readyScore(r);
  return h`<${Sheet} t="Readiness check-in" x=${close}><p className="text-sm text-mute -mt-2 mb-4">Three taps. Your targets adapt to how you feel today.</p>
    ${READY_Q.map(([k,l,o])=>h`<div key=${k} className="mb-4"><${Lbl}>${l}<//><div className="grid grid-cols-3 gap-2">${o.map((t,i)=>h`<button key=${t} aria-pressed=${r[k]===i+1} onClick=${()=>setR({...r,[k]:i+1})} className=${cls('tap py-3 rounded-xl text-sm font-semibold',r[k]===i+1?'bg-brand text-onb':'bg-well text-mute')}>${t}</button>`)}</div></div>`)}
    <div className="rounded-2xl bg-well p-4 mb-4 flex items-center gap-4"><div className="d text-[44px] leading-none num" style=${{color:readyCol(sc)}}>${sc}</div><div className="text-sm">${readyMsg(sc)}</div></div>
    <div className="grid grid-cols-[auto_1fr] gap-2 mb-1"><${Btn} v="s" on=${()=>go(null)}>Skip<//><${Btn} on=${()=>go(sc)}>Start workout<//></div><//>`}
function QuickSheet({S,close,go}){const rec=useMemo(()=>recovery(S.sessions),[S.sessions]),pr=S.profile;const[o,setO]=useState({min:45,area:'fresh',equip:pr.equip,seed:0});
  const w=useMemo(()=>quickGen({...o,goal:pr.goal,level:pr.level,limits:pr.limits},rec),[o,rec]);
  return h`<${Sheet} t="Quick workout" x=${close}><p className="text-sm text-mute -mt-2 mb-4">A one-off session built from your recovery, time and equipment. Your plan stays the same.</p>
    <${Lbl}>Time<//><${Seg} v=${o.min} set=${min=>setO({...o,min})} o=${[[30,'30 min'],[45,'45 min'],[60,'60 min'],[75,'75 min']]}/>
    <${Lbl}>Focus<//><div className="flex flex-wrap gap-1.5 mb-4">${[['fresh','Freshest muscles'],['full','Full body'],['upper','Upper'],['lower','Lower'],['core','Core']].map(([k,l])=>h`<${Chip} key=${k} act=${o.area===k} on=${()=>setO({...o,area:k,seed:0})}>${l}<//>`)}</div>
    <${Lbl}>Equipment<//><${Seg} v=${o.equip} set=${equip=>setO({...o,equip})} o=${[['g','Gym'],['d','Dumbbells'],['b','None']]}/>
    <div className="rounded-2xl bg-well p-3 mb-3">${w.ex.length?w.ex.map((e,i)=>h`<div key=${i} className="flex items-center gap-3 py-1.5"><${Thumb} x=${X(e.id)} s=${36}/><span className="flex-1 text-sm">${X(e.id).n}</span><span className="text-xs text-mute num ltr">${e.sets}×${e.rep[0]}–${e.rep[1]}${X(e.id).mode==='time'?' s':''}</span></div>`):h`<div className="text-sm text-mute">Everything is still recovering. Try a different focus or rest today.</div>`}</div>
    <div className="grid grid-cols-[auto_1fr] gap-2 mb-1"><${Btn} v="s" on=${()=>setO({...o,seed:o.seed+1})}><${Ic} n="swap" s=${16}/>Shuffle<//><${Btn} dis=${!w.ex.length} on=${()=>go(w)}>Start<//></div><//>`}
function Home({S,setS,start,go,sheet,note,tour,resume}){
  const t=today(),m=mon(new Date()),wk=[...Array(7)].map((_,i)=>{const d=new Date(m);d.setDate(d.getDate()+i);return d}),st=k=>S.sessions.some(s=>dk(s.date)===k)?'done':S.sched[k]?(k<t?'miss':'plan'):'';
  const te=S.sched[t],tn=te&&S.plan[te.d],done=S.sessions.some(s=>dk(s.date)===t),hb=S.habits.log[t]||[],wkn=S.sessions.filter(s=>dk(mon(s.date))===dk(m)).length;
  const nl=LESSONS.find(l=>!S.lessons[l.id]),nread=Object.keys(S.lessons).length,rec=useMemo(()=>recovery(S.sessions),[S.sessions]),rd=(S.ready||{})[t];
  const fresh=Object.keys(MU).filter(k=>rec[k]>=80),tired=Object.keys(MU).filter(k=>rec[k]<50);
  const nsets=tn?tn.ex.reduce((a,e)=>a+e.sets,0):0,link='text-sm text-brand font-semibold',mins=tn?Math.round(nsets*2.6+5):0;
  const hello=(()=>{const hr=new Date().getHours();return hr<12?'Good morning':hr<18?'Good afternoon':'Good evening'})();
  return h`<div className="p-4"><div className="flex items-center justify-between mb-4 mt-1"><button aria-label="Profile" className="tap flex items-center gap-3 text-left min-w-0" onClick=${()=>go('pf')}><${Avatar} p=${S.profile} s=${44}/><span className="min-w-0"><span className="block text-sm text-mute truncate">${hello}${S.profile.name?', '+S.profile.name:''}</span><span className="block d text-[44px] leading-none">Today</span></span></button><div className="flex gap-2"><button aria-label="Help" title="Help" data-tour="help" className="tap w-11 h-11 rounded-full bg-card hair flex items-center justify-center text-mute" onClick=${tour}><${Ic} n="help" s=${21}/></button><button aria-label="Quick workout" className="tap h-11 px-3 rounded-full bg-card hair flex items-center gap-1.5 text-sm font-semibold text-fg" onClick=${()=>sheet({k:'quick'})}><${Ic} n="bolt" s=${16}/>Quick</button><button aria-label="Settings" className="tap w-11 h-11 rounded-full bg-card hair flex items-center justify-center text-mute" onClick=${()=>go('me')}><${Ic} n="gear"/></button></div></div>
    ${S.sessions.length>=5&&(!S.lastBackup||S.lastBackup<ago(30))&&!(S.bkSnooze>t)&&h`<div className="rounded-2xl bg-brand/10 border border-brand/30 p-3 mb-4 text-sm"><b>Back up your workouts.</b> ${S.lastBackup?'Your last backup is over 30 days old.':'Your data lives only on this phone.'} Save a backup file in Settings so a lost phone or cleared browser does not erase it.<div className="flex gap-2 mt-2"><button className="tap font-semibold text-brand px-2 min-h-[36px]" onClick=${()=>go('me')}>Back up now</button><button className="tap text-mute px-2 min-h-[36px]" onClick=${()=>setS(s=>({...s,bkSnooze:ago(-14)}))}>Later</button></div></div>`}
    ${!S.profile.age&&h`<button className="tap w-full text-left rounded-2xl bg-brand/10 border border-brand/30 p-3 mb-4 text-sm" onClick=${()=>go('pf')}><b>Add your age and sex</b> in your Profile for a more accurate Strength Score.</button>`}
    <div className="grid grid-cols-7 gap-1 mb-5">${wk.map(d=>{const k=dk(d),s=st(k);return h`<button key=${k} aria-label=${fmtDay(k)} onClick=${()=>sheet({k:'day',date:k})} className=${cls('tap rounded-xl py-1.5 text-center',k===t?'bg-brand text-onb':'')}><div className=${cls('text-[10px]',k===t?'text-onb/70':'text-dim')}>${(LANG==='he'?'אבגדהוש':'SMTWTFS')[d.getDay()]}</div><div className="d text-[22px] leading-tight num">${d.getDate()}</div><div className=${cls('w-1.5 h-1.5 rounded-full mx-auto',s==='done'?(k===t?'bg-ink':'bg-ok'):s==='plan'?(k===t?'bg-ink':'bg-brand'):s==='miss'?'bg-bad':'bg-transparent')}></div></button>`})}</div>
    <section data-tour="today" className="hero rounded-3xl p-5 mb-6 relative overflow-hidden">${S.active?h`<div className="text-xs font-bold tracking-wider text-brand uppercase flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></span>Workout in progress</div><div className="d text-[52px] leading-[.92] mt-1 mb-2">${S.active.name}</div><p className="text-mute mb-4 num">${S.active.ex.reduce((a,e)=>a+e.sets.filter(q=>q.d&&!q.wu).length,0)+' of '+S.active.ex.reduce((a,e)=>a+e.sets.filter(q=>!q.wu).length,0)+' working sets done'}</p><${Btn} c="w-full !py-4 text-lg" on=${resume}><${Ic} n="play" s=${18}/>Resume workout<//>`
      :done?h`<div className="text-sm text-mute">Today</div><div className="d text-[52px] leading-[.95] text-ok mb-2">Done</div><p className="text-mute">Today's workout is logged. Rest, eat and sleep well.</p>`
      :tn?h`<div className="flex items-center justify-between"><div className="text-xs font-bold tracking-wider text-brand uppercase">Scheduled today</div>${rd!=null&&h`<span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style=${{background:readyCol(rd)+'26',color:readyCol(rd)}}>Readiness ${rd}</span>`}</div><div className="d text-[52px] leading-[.92] mt-1 mb-2">${tn.name}</div><div className="flex gap-4 text-sm text-mute mb-4 num"><span>${tn.ex.length} exercises</span><span>${nsets} sets</span><span>~${mins} min</span></div>
        <div className="border-t border-white/10">${tn.ex.map((e,i)=>h`<div key=${i} className="flex items-center gap-3 py-2 border-b border-white/10"><${Thumb} x=${X(e.id)} s=${36}/><span className="flex-1 text-[15px]">${X(e.id).n}</span><span className="d text-lg text-mute num ltr">${e.sets}×${e.rep[0]}–${e.rep[1]}</span></div>`)}</div>
        <${Btn} c="w-full mt-4 !py-4 text-lg" on=${()=>start(te.d)}><${Ic} n="play" s=${18}/>Start workout<//>`
      :h`<div className="text-xs font-bold tracking-wider text-brand uppercase">Today</div><div className="d text-[52px] leading-[.95] mt-1 mb-2">Rest day</div>${S.plan.length?h`<p className="text-mute mb-4">Muscles grow between sessions. Want to train anyway? Start a planned workout or a quick one.</p><div className="flex gap-2 flex-wrap">${S.plan.map((p,i)=>h`<${Chip} key=${i} on=${()=>start(i)}>${p.name}<//>`)}<${Chip} act on=${()=>sheet({k:'quick'})}>Quick workout<//></div>`:h`<p className="text-mute mb-4">You have no workouts in your plan yet.</p><${Btn} v="s" on=${()=>go('plan')}>Set up your plan<//>`}`}</section>
    <${WeekCard} S=${S} setS=${setS}/>
    <${BlockCard} S=${S} setS=${setS} note=${note}/>
    <section className="grid grid-cols-3 gap-2 mb-8">${[[wkStreak(S.sessions,S.profile.days),'week streak','text-warn'],[wkn+'/'+S.profile.days,'this week',''],[S.sessions.length,'workouts','']].map(([v,l,c])=>h`<div key=${l} className="rounded-2xl bg-card hair p-3"><div className=${'d text-[34px] leading-none num '+c}>${v}</div><div className="text-xs text-mute mt-1">${l}</div></div>`)}</section>
    <section className="mb-8"><${H2} r=${h`<button className=${link} onClick=${()=>sheet({k:'quick'})}>Quick workout</button>`}>Recovery<//>
      <div className="rounded-2xl bg-card hair p-3"><${MuscleMap} rec=${rec}/><p className="text-sm text-mute mt-3 px-1">${!S.sessions.length?'Log workouts to see how recovered each muscle is.':h`${tired.length>0&&h`<span className="text-fg">Recovering:</span> ${tired.map(k=>MU[k]).join(', ')}. `}${fresh.length>0&&h`<span className="text-fg">Ready:</span> ${fresh.length===10?'every muscle':fresh.map(k=>MU[k]).join(', ')}.`}`}</p></div></section>
    <section className="mb-8"><${H2} r=${h`<button className=${link} onClick=${()=>sheet({k:'academy'})}>All lessons</button>`}>Academy<//>
      ${nl?h`<button className="tap w-full text-left rounded-2xl bg-card hair p-4 flex gap-4 items-center" onClick=${()=>sheet({k:'lesson',id:nl.id})}><div className="text-brand shrink-0"><${Ic} n="cap" s=${28}/></div><div className="flex-1 min-w-0"><div className="font-semibold">${nl.t}</div><div className="text-sm text-mute">${nl.k[0]}</div></div><span className="text-xs text-dim shrink-0">${nl.min} min</span></button>`:h`<p className="text-ok">You have read every lesson.</p>`}
      <div className="flex items-center gap-3 mt-3"><div className="flex-1 h-1 rounded-full bg-well"><div className="h-full rounded-full bg-ok" style=${{width:100*nread/LESSONS.length+'%'}}></div></div><span className="text-xs text-dim num">${nread} of ${LESSONS.length} read</span></div></section>
    <section className="mb-8"><${H2} r=${h`<button className=${link} onClick=${()=>sheet({k:'food'})}>Log food</button>`}>Nutrition<//><${Rings} e=${sumDay(S.nutrition[t])} t=${tgtFor(S)}/></section>
    <section><${H2}>Habits<//><div className="border-t border-line">${S.habits.list.map(x=>h`<button key=${x.id} onClick=${()=>togHabit(setS,t,x.id)} className="tap flex items-center gap-3 w-full py-3 text-left border-b border-line"><span className=${cls('w-6 h-6 rounded-lg border flex items-center justify-center shrink-0',hb.includes(x.id)?'bg-ok border-ok text-onb':'border-white/20')}>${hb.includes(x.id)&&h`<${Ic} n="check" s=${14} w=${3}/>`}</span><span className="flex-1">${x.name}</span><span className="text-xs text-mute num">${habStreak(S,x.id)} day streak</span></button>`)}</div></section></div>`}

// ───────── Plan ─────────
function Plan({S,setS,sheet,ask,v0}){
  const[v,setV]=useState(v0||'cal'),[mo,setMo]=useState(()=>{const d=new Date();d.setDate(1);d.setHours(12);return d});
  const y=mo.getFullYear(),mth=mo.getMonth(),off=(mo.getDay()-WEEK0+7)%7,dim=new Date(y,mth+1,0).getDate(),t=today();
  const sP=f=>setS(s=>({...s,planEdited:true,plan:f(s.plan)})),edE=(di,ei,pa)=>sP(p=>p.map((d,i)=>i!==di?d:{...d,ex:d.ex.map((e,j)=>j!==ei?e:{...e,...pa})}));
  const mvE=(di,ei,k)=>sP(p=>p.map((d,i)=>{if(i!==di)return d;const x=[...d.ex],j=ei+k;if(j<0||j>=x.length)return d;[x[ei],x[j]]=[x[j],x[ei]];return{...d,ex:x}}));
  const del=async di=>{if(await ask('Delete "'+S.plan[di].name+'"? Past workouts stay in your history.',{yes:'Delete',danger:true}))setS(s=>({...s,active:s.active&&s.active.di!=null&&s.active.di>=di?{...s.active,di:s.active.di===di?null:s.active.di-1}:s.active,plan:s.plan.filter((_,i)=>i!==di),sched:Object.fromEntries(Object.entries(s.sched).filter(([,q])=>q.d!==di).map(([k,q])=>[k,{d:q.d>di?q.d-1:q.d}]))}))};
  const num='bg-well rounded-lg text-center w-11 py-1.5 num';
  return h`<div className="p-4"><${H1}>Plan<//><${Seg} v=${v} set=${setV} o=${[['cal','Calendar'],['wk','Workouts'],['pg','Programs']]}/>
  ${v==='cal'&&h`<${Card}><div className="flex justify-between items-center mb-3"><button aria-label="Previous month" className="tap w-9 h-9 rounded-full bg-well flex items-center justify-center" onClick=${()=>setMo(new Date(y,mth-1,1,12))}><${Ic} n="prev" s=${18}/></button><div className="font-bold">${mo.toLocaleDateString(LOCALE(),{month:'long',year:'numeric'})}</div><button aria-label="Next month" className="tap w-9 h-9 rounded-full bg-well flex items-center justify-center" onClick=${()=>setMo(new Date(y,mth+1,1,12))}><${Ic} n="next" s=${18}/></button></div>
    <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-dim mb-1">${[0,1,2,3,4,5,6].map(i=>DOW(i)).map((c,i)=>h`<div key=${i}>${c}</div>`)}</div>
    <div className="grid grid-cols-7 gap-1">${[...Array(off)].map((_,i)=>h`<div key=${'o'+i}/>`)}${[...Array(dim)].map((_,i)=>{const k=dk(new Date(y,mth,i+1,12)),dn=S.sessions.some(s=>dk(s.date)===k),sc=S.sched[k],cd=S.cardio.some(c=>c.day===k);
      return h`<button key=${k} onClick=${()=>sheet({k:'day',date:k})} className=${cls('tap aspect-square rounded-xl text-sm flex flex-col items-center justify-center num border',k===t?'border-brand':'border-transparent',dn?'bg-ok/20 text-ok font-bold':sc&&k<t?'bg-bad/10 text-bad':sc?'bg-well':'')}>${i+1}<div className="flex gap-0.5 h-1.5 mt-0.5">${sc&&!dn&&k>=t&&h`<span className="w-1.5 h-1.5 rounded-full bg-brand"></span>`}${cd&&h`<span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]"></span>`}</div></button>`})}</div><//>
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute mt-3 px-1"><span><span className="inline-block w-2 h-2 rounded-full bg-ok mr-1"></span>Completed</span><span><span className="inline-block w-2 h-2 rounded-full bg-brand mr-1"></span>Scheduled</span><span><span className="inline-block w-2 h-2 rounded-full bg-bad mr-1"></span>Missed</span><span><span className="inline-block w-2 h-2 rounded-full bg-[#2DD4BF] mr-1"></span>Cardio</span></div>
    <p className="text-xs text-dim mt-2 px-1">Tap a day to log, correct or delete a past workout, or to preview, move or add one. Empty days are rest days.</p>`}
  ${v==='wk'&&h`${S.plan.map((d,di)=>h`<${Card} key=${di} c="mb-3"><input aria-label="Workout name" className="bg-transparent d text-2xl w-full mb-2" value=${d.name} onChange=${e=>sP(p=>p.map((q,i)=>i!==di?q:{...q,name:e.target.value}))}/>
      ${d.ex.length===0&&h`<div className="text-sm text-mute mb-2">No exercises yet.</div>`}
      ${d.ex.map((e,ei)=>h`<div key=${ei} className="mb-3 text-sm"><div className="font-medium truncate mb-1">${X(e.id).n}</div><div className="flex items-center gap-1.5"><span className="flex-1"></span><${NumField} aria-label="Sets" inputMode="numeric" className=${num} value=${e.sets} min=${1} max=${20} commit=${v=>edE(di,ei,{sets:Math.round(v)})}/><span className="text-dim">×</span><${NumField} aria-label="Min reps" inputMode="numeric" className=${num} value=${e.rep[0]} min=${1} max=${100} commit=${v=>edE(di,ei,{rep:[Math.round(v),e.rep[1]]})}/><${NumField} aria-label="Max reps" inputMode="numeric" className=${num} value=${e.rep[1]} min=${1} max=${100} commit=${v=>edE(di,ei,{rep:[e.rep[0],Math.round(v)]})}/>
        <button aria-label="Move up" className="tap w-9 h-9 -my-1 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${()=>mvE(di,ei,-1)}><${Ic} n="up" s=${16}/></button><button aria-label="Move down" className="tap w-9 h-9 -my-1 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${()=>mvE(di,ei,1)}><${Ic} n="down" s=${16}/></button><button aria-label="Replace exercise" className="tap w-9 h-9 -my-1 rounded-lg text-brand flex items-center justify-center shrink-0" onClick=${()=>sheet({k:'pswap',di,ei})}><${Ic} n="swap" s=${16}/></button><button aria-label="Remove" className="tap w-9 h-9 -my-1 rounded-lg text-bad flex items-center justify-center shrink-0" onClick=${()=>S.plan.filter(q=>q.ex.some(z=>z.id===e.id)).length>1?sheet({k:'prm',di,ei}):sP(p=>p.map((q,i)=>i!==di?q:{...q,ex:q.ex.filter((_,j)=>j!==ei)}))}><${Ic} n="x" s=${16}/></button></div></div>`)}
      <div className="flex gap-2 flex-wrap mt-3"><${Btn} v="s" c="!py-2 text-sm" on=${()=>sheet({k:'tadd',di})}><${Ic} n="plus" s=${16}/>Exercise<//><${Btn} v="s" c="!py-2 text-sm" on=${()=>sP(p=>[...p,{...p[di],name:p[di].name+' (copy)',ex:p[di].ex.map(e=>({...e}))}])}>Duplicate<//><${Btn} v="d" c="!py-2 text-sm" on=${()=>del(di)}>Delete<//></div><//>`)}
    <${Btn} c="w-full" on=${()=>sP(p=>[...p,{name:'New workout',ex:[]}])}><${Ic} n="plus" s=${18}/>New workout from scratch<//>`}
  ${v==='pg'&&h`<${ProgramList} S=${S} sheet=${sheet}/>`}</div>`}

// ───────── Progress ─────────
function Progress({S,go,sheet}){
  const[v,setV]=useState('str'),[wo,setWo]=useState(0),[xid,setXid]=useState(null),P=P_(S),best=useMemo(()=>bestMap(S.sessions,P.bw),[S.sessions,P.bw]),det=muscleDetail(best,P),sc=Object.fromEntries(Object.entries(det).map(([k,q])=>[k,q.s])),tr=useMemo(()=>trend(S.sessions,P),[S.sessions,P.bw,P.age,P.sex]),all=avg(sc,Object.keys(MU)),n=Object.values(sc).filter(q=>q!=null).length,tg=TARGET[S.profile.level];
  const ws=mon(new Date());ws.setDate(ws.getDate()+wo*7);const vol=weekVol(S.sessions,ws),have=[...new Set(S.sessions.flatMap(s=>s.sets.filter(t=>!t.wu).map(t=>t.ex)))],cur=xid!=null&&have.includes(xid)?xid:have[0];
  const st={n:S.sessions.length,pr:S.sessions.reduce((a,s)=>a+s.sets.filter(t=>t.pr).length,0),vol:S.sessions.reduce((a,s)=>a+s.sets.filter(t=>!t.wu).reduce((b,t)=>b+(t.w||0)*(t.r||0),0),0),mus:n,st:wkStreak(S.sessions,S.profile.days),cardio:S.cardio.length,les:Object.keys(S.lessons).length,ph:0};
  const B=[['First workout','check',s=>s.n>=1],['10 workouts','flame',s=>s.n>=10],['25 workouts','flame',s=>s.n>=25],['50 workouts','flame',s=>s.n>=50],['100 workouts','trophy',s=>s.n>=100],['First PR','trophy',s=>s.pr>=1],['10 PRs','trophy',s=>s.pr>=10],['4-week streak','cal',s=>s.st>=4],['12-week streak','cal',s=>s.st>=12],['10,000 kg lifted','chart',s=>s.vol>=1e4],['100,000 kg lifted','chart',s=>s.vol>=1e5],['All 10 muscles','body',s=>s.mus>=10],['Cardio logged','clock',s=>s.cardio>=1],['Academy graduate','cap',s=>s.les>=LESSONS.length]];
  const t=all!=null&&tierOf(all);
  return h`<div className="p-4"><${H1}>Progress<//><${Seg} v=${v} set=${setV} o=${[['str','Strength'],['vol','Volume'],['lift','Lifts'],['aw','Awards']]}/>
  ${v==='str'&&h`<section className="pt-2 pb-6 text-center"><${Plate} s=${all}/>
      <p className="text-mute mt-4 max-w-[34ch] mx-auto">${all==null?'Finish a workout with any core exercise to get your score.':all>=tg?Math.round(all-tg)+' points above your target of '+tg+'.':Math.round(tg-all)+' points below your target of '+tg+'.'}</p>
      <p className="text-xs text-dim mt-1 num">${n} of 10 muscles scored</p><${TierStack} s=${all}/></section>
    <section className="mb-6"><${H2}>By region<//><div className="border-t border-line">${REGION.map(([name,ms])=>{const s=avg(sc,ms),q=s==null?null:tierOf(s);return h`<div key=${name} className="flex items-center gap-3 py-2.5 border-b border-line"><span className="w-20 text-sm">${name}</span><div className="flex-1 h-2 rounded-full bg-well overflow-hidden"><div className="h-full rounded-full" style=${{width:(s||0)+'%',background:q?q[2]:'transparent'}}></div></div><span className="d text-2xl w-9 text-right num">${s==null?'–':Math.round(s)}</span></div>`})}</div></section>
    <section className="mb-6"><${H2}>Balance<//><${Radar} sc=${sc}/><div className="mt-2"><${Bal} t="Push vs pull" a=${avg(sc,GRP.push)} b=${avg(sc,GRP.pull)} na="Push" nb="Pull"/><${Bal} t="Upper vs lower" a=${avg(sc,[...GRP.push,...GRP.pull])} b=${avg(sc,GRP.lower)} na="Upper" nb="Lower"/></div></section>
    <section><${H2}>By muscle<//><div className="border-t border-line">${Object.keys(MU).map(m=>{const q=det[m].s==null?null:tierOf(det[m].s);return h`<div key=${m} className="py-3 border-b border-line"><div className="flex justify-between items-center gap-3"><div className="min-w-0"><div className="font-semibold flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full shrink-0" style=${{background:q?q[2]:TH.track}}></span>${MU[m]}</div><div className="text-xs text-mute truncate">${det[m].d==null?'No scored lifts logged yet':X(det[m].d).n+', est. 1RM '+Math.round(best[det[m].d])+' kg'}</div></div><div className="d text-3xl num shrink-0">${det[m].s==null?'–':Math.round(det[m].s)}</div></div>${tr[m].length>1&&h`<${Line} bare hgt=${36} s=${[{p:tr[m],c:q?q[2]:'#3B82F6',dots:false}]}/>`}</div>`})}</div></section>
    <p className="text-xs text-dim mt-3">Scores compare your best estimated 1-rep max on each lift with typical standards, adjusted for bodyweight (${S.profile.bw} kg), age (${P.age}) and sex. 55 is a typical intermediate. Catalog and custom exercises are logged but not scored. <button className="text-brand" onClick=${()=>go('pf')}>Edit profile</button></p>`}
  ${v==='vol'&&h`<${Card}><div className="flex justify-between items-center mb-4"><button aria-label="Previous week" className="tap w-9 h-9 rounded-full bg-well flex items-center justify-center" onClick=${()=>setWo(wo-1)}><${Ic} n="prev" s=${18}/></button><div className="font-bold">${wo===0?'This week':'Week of '+fd(ws)}</div><button aria-label="Next week" className="tap w-9 h-9 rounded-full bg-well flex items-center justify-center disabled:opacity-30" disabled=${wo>=0} onClick=${()=>setWo(wo+1)}><${Ic} n="next" s=${18}/></button></div>
    ${Object.keys(MU).map(m=>{const q=vol[m],[a,b,c]=LM[m],col=q<a?'#F87171':q<b?'#F59E0B':q<=c?'#10B981':'#3B82F6',mx=c*1.25;return h`<div key=${m} className="mb-3"><div className="flex justify-between text-sm mb-1"><span className="font-semibold">${MU[m]}</span><span className="text-mute num">${q} sets · MAV ${b}–${c}</span></div><div className="h-2.5 rounded-full bg-well relative overflow-hidden"><div className="absolute h-full bg-ok/15" style=${{left:b/mx*100+'%',width:(c-b)/mx*100+'%'}}></div><div className="h-full rounded-full relative" style=${{width:Math.min(100,q/mx*100)+'%',background:col}}></div>${a>0&&h`<div className="absolute top-0 h-full w-0.5 bg-white/50" style=${{left:a/mx*100+'%'}}></div>`}</div></div>`})}<//>
    <p className="text-xs text-dim mt-3">Working sets per muscle; secondary muscles count half. The white tick is MEV (minimum effective volume) and the green band is MAV (most productive range). Red: below MEV · amber: building · green: in range · blue: above. Landmarks are approximate.</p>`}
  ${v==='lift'&&h`${have.length?h`<select aria-label="Exercise" className=${sm+' mb-3 !bg-card hair'} value=${String(cur)} onChange=${e=>{const v=e.target.value;setXid(isNaN(v)?v:+v)}}>${have.map(i=>h`<option key=${i} value=${String(i)}>${X(i).n}</option>`)}</select><${Card}><${ExHistory} key=${cur} S=${S} id=${cur}/><//>`:h`<div className="text-mute text-center py-10">Log a workout to see progress for each exercise.</div>`}`}
  ${v==='aw'&&h`<button className="tap w-full text-left rounded-2xl hero p-4 mb-4 flex items-center gap-3" onClick=${()=>sheet({k:'recap'})}><span className="w-11 h-11 rounded-xl bg-brand text-onb flex items-center justify-center shrink-0"><${Ic} n="cal" s=${20}/></span><span className="flex-1"><span className="block font-bold">Monthly recap</span><span className="block text-sm text-mute">Your month in numbers, ready to share</span></span><${Ic} n="next" s=${18}/></button><button className="tap w-full text-left rounded-2xl bg-card hair p-4 mb-4 flex items-center gap-3" onClick=${()=>sheet({k:'week'})}><span className="w-11 h-11 rounded-xl bg-brand/15 text-brand flex items-center justify-center shrink-0"><${Ic} n="check" s=${20}/></span><span className="flex-1"><span className="block font-bold">Weekly check-in</span><span className="block text-sm text-mute">Last week in numbers, with tips</span></span><${Ic} n="next" s=${18}/></button><div className="grid grid-cols-3 gap-2 mb-4">${[[st.st,'week streak','text-warn'],[st.n,'workouts',''],[st.pr,'PRs','text-ok']].map(([a,b,c])=>h`<${Card} key=${b} c="text-center !p-3"><div className=${'d text-4xl num '+c}>${a}</div><div className="text-xs text-mute">${b}</div><//>`)}</div>
    <div className="grid grid-cols-3 gap-2 mb-5">${B.map(([l,i,f])=>{const ok=f(st);return h`<div key=${l} className=${cls('rounded-2xl border p-3 text-center',ok?'border-warn/40 bg-warn/10':'border-line bg-card opacity-45')}><div className=${cls('w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-1',ok?'bg-warn text-onb':'bg-well text-dim')}><${Ic} n=${i} s=${20}/></div><div className="text-[11px] leading-tight">${l}</div></div>`})}</div>
    <h2 className="d text-xl">History</h2><p className="text-xs text-dim mb-1">Tap a workout to correct or delete it.</p>${S.sessions.length?[...S.sessions].reverse().slice(0,40).map(s=>h`<button key=${s.id} aria-label=${'Edit workout: '+fd(s.date)+' · '+s.name} onClick=${()=>sheet({k:'sess',s})} className="tap w-full text-start flex items-center gap-3 text-sm py-3 border-b border-line"><span className="flex-1 min-w-0 truncate">${fd(s.date)} · ${s.name}</span><span className="text-mute num shrink-0">${s.sets.filter(t=>!t.wu).length} sets${s.sets.some(t=>t.pr)?' · PR':''}</span><span className="text-mute shrink-0"><${Ic} n="edit" s=${15}/></span></button>`):h`<div className="text-sm text-mute">No workouts yet.</div>`}`}</div>`}

// ───────── Calorie targets ─────────
const isTrainDay=(S,d)=>!!S.sched[d]||S.sessions.some(s=>dk(s.date)===d)||(d===today()&&!!S.active);
function tgtFor(S,d=today()){const p=S.profile,ad=p.adapt===false?null:adaptMaint(S,nutT(p).maint);return nutT(p,{ad,day:isTrainDay(S,d)?'t':'r',n:+p.days||S.plan.length||3})}
const ACTL=[['sed','Very light: desk job, little exercise'],['light','Light: training 1–3 days a week'],['mod','Moderate: training 3–5 days a week'],['high','High: hard training 6–7 days a week'],['xhigh','Very high: physical job and daily training']];
const Q_DIET=[['cut','Lose fat','Eat a little less while you keep lifting'],['bulk','Gain muscle','A small surplus to build muscle with little fat'],['recomp','Recomp','Lose fat and build muscle slowly, eating near maintenance'],['maint','Keep my weight','Eat at maintenance']],DIET0={fat:'cut',muscle:'bulk'};
const RATEL={cut:[[.25,'Gentle'],[.5,'Steady'],[.75,'Fast'],[1,'Max']],bulk:[[.1,'Slow'],[.25,'Steady'],[.5,'Fast']]};
function NutWhy({S,setS,tg,here}){const p=S.profile,[open,setOpen]=useState(false),sp=pa=>setS(s=>({...s,profile:{...s.profile,...pa}})),d=p.diet||'maint';
  const kgw=r=>Math.round(r/100*(+p.bw||70)*20)/20;
  const from=new Date();from.setDate(from.getDate()-20);const f=dk(from),wi=S.weights.filter(w=>w.kg>0&&w.day>=f).length,ld=Object.keys(S.nutrition).filter(k=>k>=f&&sumDay(S.nutrition[k]).kcal>=800).length;
  const lines=[tg.src==='adapt'?'Maintenance about '+tg.maint+' kcal, learned from your weigh-ins and food log':tg.src==='bmr'?'Maintenance about '+tg.maint+' kcal, from your height, weight, age and activity':'Maintenance about '+tg.maint+' kcal, estimated from bodyweight only. Add your height in your Profile for a more accurate number.',
    tg.minor&&d==='cut'?'Under 18: no calorie deficit. Talk to a doctor or dietitian before dieting.':d==='recomp'&&tg.delta<0?(-tg.delta)+' kcal below maintenance for a slow recomp':tg.delta<0?(-tg.delta)+' kcal below maintenance to lose about '+kgw(tg.rate)+' kg a week':tg.delta>0?tg.delta+' kcal above maintenance to gain about '+kgw(tg.rate)+' kg a week':'',
    tg.low&&'Raised to a safe minimum of '+tg.base+' kcal. A slower rate is easier to keep.'].filter(Boolean);
  return h`<div className="mt-3 pt-3 border-t border-line">${lines.map(l=>h`<div key=${l} className="text-xs text-mute mb-1">${l}</div>`)}
    ${p.adapt!==false&&tg.src!=='adapt'&&h`<div className="text-xs text-dim mb-1">${'Smart adjust learns your real maintenance after 4 weigh-ins over 10+ days and 10 logged days in the last 3 weeks (now '+wi+' weigh-ins, '+ld+' days).'}</div>`}
    <button className="tap w-full flex items-center justify-between text-sm font-semibold text-brand min-h-[40px]" aria-expanded=${open} onClick=${()=>setOpen(!open)}><span>Change my target</span><span className=${open?'rotate-180':''}><${Ic} n="down" s=${16}/></span></button>
    ${open&&h`<div className="pt-1">${!here&&h`<p className="text-xs text-dim mb-3">Age, weight and height are in your Profile.</p>`}
      <label className="block mb-3"><${Lbl}>Daily activity<//><select className=${sm} value=${actOf(p)} onChange=${e=>sp({act:e.target.value})}>${ACTL.map(([k,l])=>h`<option key=${k} value=${k}>${l}</option>`)}</select></label>
      ${RATEL[d]&&!(tg.minor&&d==='cut')&&h`<${Lbl}>${d==='cut'?'Rate of loss':'Rate of gain'}<//><${Seg} v=${String(rateOf(p))} set=${r=>sp({rate:+r})} o=${RATEL[d].map(([r,l])=>[String(r),l])} c="!mb-1"/><div className="text-xs text-dim mb-3 num">${'About '+kgw(rateOf(p))+' kg a week ('+rateOf(p)+'% of bodyweight)'}</div>`}
      <${Toggle} on=${p.adapt!==false} set=${v=>sp({adapt:v})} t="Smart adjust from weigh-ins" d="Uses your weight trend and food log to correct the estimate"/>
      <${Toggle} on=${!!p.split} set=${v=>sp({split:v})} t="More carbs on training days" d="Same weekly total. Training days get more carbs and rest days fewer."/>
    </div>`}</div>`}

// One-time sheet for people who signed up before calorie targets v2: height, weight goal and pace.
function TargetSetup({S,setS,close}){const p0=S.profile,[q,setQ]=useState({ht:p0.ht||'',diet:p0.diet||DIET0[p0.goal]||'maint',rate:p0.rate,act:p0.act}),up=o=>setQ(x=>({...x,...o}));
  const pp={...p0,...q,ht:+q.ht},okH=+q.ht>=120&&+q.ht<=230,tg=nutT(okH?pp:{...pp,ht:0}),r=rateOf(pp),kg=Math.round(r/100*(+p0.bw||70)*20)/20;
  const save=()=>{setS(s=>({...s,profile:{...s.profile,ht:Math.round(+q.ht),diet:q.diet,act:q.act||s.profile.act,rate:RATEL[q.diet]?r:s.profile.rate,tgtAsked:true}}));close('Your daily target is set')};
  return h`<${Sheet} t="Your calorie target" x=${()=>close()} tall><p className="text-sm text-mute -mt-2 mb-4">Forge now sets calories and protein from your height and weight goal. It takes 20 seconds, and you can change it any time in Body → Nutrition.</p>
    <label className="block mb-4"><${Lbl}>Height (cm)<//><input type="number" inputMode="numeric" className=${inp} placeholder="175" value=${q.ht} onChange=${e=>up({ht:e.target.value})}/></label>
    ${Q_DIET.map(([v,t,d])=>h`<${OptBtn} key=${v} act=${q.diet===v} on=${()=>up({diet:v})} t=${t} d=${d}/>`)}
    ${RATEL[q.diet]&&!(tg.minor&&q.diet==='cut')&&h`<div className="mt-3"><${Lbl}>${q.diet==='cut'?'How fast do you want to lose?':'How fast do you want to gain?'}<//><${Seg} v=${String(r)} set=${v=>up({rate:+v})} o=${RATEL[q.diet].map(([v,l])=>[String(v),l])} c="!mb-1"/><div className="text-xs text-dim num">${'About '+kg+' kg a week ('+r+'% of bodyweight)'}</div></div>`}
    ${okH&&h`<div className="rounded-2xl bg-well p-4 mt-4"><div className="text-sm text-mute">Your daily target</div><div className="d text-4xl num mt-1">${tg.kcal+' kcal'}</div><div className="text-xs text-mute num mt-1">${tg.p+' g protein · '+tg.c+' g carbs · '+tg.f+' g fat'}</div></div>`}
    <${Btn} c="w-full mt-4 mb-2" dis=${!okH} on=${save}>Save my target<//><${Btn} v="g" c="w-full" on=${()=>close()}>Not now<//><//>`}
// A new diet phase can clash with the training goal the plan was built for: offer to rebuild it.
async function setDiet(S,setS,note,ask,rebuild,d){const g=S.profile.goal,prev=S.profile.diet||'maint';if(d===prev)return;setS(s=>({...s,profile:{...s.profile,diet:d}}));
  if(g==='fat'&&d==='bulk'){if(await ask('Your workout plan is built for fat loss: circuits and higher reps. A muscle-building plan fits a lean bulk better. Your logged workouts stay.',{yes:'Rebuild my plan',title:'Update your plan too?'}))rebuild('muscle')}
  else if(d==='cut'&&g!=='fat')note('Keep lifting heavy while you lose fat. Your plan stays the same.')}
// ───────── Body ─────────
function Photos({S,note,ask}){const[list,setList]=useState([]),[urls,setUrls]=useState({}),[pose,setPose]=useState('Front'),[day,setDay]=useState(today()),[cmp,setCmp]=useState([null,null]),[busy,setBusy]=useState(false);
  const reload=async()=>{const a=(await DB.all('photos')).sort((x,y)=>x.day<y.day?-1:x.day>y.day?1:x.id-y.id);setList(a);setUrls(u=>{Object.values(u).forEach(URL.revokeObjectURL);const o={};a.forEach(p=>{if(p.blob)o[p.id]=URL.createObjectURL(p.blob)});return o});setCmp(c=>[c[0]&&a.some(p=>p.id===c[0])?c[0]:(a[0]||{}).id,c[1]&&a.some(p=>p.id===c[1])?c[1]:(a[a.length-1]||{}).id])};
  useEffect(()=>{reload();return()=>setUrls(u=>{Object.values(u).forEach(URL.revokeObjectURL);return{}})},[]);
  const add=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;setBusy(true);try{const b=await compressImage(f);await DB.put('photos',{id:Date.now(),day,pose,blob:b});note('Photo saved');await reload()}catch(err){note('That file could not be read as an image')}setBusy(false)};
  const wOn=d=>{const w=S.weights.filter(q=>q.kg&&q.day<=d).sort((a,b)=>a.day<b.day?1:-1)[0];return w?w.kg+' kg':''};
  const P1=list.find(p=>p.id===cmp[0]),P2=list.find(p=>p.id===cmp[1]);
  if(!DB.ok())return h`<${Card}>Progress photos need IndexedDB, which this browser has turned off (for example in a private window).<//>`;
  return h`<div><${Card} c="mb-3"><div className="font-bold mb-3">Add a progress photo</div><div className="grid grid-cols-2 gap-2 mb-3"><input aria-label="Photo date" type="date" className=${sm} value=${day} onChange=${e=>setDay(e.target.value)}/><select aria-label="Pose" className=${sm} value=${pose} onChange=${e=>setPose(e.target.value)}>${['Front','Side','Back'].map(p=>h`<option key=${p}>${p}</option>`)}</select></div>
    <label className=${cls('tap w-full rounded-xl px-4 py-3 font-semibold bg-pri text-onb flex items-center justify-center gap-2 cursor-pointer',busy&&'opacity-50')}><${Ic} n="camera" s=${18}/>${busy?'Saving…':'Take or choose photo'}<input type="file" accept="image/*" className="hidden" onChange=${add} disabled=${busy}/></label>
    <p className="text-xs text-dim mt-2">Photos are compressed and stay on this device. They are included in your backup file.</p><//>
    ${list.length>=2&&h`<${Card} c="mb-3"><div className="font-bold mb-3">Before vs after</div><div className="grid grid-cols-2 gap-2">${[[P1,0,'Before'],[P2,1,'After']].map(([p,i,l])=>h`<div key=${i}><select aria-label=${l} className=${sm+' mb-2 text-sm !py-2'} value=${cmp[i]||''} onChange=${e=>{const c=[...cmp];c[i]=+e.target.value;setCmp(c)}}>${list.map(q=>h`<option key=${q.id} value=${q.id}>${fd(q.day+'T12:00')} · ${q.pose}</option>`)}</select>${p&&h`<div className="relative"><img src=${urls[p.id]} alt=${l+' photo'} className="w-full aspect-[3/4] object-cover rounded-xl bg-well"/><div className="absolute bottom-1.5 left-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full bg-black/65 text-white num">${l} · ${fd(p.day+'T12:00')}${wOn(p.day)?' · '+wOn(p.day):''}</div></div>`}</div>`)}</div><//>`}
    ${list.length>0?h`<div className="grid grid-cols-3 gap-2">${[...list].reverse().map(p=>h`<div key=${p.id} className="relative"><img src=${urls[p.id]} alt=${p.pose+' photo '+p.day} className="w-full aspect-[3/4] object-cover rounded-xl bg-well"/><div className="absolute bottom-1 left-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-black/65 text-white num">${fd(p.day+'T12:00')} · ${p.pose}</div><button aria-label="Delete photo" className="absolute top-1 right-1 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center" onClick=${async()=>{if(await ask('Delete this photo?',{yes:'Delete',danger:true})){await DB.del('photos',p.id);reload()}}}><${Ic} n="trash" s=${14}/></button></div>`)}</div>`:h`<div className="text-sm text-mute text-center py-6">No photos yet. Take one now to compare in a few weeks.</div>`}</div>`}
// ───────── What to eat next: rule-based ideas for what is left today ─────────
const PORTL={.5:'½ portion',.75:'¾ portion',1.25:'1¼ portions',1.5:'1½ portions'};
function IdeasCard({S,setS,note,sheet,tg,ent}){const t=today(),eat=sumDay(ent),rem={kcal:Math.round(tg.kcal-eat.kcal),p:Math.round(tg.p-eat.p),c:Math.round(tg.c-eat.c),f:Math.round(tg.f-eat.f)},slot=slotNow(),F=foodOf(S.profile);
  const own=useMemo(()=>(S.meals||[]).filter(m=>(m.items||[]).length).map(m=>{const it=m.items,k=it.some(x=>kindOf(x)==='m')?'m':it.some(x=>kindOf(x)==='d')?'d':'p';
    return{n:m.name,q:it.map(x=>x.name).join(', '),kcal:kcalOf(it),p:r1(it.reduce((a,x)=>a+(+x.p||0),0)),c:r1(it.reduce((a,x)=>a+(+x.c||0),0)),f:r1(it.reduce((a,x)=>a+(+x.f||0),0)),k,own:1,s:m.slot||'',items:it}}),[S.meals]);
  const mh=meatAgo(ent),wait=F.kosher&&mh!=null&&mh<(+F.wait||6)?Math.max(1,Math.ceil((+F.wait||6)-mh)):0,L=mealIdeas([...IDEAS,...own],rem,slot,F,{meatH:mh}),lean=rem.kcal<150&&rem.p>=15;
  const add=x=>{const id=Date.now();setS(s=>({...s,nutrition:{...s.nutrition,[t]:[...(s.nutrition[t]||[]),...(x.own?x.items.map((y,i)=>({...scaleF(y,x.m),id:id+i,slot})):[{id,name:x.n,kcal:x.kcal,p:x.p,c:x.c,f:x.f,slot,k:x.k}])]}}));note('Added '+x.kcal+' kcal')};
  return h`<${Card} c="mb-3"><div className="flex items-center justify-between mb-1"><div className="font-bold">What to eat next</div><button className="tap text-sm font-semibold text-brand px-2 min-h-[36px] -mr-2" onClick=${()=>sheet({k:'foodprefs'})}>Preferences</button></div>
    <div className="text-sm text-mute mb-3 num">${lean?'Calories are done for today, but protein is '+rem.p+' g short. Lean options:':rem.kcal<120?'You have reached today\'s calorie target. Nothing more needed today.':'Left today: '+rem.kcal+' kcal · '+Math.max(0,rem.p)+' g protein'}</div>
    ${L.map(x=>h`<button key=${x.n} onClick=${()=>add(x)} className="tap w-full text-left rounded-xl bg-well p-3 mb-2 flex items-center gap-3"><span className="flex-1 min-w-0"><span className="block font-semibold">${x.n}</span>${x.own&&h`<span className="block text-[11px] font-semibold text-brand">Your saved meal</span>`}<span className="block text-xs text-mute">${x.m!==1&&h`<span className="font-semibold text-fg/80">${PORTL[x.m]}</span>`}${x.m!==1&&' · '}<span>${x.q}</span></span><span className="block text-xs text-dim num">${'P '+x.p+' · C '+x.c+' · F '+x.f}</span></span><span className="text-sm font-semibold num shrink-0">${x.kcal+' kcal'}</span><span className="text-brand shrink-0"><${Ic} n="plus" s=${18}/></span></button>`)}
    ${wait>0&&h`<div className="text-xs text-dim mt-1">${'Dairy ideas come back in about '+wait+(wait===1?' hour':' hours')+', after your wait between meat and dairy.'}</div>`}
    ${L.length>0&&h`<div className="text-xs text-dim mt-1">Tap an idea to log it. Amounts are typical; adjust them in your log if yours differ.</div>`}<//>`}
const AVOID_F=[['w','Gluten'],['l','Lactose'],['n','Nuts'],['e','Eggs'],['f','Fish']];
function FoodPrefsSheet({S,setS,close}){const F=foodOf(S.profile),sf=pa=>setS(s=>({...s,profile:{...s.profile,food:{...foodOf(s.profile),...pa}}}));
  return h`<${Sheet} t="Food preferences" x=${close}><p className="text-sm text-mute -mt-2 mb-3">Meal ideas follow these. Saved on this phone only.</p>
    <${Toggle} on=${F.kosher} set=${v=>sf({kosher:v})} t="Kosher" d="No meat with dairy, and no dairy ideas until your wait after meat has passed."/>
    ${F.kosher&&h`<div className="mt-1 mb-2"><${Lbl}>Wait between meat and dairy<//><${Seg} v=${String(F.wait)} set=${v=>sf({wait:+v})} o=${[['1','1 hour'],['3','3 hours'],['6','6 hours']]}/></div>`}
    <${Lbl}>I eat<//><${Seg} v=${F.eat} set=${v=>sf({eat:v})} o=${[['any','Everything'],['pesc','Pescatarian'],['veg','Vegetarian'],['vegan','Vegan']]}/>
    <${Lbl}>Leave out<//><div className="flex flex-wrap gap-1.5 mb-4">${AVOID_F.map(([k,l])=>h`<${Chip} key=${k} act=${F.no.includes(k)} on=${()=>sf({no:F.no.includes(k)?F.no.filter(q=>q!==k):[...F.no,k]})}>${l}<//>`)}</div>
    <p className="text-xs text-dim mb-4">Ideas use typical values for common foods. They are suggestions, not medical or dietary advice.</p>
    <${Btn} c="w-full" on=${close}>Done<//><//>`}
function Body({S,setS,note,sheet,ask,rebuild,v0}){
  const[v,setV]=useState(v0||'nut'),[w,sW]=useState({day:today(),kg:'',bf:'',waist:'',chest:'',arm:''}),[nh,sN]=useState('');
  const t=today(),tg=tgtFor(S),ent=S.nutrition[t]||[],eat=sumDay(ent),ws=[...S.weights].sort((x,y)=>x.day<y.day?-1:1),wk=ws.filter(x=>x.kg);
  const saveW=()=>{if(!(+w.kg||+w.bf||+w.waist||+w.chest||+w.arm))return note('Enter at least one measurement');const latest=!S.weights.some(q=>q.kg&&q.day>w.day);setS(s=>({...s,weights:[...s.weights,{id:Date.now(),day:w.day,kg:+w.kg||0,bf:+w.bf||0,waist:+w.waist||0,chest:+w.chest||0,arm:+w.arm||0}],profile:+w.kg>25&&latest?{...s.profile,bw:+w.kg}:s.profile}));sW({...w,kg:'',bf:'',waist:'',chest:'',arm:''});note(+w.kg>25&&latest?'Saved. Bodyweight updated to '+w.kg+' kg':'Saved')};
  const ma=wk.map(q=>{const u=+new Date(q.day),win=wk.filter(z=>+new Date(z.day)<=u&&+new Date(z.day)>u-7*864e5);return[u,win.reduce((s,z)=>s+z.kg,0)/win.length]});
  const fi=(k,p)=>h`<label className="text-center"><input type="number" inputMode="decimal" className=${inp+' !px-1'} placeholder="–" value=${w[k]} onChange=${e=>sW({...w,[k]:e.target.value})}/><span className="text-[11px] text-mute">${p}</span></label>`;
  return h`<div className="p-4"><${H1}>Body<//><${Seg} v=${v} set=${setV} o=${[['nut','Nutrition'],['met','Metrics'],['ph','Photos'],['hab','Habits']]}/>
  ${v==='nut'&&h`<${Lbl}>Diet phase<//><${Seg} v=${S.profile.diet||'maint'} set=${d=>setDiet(S,setS,note,ask,rebuild,d)} o=${[['bulk','Lean bulk'],['cut','Fat loss'],['recomp','Recomp'],['maint','Maintain']]}/>
    <${Card} c="mb-3">${tg.day&&h`<div className="text-xs font-semibold text-brand text-center mb-2">${tg.day==='t'?'Training day: more carbs':'Rest day: fewer carbs'}</div>`}<${Rings} e=${eat} t=${tg}/><div className="text-xs text-dim mt-3 text-center num">${'Target '+tg.kcal+' kcal · '+tg.p+' g protein · '+tg.c+' g carbs · '+tg.f+' g fat'}</div><${NutWhy} S=${S} setS=${setS} tg=${tg}/><//>
    <${Btn} c="w-full mb-3" on=${()=>sheet({k:'food'})}><${Ic} n="plus" s=${18}/>Log food<//>
    <${IdeasCard} S=${S} setS=${setS} note=${note} sheet=${sheet} tg=${tg} ent=${ent}/>
    ${[...SLOTS,['x','Other']].map(([k,l])=>{const L=ent.filter(e=>(SLOTS.some(q=>q[0]===e.slot)?e.slot:'x')===k);if(!L.length&&k==='x')return null;
      return h`<div key=${k} className="mb-4"><div className="flex items-center justify-between mb-1"><div className="font-bold">${l}${L.length>0&&h`<span className="text-sm font-normal text-mute num"> · ${kcalOf(L)+' kcal'}</span>`}</div><div className="flex gap-1">${L.length>0&&k!=='x'&&h`<button className="tap text-xs font-semibold text-brand px-2 min-h-[36px] rounded-lg" onClick=${()=>sheet({k:'savemeal',items:L,slot:k})}>Save as meal</button>`}${k!=='x'&&h`<button aria-label=${'Add to '+l} className="tap w-9 h-9 rounded-lg bg-well text-brand flex items-center justify-center" onClick=${()=>sheet({k:'food',slot:k})}><${Ic} n="plus" s=${16}/></button>`}</div></div>
        ${L.length?L.map(e=>h`<div key=${e.id} className="flex items-center justify-between text-sm py-2.5 border-b border-line"><div className="min-w-0 pr-2"><div className="truncate">${e.name||'Food'}</div><div className="text-xs text-mute num">P ${e.p} · C ${e.c} · F ${e.f}</div></div><div className="flex items-center gap-3 shrink-0"><span className="num font-semibold">${e.kcal+' kcal'}</span><button aria-label="Delete" className="tap w-10 h-10 -my-2 -mr-2 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${()=>setS(s=>({...s,nutrition:{...s.nutrition,[t]:s.nutrition[t].filter(x=>x.id!==e.id)}}))}><${Ic} n="trash" s=${16}/></button></div></div>`):h`<div className="text-xs text-dim py-1">Nothing logged yet.</div>`}</div>`})}`}
  ${v==='met'&&h`<${Card} c="mb-3"><div className="font-bold mb-3">Weigh-in and measurements</div><input aria-label="Date" type="date" className=${sm+' mb-3'} value=${w.day} onChange=${e=>sW({...w,day:e.target.value})}/><div className="grid grid-cols-5 gap-1.5 mb-3">${fi('kg','kg')}${fi('bf','Body fat %')}${fi('waist','Waist cm')}${fi('chest','Chest cm')}${fi('arm','Arm cm')}</div><${Btn} c="w-full" on=${saveW}>Save<//><div className="text-xs text-dim mt-2">Your latest weigh-in updates the bodyweight used in your Strength Score (now ${S.profile.bw} kg).</div><//>
    <${Card} c="mb-3"><div className="flex justify-between items-baseline mb-1"><div className="font-bold">Weight trend</div>${ma.length>0&&h`<div className="d text-xl num">${Math.round(ma[ma.length-1][1]*10)/10} kg</div>`}</div><div className="text-xs text-mute mb-2"><span className="inline-block w-2 h-2 rounded-full bg-dim mr-1"></span>Daily <span className="inline-block w-2 h-2 rounded-full bg-brand ml-3 mr-1"></span>7-day average</div><${Line} s=${[{p:wk.map(q=>[+new Date(q.day),q.kg]),c:TH.dim},{p:ma,c:TH.brand,dots:false}]}/><//>
    ${[...ws].reverse().slice(0,12).map(q=>h`<div key=${q.id} className="flex justify-between items-center text-sm py-2.5 border-b border-line"><span className="num">${q.day}</span><span className="text-mute num text-right flex-1 px-2">${[q.kg&&q.kg+' kg',q.bf&&q.bf+'%',q.waist&&'W '+q.waist,q.chest&&'C '+q.chest,q.arm&&'A '+q.arm].filter(Boolean).join(' · ')}</span><button aria-label="Delete" className="tap w-10 h-10 -my-2 -mr-2 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${()=>setS(s=>({...s,weights:s.weights.filter(x=>x.id!==q.id)}))}><${Ic} n="trash" s=${16}/></button></div>`)}`}
  ${v==='ph'&&h`<${Photos} S=${S} note=${note} ask=${ask}/>`}
  ${v==='hab'&&h`${S.habits.list.map(x=>{const hb=(S.habits.log[t]||[]).includes(x.id);return h`<${Card} key=${x.id} c="mb-2"><div className="flex items-center gap-3"><button aria-label=${'Toggle '+x.name} onClick=${()=>togHabit(setS,t,x.id)} className=${cls('tap w-9 h-9 rounded-xl border flex items-center justify-center shrink-0',hb?'bg-ok border-ok text-onb':'border-white/20')}>${hb&&h`<${Ic} n="check" s=${18} w=${3}/>`}</button><div className="flex-1"><div className="font-semibold">${x.name}</div><div className="flex items-center gap-1 mt-1">${[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const on=(S.habits.log[dk(d)]||[]).includes(x.id);return h`<span key=${i} className=${cls('w-3.5 h-3.5 rounded',on?'bg-ok':'bg-well')}></span>`})}<span className="text-xs text-mute ml-2 num">${habStreak(S,x.id)} day streak</span></div></div><button aria-label="Delete habit" className="tap w-10 h-10 -mr-2 rounded-lg text-mute flex items-center justify-center shrink-0" onClick=${async()=>{if(await ask('Remove the habit "'+x.name+'"?',{yes:'Remove',danger:true}))setS(s=>({...s,habits:{...s.habits,list:s.habits.list.filter(q=>q.id!==x.id)}}))}}><${Ic} n="trash" s=${16}/></button></div><//>`})}
    <div className="flex gap-2 mt-3"><input aria-label="New habit" className=${sm+' !bg-card hair'} placeholder="New habit, e.g. Stretch 10 min" value=${nh} onChange=${e=>sN(e.target.value)}/><${Btn} on=${()=>{if(nh.trim()){setS(s=>({...s,habits:{...s.habits,list:[...s.habits.list,{id:'h'+Date.now(),name:nh.trim()}]}}));sN('')}}}>Add<//></div>`}</div>`}

// ───────── Library ─────────
function Library({S,sheet,cat,retry}){const[qs,setQs]=useState(''),[mf,setMf]=useState(''),[ef,setEf]=useState(''),[sf,setSf]=useState(''),[lim,setLim]=useState(40);
  const L=EX.filter(x=>(!mf||x.m===mf)&&(!ef||x.e===ef)&&(!sf||x.src===sf)&&x.n.toLowerCase().includes(qs.trim().toLowerCase()));
  useEffect(()=>setLim(40),[qs,mf,ef,sf]);
  return h`<div className="p-4"><${H1} r=${h`<button aria-label="New exercise" className="tap w-10 h-10 rounded-full bg-pri text-onb flex items-center justify-center" onClick=${()=>sheet({k:'custom'})}><${Ic} n="plus"/></button>`}>Library<//>
  <input type="search" aria-label="Search exercises" className=${sm+' mb-3 !bg-card hair'} placeholder=${'Search '+EX.length+' exercises'} value=${qs} onChange=${e=>setQs(e.target.value)}/>
  <div className="flex gap-2 overflow-x-auto noscroll pb-2">${['',...Object.keys(MU)].map(m=>h`<${Chip} key=${m} act=${mf===m} on=${()=>setMf(m)}>${m?MU[m]:'All muscles'}<//>`)}</div>
  <div className="flex gap-2 overflow-x-auto noscroll pb-2 mb-1">${[['','Any equipment'],['g','Gym'],['d','Dumbbell'],['b','Bodyweight']].map(([k,l])=>h`<${Chip} key=${'e'+k} act=${ef===k} on=${()=>setEf(k)}>${l}<//>`)}<span className="w-px bg-line shrink-0"></span>${[['','All'],['seed','Core'],['fdb','Catalog'],['custom','Mine']].map(([k,l])=>h`<${Chip} key=${'s'+k} act=${sf===k} on=${()=>setSf(k)}>${l}<//>`)}</div>
  <div className="text-xs text-dim mb-3">${cat.st==='loading'?'Loading the full exercise catalog…':cat.st==='ok'?L.length+' exercises · catalog of '+cat.n+' available offline':h`<span>Showing the ${SEED_N} core exercises. The full catalog needs an internet connection the first time. <button className="text-brand" onClick=${retry}>Try again</button></span>`}</div>
  ${L.slice(0,lim).map(x=>h`<button key=${x.id} onClick=${()=>sheet({k:'ex',id:x.id})} className="tap w-full text-left rounded-2xl bg-card hair p-2.5 mb-2 flex items-center gap-3"><${Thumb} x=${x} s=${52}/><div className="min-w-0 flex-1"><div className="font-semibold truncate">${x.n}</div><div className="text-xs truncate"><${Meta} x=${x}/></div></div>${x.src==='custom'&&h`<span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand/15 text-brand">Mine</span>`}</button>`)}
  ${L.length>lim&&h`<${Btn} v="s" c="w-full" on=${()=>setLim(lim+60)}>Show more (${L.length-lim} left)<//>`}
  ${!L.length&&h`<div className="text-center text-mute py-10">No exercises match these filters.</div>`}</div>`}

// ───────── Settings ─────────
const downloadJSON=d=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='forge-backup-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const Toggle=({on,set,t,d})=>h`<button role="switch" aria-checked=${on} onClick=${()=>set(!on)} className="tap w-full flex items-center gap-3 text-left py-2.5"><span className="flex-1 min-w-0"><span className="block text-[15px]">${t}</span>${d&&h`<span className="block text-xs text-dim">${d}</span>`}</span><span className=${cls('w-12 h-7 rounded-full p-0.5 transition-colors shrink-0',on?'bg-brand':'bg-well')}><span className=${cls('block w-6 h-6 rounded-full bg-white shadow transition-transform',on?'translate-x-5 rtl:-translate-x-5':'')}></span></span></button>`;
function Settings({S,setS,note,rebuild,back,programs,cat,retry,ask,sheet:setSheet,tour}){const[busy,setBusy]=useState(false);const[notif,setNotif]=useState(()=>{try{return 'Notification' in window&&Notification.permission==='granted'&&localStorage.getItem('forge:restNotify')!=='0'}catch(e){return false}});const pr=S.profile,sp=pa=>setS(s=>({...s,profile:{...s.profile,...pa}}));
  const[,bumpT]=useState(0);
  const thGrid=(f,cur)=>h`<div className="grid grid-cols-4 gap-2 mb-4 mt-2">${Object.entries(THEMES).filter(f).map(([k,t])=>{const on=cur===k;return h`<button key=${k} aria-pressed=${on} aria-label=${t.n+' theme'} onClick=${()=>{themeAuto()?setThemeSlot(k):setTheme(k);sp({theme:k});bumpT(x=>x+1)}} className=${cls('tap rounded-xl p-1.5 border-2 flex flex-col items-center gap-1',on?'border-brand':'border-transparent')}><span className="w-full aspect-square rounded-lg flex items-center justify-center" style=${{background:t.ink,boxShadow:'inset 0 0 0 1px rgba(128,128,128,.3)'}}><span className="w-1/2 aspect-square rounded-full" style=${{background:t.brand}}></span></span><span className="text-[11px] text-mute">${t.n}</span></button>`})}</div>`;
  const exp=async()=>{setBusy(true);try{const d=await buildBackup(S);downloadJSON(d);setS(s=>({...s,lastBackup:today()}));note('Backup exported'+(d.photos.length?' with '+d.photos.length+' photos':''))}catch(e){note('Export failed')}setBusy(false)};
  const imp=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!await ask('Importing replaces all data on this device with the backup.',{yes:'Import',title:'Restore backup?'}))return;setBusy(true);try{const st=await readBackup(JSON.parse(await f.text()));(st.custom||[]).forEach(regCustom);setS({...fresh,...st,active:null});note('Backup restored')}catch(err){note('That file is not a Forge backup')}setBusy(false)};
  const wipe=async()=>{if(!await ask('This deletes every workout, plan, photo and setting on this device. Export a backup first if you might need it.',{yes:'Delete everything',danger:true,title:'Delete all data?'}))return;try{await DB.del('kv','state');await DB.put('kv','wiped','stamp');await DB.clear('photos')}catch(e){}[...LS_OLD,LS_FALLBACK].forEach(k=>localStorage.removeItem(k));localStorage.setItem('overload:wiped','1');location.reload()};
  return h`<div className="p-4"><button className="tap text-mute mb-1 flex items-center gap-1" onClick=${back}><${Ic} n="prev" s=${18}/>Today</button><${H1}>Settings<//>
  <${Card} c="mb-3"><div className="font-bold mb-3">Training</div>
    <${Lbl}>Training blocks<//><${Seg} v=${S.block?S.block.len:0} set=${n=>setS(s=>({...s,block:n?{start:(s.block&&s.block.start)||dk(mon(new Date())),len:n,auto:s.block?s.block.auto:true}:null}))} o=${[[0,'Off'],[4,'4 weeks'],[5,'5 weeks'],[6,'6 weeks']]}/>
    ${S.block&&h`<${Toggle} on=${S.block.auto!==false} set=${v=>setS(s=>({...s,block:{...s.block,auto:v}}))} t="Easy week at the end of each block" d="Half the sets, about 10% lighter."/>`}
    <${Toggle} on=${S.deloadWk===dk(mon(new Date()))} set=${v=>setS(s=>({...s,deloadWk:v?dk(mon(new Date())):null}))} t="Make this week an easy week" d="Use it when you feel run down, sore or stuck."/>
    <${Toggle} on=${pr.awake!==false} set=${v=>sp({awake:v})} t="Keep the screen on during workouts" d="So the rest timer and your sets stay visible."/>
    <${Toggle} on=${notif} set=${async v=>{if(v&&'Notification' in window&&Notification.permission!=='granted'){const r=await Notification.requestPermission();if(r!=='granted'){note('Notifications are blocked in your browser settings');return}}try{localStorage.setItem('forge:restNotify',v?'1':'0')}catch(e){}setNotif(v)}} t="Alert when rest is over" d="Sound and vibration in the app. With Forge in the background, a notification when rest ends. iPhone may hold it until you come back."/><//>
  <${GymCard} S=${S} setS=${setS}/>
  <${Card} c="mb-3"><div className="font-bold mb-3">Look and feel</div><${Lbl}>Theme<//><${Toggle} on=${themeAuto()} set=${v=>{setThemeAuto(v);bumpT(x=>x+1)}} t="Match my phone" d="Dark theme when your phone is in dark mode, light theme when it is not."/>
    ${themeAuto()?h`<${Lbl}>In dark mode<//>${thGrid(([,t])=>t.dark,themePair().d)}<${Lbl}>In light mode<//>${thGrid(([,t])=>!t.dark,themePair().l)}`:thGrid(()=>true,themeHand())}
    <${Lbl}>Week starts on<//><${Seg} v=${pr.week===1?1:0} set=${w=>sp({week:w})} o=${[[0,'Sunday'],[1,'Monday']]}/>
    <${Lbl}>Language<//><div translate="no"><${Seg} c="!mb-1" v=${LANG} set=${k=>k!==LANG&&setLang(k)} o=${[['en','English'],['he','עברית']]}/></div><p className="text-xs text-dim">Exercise names and program write-ups stay in English.</p><//>
  <${Card} c="mb-3"><div className="font-bold mb-1">App tour</div><p className="text-sm text-mute mb-3">A 6-step walkthrough of the main screens. Your workouts, plan and settings stay as they are.</p><${Btn} v="s" c="w-full" on=${tour}><${Ic} n="help" s=${18}/>Replay the tour<//><//>
  <${Card} c="mb-3"><div className="font-bold mb-1">Help and questions</div><p className="text-sm text-mute mb-3">Short answers about workouts, food, targets, backups and installing the app.</p><${Btn} v="s" c="w-full mb-2" on=${()=>setSheet({k:'help'})}>Open help<//><${Btn} v="s" c="w-full" on=${()=>setSheet({k:'news',all:true})}>${"What's new in Forge "+APP_V}<//><//>
  <${Card} c="mb-3"><div className="font-bold mb-1">Backup</div><p className="text-sm text-mute mb-3">Your data is stored on this device${DB.ok()?' (IndexedDB)':' (browser storage; IndexedDB is unavailable)'}. The backup file includes workouts, plans, nutrition, measurements, habits, notes, custom exercises, saved meals, My foods and progress photos.</p><p className="text-sm mb-3 num">${S.lastBackup?'Last backup: '+S.lastBackup:'No backup yet. Save one to your phone or cloud drive so a lost phone or cleared browser does not lose your history.'}</p>
    <${Btn} c="w-full mb-2" dis=${busy} on=${exp}>${busy?'Working…':'Export backup (JSON)'}<//><label className=${cls('tap block text-center rounded-xl px-4 py-3 font-semibold bg-well cursor-pointer',busy&&'opacity-40 pointer-events-none')}>Import backup<input type="file" accept="application/json,.json" className="hidden" onChange=${imp}/></label><//>
  <${Card} c="mb-3"><div className="font-bold mb-1">Exercise catalog</div><p className="text-sm text-mute mb-3">${cat.st==='ok'?cat.n+' exercises from the public-domain free-exercise-db are saved on this device.':cat.st==='loading'?'Downloading…':'Not downloaded yet.'}</p><${Btn} v="s" c="w-full" dis=${cat.st==='loading'} on=${()=>retry(true)}>${cat.st==='ok'?'Refresh catalog':'Download catalog'}<//><//>
  <${Btn} v="d" c="w-full mb-6" on=${wipe}>Delete all data<//>
  <${Card} c="mb-3 text-center"><div className="flex justify-center mb-2"><${Logo} s=${44}/></div><div className="font-bold">Forge</div><div className="text-sm text-mute">Created by Nir Amar</div>
    <div className="text-xs text-dim mt-2">© ${COPY_YEAR} Nir Amar. All rights reserved.</div><div className="text-xs text-dim">The Forge name, logo, design, programs and code may not be copied or reused without permission.</div><div className="text-xs text-dim mt-2">${'Forge v'+APP_V}</div><//></div>`}

// Profile pictures: simple icons to pick from (stored as profile.av; empty = first letter of the name).
const AVP={dumbbell:'M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12',kettlebell:'M9.5 9.5V7a2.5 2.5 0 0 1 5 0v2.5M12 9a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z',flame:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 0-5 0-8z',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',
  trophy:'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4v4h-4z',mountain:'M3 19l6-10 4 6 3-4 5 8z',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',star:'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z',
  target:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',crown:'M3 8l4 4 5-6 5 6 4-4-2 11H5z',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  leaf:'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l8-8',drop:'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',wave:'M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',paw:'M7 9a1.6 1.6 0 1 0 0.01 0M17 9a1.6 1.6 0 1 0 0.01 0M10 5.5a1.6 1.6 0 1 0 0.01 0M14 5.5a1.6 1.6 0 1 0 0.01 0M12 12c-3 0-5 3-5 5.5 0 1.5 1.5 2 2.5 1.5s1.5-.8 2.5-.8 1.5.3 2.5.8 2.5 0 2.5-1.5C17 15 15 12 12 12z'};
const AVC=['brand','#3B82F6','#10B981','#A78BFA','#F59E0B','#EF4444'];
function Avatar({p,s=44}){const k=p.av,ini=(p.name||'').trim().charAt(0).toUpperCase(),col=p.avc&&p.avc!=='brand'?p.avc:null,st=col?{color:col,background:col+'26'}:null;
  return h`<span className=${cls('rounded-full flex items-center justify-center shrink-0',!col&&'bg-brand/15 text-brand')} style=${{width:s,height:s,...(st||{})}} translate="no">${k&&AVP[k]?h`<svg viewBox="0 0 24 24" width=${Math.round(s*.52)} height=${Math.round(s*.52)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d=${AVP[k]}/></svg>`:ini?h`<span className="d" style=${{fontSize:Math.round(s*.46)}}>${ini}</span>`:h`<${Ic} n="body" s=${Math.round(s*.46)}/>`}</span>`}
function AvatarSheet({S,setS,close}){const p=S.profile,sp=pa=>setS(s=>({...s,profile:{...s.profile,...pa}}));
  return h`<${Sheet} t="Profile picture" x=${close}><div className="flex justify-center mb-4"><${Avatar} p=${p} s=${88}/></div>
    <${Lbl}>Icon<//><div className="grid grid-cols-6 gap-2 mb-4"><button aria-label="First letter of my name" aria-pressed=${!p.av} onClick=${()=>sp({av:''})} className=${cls('tap aspect-square rounded-2xl flex items-center justify-center d text-xl border-2',!p.av?'border-brand bg-brand/10':'border-transparent bg-well')}>${(p.name||'').trim().charAt(0).toUpperCase()||'A'}</button>
      ${Object.keys(AVP).map(k=>h`<button key=${k} aria-label=${'Icon '+k} aria-pressed=${p.av===k} onClick=${()=>sp({av:k})} className=${cls('tap aspect-square rounded-2xl flex items-center justify-center border-2',p.av===k?'border-brand bg-brand/10 text-brand':'border-transparent bg-well text-fg')}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d=${AVP[k]}/></svg></button>`)}</div>
    <${Lbl}>Color<//><div className="flex gap-2 mb-5">${AVC.map(c=>{const on=(p.avc||'brand')===c;return h`<button key=${c} aria-label=${'Color '+(c==='brand'?'theme':c)} aria-pressed=${on} onClick=${()=>sp({avc:c})} className=${cls('tap w-11 h-11 rounded-full border-2',on?'border-fg':'border-transparent',c==='brand'&&'bg-brand')} style=${c==='brand'?null:{background:c}}></button>`})}</div>
    <${Btn} c="w-full mb-2" on=${close}>Done<//><//>`}
// ───────── What's new and Help ─────────
// Bump APP_V with sw.js V. Add a NEWS entry for every version people should hear about; each person sees it once.
const APP_V='4.19',SEEN_KEY='forge:seen';
const NEWS=[
 {v:'4.19',items:[
  ['edit','Correct a finished workout','Tap a workout in Plan → Calendar or in Progress → Awards → History to change its exercises, sets, weights, reps or date.'],
  ['trash','Delete a workout logged by mistake','Your records and next targets are worked out again without it. If you delete today\'s workout, the planned one is ready to start again.']]},
 {v:'4.18',items:[
  ['clock','Tap the small rest timer','It opens the full rest screen again, from any screen and in both Focus and List.'],
  ['play','Focus and List stay in step','Switching view keeps you on the exercise you are doing, with every set you ticked. The same goes for leaving the workout and coming back.'],
  ['flame','Rest after warm-up sets','Ticking a warm-up set now starts the rest timer, like any other set.']]},
 {v:'4.17',items:[
  ['info','A new version that fixes bugs','This update fixes problems with saving, loading and workouts. Your workouts and settings stay as they are.'],
  ['check','Your data is safer','Forge no longer starts empty when the phone fails to read your data, and it tells you if a save did not work. A damaged backup file cannot erase your photos.'],
  ['play','Change your plan during a workout','Rebuilding your plan keeps the workout you are in the middle of. After switching program, edits to that workout stay out of the new plan.'],
  ['bolt','Offline from the first visit','Forge opens without a connection right after you install it, and your schedule no longer runs out after 26 weeks.']]},
 {v:'4.15',items:[
  ['play','A new workout screen','One set at a time with big numbers. Tap a number to type it, or use − and +. Up next shows what is left, and tapping an exercise jumps to it. Prefer the full list? Tap List.'],
  ['clock','Rest screen','Between sets: a big timer, the next set and the plates to load on each side of the bar. When rest ends, the next set comes up by itself.'],
  ['home','Leave a workout and come back','Tap the arrow at the top of a workout to go to Today or any other screen. The workout keeps running, and the bar at the bottom brings you back.'],
  ['gear','Two pink themes','Rose (dark with pink) and Blush (white with pink) in Settings → Look and feel. Turn on "Match my phone" to use a dark theme at night and a light one in the day.'],
  ['bolt','Shortcuts on the app icon','Press and hold the Forge icon to start today\'s workout, log food or log your weight (Android).'],
  ['clock','Rest timer in your notifications','Leave the app while resting and the time left shows in your notifications, then it buzzes when rest is over (Android). Allow notifications when Forge asks.'],
  ['clock','Rest timer when you leave the app','Come back to Forge and a popup shows your rest time, or that rest is over. Turn on notifications to be told when rest ends (Android, and iPhone when it allows).']]},
 {v:'4.12',items:[
  ['trophy','PR chance','On a good day (readiness 70+, or reps in reserve last time) an exercise shows how many reps on your last set would beat your best. Targets that are a new best get a trophy. Logging reps in reserve also tunes your next targets.'],
  ['book','What to eat next','Body → Nutrition suggests meals and snacks that fit what is left of your day. Set kosher, vegetarian and foods to leave out under Preferences.'],
  ['cal','Weekly check-in','At the start of each week, Today sums up last week with a few tips. Open it any time from Progress → Awards.']]},
 {v:'4.11',items:[
  ['gear','Plate calculator is back','The Plates button shows again on barbell exercises you created yourself, and their targets round to your plates.']]},
 {v:'4.10',items:[
  ['body','Your own Profile','Tap your name on Today. Age, weight, height, goal, plan and calorie targets live there, and Settings keeps app preferences.'],
  ['star','Pick a profile picture','Choose an icon and a color for your profile. Tap the picture in your Profile.'],
  ['help','Help and questions','Short answers about workouts, food, targets and backups in Settings → Help.']]},
 {v:'4.9',items:[
  ['swap','Station busy?','The swap button offers "Do it later" or the 3 best alternatives, keeps sets you already did, and can change the exercise in your whole plan.'],
  ['gear','My gym','Set your plates, bar and dumbbell steps in Settings. Targets round to weights you can really load.'],
  ['flame','Smarter calorie targets','Based on your height, activity and how fast you want to lose or gain. After 3 weeks of weigh-ins they learn your real maintenance.'],
  ['book','Food search and saved meals','Search about 4,400 Israeli foods offline in Hebrew or English, copy yesterday, save meals and log them in one tap.'],
  ['up','Backup reminders','Settings shows your last backup, and Today reminds you when it is time for a new one.']]},
 {v:'4.5',items:[
  ['help','App tour','A short walkthrough of the main screens. Replay it any time from the ? on Today.']]},
 {v:'4.4',items:[
  ['prev','Phone back button','The back button moves between screens and closes windows instead of leaving the app.'],
  ['cal','Start date and first workout','Choose when your plan starts and which workout comes first.']]}];
const vNum=v=>String(v||'0').split('.').map(Number).reduce((a,x,i)=>a+x/Math.pow(1000,i),0);
const seenV=()=>{try{return localStorage.getItem(SEEN_KEY)}catch(e){return APP_V}};
const markSeen=()=>{try{localStorage.setItem(SEEN_KEY,APP_V)}catch(e){}};
function NewsSheet({all,close}){const since=all?null:seenV(),[more,setMore]=useState(!!all),fresh=NEWS.filter(n=>vNum(n.v)>vNum(since)),L=more?NEWS.slice(0,3):fresh.length?fresh:NEWS.slice(0,1);
  return h`<${Sheet} t=${"What's new in Forge"} x=${close} tall=${more}>
    ${L.map((n,j)=>h`<div key=${n.v} className=${j?'pt-4 border-t border-line':''}><p className="text-sm font-semibold text-mute mb-3 num">${'Version '+n.v}</p>
      ${n.items.map(([i,t,d])=>h`<div key=${t} className="flex gap-3 mb-4"><span className="w-10 h-10 rounded-xl bg-brand/15 text-brand flex items-center justify-center shrink-0"><${Ic} n=${i} s=${20}/></span><div className="min-w-0"><div className="font-semibold">${t}</div><div className="text-sm text-mute">${d}</div></div></div>`)}</div>`)}
    ${!more&&NEWS.length>1&&h`<${Btn} v="s" c="w-full mb-2" on=${()=>setMore(true)}>See the last 3 versions<//>`}
    <${Btn} c="w-full mb-2" on=${close}>Got it<//><//>`}
const HELP=[
  ['Getting started',[
    ['How do I install Forge on my phone?','Android: open Forge in Chrome, tap the ⋮ menu and choose "Install app" or "Add to Home screen". iPhone: open it in Safari, tap Share and choose "Add to Home Screen". It then opens full screen like any app.'],
    ['Does Forge work without internet?','Yes. After the first visit everything works offline, including food search. Only barcode lookups need a connection.'],
    ['How do I get the latest version?','Updates install by themselves. Close Forge and open it again, and the new version loads. You will see what changed the first time.']]],
  ['Workouts',[
    ['How does Forge pick my weights and reps?','Each exercise has a rep range. When you reach the top of the range on every set, the next workout adds weight, rounded to plates you have. If not, you keep the weight and add reps. A low readiness score makes the day lighter.'],
    ['The machine I need is busy. What do I do?','Tap the swap button on the exercise. "Do it later" moves it to the end of the workout, or pick one of the best alternatives. Sets you already did stay where they are.'],
    ['How do I change an exercise for good?','When you swap, add or remove an exercise, choose "This workout" or "All workouts" instead of "Today only". You can also edit workouts in Plan → Workouts. Changing the plan never changes past workouts.'],
    ['How do I fix or delete a workout I already finished?','Open Plan → Calendar, tap the day and then the workout, or find it in Progress → Awards → History. Change what you need and tap "Save changes", or tap "Delete workout". Records and targets update by themselves.'],
    ['How do I switch programs or change my goal?','Browse programs in Plan → Programs. To answer the setup questions again, open your Profile and tap "Change goals and rebuild my plan". Your history stays.'],
    ['Can I leave a workout and come back to it?','Yes. Tap the arrow at the top of the workout, or the phone back button. The workout keeps running with your sets and rest timer, and the bar at the bottom of every screen brings you back. You can also close Forge: the workout is there when you open it again.'],
    ['Why did the rest notification not come?','Turn on "Alert when rest is over" in Settings and allow notifications. Android shows it when rest ends, as long as rest is under 5 minutes. iPhone stops web apps in the background, so the alert often comes only when you open Forge again, as a popup with your rest time. On iPhone, notifications need Forge on your Home Screen and iOS 16.4 or later.'],
    ['What is an easy week?','A lighter week with half the sets and about 10% less weight, so your body can recover. Forge can add one at the end of each training block, or you can start one in Settings → Training.']]],
  ['Food and targets',[
    ['How is my calorie target set?','From your height, weight, age, daily activity and how fast you want to lose or gain. It never goes below a safe minimum. With smart adjust on, 3 weeks of weigh-ins and food logs teach it your real maintenance.'],
    ['How do I log food quickly?','In Log food, the Quick tab has copy yesterday, saved meals and recent foods. Search finds Israeli foods with household measures, and Barcode scans packaged products.'],
    ['A barcode is not found. What now?','Forge opens a short form for the values on the label (per 100 g). It is saved to My foods on your phone, so the next scan finds it, even offline.']]],
  ['Your data',[
    ['Where is my data stored?','Only on this phone, in the browser that runs Forge. There is no account and nothing is uploaded.'],
    ['How do I move to a new phone or keep a backup?','Settings → Backup → Export saves one file with everything, including photos. Keep it in your cloud drive or send it to yourself. On the new phone, open Forge and use Import backup.'],
    ['Something looks wrong. What can I try?','Close Forge and open it again to load the latest version. The app tour (the ? on Today) shows where everything is. If data looks wrong, restore your latest backup in Settings.']]]];
function HelpSheet({close,tour}){return h`<${Sheet} t="Help and questions" x=${close} tall>
  <button className="tap w-full text-left rounded-2xl bg-brand/10 border border-brand/25 p-3.5 mb-4 flex items-center gap-3" onClick=${tour}><span className="w-10 h-10 rounded-xl bg-brand/20 text-brand flex items-center justify-center shrink-0"><${Ic} n="help" s=${20}/></span><span><span className="block font-semibold">Take the app tour</span><span className="block text-xs text-mute">A 6-step walkthrough of the main screens</span></span></button>
  ${HELP.map(([sec,qs])=>h`<div key=${sec} className="mb-4"><${Lbl}>${sec}<//>${qs.map(([q,a])=>h`<details key=${q} className="group rounded-xl bg-well mb-2"><summary className="tap list-none cursor-pointer p-3.5 font-semibold flex items-center justify-between gap-3"><span>${q}</span><span className="text-mute shrink-0 transition-transform group-open:rotate-180"><${Ic} n="down" s=${16}/></span></summary><p className="px-3.5 pb-3.5 -mt-1 text-sm text-mute">${a}</p></details>`)}</div>`)}<//>`}

// ───────── Profile: who you are, your goal and your targets. App preferences stay in Settings. ─────────
function Profile({S,setS,note,ask,rebuild,regoal,back,programs,sheet:setSheet}){const pr=S.profile,sp=pa=>setS(s=>({...s,profile:{...s.profile,...pa}})),tg=tgtFor(S),ini=(pr.name||'').trim().charAt(0).toUpperCase();
  return h`<div className="p-4"><button className="tap text-mute mb-1 flex items-center gap-1" onClick=${back}><${Ic} n="prev" s=${18}/>Today</button>
  <div className="flex items-center gap-4 mb-5"><button aria-label="Change profile picture" className="tap relative shrink-0" onClick=${()=>setSheet({k:'avatar'})}><${Avatar} p=${pr} s=${64}/><span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-card hair flex items-center justify-center text-mute"><${Ic} n="edit" s=${13}/></span></button><div className="min-w-0"><${H1}>${pr.name||'Profile'}<//></div></div>
  <${Card} c="mb-3"><div className="font-bold mb-3">About you</div><label className="block mb-3"><${Lbl}>First name<//><input className=${sm} autoComplete="given-name" placeholder="Used to greet you" maxLength=${30} value=${pr.name||''} onChange=${e=>sp({name:e.target.value})}/></label><${Lbl}>Biological sex<//><${Seg} v=${pr.sex||'m'} set=${sex=>sp({sex})} o=${[['m','Male'],['f','Female']]}/>
    <div className="grid grid-cols-3 gap-2 mb-3"><label><${Lbl}>Age<//><${NumField} inputMode="numeric" className=${inp} value=${pr.age||''} placeholder="30" min=${13} max=${100} commit=${age=>sp({age:Math.round(age)})}/></label><label><${Lbl}>Weight (kg)<//><${NumField} inputMode="decimal" className=${inp} value=${pr.bw} min=${26} max=${349} commit=${bw=>sp({bw})}/></label><label><${Lbl}>Height (cm)<//><${NumField} inputMode="numeric" className=${inp} value=${pr.ht||''} placeholder="175" min=${120} max=${230} commit=${ht=>sp({ht:Math.round(ht)})}/></label></div>
<//>
  <${Card} c="mb-3"><div className="font-bold mb-3">Goal and plan</div>
    <div className="text-sm text-mute mb-3">${GOALN[pr.goal]||'Build muscle'} · ${pr.level==='new'?'new to lifting':pr.level} · ${pr.days} days${pr.min?' · ~'+pr.min+' min':''} · ${{g:'full gym',d:'dumbbells',b:'bodyweight'}[pr.equip]}${pr.focus&&pr.focus.length?' · focus: '+pr.focus.map(m=>MU[m]).join(', '):''}${pr.limits&&pr.limits.length?' · go easy on: '+pr.limits.join(', '):''}</div><div className="text-sm text-mute mb-3">Current: <span className="text-fg font-semibold">${(PROGRAMS.find(q=>q.id===S.programId)||{}).n||'Personalised plan'}</span>${S.planEdited?h` <span>(edited)</span>`:''} · ${S.plan.length} workouts</div>
    <${Btn} c="w-full mb-2" on=${programs}>${'Browse all '+PROGRAMS.length+' programs'}<//><${Btn} v="s" c="w-full mb-2" on=${()=>setSheet({k:'sched'})}><${Ic} n="cal" s=${18}/>Start date and first workout<//><${Btn} v="s" c="w-full" on=${rebuild}>Change goals and rebuild my plan<//><//>
  <${Card} c="mb-3"><div className="font-bold mb-3">Nutrition targets</div><${Lbl}>Diet phase<//><${Seg} v=${pr.diet||'maint'} set=${d=>setDiet(S,setS,note,ask,regoal,d)} o=${[['bulk','Lean bulk'],['cut','Fat loss'],['recomp','Recomp'],['maint','Maintain']]}/>
    <div className="text-sm num">${'Target '+tg.kcal+' kcal · '+tg.p+' g protein · '+tg.c+' g carbs · '+tg.f+' g fat'}</div><${NutWhy} S=${S} setS=${setS} tg=${tg} here/><//>
  </div>`}

// ───────── My gym: plates, bar, dumbbell steps and missing equipment ─────────
function GymCard({S,setS}){const g=gymOf(S.profile),sg=pa=>setS(s=>({...s,profile:{...s.profile,gym:{...gymOf(s.profile),...pa}}}));
  const togP=p=>{const has=g.plates.includes(p),n=has?g.plates.filter(x=>x!==p):[...g.plates,p];if(n.length)sg({plates:n.sort((a,b)=>b-a)})};
  const togK=k=>sg({no:g.no.includes(k)?g.no.filter(x=>x!==k):[...g.no,k]});
  return h`<${Card} c="mb-3"><div className="font-bold mb-1">My gym</div><p className="text-sm text-mute mb-3">Targets round to weights you can actually load, and quick swaps skip equipment your gym does not have.</p>
    <${Lbl}>Equipment at your gym<//><div className="flex flex-wrap gap-1.5 mb-4">${GYM_KIT.map(([k,l])=>h`<${Chip} key=${k} act=${!g.no.includes(k)} on=${()=>togK(k)}>${l}<//>`)}</div>
    <${Lbl}>Plates (kg)<//><div className="flex flex-wrap gap-1.5 mb-4">${PLATE_ALL.map(p=>h`<${Chip} key=${p} act=${g.plates.includes(p)} on=${()=>togP(p)}><span className="num">${p}</span><//>`)}</div>
    <${Lbl}>Usual barbell<//><${Seg} v=${g.bar} set=${bar=>sg({bar})} o=${[[20,'20 kg'],[15,'15 kg'],[10,'10 kg']]}/>
    <${Lbl}>Dumbbells go up in steps of<//><${Seg} c="!mb-1" v=${g.db} set=${db=>sg({db})} o=${[[1,'1 kg'],[2,'2 kg'],[2.5,'2.5 kg']]}/><//>`}

// ───────── Plate calculator ─────────
const PLC={25:'#EF4444',20:'#3B82F6',15:'#F5B83D',10:'#22C55E',5:'#F2F2F4',2.5:'#9CA3AF',2:'#A1A1AA',1.25:'#6B7280',1:'#71717A',.5:'#52525B'};
function PlateSheet({w0,g=GYM0,close}){const[w,setW]=useState(+w0||60),[bar,setBar]=useState(g.bar||20),r=plates(w,bar,g.plates),near=r.left>0?[snapW(w,{n:'Barbell',src:'fdb',eqName:'barbell'},{...g,bar},'down'),snapW(w,{n:'Barbell',src:'fdb',eqName:'barbell'},{...g,bar},'up')]:null;
  return h`<${Sheet} t="Plate calculator" x=${close}>
    <div className="flex items-center gap-2 mb-4"><button aria-label="2.5 kg less" className="tap w-12 h-12 rounded-xl bg-well text-xl font-bold" onClick=${()=>setW(Math.max(bar,w-2.5))}>−</button><${NumField} aria-label="Total weight" inputMode="decimal" className=${inp+' flex-1 !text-2xl'} value=${w} min=${0} max=${600} commit=${setW}/><button aria-label="2.5 kg more" className="tap w-12 h-12 rounded-xl bg-well text-xl font-bold" onClick=${()=>setW(w+2.5)}>+</button></div>
    <${Lbl}>Bar<//><${Seg} v=${bar} set=${setBar} o=${[[20,'20 kg'],[15,'15 kg'],[10,'10 kg']]}/>
    <div className="rounded-2xl bg-well p-4 mb-3"><svg viewBox="0 0 300 120" className="w-full" role="img" aria-label=${'Per side: '+(r.out.join(', ')||'no plates')}><rect x="0" y="54" width="300" height="12" rx="3" fill="#4B5563"/><rect x="40" y="46" width="10" height="28" rx="2" fill="#6B7280"/>
      ${(()=>{let x=52;return r.out.map((p,i)=>{const hh=30+p*3.2,ww=p>=10?18:11,el=h`<rect key=${i} x=${x} y=${60-hh/2} width=${ww} height=${hh} rx="3" fill=${PLC[p]} stroke=${TH.ink} strokeWidth="1.5"/>`;x+=ww+2;return el}).concat(h`<rect key="c" x=${x} y="48" width="8" height="24" rx="2" fill="#9CA3AF"/>`)})()}</svg>
      <div className="text-center mt-2"><div className="text-sm text-mute">Each side</div><div className="d text-2xl num">${r.out.length?r.out.join(' + ')+' kg':'Just the bar'}</div>${r.left>0&&h`<div className="text-xs text-warn mt-1">${r.left+' kg cannot be loaded with your plates.'}</div><div className="flex justify-center gap-2 mt-2">${[...new Set(near)].map(v=>h`<${Chip} key=${v} on=${()=>setW(v)}>${v+' kg'}<//>`)}</div>`}</div></div>
    <p className="text-xs text-dim mb-2">${'Your plates: '+[...g.plates].sort((a,b)=>b-a).join(', ')+' kg. Change them in Settings → My gym.'}</p><//>`}

// ───────── Active workout: one memoised card per exercise ─────────
// Typing in one set re-renders only that card; the rest timer re-renders only itself.
const ExCard=React.memo(function ExCard({e,ei,pv,tip,gp,gn,hasNext,act}){const x=X(e.id),g=e.ss,timed=x.mode==='time',past=pv.sets.filter(t=>!t.wu),cols=timed?'44px 1fr 48px':'44px 1fr 1fr 48px';let wn=0;
  const bt='tap w-10 h-10 rounded-xl bg-well text-mute flex items-center justify-center',chip='tap text-sm font-semibold px-3.5 min-h-[40px] rounded-lg';
  return h`<div id=${'ex'+ei} className=${cls('relative bg-card hair p-4',gp?'rounded-t-none border-t-0 pt-3':'rounded-t-2xl',gn?'rounded-b-none mb-0':'rounded-b-2xl mb-3',g&&'pl-6')}>
      ${g&&h`<div className=${cls('absolute left-2.5 w-1 bg-warn rounded-full',gp?'top-0':'top-4',gn?'bottom-0':'bottom-4')}></div>`}
      ${g&&!gp&&h`<div className="text-[11px] text-warn font-bold mb-2 flex items-center gap-1"><${Ic} n="link" s=${13}/>Superset · rest after the last exercise</div>`}
      <div className="flex flex-wrap justify-between items-start gap-2"><button className="flex flex-1 min-w-[150px] items-center gap-3 text-left" onClick=${()=>act.sheet({k:'ex',id:e.id})}><${Thumb} x=${x}/><div className="min-w-0"><div className="font-bold leading-tight">${x.n}</div><div className="text-xs text-mute truncate">${MU[x.m]}${e.rep?' · target '+e.rep[0]+'–'+e.rep[1]+(timed?' s':' reps'):''}${x.mode==='bw'?' · added kg':''}</div></div></button>
        <div className="flex gap-1 shrink-0 ml-auto"><button aria-label="Move up" className=${bt} onClick=${()=>act.mv(ei,-1)}><${Ic} n="up" s=${16}/></button><button aria-label="Move down" className=${bt} onClick=${()=>act.mv(ei,1)}><${Ic} n="down" s=${16}/></button><button aria-label="Station busy? Swap or do it later" className=${bt+' !text-brand'} onClick=${()=>act.sheet({k:'busy',ei})}><${Ic} n="swap" s=${16}/></button><button aria-label="Remove exercise" className=${bt+' !text-bad'} onClick=${()=>act.remove(e)}><${Ic} n="x" s=${16}/></button></div></div>
      <div className="text-xs mt-2.5 mb-2 px-2.5 py-1.5 rounded-lg bg-well text-mute num">${past.length?h`<span className="text-fg/70">Last ${fd(pv.date)}:</span> ${past.map(t=>timed?t.sec+'s':(t.w||0)+'×'+t.r).join(' · ')}`:'First time. Pick a weight you can control.'}</div>
      ${e.tg&&h`<div className="text-xs mb-2 px-2.5 py-2 rounded-lg bg-brand/10 border border-brand/20 flex gap-2 items-start"><span className="text-brand shrink-0 mt-px"><${Ic} n="up" s=${14} w=${2.5}/></span><span><b className="text-fg num">Target ${timed?e.tg.sec+' s':(e.tg.w?e.tg.w+' kg × ':'')+e.tg.r+' reps'}</b> <span className="text-mute">${e.tg.why}</span>${e.nb&&!timed&&h`<span className="block mt-1 font-semibold text-warn"><${Ic} n="trophy" s=${12}/> Hit this and it is a new best.</span>`}</span></div>`}
      ${e.pc&&!timed&&h`<div className="text-xs mb-2 px-2.5 py-2 rounded-lg bg-warn/10 border border-warn/25 flex gap-2 items-start"><span className="text-warn shrink-0 mt-px"><${Ic} n="trophy" s=${14}/></span><span><b className="text-fg num">${'PR chance: '+e.pc.w+' kg × '+e.pc.r}</b> <span className="text-mute">${e.pc.ready!=null?'Readiness is '+e.pc.ready+'. Go for it on your last set to beat your best estimated 1RM ('+e.pc.best+' → '+e.pc.next+' kg).':'You had reps in reserve last time. Go for it on your last set to beat your best estimated 1RM ('+e.pc.best+' → '+e.pc.next+' kg).'}</span></span></div>`}
      ${tip&&h`<div className="text-xs text-warn mb-2">Note: ${tip}</div>`}
      <div className="grid gap-1.5 text-[11px] text-dim mb-1 px-0.5" style=${{gridTemplateColumns:cols}}><span>Set</span>${timed?h`<span className="text-center">Seconds</span>`:h`<span className="text-center">${x.mode==='bw'?'+kg':'kg'}</span><span className="text-center">Reps</span>`}<span></span></div>
      ${e.sets.map((q,si)=>{if(!q.wu)wn++;const n=wn;return h`<div key=${si} className=${cls('grid gap-1.5 mb-1.5 items-center rounded-xl transition-colors',q.d&&'bg-ok/10')} style=${{gridTemplateColumns:cols}}>
        <button aria-label="Set options" onClick=${()=>act.sheet({k:'set',ei,si})} className=${cls('tap h-11 rounded-xl text-sm font-bold relative',q.wu?'bg-warn/15 text-warn':q.ty==='drop'?'bg-brand/15 text-brand':q.ty==='fail'?'bg-bad/15 text-bad':'bg-well text-fg')}>${q.wu?SETL[0]:q.ty==='drop'?SETL[1]:q.ty==='fail'?SETL[2]:n}${q.rir!==undefined&&q.rir!==''&&h`<span className="absolute -top-1 -right-1 text-[9px] px-1 rounded-full bg-pri text-onb">${q.rir}</span>`}</button>
        ${timed?h`<input aria-label="Seconds" type="number" inputMode="numeric" className=${inp+' !py-2'} placeholder="sec" value=${q.sec} onChange=${ev=>act.upd(ei,si,{sec:ev.target.value})}/>`:h`<input aria-label="Weight" type="number" inputMode="decimal" className=${inp+' !py-2'} placeholder=${x.mode==='bw'?'0':'kg'} value=${q.w} onChange=${ev=>act.upd(ei,si,{w:ev.target.value})}/><input aria-label="Reps" type="number" inputMode="numeric" className=${inp+' !py-2'} placeholder="reps" value=${q.r} onChange=${ev=>act.upd(ei,si,{r:ev.target.value})}/>`}
        <button aria-label=${q.d?'Undo set':'Complete set'} onClick=${()=>act.done(ei,si)} className=${cls('tap h-11 rounded-xl flex items-center justify-center',q.d?'bg-ok text-onb':'bg-well text-dim')}><${Ic} n="check" s=${20} w=${3}/></button></div>`})}
      <div className="flex gap-2 flex-wrap mt-2"><button className=${chip+' bg-well'} onClick=${()=>act.upE(ei,{sets:[...e.sets,{...(e.sets.filter(q=>!q.wu).pop()||e.sets[e.sets.length-1]||{w:'',r:10,sec:30}),d:0,wu:0,rir:undefined}]})}>+ Set</button>${x.mode!=='time'&&h`<button className=${chip+' bg-well'} onClick=${()=>{const l=e.sets.filter(q=>!q.wu).pop()||{w:'',r:10};act.upE(ei,{sets:[...e.sets,{w:l.w?Math.max(0,r25(+l.w*.8)):l.w,r:l.r,d:0,wu:0,ty:'drop'}]})}}>+ Drop set</button>`}<button className=${chip+' bg-well num'} onClick=${()=>act.sheet({k:'rest',ei})}><${Ic} n="clock" s=${14}/> ${e.rest===0?'No rest timer':fmtRest(e.rest==null?defRest(x):e.rest)}</button>${x.mode==='wr'&&h`<button className=${chip+' bg-well'} onClick=${()=>act.warmup(ei)}>Auto warm-up</button>`}${isBarbell(x)&&h`<button className=${chip+' bg-well'} onClick=${()=>act.sheet({k:'plates',w:+(e.sets.find(q=>!q.wu&&!q.d)||e.sets[e.sets.length-1]||{}).w||60})}>Plates</button>`}${hasNext&&h`<button className=${cls(chip,gn?'bg-warn/15 text-warn':'bg-well')} onClick=${()=>act.link(ei)}>${gn?'Unlink superset':'Superset with next'}</button>`}</div></div>`});

// ───────── Focus mode: one set at a time, and a full rest screen between sets ─────────
// "List" shows every exercise at once (the original logger). The choice is kept on the phone.
const WVIEW='forge:wview',wviewGet=()=>LSg(WVIEW)==='list'?'list':'focus';
const r2=v=>Math.round(v*100)/100;
const stepW=(x,g)=>{const t=eqT(x);return t==='barbell'?r2(2*Math.min(...g.plates)):t==='dumbbell'?(g.db||2):2.5};
const setLabel=(e,si)=>{const q=e.sets[si];if(!q)return '';if(q.wu)return 'Warm-up';if(q.ty==='drop')return 'Drop set';if(q.ty==='fail')return 'Failure set';const w=e.sets.filter(t=>!t.wu);return 'Set '+(w.indexOf(q)+1)+' of '+w.length};
const ViewToggle=({v,set})=>h`<div className="flex shrink-0 bg-well rounded-xl p-0.5 text-xs font-bold" role="group" aria-label="Workout view">${[['focus','Focus'],['list','List']].map(([k,l])=>h`<button key=${k} aria-pressed=${v===k} onClick=${()=>set(k)} className=${cls('tap px-3 min-h-[36px] rounded-[10px]',v===k?'bg-card text-fg shadow':'text-mute')}>${l}</button>`)}</div>`;
const Elapsed=React.memo(function Elapsed({t,live,d,tot}){const[n,setN]=useState(Date.now());useEffect(()=>{if(!live)return;const i=setInterval(()=>setN(Date.now()),1000);return()=>clearInterval(i)},[live]);
  const m=Math.max(0,Math.floor((n-t)/1000)),el=m>=3600?Math.floor(m/3600)+':'+String(Math.floor(m/60)%60).padStart(2,'0')+':'+String(m%60).padStart(2,'0'):mmss(m);
  return h`<span className="num">${(live?el+' · ':'')+d+'/'+tot+' sets'}</span>`});
// Big number you can type into (it selects itself), with small − / + for one step.
function BigNum({v,set,step,unit,label,dec}){const fix=s=>String(s).replace(',','.').replace(dec?/[^\d.]/g:/\D/g,'');
  return h`<div className="rounded-2xl bg-ink border border-line focus-within:border-brand p-2 text-center">
    <input aria-label=${label} type="text" inputMode=${dec?'decimal':'numeric'} enterKeyHint="done" autoComplete="off" className="w-full bg-transparent text-center d text-[52px] leading-[1.05] outline-none num" value=${v==null?'':v} placeholder="0" onFocus=${ev=>ev.target.select()} onChange=${ev=>set(fix(ev.target.value))}/>
    <div className="text-xs text-mute mb-2">${unit}</div>
    <div className="flex justify-between gap-2" dir="ltr"><button aria-label=${label+': less'} className="tap w-12 h-10 rounded-xl bg-well text-mute text-xl font-bold" onClick=${()=>set(String(Math.max(0,r2((+v||0)-step))))}>−</button><button aria-label=${label+': more'} className="tap w-12 h-10 rounded-xl bg-well text-mute text-xl font-bold" onClick=${()=>set(String(r2((+v||0)+step)))}>+</button></div></div>`}
// Barbell with the plates for one side drawn on both ends.
function BarDraw({w,g}){const bar=g.bar||20,r=plates(w,bar,g.plates);if(!r.out.length)return null;const L=[];let x=118;
  r.out.forEach((p,i)=>{const hh=34+p*3,ww=p>=10?16:p>=2.5?10:7;L.push({p,x:x-ww,ww,hh});x-=ww+2});
  return h`<div className="mt-3" dir="ltr"><svg viewBox="0 0 330 110" className="w-full" role="img" aria-label=${'Each side: '+r.out.join(', ')+' kg'}><rect x="4" y="51" width="322" height="8" rx="4" fill="#7c818c"/><rect x="120" y="42" width="7" height="26" rx="2" fill="#a3a8b3"/><rect x="203" y="42" width="7" height="26" rx="2" fill="#a3a8b3"/>
    ${L.map((q,i)=>h`<g key=${i}><rect x=${q.x} y=${55-q.hh/2} width=${q.ww} height=${q.hh} rx="4" fill=${PLC[q.p]||'#9CA3AF'} stroke=${TH.card} strokeWidth="1"/><rect x=${330-q.x-q.ww} y=${55-q.hh/2} width=${q.ww} height=${q.hh} rx="4" fill=${PLC[q.p]||'#9CA3AF'} stroke=${TH.card} strokeWidth="1"/></g>`)}</svg>
    <div className="text-xs text-mute text-center mt-1" dir=${LANG==='he'?'rtl':'ltr'}><span>Bar</span> <span className="num">${bar+' kg'}</span> · <span>Each side</span> <span className="num ltr">${r.out.join(' + ')}</span>${r.left>0&&h` · <span className="text-warn">${r.left+' kg'}</span>`}</div></div>`}
const RestBig=React.memo(function RestBig({end,total,set}){const[n,setN]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>setN(Date.now()),250);return()=>clearInterval(i)},[]);
  const left=Math.ceil((end-n)/1000),over=left<=0,p=Math.max(0,Math.min(1,(end-n)/(total||1)));const b='tap h-14 flex-1 rounded-2xl bg-well text-fg font-bold text-lg num';
  return h`<div><div className="relative w-60 h-60 mx-auto mt-2"><div className="absolute inset-6 rounded-full" style=${{background:'radial-gradient(circle,rgb(var(--brand)/.16),rgb(var(--brand)/0) 70%)'}}></div>${restRing(over?1:p,over,'w-60 h-60')}
      <div className="absolute inset-0 flex flex-col items-center justify-center" role="timer" aria-label=${over?'Rest over':'Rest '+mmss(Math.max(0,left))}><div className=${cls('d leading-none num',over?'text-ok text-[60px]':'text-[76px]')}>${over?'Go':mmss(left)}</div><div className="text-sm text-mute mt-1">Rest</div></div></div>
    <div className="flex gap-2.5 mt-4"><button aria-label="Rest 15 seconds less" className=${b} onClick=${()=>set(end-15000,total)}><span className="ltr">−15</span></button><button className=${b+' !bg-pri text-onb !flex-[1.5]'} onClick=${()=>set(0)}>Skip rest</button><button aria-label="Rest 15 seconds more" className=${b} onClick=${()=>set(end+15000,total+15000)}><span className="ltr">+15</span></button></div></div>`});
function MoreSheet({e,ei,n,act,close}){const x=X(e.id),row='tap w-full text-start rounded-xl bg-well px-4 py-3.5 mb-2 font-semibold flex items-center gap-3',go=f=>()=>{close();f()};
  return h`<${Sheet} t=${x.n} x=${close}>
    <button className=${row} onClick=${go(()=>act.upE(ei,{sets:[...e.sets,{...(e.sets.filter(q=>!q.wu).pop()||e.sets[e.sets.length-1]||{w:'',r:10,sec:30}),d:0,wu:0,rir:undefined}]}))}><${Ic} n="plus" s=${18}/>Add a set</button>
    ${x.mode!=='time'&&h`<button className=${row} onClick=${go(()=>{const l=e.sets.filter(q=>!q.wu).pop()||{w:'',r:10};act.upE(ei,{sets:[...e.sets,{w:l.w?Math.max(0,r25(+l.w*.8)):l.w,r:l.r,d:0,wu:0,ty:'drop'}]})})}><${Ic} n="down" s=${18}/>Add a drop set</button>`}
    <button className=${row} onClick=${go(()=>act.sheet({k:'rest',ei}))}><${Ic} n="clock" s=${18}/>Rest time <span className="ms-auto text-mute num">${e.rest===0?'Off':fmtRest(e.rest==null?defRest(x):e.rest)}</span></button>
    <button className=${row} onClick=${go(()=>act.sheet({k:'ex',id:e.id}))}><${Ic} n="info" s=${18}/>How to do it</button>
    <div className="grid grid-cols-2 gap-2"><button disabled=${ei===0} className=${row+' disabled:opacity-40'} onClick=${go(()=>act.mv(ei,-1))}><${Ic} n="up" s=${18}/>Move up</button><button disabled=${ei>=n-1} className=${row+' disabled:opacity-40'} onClick=${go(()=>act.mv(ei,1))}><${Ic} n="down" s=${18}/>Move down</button></div>
    <button className=${row+' !text-bad'} onClick=${go(()=>act.remove(e))}><${Ic} n="x" s=${18}/>Remove exercise</button><//>`}
function FocusView({A,act,rest,setRest,resting,aside,lastOf,notes,gym,finish,discard,minimise,view,setView,td}){
  const[more,setMore]=useState(false);
  const ei=curEx(A),e=A.ex[ei];
  const d=A.ex.reduce((a,o)=>a+o.sets.filter(q=>q.d&&!q.wu).length,0),tot=A.ex.reduce((a,o)=>a+o.sets.filter(q=>!q.wu).length,0);
  const go=k=>{act.goEx(k);aside();window.scrollTo({top:0,behavior:'smooth'})};
  const head=h`<div className="flex items-center gap-2.5 mt-1"><button aria-label="Minimise workout" title="Minimise workout" className="tap w-11 h-11 shrink-0 rounded-full bg-well text-mute flex items-center justify-center" onClick=${minimise}><${Ic} n="down" s=${20}/></button>
      <div className="flex-1 min-w-0"><h1 className="d text-[28px] leading-none truncate">${A.name}</h1><div className="text-xs text-mute mt-1">${!isLive(A)?h`<span>Logging for</span> ${fmtDay(A.date)} · `:''}<${Elapsed} t=${A.t} live=${isLive(A)} d=${d} tot=${tot}/></div></div>
      <button className="tap h-11 px-4 rounded-full bg-card border border-line font-bold text-sm" onClick=${async()=>{if(d&&d<tot&&!await ask(d+' of '+tot+' working sets done.',{yes:'Finish',title:'Finish workout?'}))return;finish()}}>Finish</button></div>
    <div className="flex gap-1.5 mt-3 mb-3" aria-hidden="true">${A.ex.map((o,k)=>{const ws=o.sets.filter(q=>!q.wu);if(!ws.length)return null;const cur=k===ei?ws.findIndex(q=>!q.d):-1;return h`<button key=${k} tabIndex="-1" onClick=${()=>go(k)} className="flex-1 flex gap-[3px] py-1.5">${ws.map((q,j)=>h`<i key=${j} className=${cls('flex-1 h-[5px] rounded-full',q.d?'bg-ok':j===cur?'bg-brand':'bg-well')}></i>`)}</button>`})}</div>`;
  if(!e)return h`<div className="p-4">${head}<${ViewToggle} v=${view} set=${setView}/><${Btn} v="s" c="w-full mt-4" on=${()=>act.sheet({k:'add'})}><${Ic} n="plus" s=${18}/>Add exercise<//></div>`;
  const x=X(e.id),timed=x.mode==='time',si=e.sets.findIndex(q=>!q.d),q=e.sets[si],pv=lastOf(e.id),past=pv.sets.filter(t=>!t.wu),top=past.reduce((b,t)=>!b||(+t.w||0)>(+b.w||0)||((+t.w||0)===(+b.w||0)&&(+t.r||0)>(+b.r||0))?t:b,null);
  const after=(()=>{const k=openFrom(A.ex,ei+1);return k>=0&&k!==ei?k:-1})();
  const nextCard=q&&h`<div className="rounded-3xl bg-card border border-line p-4 mt-4"><div className="flex gap-3 items-start"><div className="flex-1 min-w-0">
      <div className="text-brand font-bold text-sm truncate"><span>Next</span>: ${x.n} · <span>${setLabel(e,si)}</span></div>
      <button className="tap text-start mt-1" onClick=${aside}><span className="ltr d text-[44px] leading-none">${timed?q.sec+' s':(q.w||0)+' × '+q.r}</span>${!timed&&h` <span className="text-mute">${x.mode==='bw'?'+kg':'kg'}</span>`}
        <span className="flex items-center gap-1 text-xs text-mute border border-dashed border-line rounded-lg px-2 py-0.5 mt-1.5 w-fit"><${Ic} n="edit" s=${12}/>Tap to change</span></button></div><${Thumb} x=${x} s=${56}/></div>
    ${!timed&&isBarbell(x)&&+q.w>(gym.bar||20)&&h`<${BarDraw} w=${+q.w} g=${gym}/>`}</div>`;
  const afterRow=after>=0&&h`<button className="tap w-full flex items-center gap-3 mt-2.5 rounded-2xl bg-card px-3 py-2.5 text-start" onClick=${()=>go(after)}><${Thumb} x=${X(A.ex[after].id)} s=${36}/><span className="flex-1 min-w-0 truncate text-sm"><span className="text-mute">After that</span> · <b>${X(A.ex[after].id).n}</b></span><span className="text-xs text-mute num">${A.ex[after].sets.filter(t=>!t.d&&!t.wu).length} <span>sets left</span></span></button>`;
  if(resting)return h`<div className="p-4">${head}<${RestBig} end=${rest.end} total=${rest.total} set=${setRest}/>${nextCard}${afterRow}</div>`;
  const tool=(ic,l,f,on)=>h`<button className=${cls('tap flex-1 min-w-0 flex flex-col items-center gap-1 py-2 rounded-xl text-[11px] font-semibold',on?'text-warn':'text-mute')} onClick=${f}><${Ic} n=${ic} s=${20}/>${l}</button>`;
  const gn=!!e.ss&&ei<A.ex.length-1&&A.ex[ei+1].ss===e.ss;
  return h`<div className="p-4">${head}
    <div className="rounded-3xl p-3.5 border border-brand/25" style=${{background:'linear-gradient(160deg,rgb(var(--brand)/.14),rgb(var(--card)) 55%)'}}>
      ${e.ss&&h`<div className="text-[11px] text-warn font-bold mb-2 flex items-center gap-1"><${Ic} n="link" s=${13}/>Superset · rest after the last exercise</div>`}
      <div className="flex items-center gap-3"><button className="tap shrink-0" aria-label="How to do it" onClick=${()=>act.sheet({k:'ex',id:e.id})}><${Thumb} x=${x} s=${60}/></button><div className="flex-1 min-w-0"><div className="d text-[30px] leading-none break-words">${x.n}</div><div className="text-xs text-mute mt-1 truncate"><span>${MU[x.m]}</span>${top&&h` · <span>Last time</span> <span className="ltr num">${timed?top.sec+' s':(top.w||0)+' × '+top.r}</span>`}</div></div></div>
      ${e.pc&&!timed?h`<div className="mt-3 rounded-xl bg-warn/10 px-3 py-2 text-sm flex gap-2 items-center"><span className="text-warn shrink-0"><${Ic} n="trophy" s=${16}/></span><span><b className="num">${'PR chance: '+e.pc.w+' kg × '+e.pc.r}</b> <span className="text-mute">Beats your best</span></span></div>`
        :e.tg&&h`<div className="mt-3 rounded-xl bg-brand/10 px-3 py-2 text-sm flex gap-2 items-start"><span className="text-brand shrink-0 mt-0.5"><${Ic} n="up" s=${15} w=${2.5}/></span><span><b className="num">Target ${timed?e.tg.sec+' s':(e.tg.w?e.tg.w+' kg × ':'')+e.tg.r+' reps'}</b> <span className="text-mute">${e.tg.why}</span>${e.nb&&h`<span className="block font-semibold text-warn mt-0.5"><${Ic} n="trophy" s=${12}/> Hit this and it is a new best.</span>`}</span></div>`}
      ${notes[e.id]&&h`<div className="text-xs text-warn mt-2">Note: ${notes[e.id]}</div>`}
      ${e.sets.map((t,j)=>t.d?h`<div key=${j} className="mt-2 rounded-xl bg-ok/10 flex items-center gap-3 ps-3.5 pe-1.5 py-1.5"><button className="tap flex-1 flex items-center gap-3 text-start min-h-[40px]" onClick=${()=>act.sheet({k:'set',ei,si:j})}><span className=${cls('font-extrabold text-sm',t.wu?'text-warn':'text-ok')}>${t.wu?SETL[0]:t.ty==='drop'?SETL[1]:t.ty==='fail'?SETL[2]:e.sets.filter(z=>!z.wu).indexOf(t)+1}</span><span className="d text-[24px] leading-none ltr">${timed?t.sec+' s':(t.w||0)+' × '+t.r}</span>${!timed&&h`<span className="text-xs text-mute">${x.mode==='bw'?'+kg':'kg'}</span>`}</button><button aria-label="Undo set" className="tap w-11 h-11 rounded-xl bg-ok text-onb flex items-center justify-center" onClick=${()=>act.done(ei,j)}><${Ic} n="check" s=${20} w=${3}/></button></div>`:null)}
      ${q?h`<div className="mt-3 rounded-2xl border-2 border-brand p-3">
        <div className="text-brand font-bold text-sm mb-2">${setLabel(e,si)}</div>
        ${timed?h`<${BigNum} v=${q.sec} set=${v=>act.upd(ei,si,{sec:v})} step=${5} unit="seconds" label="Seconds"/>`:h`<div className="grid grid-cols-2 gap-2.5"><${BigNum} v=${q.w} set=${v=>act.upd(ei,si,{w:v})} step=${stepW(x,gym)} unit=${x.mode==='bw'?'+kg':'kg'} label="Weight" dec/><${BigNum} v=${q.r} set=${v=>act.upd(ei,si,{r:v})} step=${1} unit="reps" label="Reps"/></div>`}
        <button className="tap w-full mt-3 h-14 rounded-2xl bg-pri text-onb font-extrabold text-lg flex items-center justify-center gap-2 btn-glow" onClick=${()=>act.done(ei,si)}><${Ic} n="check" s=${22} w=${3}/>Log set</button></div>`
      :h`<div className="mt-3 rounded-2xl bg-ok/10 p-4 text-center"><div className="font-bold text-ok mb-2">Exercise done</div>${after>=0?h`<${Btn} c="w-full" on=${()=>go(after)}>Next exercise<//>`:h`<${Btn} v="ok" c="w-full" on=${finish}>Finish workout<//>`}</div>`}
      <div className="flex mt-2">${x.mode==='wr'&&tool('flame','Warm-up',()=>act.warmup(ei))}${isBarbell(x)&&tool('gear','Plates',()=>act.sheet({k:'plates',w:+((q&&q.w)||(e.sets.find(t=>!t.wu)||{}).w)||60}))}${tool('swap','Swap',()=>act.sheet({k:'busy',ei}))}${ei<A.ex.length-1&&tool('link',gn?'Unlink':'Superset',()=>act.link(ei),gn)}${tool('dots','More',()=>setMore(true))}</div></div>
    <div className="flex items-center justify-between mt-5 mb-2 px-1"><span className="text-sm font-bold text-mute">Up next</span><${ViewToggle} v=${view} set=${setView}/></div>
    ${A.ex.map((o,k)=>({o,k})).filter(z=>z.k!==ei).sort((a,b)=>(a.o.sets.every(t=>t.d))-(b.o.sets.every(t=>t.d))||((a.k-ei+A.ex.length)%A.ex.length)-((b.k-ei+A.ex.length)%A.ex.length)).map(({o,k})=>{const ox=X(o.id),left=o.sets.filter(t=>!t.d&&!t.wu).length,fw=(o.sets.find(t=>!t.d&&!t.wu)||{}).w;
      return h`<button key=${k} className="tap w-full flex items-center gap-3 mb-2 rounded-2xl bg-card px-3 py-2.5 text-start" onClick=${()=>go(k)}><${Thumb} x=${ox} s=${44}/><span className="flex-1 min-w-0"><b className="block truncate">${ox.n}</b><span className="text-xs text-mute">${left?h`<span className="num">${left}</span> <span>sets left</span>${fw&&ox.mode!=='time'?h` · <span className="num">${fw+' kg'}</span>`:''}`:h`<span className="text-ok">Completed</span>`}</span></span>${!left&&h`<span className="text-ok"><${Ic} n="check" s=${18} w=${3}/></span>`}</button>`})}
    <${Btn} v="s" c="w-full mt-1" on=${()=>act.sheet({k:'add'})}><${Ic} n="plus" s=${18}/>Add exercise<//>
    <button className="tap w-full mt-3 py-3 text-sm font-semibold text-mute" onClick=${discard}>Discard workout</button>
    ${more&&h`<${MoreSheet} e=${e} ei=${ei} n=${A.ex.length} act=${act} close=${()=>setMore(false)}/>`}</div>`}

// ───────── Station busy: do it later or swap to one of 3 alternatives ─────────
function BusySheet({S,e,alts,isLast,later,pick,more,close}){const o=X(e.id),g=gymOf(S.profile),best=useMemo(()=>bestMap(S.sessions,S.profile.bw),[S.sessions]);
  const e1o=Math.max(best[o.id]||0,...e.sets.filter(q=>!q.wu&&+q.w>0&&+q.r>0).map(q=>e1(+q.w,+q.r)));
  return h`<${Sheet} t="Station busy?" x=${close}><p className="text-sm text-mute -mt-2 mb-4">Keep your workout moving. Changes here are for today only.</p>
    <button disabled=${isLast} onClick=${later} className="tap w-full text-left rounded-2xl bg-well p-3.5 mb-4 flex items-center gap-3 disabled:opacity-50"><span className="w-10 h-10 rounded-xl bg-brand/15 text-brand flex items-center justify-center shrink-0"><${Ic} n="clock" s=${20}/></span><span className="flex-1 min-w-0"><span className="block font-semibold">Do it later</span><span className="block text-xs text-mute">${isLast?'It is already the last exercise.':'Move it to the end of the workout and come back when the station is free.'}</span></span></button>
    <${Lbl}>Best alternatives<//>
    ${alts.length?alts.map(x=>{const pv=lastSets(S.sessions,x.id).sets.filter(t=>!t.wu),est=!pv.length&&estStart(o,x,e1o,e.rep,g);
      return h`<button key=${x.id} onClick=${()=>pick(x.id)} className="tap w-full text-left rounded-xl bg-well p-2.5 mb-2 flex items-center gap-3"><${Thumb} x=${x}/><div className="min-w-0 flex-1"><div className="font-semibold truncate">${x.n}</div><div className="text-xs text-mute truncate">${pv.length?h`<span>Last time</span><span className="num ltr"> ${pv.map(t=>x.mode==='time'?t.sec+'s':(t.w||0)+'×'+t.r).join(' · ')}</span>`:est?'Start around '+est.w+' kg':h`<${Meta} x=${x}/>`}</div></div><span className="text-brand shrink-0"><${Ic} n="swap" s=${18}/></span></button>`})
    :h`<div className="text-sm text-mute rounded-xl bg-well p-3 mb-2">No close match fits your equipment. See all alternatives instead.</div>`}
    <${Btn} v="s" c="w-full mt-1 mb-2" on=${more}>See all alternatives<//><//>`}
// Remove an exercise: just today, or from the plan too.
function RemoveSheet({name,ticked,opts,go,close}){return h`<${Sheet} t="Remove exercise" x=${close}><div className="font-semibold mb-1">${name}</div><p className="text-sm text-mute mb-4">${ticked?'Its ticked sets will be dropped from this workout. ':''}Past workouts stay as logged.</p>
  ${opts.map(([k,t,d])=>h`<button key=${k} onClick=${()=>go(k)} className=${cls('tap w-full text-left rounded-2xl p-3.5 mb-2',k==='day'?'bg-well':'bg-bad/10 border border-bad/25')}><span className="block font-semibold">${t}</span><span className="block text-xs text-mute">${d}</span></button>`)}<//>`}

// ───────── App shell ─────────
// The rest timer is kept on the phone, so it survives the app being closed in the background (iPhone often does that).
const REST_KEY='forge:rest';
const savedRest=()=>{try{const r=JSON.parse(localStorage.getItem(REST_KEY)||'null');return r&&r.end>0?r:null}catch(e){return null}};
// The plan was replaced: a workout in progress goes on as a one-off, so edits to it never land in the new plan.
const offPlan=a=>a?{...a,di:null}:null;
// A workout started on its own date is live, also after midnight. Otherwise it is a past day being logged.
const isLive=a=>dk(a.t)===a.date;
function App({init}){
  const[S,setS]=useState(()=>({...fresh,...(init||{})})),[tab,setTab0]=useState('home'),[rest,setRest]=useState(()=>{const r=savedRest();return init&&init.active&&r&&r.end>Date.now()?r:{end:0,total:0}}),[toast,setToast]=useState(''),[redo,setRedo]=useState(false),[sheet,setSheet]=useState(null),[scope,setScope]=useState('day'),[cat,setCat]=useState({st:'loading',n:0}),[,bump]=useState(0),[tour,setTour]=useState(tourResume);
  WEEK0=S.profile&&S.profile.week===1?1:0;
  // Screens visited, so the phone's back button returns to the previous one.
  const[pv,setPv]=useState(null);const tabs=useRef(['home']);const setTab=t=>{setPv(null);const a=tabs.current;if(a[a.length-1]===t)return;tabs.current=t==='home'?['home']:[...a,t].slice(-12);setTab0(t)};
  // The workout screen can be minimised: Today and every other screen show a bar that brings it back.
  const[wv,setWv]=useState(true),wvY=useRef(0);
  // Focus or list view of the workout, and whether the rest screen is set aside to look at the next set.
  const[wvw,setWvw]=useState(wviewGet),[peek,setPeek]=useState(false);
  // Switching view stays on the exercise you are doing: Focus shows it, List scrolls to it.
  const setView=v=>{LSs(WVIEW,v);setWvw(v);setBigRest(false);window.scrollTo(0,0);const k=S.active?curEx(S.active):0;if(v==='list'&&k>0)setTimeout(()=>{const el=document.getElementById('ex'+k);el&&window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-16)},0)};
  // List keeps the small rest timer; tapping it opens the full rest screen until rest ends or you go back to the list.
  const[bigRest,setBigRest]=useState(false),listY=useRef(0),restFull=wvw==='focus'?!peek:bigRest;
  // Rest is over: buzz and beep, then clear the timer (the focus screen goes back to the next set).
  useEffect(()=>{const end=rest.end;if(!end)return;let t2;const t1=setTimeout(()=>{buzz([200,100,200]);beep();restNotify();t2=setTimeout(()=>setRest(r=>r.end===end?{end:0,total:0}:r),1500)},Math.max(0,end-Date.now()));return()=>{clearTimeout(t1);clearTimeout(t2)}},[rest.end]);
  useBack(()=>setWv(false),tab==='home'&&wv&&!!S.active&&!redo&&!!S.profile);
  useBack(()=>setBigRest(false),bigRest&&rest.end>0&&tab==='home'&&wv&&!!S.active);
  // Leaving the full rest screen in List view: back to the same place in the list.
  useEffect(()=>{if(!rest.end)setBigRest(false)},[rest.end]);
  const wasBig=useRef(false);useEffect(()=>{if(wasBig.current&&!bigRest&&wvw==='list')window.scrollTo(0,listY.current);wasBig.current=bigRest},[bigRest]);
  // Rest popup: when you come back while resting, or rest ended while Forge was in the background or closed.
  const[pop,setPop]=useState(()=>{const r=savedRest();return init&&init.active&&r&&r.end<=Date.now()&&Date.now()-r.end<6e5?r:null});
  useEffect(()=>{if(!S.active)setPop(null)},[!!S.active]);
  const rsNow=!!S.active&&tab==='home'&&wv&&restFull&&rest.end>0;useEffect(()=>{if(rsNow&&pop)setPop(null)},[rsNow,!!pop]);
  useEffect(()=>{try{rest.end?localStorage.setItem(REST_KEY,JSON.stringify(rest)):localStorage.removeItem(REST_KEY)}catch(e){}},[rest]);
  const restNow=useRef(rest);restNow.current=rest;const hidRest=useRef(null);
  useEffect(()=>{const f=()=>{const r=restNow.current;if(document.visibilityState==='hidden'){hidRest.current=r.end>0?r:null;restSchedule(r.end)}else{restCancel();const r0=hidRest.current;hidRest.current=null;if(r0)setPop(r0)}};
    document.addEventListener('visibilitychange',f);return()=>document.removeEventListener('visibilitychange',f)},[]);
  useBack(()=>{const a=tabs.current;tabs.current=a.length>1?a.slice(0,-1):['home'];setTab0(tabs.current[tabs.current.length-1])},tab!=='home'&&!redo&&!!S.profile);
  const tRef=useRef();const note=m=>{setToast(m);clearTimeout(tRef.current);tRef.current=setTimeout(()=>setToast(''),3200)};window.forgeNote=note;
  // Save shortly after each change, and at once when the app is hidden or closed. Unchanged data is never written again,
  // so a window left open in the background cannot replace newer data with its old copy.
  const Snow=useRef(S);Snow.current=S;const savedS=useRef(S),warned=useRef(false);
  const persist=()=>{const s=Snow.current;if(s===savedS.current)return;savedS.current=s;saveState(s).then(ok=>{if(ok!==false){warned.current=false;return}if(savedS.current===s)savedS.current=null;if(!warned.current){warned.current=true;note('Could not save. Free up space on your phone, then export a backup in Settings.')}})};
  useEffect(()=>{const t=setTimeout(persist,250);return()=>clearTimeout(t)},[S]);
  // Back in front: pick up changes saved by another open window, and move on if the day changed while Forge was open.
  useEffect(()=>{const hide=()=>persist(),day=()=>{if(dayRef.current!==today()){dayRef.current=today();bump(x=>x+1)}};
    const show=async()=>{day();if(Snow.current!==savedS.current||!await savedElsewhere())return;try{const s=await loadState();if(Snow.current!==savedS.current)return;((s&&s.custom)||[]).forEach(regCustom);const n={...fresh,...(s||{})};savedS.current=n;setS(n)}catch(e){}};
    const vis=()=>document.visibilityState==='hidden'?hide():show(),id=setInterval(day,30000);
    document.addEventListener('visibilitychange',vis);addEventListener('focus',show);addEventListener('pagehide',hide);
    return()=>{clearInterval(id);document.removeEventListener('visibilitychange',vis);removeEventListener('focus',show);removeEventListener('pagehide',hide)}},[]);
  const retry=async force=>{setCat({st:'loading',n:0});const r=await loadCatalog(force===true);setCat(r.ok?{st:'ok',n:r.n}:{st:'fail',n:0});bump(x=>x+1)};
  useEffect(()=>{retry();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}if(init&&init._migratedFrom){note('Your earlier workout data was restored');setS(s=>{const n={...s};delete n._migratedFrom;return n})}},[]);
  useEffect(()=>{if(!S.profile||!S.plan.length)return;if(!Object.keys(S.sched).length)setS(s=>({...s,sched:mkSched(s.plan.length,s.profile.days,s.profile.wd)}));else if(extendSched(S)!==S.sched)setS(s=>({...s,sched:extendSched(s)}))},[]);
  useEffect(()=>{window.scrollTo(0,0)},[tab]);
  const dayRef=useRef(today());
  const goSc=useRef(new URLSearchParams(location.search).get('go')),scFn=useRef(null);
  useEffect(()=>{const g=goSc.current;if(!g||!scFn.current)return;goSc.current=null;try{history.replaceState(history.state,'',location.pathname)}catch(e){}scFn.current(g)},[!!S.profile,redo]);
  // "Match my phone": follow the phone switching between dark and light mode.
  useEffect(()=>{let m;try{m=matchMedia('(prefers-color-scheme: dark)')}catch(e){return}const f=()=>{if(themeAuto()){applyTheme();bump(x=>x+1)}};
    m.addEventListener?m.addEventListener('change',f):m.addListener&&m.addListener(f);return()=>{m.removeEventListener?m.removeEventListener('change',f):m.removeListener&&m.removeListener(f)}},[]);
  // When a profile change or a new weigh-in moves the daily calorie target, say so.
  const tk=S.profile&&!redo?tgtFor(S).base:0,lastT=useRef(0);
  useEffect(()=>{if(!tk)return;if(!lastT.current){lastT.current=tk;return}if(Math.abs(tk-lastT.current)<10)return;const id=setTimeout(()=>{note('Daily target updated: '+lastT.current+' → '+tk+' kcal');lastT.current=tk},1500);return()=>clearTimeout(id)},[tk]);
  // First visit after sign-up: run the app tour once. The ? button on Today and Settings → App tour replay it.
  useEffect(()=>{if(!S.profile||redo||tour!=null||tourDone())return;const t=setTimeout(()=>setTour(0),600);return()=>clearTimeout(t)},[!!S.profile,redo]);
  // What's new: once per version, only for people who used an earlier one (new sign-ups are marked as seen).
  useEffect(()=>{if(!S.profile||redo||tour!=null||!tourDone()||sheet||S.active)return;const v=seenV();if(v&&vNum(v)>=vNum(APP_V))return;const t=setTimeout(()=>setSheet({k:'news'}),700);return()=>clearTimeout(t)},[!!S.profile,redo,tour,!!sheet,!!S.active]);
  // People who signed up before calorie targets v2 are asked once for height and weight goal.
  useEffect(()=>{if(!S.profile||S.profile.ht||S.profile.tgtAsked||redo||tour!=null||!tourDone()||sheet||S.active)return;const t=setTimeout(()=>setSheet({k:'tgtsetup'}),900);return()=>clearTimeout(t)},[!!S.profile,redo,tour,!!sheet,!!S.active]);
  const openTour=()=>{setSheet(null);setTab('home');setTour(0)};
  useEffect(()=>{if(tour!=null)setToast('')},[tour]);
  // Keep the screen on while a workout is in progress (re-acquired when the app comes back to the front).
  const awake=!!S.active&&S.profile&&S.profile.awake!==false;
  useEffect(()=>{if(!awake||!('wakeLock' in navigator))return;let lock=null,live=true;
    const get=()=>{if(document.visibilityState==='visible')navigator.wakeLock.request('screen').then(l=>{if(live)lock=l;else l.release()}).catch(()=>{})};
    get();document.addEventListener('visibilitychange',get);return()=>{live=false;document.removeEventListener('visibilitychange',get);lock&&lock.release().catch(()=>{})}},[awake]);
  // Stable handles for memoised children: each call runs the handler from the latest render.
  const live=useRef({}),act=useMemo(()=>Object.fromEntries(['upd','upE','done','goEx','mv','link','warmup','remove','sheet'].map(k=>[k,(...a)=>live.current[k](...a)])),[]);
  const setRestT=useMemo(()=>(end,total)=>setRest(r=>end?{end,total:total||r.total}:{end:0,total:0}),[]);
  const lastOf=useMemo(()=>{const c={};return id=>c[id]||(c[id]=lastSets(S.sessions,id))},[S.sessions]);
  const doneIds=useMemo(()=>new Set(S.sessions.flatMap(s=>s.sets.map(t=>t.ex))),[S.sessions]);
  // A change's scope always starts at "Today only", so a past choice never edits the plan by surprise.
  useEffect(()=>{setScope('day')},[sheet&&sheet.k,sheet&&sheet.ei,sheet&&sheet.di]);
  if(!S.profile||redo)return h`<${Onboard} init=${S.profile} cancel=${S.profile?()=>setRedo(false):null} onDone=${(p,ch)=>{if(!S.profile)markSeen();const pg=ch&&ch!=='custom'&&PROGRAMS.find(q=>q.id===ch);const pl=pg?safePlan(progPlan(pg),p):gen(p);const days=pg?pg.days:p.days,wd=pg&&pg.days!==p.wd.length?null:p.wd;
    setS(s=>({...s,profile:(({start,...q})=>({...s.profile,...q,days,wd}))(p),plan:pl,sched:mkSched(pl.length,days,wd,p.start&&p.start>today()?p.start:null),active:offPlan(s.active),programId:pg?pg.id:null,planEdited:false,block:{start:dk(mon(p.start&&p.start>today()?p.start+'T12:00:00':new Date())),len:p.level==='new'||p.level==='beginner'?6:5,auto:true},deloadWk:null}));setRedo(false);setTab('home');note(pg?pg.n+' is ready':'Your personalised plan is ready')}}/>`;
  const bw=S.profile.bw,A=S.active,td=today();
  const begin=(d,di,date,ready)=>{setS(s=>{const bi=blockInfo(s),dl=!!(bi&&bi.deload);return{...s,ready:ready!=null?{...(s.ready||{}),[date||td]:ready}:s.ready,active:{di,name:d.name,t:Date.now(),date:date||td,ready,deload:dl,ex:d.ex.map(e=>mkEx(s,e,ready,dl))}}});setWv(true);wvY.current=0;setSheet(null);setTab('home');window.scrollTo(0,0)};
  const start=(di,date)=>{if(S.active)return note('Finish or discard your current workout first');const d=S.plan[di];if(!d||!d.ex.length)return note('Add exercises to this workout first');if(date&&date!==td)return begin(d,di,date,null);setSheet({k:'ready',go:r=>begin(d,di,td,r)})};
  const quick=w=>{if(S.active)return note('Finish or discard your current workout first');setSheet({k:'ready',go:r=>begin(w,null,td,r)})};
  const setA=f=>setS(s=>({...s,active:f(s.active)})),upd=(ei,si,pa)=>setA(a=>({...a,ex:a.ex.map((e,i)=>i!==ei?e:{...e,sets:e.sets.map((q,j)=>j!==si?q:{...q,...pa})})})),upE=(ei,pa)=>setA(a=>({...a,ex:a.ex.map((e,i)=>i!==ei?e:{...e,...pa})}));
  const goEx=k=>setA(a=>({...a,cur:k}));
  // Reordering in the list keeps your place on the same exercise. In Focus the place stays, so moving an exercise down brings up the next one.
  const mv=(ei,d)=>setA(a=>{const x=[...a.ex],j=ei+d,c=curEx(a);if(j<0||j>=x.length)return a;[x[ei],x[j]]=[x[j],x[ei]];return{...a,ex:x,cur:wvw!=='list'?c:c===ei?j:c===j?ei:c}});
  const link=ei=>setA(a=>{const x=a.ex.map(e=>({...e})),n=x[ei+1];if(!n)return a;if(x[ei].ss&&x[ei].ss===n.ss){n.ss=undefined;if(!(x[ei-1]&&x[ei-1].ss===x[ei].ss))x[ei].ss=undefined}else{const g=x[ei].ss||Date.now();x[ei].ss=g;n.ss=g}return{...a,ex:x}});
  const patchTpl=(di,f)=>setS(s=>({...s,plan:s.plan.map((d,i)=>i!==di?d:{...d,ex:f(d.ex)})}));
  const swapTo=(oid,id)=>ex=>{const i=ex.findIndex(e=>e.id===oid);if(i<0)return ex;return ex.some(e=>e.id===id)?ex.filter((_,j)=>j!==i):ex.map((e,j)=>j!==i?e:{...e,id})};
  // Swap: sets already ticked stay with the original exercise; the alternative takes the sets that are left.
  const swap=(ei,id,sc='day')=>{const o=A.ex[ei],kept=o.sets.filter(q=>q.d),left=o.sets.filter(q=>!q.wu&&!q.d).length,ox=X(o.id);
    let n=mkEx(S,{id,sets:kept.length?Math.max(1,left):(o.sets.filter(q=>!q.wu).length||3),rep:o.rep||defEx(id).rep},A.ready,A.deload);
    if(!lastSets(S.sessions,id).sets.length){const e1o=Math.max(bestMap(S.sessions,bw)[o.id]||0,...o.sets.filter(q=>!q.wu&&+q.w>0&&+q.r>0).map(q=>e1(+q.w,+q.r))),est=estStart(ox,X(id),e1o,n.rep,gymOf(S.profile));
      if(est)n={...n,tg:{w:est.w,r:est.r,why:'First time: estimated from your '+ox.n+'. Start light and adjust.'},sets:n.sets.map(q=>({...q,w:est.w,r:est.r}))}}
    setA(a=>{const x=[...a.ex],c=x[ei],k=curEx(a);if(!c)return a;if(kept.length)x.splice(ei,1,{...c,sets:c.sets.filter(q=>q.d)},n);else x.splice(ei,1,{...n,ss:c.ss});return{...a,ex:x,cur:kept.length&&ei<=k?k+1:k}});
    if(sc!=='day')setS(s=>({...s,planEdited:true,plan:s.plan.map((d,i)=>sc==='all'||i===A.di?{...d,ex:swapTo(o.id,id)(d.ex)}:d)}));
    setSheet(null);note(sc==='day'?'Swapped to '+X(id).n:'Swapped to '+X(id).n+'. Plan updated.')};
  const add=(id,sc='day')=>{setA(a=>({...a,ex:[...a.ex,mkEx(S,defEx(id),a.ready,a.deload)]}));if(sc==='tpl'&&A.di!=null)setS(s=>({...s,planEdited:true,plan:s.plan.map((d,i)=>i!==A.di||d.ex.some(e=>e.id===id)?d:{...d,ex:[...d.ex,defEx(id)]})}));setSheet(null);setTimeout(()=>window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'}),80)};
  // Station busy: move the exercise to the end (it leaves any superset).
  const later=ei=>{setA(a=>{const k=curEx(a),x=[...a.ex],[e]=x.splice(ei,1);x.push({...e,ss:undefined});const c={};x.forEach(q=>{if(q.ss)c[q.ss]=(c[q.ss]||0)+1});return{...a,cur:ei<k?k-1:k,ex:x.map(q=>q.ss&&c[q.ss]<2?{...q,ss:undefined}:q)}});setSheet(null);note('Moved to the end of the workout')};
  const warmup=ei=>{const e=A.ex[ei],x=X(e.id),w=+(e.sets.find(q=>!q.wu)||{}).w;if(x.mode!=='wr'||!(w>0))return note('Enter your first working weight first');upE(ei,{sets:[...warm(w),...e.sets.filter(q=>!q.wu)]});note('Added 3 warm-up sets')};
  const startRest=ms=>{if(ms>0){setPeek(false);setBigRest(false);setRest({end:Date.now()+ms,total:ms});askNotifyOnce()}};
  const done=(ei,si)=>{const e=A.ex[ei],q=e.sets[si],x=X(e.id);
    if(!q.d){audio();if(x.mode==='time'){if(!(+q.sec>0))return note('Enter the time in seconds')}else if(!(+q.r>0)||(x.mode==='wr'&&!(+q.w>0)))return note('Enter weight and reps first');
      if(!q.wu&&x.mode!=='time'){const v=e1(+q.w+x.f*bw,+q.r),prev=bestMap(S.sessions,bw)[e.id]||0,cur=Math.max(0,...e.sets.filter(s=>s.d&&!s.wu).map(s=>e1(+s.w+x.f*bw,+s.r)));if(prev&&v>prev&&v>cur){note('New PR on '+x.n+': est. 1RM '+Math.round(v)+' kg');buzz([80,60,80])}}
      const nx=A.ex[ei+1];if(e.ss&&nx&&nx.ss===e.ss){note('Superset: next is '+X(nx.id).n);setTimeout(()=>{const el=document.getElementById('ex'+(ei+1));el&&el.scrollIntoView({behavior:'smooth',block:'center'})},60)}else if(e.sets[si+1]&&e.sets[si+1].ty==='drop'&&!e.sets[si+1].d){note('Drop set: go straight into it')}else startRest((e.rest==null?defRest(x):e.rest)*1000)}
    setA(a=>q.d?{...a,cur:ei,ex:a.ex.map((o,i)=>i!==ei?o:{...o,sets:o.sets.map((t,j)=>j!==si?t:{...t,d:0})})}:tickSet(a,ei,si))};
  const finish=async()=>{const sets=A.ex.flatMap(e=>e.sets.filter(q=>q.d).map(q=>X(e.id).mode==='time'?{ex:e.id,w:0,r:0,sec:+q.sec,...(q.wu?{wu:1}:{})}:{ex:e.id,w:+q.w||0,r:+q.r,...(q.wu?{wu:1}:{}),...(q.ty?{ty:q.ty}:{}),...(q.rir!==undefined&&q.rir!==''?{rir:+q.rir}:{})}));
    if(!sets.length){if(await ask('No sets are ticked, so nothing will be saved.',{yes:'Discard workout',danger:true,title:'Empty workout'})){setS(s=>({...s,active:null}));setRest({end:0,total:0})}return}
    const date=isLive(A)?new Date(dk(new Date())===A.date?Date.now():A.t).toISOString():new Date(A.date+'T12:00:00').toISOString(),sess={id:Date.now(),date,name:A.name,dur:Math.round((Date.now()-A.t)/60000),sets};
    const prior=S.sessions.filter(s=>s.date<date),sum=summarize(sess,prior,bw);
    sum.prs.forEach(p=>{const t=p.kind==='time'?sets.find(t=>t.ex===p.ex&&!t.wu&&t.sec===p.val):sets.find(t=>t.ex===p.ex&&!t.wu&&t.w===p.w&&t.r===p.r);if(t)t.pr=1});
    setS(s=>({...s,active:null,lastDeload:A.deload?dk(mon(new Date())):s.lastDeload,sessions:[...s.sessions,sess].sort((a,b)=>a.date<b.date?-1:1)}));setRest({end:0,total:0});setSheet({k:'sum',sum})};
  const discard=async()=>{if(await ask('Your logged sets for this session will be lost.',{yes:'Discard',danger:true,title:'Discard workout?'})){setS(s=>({...s,active:null}));setRest({end:0,total:0})}};
  const inPlan=id=>S.plan.filter(d=>d.ex.some(e=>e.id===id)).length,inTpl=id=>A&&A.di!=null&&!!S.plan[A.di]&&S.plan[A.di].ex.some(e=>e.id===id);
  const planSwap=(oid,id,sc,di)=>setS(s=>({...s,planEdited:true,plan:s.plan.map((d,i)=>sc==='all'||i===di?{...d,ex:swapTo(oid,id)(d.ex)}:d)}));
  const planDrop=(id,sc,di)=>setS(s=>({...s,planEdited:true,plan:s.plan.map((d,i)=>sc==='all'||i===di?{...d,ex:d.ex.filter(q=>q.id!==id)}:d)}));
  const dropEx=(e,sc)=>{setA(a=>{const i=a.ex.indexOf(e),k=curEx(a);return{...a,ex:a.ex.filter(q=>q!==e),cur:i>=0&&i<k?k-1:k}});if(sc!=='day')setS(s=>({...s,planEdited:true,plan:s.plan.map((d,i)=>sc==='all'||i===A.di?{...d,ex:d.ex.filter(q=>q.id!==e.id)}:d)}));setSheet(null);if(sc!=='day')note('Removed from your plan')};
  const remove=async e=>{const ei=A.ex.indexOf(e);if(inTpl(e.id)||inPlan(e.id)>0)return setSheet({k:'rm',ei});
    if(e.sets.some(q=>q.d)&&!await ask('Its ticked sets will be dropped from this workout.',{yes:'Remove',danger:true,title:'Remove '+X(e.id).n+'?'}))return;dropEx(e,'day')};
  live.current={upd,upE,done,goEx,mv,link,warmup,remove,sheet:setSheet};

  const minTip=()=>{try{if(localStorage.getItem('forge:minTip'))return;localStorage.setItem('forge:minTip','1')}catch(e){return}note('Your workout keeps running. Tap the bar at the bottom to come back.')};
  const openW=()=>{setPop(null);setSheet(null);if(tab==='home'&&wv)return;setTab('home');setWv(true);const y=wvY.current;setTimeout(()=>window.scrollTo(0,y),60)};
  // The small rest timer opens the full rest screen, from any screen and in both views.
  const openRest=()=>{setPeek(false);if(wvw==='list'){listY.current=tab==='home'&&wv?window.scrollY:wvY.current;setBigRest(true)}openW();setTimeout(()=>window.scrollTo(0,0),70)};
  // Shortcuts on the app icon (manifest "shortcuts") open Forge with ?go=workout|food|weigh.
  scFn.current=g=>{if(g==='workout'){if(A)return openW();const te=S.sched[td];if(te&&S.plan[te.d]&&!S.sessions.some(s=>dk(s.date)===td))return start(te.d);note('No workout planned today. Pick one below.')}
    else if(g==='food'){setTab('body');setSheet({k:'food'})}else if(g==='weigh'){setTab('body');setPv('met')}};
  const minimise=()=>{wvY.current=window.scrollY;setWv(false);window.scrollTo(0,0);minTip()};
  const resting=rest.end>0&&restFull;
  const logger=A&&(wvw==='focus'||resting?h`<${FocusView} A=${A} act=${act} rest=${rest} setRest=${setRestT} resting=${resting} aside=${()=>{setPeek(true);setBigRest(false)}} lastOf=${lastOf} notes=${S.notes} gym=${gymOf(S.profile)} finish=${finish} discard=${discard} minimise=${minimise} view=${wvw} setView=${setView} td=${td}/>`:h`<div className="p-4"><div className="flex items-start justify-between gap-2 mb-1 mt-1"><button aria-label="Minimise workout" title="Minimise workout" className="tap w-11 h-11 -ml-1 shrink-0 rounded-full bg-well text-mute flex items-center justify-center" onClick=${minimise}><${Ic} n="down" s=${20}/></button><div className="flex-1 min-w-0"><div className="text-xs text-brand font-semibold flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></span>${!isLive(A)?'Logging for '+fmtDay(A.date):'In progress'}</div><h1 className="d text-[30px] leading-tight">${A.name}</h1></div><button className="tap text-mute text-sm font-semibold px-3 min-h-[40px] -mr-2 rounded-lg" onClick=${discard}>Discard</button></div>
    <div className="flex justify-end mb-2"><${ViewToggle} v=${wvw} set=${setView}/></div><div className="text-xs text-mute mb-4 num">${A.ex.length} exercises · ${A.ex.reduce((a,e)=>a+e.sets.filter(q=>q.d&&!q.wu).length,0)} of ${A.ex.reduce((a,e)=>a+e.sets.filter(q=>!q.wu).length,0)} working sets done</div>
    ${A.ex.map((e,ei)=>h`<${ExCard} key=${e.id+'-'+ei} e=${e} ei=${ei} pv=${lastOf(e.id)} tip=${S.notes[e.id]} gp=${!!e.ss&&ei>0&&A.ex[ei-1].ss===e.ss} gn=${!!e.ss&&ei<A.ex.length-1&&A.ex[ei+1].ss===e.ss} hasNext=${ei<A.ex.length-1} act=${act}/>`)}
    <${Btn} v="s" c="w-full mt-1" on=${()=>setSheet({k:'add'})}><${Ic} n="plus" s=${18}/>Add exercise<//><${Btn} v="ok" c="w-full mt-2 !py-4 text-lg" on=${finish}>Finish workout<//></div>`);

  const inW=id=>A&&A.ex.some(e=>e.id===id),okEq=x=>ALLOW[S.profile.equip].includes(x.e);
  const sh=sheet,close=()=>setSheet(null);
  const gym=gymOf(S.profile);
  const altList=(o,inX)=>{const tm=o.mode==='time';return EX.filter(x=>x.id!==o.id&&x.m===o.m&&okEq(x)&&!inX(x.id)&&(x.mode==='time')===tm&&(tm||!['stretching','cardio'].includes(x.cat))).sort((a,b)=>hasKit(gym,b)-hasKit(gym,a)||altScore(o,b,doneIds)-altScore(o,a,doneIds))};
  const swapList=()=>altList(X(A.ex[sh.ei].id),inW);
  // Scope choices for a change made during a workout.
  const scopesFor=(id,kind)=>{const o=[['day','Today only']];if(inTpl(id)||(kind==='add'&&A&&A.di!=null))o.push(['tpl','This workout']);if(kind==='swap'&&inPlan(id)>(inTpl(id)?1:0))o.push(['all','All workouts']);return o};
  const addList=()=>EX.filter(x=>!inW(x.id)).sort((a,b)=>(a.src==='fdb')-(b.src==='fdb')||(okEq(b))-(okEq(a)));
  const ctx={S,setS,note,ask,sheet:setSheet};
  const NAVT=[['home','Today','home'],['plan','Plan','cal'],['prog','Progress','chart'],['body','Body','body'],['lib','Library','book']];
  const view=tab==='pf'?h`<${Profile} ...${ctx} rebuild=${()=>setRedo(true)} regoal=${g=>{setS(s=>({...s,profile:{...s.profile,goal:g}}));setRedo(true)}} programs=${()=>{setTab('plan');setPv('pg')}} back=${()=>setTab('home')}/>`:tab==='me'?h`<${Settings} ...${ctx} tour=${openTour} rebuild=${()=>setRedo(true)} programs=${()=>{setTab('plan');setPv('pg')}} back=${()=>setTab('home')} cat=${cat} retry=${retry}/>`:tab==='home'?(wv&&logger||h`<${Home} ...${ctx} start=${start} go=${setTab} tour=${openTour} resume=${openW}/>`):tab==='plan'?h`<${Plan} key=${pv||'p'} v0=${pv} ...${ctx}/>`:tab==='prog'?h`<${Progress} S=${S} go=${setTab} sheet=${setSheet}/>`:tab==='body'?h`<${Body} key=${pv||'b'} v0=${pv} ...${ctx} rebuild=${g=>{setS(s=>({...s,profile:{...s.profile,goal:g}}));setRedo(true)}}/>`:h`<${Library} S=${S} sheet=${setSheet} cat=${cat} retry=${retry}/>`;
  const setRow=sh&&sh.k==='set'&&A&&A.ex[sh.ei]&&A.ex[sh.ei].sets[sh.si];
  const bar=!!A&&!(tab==='home'&&wv)&&tour==null,restScreen=!!A&&tab==='home'&&wv&&resting;
  return h`<div className="max-w-md mx-auto min-h-screen" style=${{paddingBottom:`calc(${bar?212:150}px + env(safe-area-inset-bottom))`}}>${view}
    ${sh&&sh.k==='busy'&&A&&A.ex[sh.ei]&&h`<${BusySheet} S=${S} e=${A.ex[sh.ei]} isLast=${sh.ei===A.ex.length-1} alts=${quickAlts(X(A.ex[sh.ei].id),{inW,okEq,g:gym,done:doneIds})} later=${()=>later(sh.ei)} pick=${id=>swap(sh.ei,id,'day')} more=${()=>setSheet({k:'swap',ei:sh.ei})} close=${close}/>`}
    ${sh&&sh.k==='swap'&&A&&A.ex[sh.ei]&&h`<${Picker} t=${'Swap: '+MU[X(A.ex[sh.ei].id).m]} close=${close} scope=${scope} setScope=${setScope} scopes=${scopesFor(A.ex[sh.ei].id,'swap')} pick=${id=>swap(sh.ei,id,scope)} list=${swapList()}/>`}
    ${sh&&sh.k==='add'&&A&&h`<${Picker} t="Add exercise" close=${close} scope=${scope} setScope=${setScope} scopes=${scopesFor(null,'add')} pick=${id=>add(id,scope)} list=${addList()}/>`}
    ${sh&&sh.k==='rm'&&A&&A.ex[sh.ei]&&(()=>{const e=A.ex[sh.ei],n=inPlan(e.id),t=inTpl(e.id),o=[['day','Only today','Your plan stays the same.']];if(t)o.push(['tpl','From this workout','It will not come back in '+A.name+'.']);if(n>(t?1:0))o.push(['all','From every workout',n===1?'Remove it from the 1 workout in your plan that has it.':'Remove it from all '+n+' workouts in your plan that have it.']);
      return h`<${RemoveSheet} name=${X(e.id).n} ticked=${e.sets.some(q=>q.d)} opts=${o} go=${k=>dropEx(e,k)} close=${close}/>`})()}
    ${sh&&sh.k==='prm'&&S.plan[sh.di]&&S.plan[sh.di].ex[sh.ei]&&(()=>{const id=S.plan[sh.di].ex[sh.ei].id,n=inPlan(id);
      return h`<${RemoveSheet} name=${X(id).n} opts=${[['tpl','From this workout','Only '+S.plan[sh.di].name+' changes.'],['all','From every workout','Remove it from all '+n+' workouts in your plan that have it.']]} go=${k=>{planDrop(id,k,sh.di);close();note('Removed from your plan')}} close=${close}/>`})()}
    ${sh&&sh.k==='pswap'&&S.plan[sh.di]&&S.plan[sh.di].ex[sh.ei]&&(()=>{const d=S.plan[sh.di],o=X(d.ex[sh.ei].id),n=inPlan(o.id);
      return h`<${Picker} t=${'Replace: '+o.n} close=${close} scope=${scope==='day'?'tpl':scope} setScope=${setScope} scopes=${n>1?[['tpl','This workout'],['all','All workouts']]:null} pick=${id=>{planSwap(o.id,id,scope==='all'?'all':'tpl',sh.di);close();note('Replaced with '+X(id).n)}} list=${altList(o,id=>d.ex.some(e=>e.id===id))}/>`})()}
    ${sh&&sh.k==='tadd'&&h`<${Picker} t=${'Add to '+(S.plan[sh.di]||{}).name} close=${close} pick=${id=>{setS(s=>({...s,plan:s.plan.map((d,i)=>i!==sh.di?d:{...d,ex:[...d.ex,defEx(id)]})}));close()}} list=${EX.filter(x=>!(S.plan[sh.di]||{ex:[]}).ex.some(e=>e.id===x.id)).sort((a,b)=>(a.src==='fdb')-(b.src==='fdb')||okEq(b)-okEq(a))}/>`}
    ${setRow&&h`<${SetSheet} q=${setRow} n=${setRow.wu?'warm-up':A.ex[sh.ei].sets.slice(0,sh.si+1).filter(t=>!t.wu).length} timed=${X(A.ex[sh.ei].id).mode==='time'} upd=${pa=>upd(sh.ei,sh.si,pa)} del=${()=>upE(sh.ei,{sets:A.ex[sh.ei].sets.filter((_,j)=>j!==sh.si)})} close=${close}/>`}
    ${sh&&sh.k==='ready'&&h`<${ReadySheet} go=${sh.go} close=${close}/>`}
    ${sh&&sh.k==='quick'&&h`<${QuickSheet} S=${S} close=${close} go=${quick}/>`}
    ${sh&&sh.k==='plates'&&h`<${PlateSheet} w0=${sh.w} g=${gymOf(S.profile)} close=${close}/>`}
    ${sh&&sh.k==='rest'&&A&&A.ex[sh.ei]&&h`<${RestSheet} cur=${A.ex[sh.ei].rest==null?defRest(X(A.ex[sh.ei].id)):A.ex[sh.ei].rest} close=${close} set=${s=>{const id=A.ex[sh.ei].id;upE(sh.ei,{rest:s});if(A.di!=null)patchTpl(A.di,x=>x.map(e=>e.id===id?{...e,rest:s}:e))}}/>`}
    ${sh&&sh.k==='ex'&&h`<${ExSheet} S=${S} setS=${setS} id=${sh.id} close=${close}/>`}
    ${sh&&sh.k==='custom'&&h`<${CustomSheet} setS=${setS} close=${close} note=${note}/>`}
    ${sh&&sh.k==='day'&&h`<${DaySheet} S=${S} setS=${setS} date=${sh.date} start=${start} close=${close} openCardio=${d=>setSheet({k:'cardio',date:d})} edit=${s=>setSheet({k:'sess',s,day:sh.date})}/>`}
    ${sh&&sh.k==='sess'&&h`<${SessSheet} key=${'ss'+sh.s.id} S=${S} setS=${setS} s0=${sh.s} close=${()=>sh.day?setSheet({k:'day',date:sh.day}):close()} note=${note}/>`}
    ${sh&&sh.k==='cardio'&&h`<${CardioSheet} date=${sh.date} setS=${setS} close=${close} note=${note}/>`}
    ${sh&&sh.k==='food'&&h`<${FoodSheet} S=${S} setS=${setS} close=${close} note=${note} ask=${ask} slot0=${sh.slot}/>`}
    ${sh&&sh.k==='news'&&h`<${NewsSheet} all=${sh.all} close=${()=>{markSeen();close()}}/>`}
    ${sh&&sh.k==='avatar'&&h`<${AvatarSheet} S=${S} setS=${setS} close=${close}/>`}
    ${sh&&sh.k==='help'&&h`<${HelpSheet} close=${close} tour=${openTour}/>`}
    ${sh&&sh.k==='tgtsetup'&&h`<${TargetSetup} S=${S} setS=${setS} close=${m=>{setS(s=>({...s,profile:{...s.profile,tgtAsked:true}}));close();if(m)note(m)}}/>`}
    ${sh&&sh.k==='savemeal'&&h`<${SaveMealSheet} items=${sh.items} slot=${sh.slot} setS=${setS} close=${close} note=${note}/>`}
    ${sh&&sh.k==='sum'&&h`<${Summary} sum=${sh.sum} close=${close} note=${note}/>`}
    ${sh&&sh.k==='academy'&&h`<${AcademyList} S=${S} open=${id=>setSheet({k:'lesson',id})} close=${close}/>`}
    ${sh&&sh.k==='lesson'&&h`<${LessonSheet} S=${S} setS=${setS} id=${sh.id} close=${close}/>`}
    ${sh&&sh.k==='sched'&&h`<${SchedSheet} S=${S} setS=${setS} fresh=${sh.fresh} close=${close} note=${note}/>`}
    ${sh&&sh.k==='recap'&&h`<${RecapSheet} S=${S} close=${close} note=${note}/>`}
    ${sh&&sh.k==='week'&&h`<${WeekSheet} S=${S} close=${close}/>`}
    ${sh&&sh.k==='foodprefs'&&h`<${FoodPrefsSheet} S=${S} setS=${setS} close=${close}/>`}
    ${sh&&sh.k==='prog'&&h`<${ProgramSheet} S=${S} pg=${PROGRAMS.find(p=>p.id===sh.id)} close=${close} apply=${async()=>{const pg=PROGRAMS.find(p=>p.id===sh.id);if(!await ask('This replaces your current workouts and upcoming schedule with "'+pg.n+'". Your history is kept.',{yes:'Use program',title:'Switch program?'}))return;const pl=safePlan(progPlan(pg),S.profile);setS(s=>{const wd=s.profile.wd&&s.profile.wd.length===pg.days?s.profile.wd:null;return{...s,active:offPlan(s.active),plan:pl,sched:mkSched(pl.length,pg.days,wd),programId:pg.id,planEdited:false,profile:{...s.profile,days:pg.days,wd}}});setSheet({k:'sched',fresh:1});note(pg.n+' is now your plan')}}/>`}
    <${AskHost}/>
    ${tour!=null&&h`<${Tour} key=${'tour'+tour} start=${tour} close=${()=>setTour(null)}/>`}
    ${toast&&h`<div className="pop fixed left-4 right-4 z-[70] max-w-md mx-auto bg-fg text-ink rounded-2xl px-4 py-3 font-semibold shadow-2xl" style=${{top:'calc(12px + env(safe-area-inset-top))'}} role="status">${toast}</div>`}
    ${bar&&h`<${WorkoutBar} name=${A.name} t=${A.t} live=${isLive(A)} d=${A.ex.reduce((a,e)=>a+e.sets.filter(q=>q.d&&!q.wu).length,0)} tot=${A.ex.reduce((a,e)=>a+e.sets.filter(q=>!q.wu).length,0)} open=${openW}/>`}
    ${rest.end>0&&!restScreen&&h`<${Rest} end=${rest.end} total=${rest.total} set=${setRestT} up=${bar} open=${A?openRest:null}/>`}
    ${pop&&A&&tour==null&&!restScreen&&h`<${RestPop} end=${rest.end||pop.end} total=${rest.end?rest.total:pop.total} live=${rest.end>0} set=${setRestT} open=${openW} close=${()=>setPop(null)} note=${note}/>`}
    <nav className="navpad fixed bottom-0 left-0 right-0 z-40 bg-ink/90 border-t border-line" style=${{backdropFilter:'blur(16px)',WebkitBackdropFilter:'blur(16px)'}}><div className="max-w-md mx-auto grid grid-cols-5">${NAVT.map(t=>{const on=tab===t[0]||(t[0]==='home'&&(tab==='me'||tab==='pf'));return h`<button key=${t[0]} data-tour=${'nav-'+t[0]} aria-current=${on?'page':undefined} onClick=${()=>setTab(t[0])} className=${cls('tap pt-2 pb-1.5 text-[11px] font-semibold flex flex-col items-center gap-0.5 relative',on?'text-brand':'text-dim')}><${Ic} n=${t[2]} s=${23} w=${on?2.3:1.8}/>${t[1]}${t[0]==='home'&&A&&h`<span className="absolute top-1.5 right-[30%] w-2 h-2 rounded-full bg-ok"></span>`}</button>`})}</div></nav></div>`;
}

// ───────── When something breaks ─────────
// A readable screen instead of a blank one. Nothing is written to storage from here, so the saved data stays as it was.
function Trouble({t,d,backup}){const[busy,setBusy]=useState(false),[msg,setMsg]=useState('');
  const exp=async()=>{setBusy(true);try{const s=await DB.get('kv','state');if(!s)throw new Error('empty');downloadJSON(await buildBackup(s));setMsg('Backup exported')}catch(e){setMsg('Export failed')}setBusy(false)};
  return h`<div className="max-w-md mx-auto min-h-[80vh] p-6 flex flex-col items-center justify-center text-center gap-3" role="alert"><${Logo} s=${56}/><h1 className="d text-[32px] leading-tight">${t}</h1><p className="text-mute mb-2">${d}</p>
    <${Btn} c="w-full" on=${()=>location.reload()}>Try again<//>${backup&&h`<${Btn} v="s" c="w-full" dis=${busy} on=${exp}>${busy?'Working…':'Export backup (JSON)'}<//>`}${msg&&h`<p className="text-sm text-mute" role="status">${msg}</p>`}</div>`}
class Guard extends React.Component{constructor(p){super(p);this.state={err:null}}
  static getDerivedStateFromError(err){return{err}}
  componentDidCatch(e){console.error(e)}
  render(){return this.state.err?h`<${Trouble} t="Something went wrong" d="Your saved workouts are still on this phone. Try again, and export a backup if it keeps happening." backup/>`:this.props.children}}

// ───────── Boot: open IndexedDB, migrate v1/v2 LocalStorage once, register custom exercises ─────────
window.forgeStarted=true;
(async()=>{let s=null,bad=false;
  try{s=await loadState()}catch(e){console.warn(e);await new Promise(r=>setTimeout(r,600));try{s=await loadState()}catch(e2){bad=true}}
  if(window.forgeErr)return; // index.html shows what to do
  if(localStorage.getItem('overload:wiped')){localStorage.removeItem('overload:wiped');s=null;bad=false}
  ((s&&s.custom)||[]).forEach(regCustom);
  const root=document.getElementById('root');startTranslator(document.body);if(!bad)initBack();
  ReactDOM.createRoot(root).render(bad?h`<${Trouble} t="Could not open your data" d="Your workouts are still on this phone, but the browser could not read them just now. Close Forge completely and open it again."/>`:h`<${Guard}><${App} init=${s}/><//>`)})();
// When an update takes over right after opening, reload once so the new version shows immediately.
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller,t0=Date.now();let done=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done&&Date.now()-t0<10000){done=true;location.reload()}});
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{}))}
