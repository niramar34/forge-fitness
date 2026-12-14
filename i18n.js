// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
// ───────── Language ─────────
// The UI is written in English. In Hebrew, T() translates strings used outside the page (canvas, notifications),
// and a DOM pass translates every rendered text node and label against the HE dictionary in he.js.
// Exercise names, program write-ups and Academy articles stay in English.
// English unless the person picks Hebrew (welcome screen or Settings → Look and feel).
let LANG=(()=>{try{if(localStorage.getItem('forge:lang')==='he')return 'he'}catch(e){}return 'en'})();
const LOCALE=()=>LANG==='he'?'he-IL':undefined;
function setLang(l){try{localStorage.setItem('forge:lang',l)}catch(e){}location.reload()}
(function(){const d=document.documentElement;d.lang=LANG;d.dir=LANG==='he'?'rtl':'ltr'})();

// Look up a full string, then the patterns for strings with numbers or names in them.
function trText(s){if(LANG!=='he'||!s||!/[A-Za-z]/.test(s))return null;const k=s.trim().replace(/\s+/g,' '),D=window.HE||{};
  let t=D[k];if(t==null)for(const[rx,f]of window.HE_RX||[]){const m=k.match(rx);if(m){t=typeof f==='function'?f(...m):k.replace(rx,f);break}}
  if(t==null)return null;const i=s.indexOf(s.trim());return s.slice(0,i)+t+s.slice(i+s.trim().length)}
// T('Good {p}, {n}',{p,n}) fills {placeholders} after translating.
function T(s,v){let r=trText(s);if(r==null)r=s;if(v)r=r.replace(/\{(\w+)\}/g,(_,k)=>v[k]==null?'':v[k]);return r}

// In right-to-left text, keep sets × reps, ranges and +/− numbers in reading order (3×8–12 must not turn into 12–8×3).
const LTR_RX=/[+−]?\d[\d.,]*\s?[×x]\s?\d[\d.,]*(?:\s?[–-]\s?\d[\d.,]*)?|\d[\d.,]*\s?[–]\s?\d[\d.,]*|[+−]\d[\d.,]*/g;
const ltrIso=s=>LANG==='he'&&s&&s.indexOf('\u2066')<0&&/\d/.test(s)&&/[×–+−]/.test(s)?s.replace(LTR_RX,m=>'\u2066'+m+'\u2069'):s;
const TR_ATTR=['placeholder','aria-label','title','alt'];
function trAttrs(el){for(const a of TR_ATTR){const v=el.getAttribute(a);if(v){const t=trText(v);if(t!=null&&t!==v)el.setAttribute(a,t)}}}
function trTextNode(c){const v=c.nodeValue,t=ltrIso(trText(v)??v);if(t!==v)c.nodeValue=t}
function trNode(n){if(n.nodeType===3){const p=n.parentElement;if(p&&p.closest('[translate=no],script,style'))return;trTextNode(n);return}
  if(n.nodeType!==1||n.closest('[translate=no]'))return;trAttrs(n);
  const w=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:c=>c.nodeType===1&&(c.getAttribute('translate')==='no'||c.tagName==='SCRIPT'||c.tagName==='STYLE')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  let c;while((c=w.nextNode())){if(c.nodeType===1)trAttrs(c);else trTextNode(c)}}
function startTranslator(root){if(LANG!=='he')return;trNode(root);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes')trAttrs(m.target);else m.addedNodes.forEach(trNode)}})
    .observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:TR_ATTR})}
