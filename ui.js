// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
const{useState,useEffect,useRef,useMemo}=React;const h=htm.bind(React.createElement);
const cls=(...a)=>a.filter(Boolean).join(' ');
const fd=d=>new Date(d).toLocaleDateString(LOCALE(),{month:'short',day:'numeric'});
const fmtDay=k=>new Date(k+'T12:00:00').toLocaleDateString(LOCALE(),{weekday:'long',month:'short',day:'numeric'});
const kg=v=>Math.round(v).toLocaleString(LOCALE());
// One shared AudioContext. Browsers start it suspended unless it is created or resumed inside a tap,
// so audio() is also called from the "complete set" tap to unlock the rest-timer beep.
let _ac=null;const audio=()=>{try{_ac=_ac||new(window.AudioContext||window.webkitAudioContext)();if(_ac.state==='suspended')_ac.resume()}catch(e){}return _ac};
const beep=()=>{const c=audio();if(!c)return;try{const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.15;o.start();o.stop(c.currentTime+.25)}catch(e){}};
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

// ───────── Themes ─────────
// CSS variables in index.html drive Tailwind colours; TH holds the same values for SVG and canvas drawing.
const THEMES={
 ember:{n:'Ember',brand:'#FF6B35',rgb:'255,107,53',ink:'#0C0D10',card:'#16171C',well:'#1F2128',fg:'#F2F2F4',mute:'#9EA2AD',dim:'#858A96',base:'#262932',track:'#2A2D36',grid:'rgba(255,255,255,.07)',dark:1},
 ocean:{n:'Ocean',brand:'#3B82F6',rgb:'59,130,246',ink:'#0B0F17',card:'#131A26',well:'#1B2433',fg:'#E8EDF5',mute:'#8A96A8',dim:'#808DA1',base:'#1E2838',track:'#283244',grid:'rgba(255,255,255,.08)',dark:1},
 lime:{n:'Volt',brand:'#B8F23A',rgb:'184,242,58',ink:'#0B0C0A',card:'#151713',well:'#1D201B',fg:'#F0F3EB',mute:'#9BA294',dim:'#848C7D',base:'#252922',track:'#2B3027',grid:'rgba(255,255,255,.07)',dark:1},
 violet:{n:'Violet',brand:'#A78BFA',rgb:'167,139,250',ink:'#0E0B14',card:'#17131F',well:'#201B2B',fg:'#F0EDF7',mute:'#A098B4',dim:'#8A829E',base:'#2A2436',track:'#302A3D',grid:'rgba(255,255,255,.07)',dark:1},
 rose:{n:'Rose',brand:'#FF4F9A',rgb:'255,79,154',ink:'#100B0E',card:'#1C141A',well:'#261C23',fg:'#F7EEF3',mute:'#AE9BA7',dim:'#94838E',base:'#2E2229',track:'#352832',grid:'rgba(255,255,255,.07)',dark:1},
 blush:{n:'Blush',brand:'#E63E8C',rgb:'230,62,140',ink:'#FFF5F8',card:'#FFFFFF',well:'#FBE7EE',fg:'#1F1218',mute:'#6E5562',dim:'#7D6571',base:'#F2D5E0',track:'#F6DEE7',grid:'rgba(0,0,0,.08)',dark:0},
 light:{n:'Light',brand:'#F05A24',rgb:'240,90,36',ink:'#F6F5F2',card:'#FFFFFF',well:'#ECEAE5',fg:'#17181C',mute:'#585D6A',dim:'#686D7A',base:'#DAD7D0',track:'#E2DFD8',grid:'rgba(0,0,0,.08)',dark:0}};
let TH=THEMES.ember;
// A theme is picked by hand, or follows the phone's dark mode with one dark and one light theme ("Match my phone").
const LSg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},LSs=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const sysDark=()=>{try{return matchMedia('(prefers-color-scheme: dark)').matches}catch(e){return true}};
const themeAuto=()=>LSg('forge:themeAuto')==='1';
const themePair=()=>{const d=LSg('forge:themeDark'),l=LSg('forge:themeLight');return{d:THEMES[d]&&THEMES[d].dark?d:'ember',l:THEMES[l]&&!THEMES[l].dark?l:'light'}};
const themeHand=()=>THEMES[LSg('forge:theme')]?LSg('forge:theme'):'ember';
const themeNow=()=>{if(!themeAuto())return themeHand();const p=themePair();return sysDark()?p.d:p.l};
function paintTheme(k){TH=THEMES[k]||THEMES.ember;document.documentElement.dataset.theme=THEMES[k]?k:'ember';const m=document.querySelector('meta[name=theme-color]');m&&m.setAttribute('content',TH.ink)}
const applyTheme=()=>paintTheme(themeNow());
function setTheme(k){if(!THEMES[k])k='ember';LSs('forge:theme',k);applyTheme()}
// With "Match my phone" on, picking a theme sets the dark or the light slot.
function setThemeSlot(k){LSs(THEMES[k].dark?'forge:themeDark':'forge:themeLight',k);applyTheme()}
function setThemeAuto(on){LSs('forge:themeAuto',on?'1':'0');if(on){const h=themeHand();LSs(THEMES[h].dark?'forge:themeDark':'forge:themeLight',h)}applyTheme()}
applyTheme();

