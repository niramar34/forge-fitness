// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
// ───────── App tour ─────────
// A short guided walkthrough shown once after sign-up, and again from the ? button on Today or from Settings.
// Each step points at a real control (data-tour="…") and falls back to a centred card when that control is not on screen.
// The tour has its own English and Hebrew text (HE_TOUR in he.js) instead of the page-wide DOM translator, because its
// button labels ("Skip", "Back") mean something else elsewhere in the app ("Back" is the body part there).
const TOUR_KEY='gym_app_tutorial_completed',TOUR_RESUME='forge:tourResume';
const tourDone=()=>{try{return localStorage.getItem(TOUR_KEY)==='1'}catch(e){return true}};
const tourFinish=()=>{try{localStorage.setItem(TOUR_KEY,'1')}catch(e){}};
// A language switch reloads the page; remember the step so the tour reopens where it was, in the new language.
const tourResume=()=>{try{const v=sessionStorage.getItem(TOUR_RESUME);sessionStorage.removeItem(TOUR_RESUME);return v==null?null:+v}catch(e){return null}};

const TOUR_EN={
  step:'{n} / {t}',next:'Next',back:'Back',skip:'Skip',go:'Get started',lang:'Language',
  s:[
    {t:"Pick today's workout",b:'Your scheduled session waits here. Tap Start workout, or Quick for a session built around the muscles that are fresh today.'},
    {t:'Choose or build a program',b:'Plan holds your week. Browse 28 coach-built programs, or edit any workout and its exercises.'},
    {t:'Log a set with one thumb',b:'Weight and reps are filled in from your targets. Change them if you need to, then tap the tick.'},
    {t:'The rest timer starts itself',b:'Ticking a set starts the countdown at the bottom of the screen. Add or take off 15 seconds, or skip. It buzzes when you are ready.'},
    {t:'Watch your PRs climb',b:'Progress shows your Strength Score, personal records and the full history of every lift. New PRs are called out while you train.'},
    {t:'Works offline. Replay any time.',b:'Everything is saved on this phone, so Forge works with no signal in the gym. Tap ? to see this tour again.'}]};
const TOUR_T=()=>LANG==='he'&&window.HE_TOUR?window.HE_TOUR:TOUR_EN;
// Which control each step points at; null shows a picture of the control instead.
const TOUR_AT=['today','nav-plan',null,null,'nav-prog','help'];

const TourArt=({i})=>{const box='rounded-2xl bg-well border border-line p-3 mb-4';
  if(i===2)return h`<div className=${box} aria-hidden="true"><div className="grid items-center gap-2 text-center" style=${{gridTemplateColumns:'28px 1fr 1fr 44px'}}>
    <span className="text-xs text-dim num">1</span><span className="rounded-xl bg-card py-2 d text-xl num ltr">60<span className="text-xs text-mute font-sans font-semibold ms-1">kg</span></span><span className="rounded-xl bg-card py-2 d text-xl num">8</span>
    <span className="tour-tick w-11 h-11 rounded-xl bg-ok text-onb flex items-center justify-center"><${Ic} n="check" s=${20} w=${3}/></span></div></div>`;
  if(i===3)return h`<div className=${box+' !rounded-full flex items-center gap-2 !p-1.5 ps-2'} aria-hidden="true">
    <svg viewBox="0 0 36 36" className="w-10 h-10 shrink-0"><circle cx="18" cy="18" r="15" fill="none" stroke=${TH.grid} strokeWidth="3.5"/><circle className="tour-ring" cx="18" cy="18" r="15" fill="none" stroke=${TH.brand} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="94.2" strokeDashoffset="31" transform="rotate(-90 18 18)"/></svg>
    <span className="flex-1 text-[22px] font-extrabold leading-none num ltr text-start">1:30</span><span className="h-9 px-3 rounded-full bg-white/10 text-sm font-bold flex items-center num ltr">+15</span><span className="h-9 px-3 rounded-full bg-pri text-onb text-sm font-bold flex items-center">${TOUR_T().skip}</span></div>`;
  return null};

// Loading plates onto a bar: one plate per step, filled up to the current one.
const TourBar=({i,n})=>h`<div className="flex items-center gap-[3px]" aria-hidden="true"><span className="w-2 h-1 rounded-full bg-mute/40"></span>${[...Array(n)].map((_,k)=>h`<span key=${k} className=${cls('w-[7px] rounded-[3px] transition-all duration-300',k<=i?'bg-brand':'bg-well',k===i?'h-5':'h-3.5')}></span>`)}<span className="flex-1 min-w-[12px] h-1 rounded-full bg-mute/40"></span></div>`;

