const{useState,useEffect}=React;const h=htm.bind(React.createElement);
const cls=(...a)=>a.filter(Boolean).join(' '),fd=d=>new Date(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});
const beep=()=>{try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();o.stop(c.currentTime+.25)}catch{}};
const Card=({c='',children})=>h`<div className=${'rounded-2xl bg-slate-900 border border-slate-800 p-4 '+c}>${children}</div>`;
const Btn=({on,v='p',c='',children})=>h`<button onClick=${on} className=${cls('rounded-xl px-4 py-3 font-semibold active:scale-95 transition',v==='p'?'bg-amber-400 text-slate-950':'bg-slate-800',c)}>${children}</button>`;
const inp='w-full bg-slate-800 rounded-xl px-3 py-2.5 text-center text-lg';
const Q=[['goal','What are you training for?',[['strength','Get stronger','Heavy sets of 3–6'],['muscle','Build muscle','Sets of 8–12'],['fat','Get lean and fit','Sets of 12–15']]],
['level','How experienced are you?',[['beginner','Beginner','Under 1 year of lifting'],['intermediate','Intermediate','1–3 years'],['advanced','Advanced','3+ years']]],
['equip','What equipment do you have?',[['g','Full gym','Barbells, machines, cables'],['d','Dumbbells','Dumbbells and bodyweight'],['b','Bodyweight only','No equipment']]],
['days','How many days a week?',[[2,'2 days','Full body'],[3,'3 days','Full body'],[4,'4 days','Upper / lower'],[5,'5 days','Push / pull / legs + upper / lower'],[6,'6 days','Push / pull / legs twice']]]];

function Onboard({init,onDone}){
  const[st,setSt]=useState(0);const[p,setP]=useState(init||{goal:'muscle',level:'beginner',equip:'g',days:3,bw:75});const q=Q[st];
  return h`<div className="p-5 pt-10 max-w-md mx-auto min-h-screen flex flex-col">
    <div className="d text-5xl text-amber-400 font-bold">FORGE</div>
    <div className="text-slate-400 mb-6">Step ${st+1} of 5</div>
    ${q?h`<h1 className="d text-3xl font-bold mb-4">${q[1]}</h1>${q[2].map(([v,l,d])=>h`<button key=${v} onClick=${()=>setP({...p,[q[0]]:v})} className=${cls('w-full text-left rounded-xl border p-4 mb-2',p[q[0]]===v?'border-amber-400 bg-amber-400/10':'border-slate-800 bg-slate-900')}><div className="font-semibold">${l}</div><div className="text-sm text-slate-400">${d}</div></button>`)}`
    :h`<h1 className="d text-3xl font-bold mb-2">Your bodyweight</h1><p className="text-slate-400 mb-4">Used to score your strength relative to your size (kg).</p><input type="number" inputMode="decimal" className=${inp} value=${p.bw} onChange=${e=>setP({...p,bw:e.target.value})}/>`}
    <div className="mt-auto pt-6 flex gap-2">${st>0&&h`<${Btn} v="s" on=${()=>setSt(st-1)}>Back<//>`}<${Btn} c="flex-1" on=${()=>st<4?setSt(st+1):+p.bw>20&&onDone({...p,bw:+p.bw})}>${st<4?'Next':'Build my plan'}<//></div></div>`;
}
function Rest({end,set}){
  const[n,setN]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>setN(Date.now()),250);return()=>clearInterval(i)},[]);
  const left=Math.ceil((end-n)/1000),over=left<=0;
  useEffect(()=>{if(over){navigator.vibrate&&navigator.vibrate([200,100,200]);beep();const t=setTimeout(()=>set(0),1500);return()=>clearTimeout(t)}},[over]);
  return h`<div className="fixed left-0 right-0 bottom-16 z-30 px-3"><div className="max-w-md mx-auto bg-amber-400 text-slate-950 rounded-2xl p-3 flex items-center gap-3 shadow-xl">
    <div className="d text-4xl font-bold w-24">${over?'Go!':Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}</div><div className="flex-1 text-sm font-semibold">Rest</div>
    <button className="px-3 py-2 rounded-lg bg-slate-950/15 font-bold" onClick=${()=>set(end-15000)}>−15</button>
    <button className="px-3 py-2 rounded-lg bg-slate-950/15 font-bold" onClick=${()=>set(end+15000)}>+15</button>
    <button className="px-3 py-2 rounded-lg bg-slate-950 text-amber-400 font-bold" onClick=${()=>set(0)}>Skip</button></div></div>`;
}
function Radar({sc}){
  const ks=Object.keys(MU),pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/ks.length;return[110+Math.cos(a)*85*v/100,110+Math.sin(a)*85*v/100].join(',')};
  return h`<svg viewBox="0 0 220 220" className="w-full max-w-xs mx-auto">${[25,50,75,100].map(v=>h`<polygon key=${v} points=${ks.map((_,i)=>pt(i,v)).join(' ')} fill="none" stroke="#334155"/>`)}
  <polygon points=${ks.map((k,i)=>pt(i,sc[k]||0)).join(' ')} fill="rgba(251,191,36,.3)" stroke="#fbbf24" strokeWidth="2"/>
  ${ks.map((k,i)=>{const[x,y]=pt(i,118).split(',');return h`<text key=${k} x=${x} y=${y} textAnchor="middle" dominantBaseline="middle" fontSize="8" fill="#94a3b8">${MU[k]}</text>`})}</svg>`;
}
const Bal=({t,a,b,na,nb})=>{const r=balance(a,b,na,nb);return h`<${Card} c="mb-3"><div className="flex justify-between text-sm mb-2"><b>${t}</b><span className="text-slate-400">${na} ${Math.round(r.share)}% · ${nb} ${Math.round(100-r.share)}%</span></div>
  <div className="h-3 rounded-full bg-sky-400 overflow-hidden"><div className="h-full bg-amber-400" style=${{width:r.share+'%'}}></div></div><div className="text-sm text-slate-400 mt-2">${r.msg}</div><//>`};