// ───────── Icons (original line icons, 24px grid) ─────────
const P={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',body:'M12 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM5 10l7 1 7-1M12 11v4l-3 6M12 15l3 6',book:'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',swap:'M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7',up:'M12 19V5M6 11l6-6 6 6',down:'M12 5v14M6 13l6 6 6-6',play:'M7 4l13 8-13 8z',pause:'M7 4h3v16H7zM14 4h3v16h-3z',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',share:'M12 3v12M7 8l5-5 5 5M5 13v7h14v-7',camera:'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',check:'M5 12l5 5 9-10',trophy:'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4v4h-4z',flame:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 0-5 0-8z',gear:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19 12l2-1-1-3-2 .2-1.3-1.3L17 5l-3-1-1 2h-2L10 4 7 5l.3 2L6 8.3 4 8 3 11l2 1v0l-2 1 1 3 2-.2 1.3 1.3L7 19l3 1 1-2h2l1 2 3-1-.3-2 1.3-1.3 2 .3 1-3z',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',dots:'M5 12h.01M12 12h.01M19 12h.01',video:'M3 6h12v12H3zM15 10l6-3v10l-6-3',cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',info:'M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',bolt:'M13 2L4 14h7l-1 8 9-12h-7z'};
const Ic=({n,s=20,c='',w=2})=>h`<svg viewBox="0 0 24 24" width=${s} height=${s} className=${(n==='prev'||n==='next'?'flip ':'')+c} fill="none" stroke="currentColor" strokeWidth=${w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d=${P[n]}/></svg>`;

// Brand mark: a bumper plate with a rising arrow breaking out of it (progressive overload).
const Logo=({s=32})=>h`<svg viewBox="0 0 100 100" width=${s} height=${s} aria-hidden="true" className="shrink-0" dangerouslySetInnerHTML=${{__html:'<rect width="100" height="100" rx="24" fill="#17110E"/><defs><linearGradient id="lgE" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#E8432A"/><stop offset=".5" stop-color="#FF6B35"/><stop offset="1" stop-color="#FFB547"/></linearGradient><radialGradient id="lgG" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#2A140C"/><stop offset="1" stop-color="#0C0D10"/></radialGradient></defs><g transform="translate(50 50) scale(1) translate(-50 -50)"><circle cx="45" cy="55" r="28" fill="none" stroke="url(#lgE)" stroke-width="12.5" stroke-dasharray="150 26" stroke-dashoffset="-35" transform="rotate(-90 45 55)"/><circle cx="45" cy="55" r="8.5" fill="url(#lgE)"/><path d="M51 49 L79 21" stroke="#0C0D10" stroke-width="15" stroke-linecap="round"/><path d="M51 49 L76 24" stroke="#FFF4EC" stroke-width="8.5" stroke-linecap="round"/><path d="M62 18 L84 16 L82 38 Z" fill="#FFF4EC" stroke="#FFF4EC" stroke-width="3" stroke-linejoin="round"/></g>'}}></svg>`;

// ───────── Primitives ─────────
const Card=({c='',children,on})=>h`<div onClick=${on} className=${'rounded-2xl bg-card hair p-4 '+c}>${children}</div>`;
const BV={p:'bg-pri text-onb btn-glow',s:'bg-well text-fg',g:'bg-transparent text-mute',ok:'bg-ok text-onb',d:'bg-bad/15 text-bad'};
const Btn=({on,v='p',c='',children,dis})=>h`<button disabled=${dis} onClick=${on} className=${cls('tap rounded-xl px-4 py-3 font-semibold disabled:opacity-40 inline-flex items-center justify-center gap-2',BV[v],c)}>${children}</button>`;
const Seg=({v,set,o,c=''})=>h`<div className=${'flex bg-card hair rounded-xl p-1 mb-4 gap-1 '+c} role="tablist">${o.map(([k,l])=>h`<button key=${k} role="tab" aria-selected=${v===k} onClick=${()=>set(k)} className=${cls('tap flex-1 py-2 rounded-lg text-sm font-semibold whitespace-nowrap px-1',v===k?'bg-well text-fg shadow':'text-mute')}>${l}</button>`)}</div>`;
const Chip=({on,act,children})=>h`<button onClick=${on} className=${cls('tap px-3 py-1.5 rounded-full text-sm whitespace-nowrap border',act?'bg-brand/15 border-brand text-brand font-semibold':'bg-card border-line text-mute')}>${children}</button>`;
const H1=({children,r})=>h`<div className="flex items-center justify-between mb-4 mt-1"><h1 className="d text-[44px] leading-none">${children}</h1>${r}</div>`;
const H2=({children,r})=>h`<div className="flex items-baseline justify-between mb-3"><h2 className="d text-[28px] leading-none">${children}</h2>${r}</div>`;
const Lbl=({children})=>h`<div className="text-sm font-semibold text-mute mb-2">${children}</div>`;
const inp='w-full bg-well rounded-xl px-3 py-2.5 text-center text-lg num';
const sm='bg-well rounded-xl px-3 py-2.5 w-full';
const Badge=({s})=>{if(s==null)return h`<span className="text-xs text-dim">Not scored</span>`;const t=tierOf(s);return h`<span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style=${{background:t[2]+'26',color:t[2]}}>${t[1]}</span>`};

// Number input that can be cleared while typing: it commits only values in [min,max] and restores the saved value on blur.
function NumField({value,commit,min=0,max=1e4,...rest}){const[d,setD]=useState(value==null?'':String(value));
  useEffect(()=>{if(+d!==+value)setD(value==null?'':String(value))},[value]);
  return h`<input type="number" ...${rest} value=${d} onChange=${e=>{const v=e.target.value;setD(v);if(v!==''&&+v>=min&&+v<=max)commit(+v)}} onBlur=${()=>setD(value==null?'':String(value))}/>`}