function Tour({start=0,close}){const L=TOUR_T(),N=L.s.length;const[i,setI]=useState(Math.min(Math.max(start,0),N-1)),[r,setR]=useState(null),[ch,setCh]=useState(0),[vh,setVh]=useState(innerHeight);
  const card=useRef(null),opener=useRef(document.activeElement),go=useRef(null);
  const end=()=>{tourFinish();close();setTimeout(()=>{const o=opener.current;o&&o.isConnected&&o.focus&&o.focus()},0)};
  useBack(end);
  // Find the step's control, bring it on screen, and follow it if the page scrolls or the window resizes.
  useEffect(()=>{const id=TOUR_AT[i],el=id&&document.querySelector('[data-tour="'+id+'"]');
    if(!el){setR(null);return}
    const fixed=getComputedStyle(el.closest('nav')||el).position==='fixed';
    if(!fixed){const b=el.getBoundingClientRect();if(b.top<8||b.bottom>innerHeight-90)window.scrollTo({top:Math.max(0,scrollY+b.top-16),behavior:'auto'})}
    const m=()=>{const b=el.getBoundingClientRect();setR({x:b.left,y:b.top,w:b.width,h:b.height});setVh(innerHeight)};m();
    addEventListener('resize',m);addEventListener('scroll',m,{passive:true});return()=>{removeEventListener('resize',m);removeEventListener('scroll',m)}},[i]);
  useEffect(()=>{card.current&&setCh(card.current.offsetHeight)},[i,r]);
  useEffect(()=>{go.current&&go.current.focus({preventScroll:true})},[i]);
  // Keyboard: arrows step in reading direction, Escape skips, Tab stays inside the card.
  const key=e=>{const fw=LANG==='he'?'ArrowLeft':'ArrowRight',bw=LANG==='he'?'ArrowRight':'ArrowLeft';
    if(e.key==='Escape'){e.preventDefault();end()}else if(e.key===fw&&i<N-1)setI(i+1);else if(e.key===bw&&i>0)setI(i-1);
    else if(e.key==='Tab'){const f=[...card.current.querySelectorAll('button')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
  const swLang=l=>{if(l===LANG)return;try{sessionStorage.setItem(TOUR_RESUME,String(i))}catch(e){}setLang(l)};
  const pad=8,ring=r&&{left:r.x-pad,top:r.y-pad,width:r.w+2*pad,height:r.h+2*pad};
  // Put the card on whichever side of the highlighted control has room; centre it when nothing is highlighted.
  // A control too tall for either side (the Today card) gets the card docked above the tab bar and is highlighted down to it.
  let pos={top:'50%',transform:'translateY(-50%)'};
  if(ring){const below=vh-(ring.top+ring.height)-12,above=ring.top-12,need=(ch||260)+12;
    if(below>=need)pos={top:ring.top+ring.height+12};else if(above>=need)pos={top:Math.max(12,ring.top-need)};
    else{pos={bottom:84};const max=vh-84-need-ring.top;if(max>60)ring.height=Math.min(ring.height,max)}}
  const s=L.s[i],last=i===N-1,b='tap min-h-[44px] rounded-xl px-4 font-semibold inline-flex items-center justify-center gap-1.5';
  return h`<div className="fixed inset-0 z-[80]" translate="no" dir=${LANG==='he'?'rtl':'ltr'} lang=${LANG} onKeyDown=${key}>
    ${ring?h`<div className="tour-spot fixed rounded-2xl pointer-events-none" style=${ring}></div>`:h`<div className="fixed inset-0 tour-dim"></div>`}
    <div ref=${card} role="dialog" aria-modal="true" aria-labelledby="tour-t" aria-describedby="tour-b" className="tour-card fixed left-3 right-3 max-w-md mx-auto rounded-3xl bg-card border border-line p-5 shadow-2xl" style=${pos} key=${i}>
      <div className="flex items-center gap-3 mb-4"><div className="flex-1 min-w-0"><${TourBar} i=${i} n=${N}/></div>
        <span className="text-xs font-bold text-mute num ltr shrink-0" aria-live="polite">${L.step.replace('{n}',i+1).replace('{t}',N)}</span>
        <div className="flex rounded-full bg-well p-0.5 shrink-0" role="group" aria-label=${L.lang}>${[['en','EN'],['he','עב']].map(([k,t])=>h`<button key=${k} aria-pressed=${LANG===k} lang=${k} onClick=${()=>swLang(k)} className=${cls('tap min-w-[44px] min-h-[36px] rounded-full text-xs font-bold',LANG===k?'bg-card text-fg shadow':'text-mute')}>${t}</button>`)}</div></div>
      <${TourArt} i=${i}/>
      <h2 id="tour-t" className="d text-[30px] leading-[1.02] mb-2 text-start">${s.t}</h2>
      <p id="tour-b" className="text-[15px] leading-relaxed text-mute mb-5 text-start">${s.b}</p>
      <div className="flex items-center gap-2">
        ${!last&&h`<button className=${b+' text-mute -ms-2'} onClick=${end}>${L.skip}</button>`}
        <span className="flex-1"></span>
        ${i>0&&h`<button className=${b+' bg-well text-fg'} onClick=${()=>setI(i-1)}><${Ic} n="prev" s=${16}/>${L.back}</button>`}
        <button ref=${go} className=${b+' bg-pri text-onb btn-glow min-w-[104px]'} onClick=${()=>last?end():setI(i+1)}>${last?L.go:h`${L.next}<${Ic} n="next" s=${16}/>`}</button></div></div></div>`}