const eqn=e=>e==='g'?'Gym':e==='d'?'Dumbbell':'Bodyweight';
const Sheet=({t,x,children})=>h`<div className="fixed inset-0 z-50 bg-black/70 flex items-end" onClick=${x}><div className="w-full max-w-md mx-auto bg-slate-900 rounded-t-3xl p-4 max-h-[85vh] overflow-y-auto" onClick=${e=>e.stopPropagation()}><div className="flex justify-between items-center mb-3"><div className="d text-2xl font-bold">${t}</div><button className="text-slate-400 text-xl px-2" onClick=${x}>✕</button></div>${children}</div></div>`;
const Seg=({v,set,o})=>h`<div className="flex bg-slate-900 rounded-xl p-1 mb-4 gap-1">${o.map(([k,l])=>h`<button key=${k} onClick=${()=>set(k)} className=${cls('flex-1 py-2 rounded-lg text-sm font-semibold',v===k?'bg-amber-400 text-slate-950':'text-slate-400')}>${l}</button>`)}</div>`;
const Ring=({v,max,l,u,col})=>{const r=26,c=2*Math.PI*r,p=Math.min(1,v/(max||1));return h`<div className="text-center"><svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto"><circle cx="32" cy="32" r=${r} fill="none" stroke="#1e293b" strokeWidth="7"/><circle cx="32" cy="32" r=${r} fill="none" stroke=${col} strokeWidth="7" strokeLinecap="round" strokeDasharray=${c} strokeDashoffset=${c*(1-p)} transform="rotate(-90 32 32)"/><text x="32" y="35" textAnchor="middle" fontSize="12" fill="#e2e8f0">${Math.round(v)}</text></svg><div className="text-xs text-slate-300">${l}</div><div className="text-xs text-slate-500">of ${max}${u}</div></div>`};
const Rings=({e,t})=>h`<div className="grid grid-cols-4 gap-1"><${Ring} v=${e.kcal} max=${t.kcal} l="Calories" u="" col="#fbbf24"/><${Ring} v=${e.p} max=${t.p} l="Protein" u="g" col="#38bdf8"/><${Ring} v=${e.c} max=${t.c} l="Carbs" u="g" col="#34d399"/><${Ring} v=${e.f} max=${t.f} l="Fat" u="g" col="#f472b6"/></div>`;
const Line=({s,hgt=90})=>{const a=s.flatMap(q=>q.p);if(a.length<2)return h`<div className="text-xs text-slate-500 py-2">Log at least two entries to see a trend.</div>`;
  const xs=a.map(q=>q[0]),ys=a.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),X=x=>4+(x1===x0?100:(x-x0)/(x1-x0)*292),Y=y=>hgt-6-(y1===y0?.5:(y-y0)/(y1-y0))*(hgt-14);
  return h`<svg viewBox=${'0 0 300 '+hgt} className="w-full"><text x="4" y="8" fontSize="8" fill="#64748b">${Math.round(y1*10)/10}</text><text x="4" y=${hgt-1} fontSize="8" fill="#64748b">${Math.round(y0*10)/10}</text>${s.map((q,i)=>h`<polyline key=${i} fill="none" stroke=${q.c} strokeWidth="2" points=${q.p.map(t=>X(t[0])+','+Y(t[1])).join(' ')}/>`)}</svg>`};
const sm='bg-slate-800 rounded-xl px-3 py-2.5 w-full';