// ───────── Phone back button ─────────
// The app keeps one extra history entry on top of its own. A back press removes it; we then close the top sheet,
// go back a screen, or ask before leaving, and put the entry back. Screens and sheets register with useBack.
const _back=[];let _leaving=false;
function useBack(fn,on=true){const r=useRef(fn);r.current=fn;useEffect(()=>{if(!on)return;const e={f:()=>r.current()};_back.push(e);if(history.state&&history.state.forge==='base'&&!_leaving)history.pushState({forge:'top'},'');return()=>{const i=_back.indexOf(e);if(i>=0)_back.splice(i,1)}},[on])}
function initBack(){try{history.replaceState({forge:'base'},'');history.pushState({forge:'top'},'')}catch(e){return}
  addEventListener('popstate',async()=>{if(_leaving)return;const top=_back[_back.length-1];
    if(top){history.pushState({forge:'top'},'');top.f();return}
    // Nothing left to close: ask. A second back press while asking leaves the app (there is no entry left to stop it).
    _leaving=true;const go=await ask(T('Your workout and data stay saved on this phone.'),{title:T('Exit Forge?'),yes:T('Exit')});_leaving=false;
    // Installed apps cannot always close themselves; then the next back press closes it.
    if(go){try{window.close()}catch(e){}history.back();setTimeout(()=>{if(!document.hidden&&window.forgeNote)forgeNote(T('Press back again to close Forge'))},400)}else history.pushState({forge:'top'},'')})}

// ───────── Bottom sheet with slide-up + blur, animated close ─────────
// Counts open sheets so stacked sheets (e.g. a confirm over a program preview) release the scroll lock correctly.
let _open=0;
function Sheet({t,x,children,tall}){const[out,setOut]=useState(false);
  const close=()=>{setOut(true);setTimeout(x,200)};useBack(close);
  useEffect(()=>{_open++;document.body.style.overflow='hidden';const k=e=>e.key==='Escape'&&close();addEventListener('keydown',k);return()=>{_open=Math.max(0,_open-1);if(!_open)document.body.style.overflow='';removeEventListener('keydown',k)}},[]);
  return h`<div className=${cls('scrim fixed inset-0 z-50 flex items-end',out&&'out')} onClick=${close} role="dialog" aria-modal="true" aria-label=${typeof t==='string'?t:'Sheet'}>
    <div className=${cls('sheet w-full max-w-md mx-auto bg-card rounded-t-[28px] border-t border-line px-4 pt-2 overflow-y-auto',tall?'h-[92vh]':'max-h-[88vh]')} onClick=${e=>e.stopPropagation()}>
      <div className="w-10 h-1.5 rounded-full bg-white/15 mx-auto mb-3"></div>
      <div className="flex justify-between items-start gap-3 mb-3"><div className="d text-[30px] leading-[1.05]">${t}</div><button aria-label="Close" className="tap w-11 h-11 -mr-1 shrink-0 rounded-full bg-well text-mute flex items-center justify-center" onClick=${close}><${Ic} n="x" s=${18}/></button></div>
      ${children}</div></div>`}

// Promise-based confirm sheet: await ask('Delete?',{yes:'Delete',danger:true})
let _ask=null;const ask=(msg,o={})=>new Promise(r=>_ask?_ask({msg,...o,r}):r(window.confirm(msg)));
function AskHost(){const[q,setQ]=useState(null);useEffect(()=>{_ask=setQ;return()=>{_ask=null}},[]);if(!q)return null;
  const done=v=>{q.r(v);setQ(null)};
  return h`<${Sheet} t=${q.title||'Are you sure?'} x=${()=>done(false)}><p className="text-mute mb-5">${q.msg}</p><div className="grid grid-cols-2 gap-2 mb-1"><${Btn} v="s" on=${()=>done(false)}>Cancel<//><${Btn} v=${q.danger?'d':'p'} on=${()=>done(true)}>${q.yes||'Confirm'}<//></div><//>`}

// ───────── Charts ─────────
const Ring=({v,max,l,u,col})=>{const r=26,c=2*Math.PI*r,p=Math.min(1,v/(max||1));return h`<div className="text-center"><svg viewBox="0 0 64 64" className="w-16 h-16 mx-auto"><circle cx="32" cy="32" r=${r} fill="none" stroke=${TH.well} strokeWidth="7"/><circle cx="32" cy="32" r=${r} fill="none" stroke=${col} strokeWidth="7" strokeLinecap="round" strokeDasharray=${c} strokeDashoffset=${c*(1-p)} transform="rotate(-90 32 32)" style=${{transition:'stroke-dashoffset .6s ease'}}/><text x="32" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill=${TH.fg}>${Math.round(v)}</text></svg><div className="text-xs text-fg mt-1">${l}</div><div className="text-[11px] text-dim num">of ${max}${u}</div></div>`};
const Rings=({e,t})=>h`<div className="grid grid-cols-4 gap-1"><${Ring} v=${e.kcal} max=${t.kcal} l="Calories" u="" col=${TH.brand}/><${Ring} v=${e.p} max=${t.p} l="Protein" u="g" col="#10B981"/><${Ring} v=${e.c} max=${t.c} l="Carbs" u="g" col="#F59E0B"/><${Ring} v=${e.f} max=${t.f} l="Fat" u="g" col="#A78BFA"/></div>`;
const Line=({s,hgt=96,fmt=v=>Math.round(v*10)/10,bare})=>{const a=s.flatMap(q=>q.p);if(a.length<2)return h`<div className="text-xs text-dim py-3">Log at least two entries to see a trend.</div>`;
  const xs=a.map(q=>q[0]),ys=a.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),X_=x=>6+(x1===x0?140:(x-x0)/(x1-x0)*288),Y=y=>hgt-8-(y1===y0?.5:(y-y0)/(y1-y0))*(hgt-20);
  return h`<svg viewBox=${'0 0 300 '+hgt} className="w-full">${!bare&&h`<g><line x1="0" x2="300" y1=${Y(y1)} y2=${Y(y1)} stroke=${TH.grid}/><line x1="0" x2="300" y1=${Y(y0)} y2=${Y(y0)} stroke=${TH.grid}/><text x="298" y=${Y(y1)-3} textAnchor="end" fontSize="9" fill=${TH.dim}>${fmt(y1)}</text><text x="298" y=${Y(y0)-3} textAnchor="end" fontSize="9" fill=${TH.dim}>${fmt(y0)}</text></g>`}
  ${s.map((q,i)=>h`<g key=${i}><polyline fill="none" stroke=${q.c} strokeWidth="2.2" strokeLinejoin="round" points=${q.p.map(t=>X_(t[0])+','+Y(t[1])).join(' ')}/>${q.dots!==false&&q.p.length<40&&q.p.map((t,j)=>h`<circle key=${j} cx=${X_(t[0])} cy=${Y(t[1])} r="2.6" fill=${q.c}/>`)}</g>`)}</svg>`};
function Radar({sc}){const ks=Object.keys(MU),pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/ks.length;return[110+Math.cos(a)*82*v/100,110+Math.sin(a)*82*v/100].join(',')};
  return h`<svg viewBox="-18 0 256 220" className="w-full max-w-[320px] mx-auto">${[25,50,75,100].map(v=>h`<polygon key=${v} points=${ks.map((_,i)=>pt(i,v)).join(' ')} fill="none" stroke=${TH.grid}/>`)}
  <polygon points=${ks.map((k,i)=>pt(i,sc[k]||0)).join(' ')} fill=${'rgba('+TH.rgb+',.25)'} stroke=${TH.brand} strokeWidth="2" strokeLinejoin="round"/>
  ${ks.map((k,i)=>{const[x,y]=pt(i,119).split(',');return h`<text key=${k} x=${x} y=${y} textAnchor="middle" dominantBaseline="middle" fontSize="8.5" fill=${TH.mute}>${MU[k]}</text>`})}</svg>`}
const Bal=({t,a,b,na,nb})=>{const r=balance(a,b,na,nb);return h`<${Card} c="mb-3"><div className="flex justify-between text-sm mb-2"><b>${t}</b><span className="text-mute num">${na} ${Math.round(r.share)}% · ${nb} ${Math.round(100-r.share)}%</span></div>
  <div className="h-2.5 rounded-full bg-[#2DD4BF] overflow-hidden"><div className="h-full bg-brand" style=${{width:r.share+'%',transition:'width .6s'}}></div></div><div className="text-sm text-mute mt-2">${r.msg}</div><//>`};

// ───────── Anatomical muscle map (front & back) ─────────
const BASE=TH.base,PRI='#FB7185',SEC='#2DD4BF';
// Primary muscle marker + equipment, replacing "A · B · C" meta strings.
const Meta=({x,type})=>h`<span className="inline-flex items-center gap-1.5 min-w-0 max-w-full"><span className="w-1.5 h-1.5 rounded-full shrink-0" style=${{background:PRI}}></span><span className="text-fg/85 shrink-0">${MU[x.m]}</span><span className="text-dim truncate ml-1">${x.src==='fdb'&&x.eqName?x.eqName[0].toUpperCase()+x.eqName.slice(1):EQN[x.e]}${type?(x.t==='c'?', compound':', isolation'):''}${x.mode==='time'?', timed':x.mode==='bw'&&x.e!=='b'?', bodyweight':''}</span></span>`;
// Strength Score as a bumper plate: rim = tier colour, tier name stamped on the rubber, score on the hub.
function Plate({s}){const t=s==null?null:tierOf(s),c=t?t[2]:TH.track,ink=t?TH.ink:TH.dim;
  return h`<svg viewBox="0 0 220 220" className="plate w-60 h-60 mx-auto block" role="img" aria-label=${s==null?'Strength score not available yet':'Strength score '+Math.round(s)+', '+t[1]}>
    <defs><path id="arcT" d="M 34 110 A 76 76 0 0 1 186 110"/><path id="arcB" d="M 21 110 A 89 89 0 0 0 199 110"/></defs>
    <circle cx="110" cy="110" r="107" fill=${c}/><circle cx="110" cy="110" r="105" fill="none" stroke="rgba(0,0,0,.2)" strokeWidth="2.5"/><circle cx="110" cy="110" r="97" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth="1.2"/>
    <circle cx="110" cy="110" r="62" fill=${TH.ink}/><circle cx="110" cy="110" r="60.5" fill="none" stroke=${TH.dark?"rgba(255,255,255,.14)":"rgba(0,0,0,.12)"} strokeWidth="3"/><circle cx="110" cy="110" r="50" fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="1"/>
    <text className="d" fill=${ink} fontSize="16" letterSpacing=".6"><textPath href="#arcT" startOffset="50%" textAnchor="middle">Strength score</textPath></text>
    <text className="d" fill=${ink} fontSize="17" letterSpacing="1.2"><textPath href="#arcB" startOffset="50%" textAnchor="middle">${t?t[1]:'Not scored yet'}</textPath></text>
    <text x="110" y=${s==null?126:131} textAnchor="middle" className="d" fontSize=${s==null?48:64} fill=${TH.fg}>${s==null?'–':Math.round(s)}</text></svg>`}
// Tier scale drawn as a plate stack, light to heavy.
const TierStack=({s})=>{const cur=s==null?null:tierOf(s);return h`<div className="flex items-end justify-center gap-3 mt-5">${TIERS.map(q=>{const on=cur===q,d=22+q[3]*0.9;return h`<div key=${q[1]} className="flex flex-col items-center gap-1.5" style=${{opacity:on?1:.55}}><div className="rounded-full flex items-center justify-center" style=${{width:d,height:d,background:q[2],boxShadow:on?'0 0 0 3px '+TH.ink+', 0 0 0 5px '+q[2]:'none'}}><div className="rounded-full bg-ink" style=${{width:d*.32,height:d*.32}}></div></div><span className=${cls('text-[11px]',on?'text-fg font-semibold':'text-mute')}>${q[1]}</span></div>`})}</div>`};
const FRONT={sh:[['e',31,41,6,6.5],['e',69,41,6,6.5]],ch:[['e',42,50,8,6],['e',58,50,8,6]],bi:[['e',25.5,62,3.8,10,8],['e',74.5,62,3.8,10,-8]],co:[['r',43,58,14,34,5]],qu:[['e',42.5,128,6.2,17,3],['e',57.5,128,6.2,17,-3]],ca:[['e',41,168,3.6,12],['e',59,168,3.6,12]]};
const BACK={ba:[['p','M40 36 L60 36 L56 48 L44 48 Z'],['e',41,63,7,12],['e',59,63,7,12],['r',45,78,10,16,3]],sh:[['e',31,41,6,6.5],['e',69,41,6,6.5]],tr:[['e',25.5,62,3.8,10,8],['e',74.5,62,3.8,10,-8]],gl:[['e',43.5,106,7.5,7.5],['e',56.5,106,7.5,7.5]],ha:[['e',42.5,132,6,15,3],['e',57.5,132,6,15,-3]],ca:[['e',41.5,166,4.6,10],['e',58.5,166,4.6,10]]};
function Fig({map,fill,label}){const L=(x1,y1,x2,y2,w)=>[[x1,y1,x2,y2,w],[100-x1,y1,100-x2,y2,w]];
  const limbs=[...L(29,42,23,78,11),...L(23,80,19,112,9),...L(43,108,41,150,15),...L(41,152,41,188,11)];
  return h`<div className="text-center flex-1"><svg viewBox="0 0 100 200" className="w-full max-h-56"><circle cx="50" cy="18" r="10" fill=${BASE}/><rect x="45" y="26" width="10" height="8" fill=${BASE}/>
    <path d="M33 36 Q50 32 67 36 L70 62 Q68 88 62 100 L38 100 Q32 88 30 62 Z" fill=${BASE}/><path d="M37 98 L63 98 L66 112 L34 112 Z" fill=${BASE}/>
    ${limbs.map((l,i)=>h`<line key=${i} x1=${l[0]} y1=${l[1]} x2=${l[2]} y2=${l[3]} stroke=${BASE} strokeWidth=${l[4]} strokeLinecap="round"/>`)}
    ${Object.entries(map).map(([m,shapes])=>{const f=fill(m);if(!f)return null;return shapes.map((s,i)=>s[0]==='e'?h`<ellipse key=${m+i} cx=${s[1]} cy=${s[2]} rx=${s[3]} ry=${s[4]} transform=${s[5]?`rotate(${s[5]} ${s[1]} ${s[2]})`:undefined} fill=${f.c} opacity=${f.o}/>`:s[0]==='r'?h`<rect key=${m+i} x=${s[1]} y=${s[2]} width=${s[3]} height=${s[4]} rx=${s[5]} fill=${f.c} opacity=${f.o}/>`:h`<path key=${m+i} d=${s[1]} fill=${f.c} opacity=${f.o}/>`)})}
  </svg><div className="text-[11px] text-dim -mt-1">${label}</div></div>`}
function MuscleMap({p=[],s=[],heat,rec,legend=true}){
  const fill=m=>{if(rec){const v=rec[m];return{c:v<50?'#F43F5E':v<80?'#F5B83D':'#22C55E',o:.9}}if(heat){const v=heat[m]||0;return v?{c:TH.brand,o:.25+.75*Math.min(1,v/6)}:null}return p.includes(m)?{c:PRI,o:1}:s.includes(m)?{c:SEC,o:.6}:null};
  return h`<div><div className="flex gap-2 px-6"><${Fig} map=${FRONT} fill=${fill} label="Front"/><${Fig} map=${BACK} fill=${fill} label="Back"/></div>
  ${rec&&h`<div className="flex justify-center gap-4 text-xs text-mute mt-2">${[['#F43F5E','Recovering'],['#F5B83D','Partly'],['#22C55E','Ready']].map(([c,l])=>h`<span key=${l}><span className="inline-block w-2.5 h-2.5 rounded-full mr-1" style=${{background:c}}></span>${l}</span>`)}</div>`}
  ${legend&&!heat&&!rec&&h`<div className="flex justify-center gap-4 text-xs text-mute mt-2"><span><span className="inline-block w-2.5 h-2.5 rounded-full mr-1" style=${{background:PRI}}></span>Primary${p.length?': '+p.map(m=>MU[m]).join(', '):''}</span>${s.length>0&&h`<span><span className="inline-block w-2.5 h-2.5 rounded-full mr-1 opacity-70" style=${{background:SEC}}></span>Secondary</span>`}</div>`}
  ${heat&&h`<div className="text-center text-xs text-mute mt-2">Brighter = more working sets today</div>`}</div>`}

// ───────── Looping form animation (start ↔ peak frames) ─────────
function Player({x}){const fr=(x.img||[]).map(imgUrl);const[i,setI]=useState(0),[play,setPlay]=useState(true),[sp,setSp]=useState(1),[err,setErr]=useState(false);
  useEffect(()=>{if(!play||fr.length<2)return;const t=setInterval(()=>setI(v=>1-v),1300/sp);return()=>clearInterval(t)},[play,sp,fr.length]);
  const yt='https://www.youtube.com/results?search_query='+encodeURIComponent(x.n+' proper form tutorial');
  const ctl='tap w-10 h-10 rounded-full bg-well text-fg flex items-center justify-center';
  return h`<div className="mb-4">${fr.length&&!err?h`<div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white">${fr.map((u,j)=>h`<img key=${u} src=${u} alt=${x.n+(j?' — peak contraction':' — start position')} onError=${()=>setErr(true)} className="absolute inset-0 w-full h-full object-contain" style=${{opacity:i===j?1:0,transition:`opacity ${600/sp}ms ease-in-out`}}/>`)}
      <div className="absolute left-2 top-2 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-black/60 text-white">${i?'Peak':'Start'}</div></div>
    <div className="flex items-center justify-center gap-2 mt-3"><button aria-label="Previous frame" className=${ctl} onClick=${()=>{setPlay(false);setI(0)}}><${Ic} n="prev" s=${18}/></button><button aria-label=${play?'Pause':'Play'} className=${ctl+' !bg-brand !text-onb !w-12 !h-12'} onClick=${()=>setPlay(!play)}><${Ic} n=${play?'pause':'play'} s=${20}/></button><button aria-label="Next frame" className=${ctl} onClick=${()=>{setPlay(false);setI(1)}}><${Ic} n="next" s=${18}/></button><button className=${ctl+' !w-auto px-3 text-sm font-semibold'} onClick=${()=>setSp(sp===1?.5:1)}>${sp===1?'1×':'0.5×'}</button></div>`
  :h`<div className="rounded-2xl bg-well p-4 text-sm text-mute text-center">${err?'Demo frames could not load. They appear once you are online.':'No demo frames for this exercise.'}</div>`}
  <a href=${yt} target="_blank" rel="noopener noreferrer" className="tap mt-3 w-full rounded-xl px-4 py-3 font-semibold bg-well text-fg flex items-center justify-center gap-2"><${Ic} n="video" s=${18}/>Watch video tutorial</a></div>`}

// ───────── Floating rest timer pill ─────────
// When the app is in the background, a notification tells you rest is over (needs permission, asked in Settings or on the rest popup).
// Pages are paused in the background, so the service worker keeps the timer (Android). On iPhone a web app gets no
// background time at all, so the rest popup shows the moment you come back instead.
const notifyOn=()=>{try{return 'Notification' in window&&Notification.permission==='granted'&&localStorage.getItem('forge:restNotify')!=='0'}catch(e){return false}};
const swRest=m=>{try{const c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(!c)return false;c.postMessage(m);return true}catch(e){return false}};
function restSchedule(end){if(!end||end<=Date.now()||!notifyOn())return false;return swRest({t:'rest',end,lang:LOCALE(),title:T('Rest is over'),body:T('Time for your next set'),live:T('Rest · {t} left'),ends:T('Ends at {c}')})}
// The first time a rest starts (a tap, so the browser allows it), ask once to allow notifications.
function askNotifyOnce(){try{if(!('Notification' in window)||Notification.permission!=='default'||localStorage.getItem('forge:restNotify')==='0'||localStorage.getItem('forge:notifAsked'))return;
  localStorage.setItem('forge:notifAsked','1');Notification.requestPermission().then(r=>{if(r==='granted'){localStorage.setItem('forge:restNotify','1');window.forgeNote&&forgeNote(T('Rest alerts are on'))}})}catch(e){}}
const restCancel=()=>swRest({t:'rest-cancel'});
// Fallback when no service worker controls the page (first visit): notify from the page if it still runs.
function restNotify(){try{if(document.visibilityState==='visible'||!notifyOn()||(navigator.serviceWorker&&navigator.serviceWorker.controller))return;
  navigator.serviceWorker&&navigator.serviceWorker.ready.then(r=>r.showNotification(T('Rest is over'),{body:T('Time for your next set'),tag:'forge-rest',renotify:true,vibrate:[200,100,200],icon:'icon-192.png',badge:'icon-192.png'}))}catch(e){}}
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const restRing=(p,over,c='w-10 h-10')=>h`<svg viewBox="0 0 36 36" className=${c+' shrink-0'} aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke=${TH.grid} strokeWidth="3.5"/><circle cx="18" cy="18" r="15" fill="none" stroke=${over?'#22C55E':TH.brand} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset=${94.2*(1-p)} transform="rotate(-90 18 18)"/></svg>`;
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const Rest=React.memo(function Rest({end,total,set,up,open}){const[n,setN]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>setN(Date.now()),250);return()=>clearInterval(i)},[]);
  const left=Math.ceil((end-n)/1000),over=left<=0,p=Math.max(0,Math.min(1,(end-n)/(total||1))),clock=mmss(Math.max(0,left));
  const b='tap h-11 min-w-[44px] px-3 rounded-full bg-white/10 text-sm font-bold num';
  const label=h`<div className="text-[22px] font-extrabold tracking-tight leading-none num">${over?'Go':clock}</div><div className="text-[11px] text-mute">Rest</div>`;
  return h`<div className="fixed left-0 right-0 z-30 px-3 pointer-events-none" style=${{bottom:`calc(${up?132:70}px + env(safe-area-inset-bottom))`}}><div className="pop pointer-events-auto max-w-md mx-auto rounded-full bg-well/95 border border-line shadow-2xl flex items-center gap-2 pl-2 pr-1.5 py-1.5" style=${{backdropFilter:'blur(12px)',WebkitBackdropFilter:'blur(12px)'}}>
    ${restRing(p,over)}
    ${open?h`<button className="tap flex-1 text-start" role="timer" aria-label=${over?'Rest over':'Rest '+clock} onClick=${open}>${label}</button>`:h`<div className="flex-1" role="timer" aria-label=${over?'Rest over':'Rest '+clock}>${label}</div>`}
    <button aria-label="Rest 15 seconds less" className=${b} onClick=${()=>set(end-15000,total)}>−15</button><button aria-label="Rest 15 seconds more" className=${b} onClick=${()=>set(end+15000,total+15000)}>+15</button><button className=${b+' !bg-pri text-onb'} onClick=${()=>set(0)}>Skip</button></div></div>`});

// ───────── Rest popup: shown when you come back to Forge while resting, or after rest ended in the background ─────────
function RestPop({end,total,live,set,open,close,note}){const[n,setN]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>setN(Date.now()),250);return()=>clearInterval(i)},[]);
  const[perm,setPerm]=useState(()=>'Notification' in window?Notification.permission:'none');
  const left=Math.ceil((end-n)/1000),over=left<=0,p=Math.max(0,Math.min(1,(end-n)/(total||1)));
  const ask=async()=>{try{const r=await Notification.requestPermission();setPerm(r);if(r==='granted'){localStorage.setItem('forge:restNotify','1');note('Rest alerts are on')}else note('Notifications are blocked in your browser settings')}catch(e){}};
  const tip=perm==='default'&&(()=>{try{return localStorage.getItem('forge:restNotify')!=='0'}catch(e){return true}})()?h`<button className="tap w-full rounded-xl bg-well p-3 mb-3 text-sm font-semibold flex items-center gap-2 text-start" onClick=${ask}><${Ic} n="bolt" s=${18} c="text-brand shrink-0"/>Get a notification when rest ends</button>`
    :perm==='none'&&isIOS()&&!standalone()?h`<p className="text-xs text-dim mb-3">To get alerts on iPhone, add Forge to your Home Screen (Share → Add to Home Screen).</p>`:null;
  const b='tap h-12 flex-1 rounded-xl bg-well text-fg font-bold num';
  return h`<${Sheet} t=${over?'Rest is over':'Rest timer'} x=${close}>
    <div className="flex flex-col items-center py-2 mb-3" role="timer">
      <div className="relative w-44 h-44">${restRing(over?1:p,over,'w-44 h-44')}<div className="absolute inset-0 flex flex-col items-center justify-center"><div className=${cls('font-extrabold tracking-tight leading-none num',over?'text-ok text-[34px]':'text-[48px]')}>${over?'Go':mmss(left)}</div>${over&&h`<div className="text-xs text-mute mt-1 num">${'Ended '+mmss(Math.min(5999,-left))+' ago'}</div>`}</div></div>
      ${over&&h`<p className="text-mute mt-3">Time for your next set</p>`}</div>
    ${live&&!over&&h`<div className="flex gap-2 mb-3"><button aria-label="Rest 15 seconds less" className=${b} onClick=${()=>set(end-15000,total)}>−15</button><button aria-label="Rest 15 seconds more" className=${b} onClick=${()=>set(end+15000,total+15000)}>+15</button><button className=${b} onClick=${()=>{set(0);close()}}>Skip</button></div>`}
    ${tip}
    <${Btn} c="w-full mb-2 !py-4" on=${open}>Back to workout<//><//>`}

// ───────── Workout in progress bar: shown on every screen while the workout is minimised ─────────
const WorkoutBar=React.memo(function WorkoutBar({name,t,live,d,tot,open}){const[n,setN]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>setN(Date.now()),1000);return()=>clearInterval(i)},[]);
  const m=Math.max(0,Math.floor((n-t)/1000)),el=m>=3600?Math.floor(m/3600)+':'+String(Math.floor(m/60)%60).padStart(2,'0')+':'+String(m%60).padStart(2,'0'):mmss(m);
  return h`<div className="fixed left-0 right-0 z-30 px-3 pointer-events-none" style=${{bottom:'calc(70px + env(safe-area-inset-bottom))'}}><button data-tour="resume" onClick=${open} className="pop tap pointer-events-auto w-full max-w-md mx-auto rounded-2xl bg-brand text-onb shadow-2xl flex items-center gap-3 px-3 py-2.5 text-start">
    <span className="w-2 h-2 rounded-full bg-onb animate-pulse shrink-0"></span>
    <span className="flex-1 min-w-0"><span className="block font-bold truncate">${name}</span><span className="block text-xs opacity-80 num">${(live?el+' · ':'')+d+'/'+tot+' sets'}</span></span>
    <span className="shrink-0 rounded-xl bg-onb/15 px-3 py-2 text-sm font-bold flex items-center gap-1"><${Ic} n="play" s=${14}/>Resume</span></button></div>`});

// ───────── Share card (Canvas) ─────────
async function drawShareCard(sum){try{await document.fonts.load('800 60px "Big Shoulders Display"')}catch(e){}
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=(w,s)=>`${w} ${s}px "Big Shoulders Display", -apple-system, Helvetica, Arial, sans-serif`;
  g.fillStyle=TH.ink;g.fillRect(0,0,W,H);const rg=g.createRadialGradient(W-120,140,20,W-120,140,700);rg.addColorStop(0,'rgba('+TH.rgb+',.45)');rg.addColorStop(1,'rgba('+TH.rgb+',0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
  g.fillStyle=TH.brand;g.font=F(800,40);g.fillText('FORGE',80,120);g.fillStyle=TH.mute;g.font=F(600,34);g.textAlign='right';g.fillText(new Date(sum.date).toLocaleDateString(LOCALE(),{weekday:'short',month:'short',day:'numeric'}),W-80,120);g.textAlign='left';
  g.fillStyle=TH.fg;g.font=F(800,92);let title=sum.name;while(g.measureText(title).width>W-160&&title.length>4)title=title.slice(0,-2);if(title!==sum.name)title+='…';g.fillText(title,80,270);
  const st=[[kg(sum.vol)+' kg','Volume'],[Math.max(1,sum.dur)+' min','Duration'],[sum.sets+'','Sets']];
  st.forEach(([v,l],i)=>{const x=80+i*320;g.fillStyle=TH.card;g.beginPath();g.roundRect?g.roundRect(x,330,290,170,28):g.rect(x,330,290,170);g.fill();g.fillStyle=TH.fg;g.font=F(800,56);g.fillText(v,x+30,420);g.fillStyle=TH.mute;g.font=F(600,30);g.fillText(l,x+30,470)});
  let y=600;g.fillStyle=sum.prs.length?'#10B981':TH.mute;g.font=F(800,44);g.fillText(sum.prs.length?(sum.prs.length===1?'New personal record':sum.prs.length+' new personal records'):'Workout complete',80,y);y+=40;
  sum.prs.slice(0,5).forEach(p=>{y+=24;g.fillStyle=TH.card;g.beginPath();g.roundRect?g.roundRect(80,y,W-160,120,24):g.rect(80,y,W-160,120);g.fill();g.fillStyle='#10B981';g.fillRect(80,y+24,8,72);
    g.fillStyle=TH.fg;g.font=F(700,38);let n=X(p.ex).n;while(g.measureText(n).width>560&&n.length>4)n=n.slice(0,-2);g.fillText(n,116,y+72);
    g.textAlign='right';g.fillStyle='#10B981';g.font=F(800,40);g.fillText(p.kind==='time'?p.val+' s':Math.round(p.val)+' kg e1RM',W-112,y+60);g.fillStyle=TH.mute;g.font=F(600,26);g.fillText(p.kind==='time'?'+'+(p.val-p.prev)+' s':p.w+' × '+p.r+'  (+'+Math.round(p.val-p.prev)+' kg)',W-112,y+98);g.textAlign='left';y+=120});
  g.fillStyle=TH.dim;g.font=F(600,28);g.fillText('Logged with Forge',80,H-80);
  return new Promise(r=>c.toBlob(r,'image/png'))}
// Monthly recap image (1080×1350).
async function drawRecapCard(r,title){try{await document.fonts.load('800 60px "Big Shoulders Display"')}catch(e){}
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=(w,s)=>`${w} ${s}px "Big Shoulders Display", "Heebo", -apple-system, Helvetica, Arial, sans-serif`;
  const rtl=LANG==='he';g.direction=rtl?'rtl':'ltr';const L=rtl?W-80:80,R=rtl?80:W-80,al=rtl?'right':'left',ar=rtl?'left':'right';
  g.fillStyle=TH.ink;g.fillRect(0,0,W,H);const rg=g.createRadialGradient(W-160,160,20,W-160,160,760);rg.addColorStop(0,'rgba('+TH.rgb+',.5)');rg.addColorStop(1,'rgba('+TH.rgb+',0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
  g.textAlign=al;g.fillStyle=TH.brand;g.font=F(800,40);g.fillText('FORGE · '+T('MONTHLY RECAP'),L,120);
  g.fillStyle=TH.fg;g.font=F(800,110);g.fillText(title,L,250);
  const st=[[r.n,T('workouts')],[r.days,T('days trained')],[kg(r.vol),T('kg lifted')],[r.sets,T('sets')],[Math.round(r.mins/60*10)/10,T('hours')],[r.prs,T('PRs')]];
  st.forEach(([v,l],i)=>{const col=i%3,row=Math.floor(i/3),w=290,x=rtl?W-80-w-col*320:80+col*320,y=320+row*200;g.fillStyle=TH.card;g.beginPath();g.roundRect?g.roundRect(x,y,w,170,28):g.rect(x,y,w,170);g.fill();
    g.textAlign=al;g.fillStyle=i===5?'#22C55E':TH.fg;g.font=F(800,64);g.fillText(String(v),rtl?x+w-30:x+30,y+90);g.fillStyle=TH.mute;g.font=F(600,30);g.fillText(l,rtl?x+w-30:x+30,y+140)});
  let y=770;if(r.gains.length){g.fillStyle=TH.fg;g.font=F(800,48);g.textAlign=al;g.fillText(T('Biggest gains'),L,y);y+=30;
    r.gains.forEach(q=>{y+=18;g.fillStyle=TH.card;g.beginPath();g.roundRect?g.roundRect(80,y,W-160,92,24):g.rect(80,y,W-160,92);g.fill();g.textAlign=al;g.fillStyle=TH.fg;g.font=F(700,36);let n=X(q.id).n;while(g.measureText(n).width>560&&n.length>4)n=n.slice(0,-2);g.fillText(n,rtl?W-116:116,y+60);
      g.direction='ltr';g.textAlign=rtl?'left':'right';g.fillStyle='#22C55E';g.font=F(800,40);g.fillText('+'+Math.round(q.now-q.was)+' '+T('kg'),rtl?116:W-116,y+60);g.direction=rtl?'rtl':'ltr';y+=92})}
  if(r.top.length){y=Math.min(y+75,H-150);g.textAlign=al;g.fillStyle=TH.mute;g.font=F(600,34);g.fillText(T('Most trained')+': '+r.top.map(m=>T(MU[m])).join(', '),L,y)}
  g.textAlign=al;g.fillStyle=TH.dim;g.font=F(600,28);g.fillText(T('Made with Forge'),L,H-80);return new Promise(res=>c.toBlob(res,'image/png'))}
async function shareBlob(blob,name){const file=new File([blob],name,{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Forge workout'});return 'shared'}}catch(e){if(e&&e.name==='AbortError')return 'cancel'}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return 'saved'}
