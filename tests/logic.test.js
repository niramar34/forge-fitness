// Forge © 2026 Nir Amar. All rights reserved. Unauthorised copying or reuse is prohibited.
// Run with: node --test tests/*.test.js
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
// The app files are plain browser scripts that share one global scope, so load them the same way here.
const ctx=vm.createContext({console,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem(){}},LANG:'en'});
for(const f of['exercises.js','content.js','logic.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx,{filename:f});
const F=vm.runInContext('({cleanState,extendSched,mkSched,wkStreak,dk,gen,byName,PROGRAMS,curEx,tickSet})',ctx);
const plain=v=>JSON.parse(JSON.stringify(v));
const now=new Date('2026-12-24T12:00:00'),profile={days:3,wd:[1,3,5]},plan=[{name:'A',ex:[]},{name:'B',ex:[]},{name:'C',ex:[]}];

test('cleanState repairs damaged fields and keeps good data',()=>{
  const good={id:1,date:'2026-12-01T10:00:00.000Z',name:'A',sets:[{ex:0,w:80,r:8}]};
  const s=plain(F.cleanState({profile:{bw:80},plan:null,sessions:[good,null,{id:2,date:'nope',sets:[]},{id:3,date:good.date}],nutrition:{'2026-12-01':null},weights:'x',active:{di:0}}));
  assert.deepEqual(s.sessions,[good]);assert.deepEqual(s.plan,[]);assert.deepEqual(s.weights,[]);assert.deepEqual(s.nutrition,{'2026-12-01':[]});assert.equal(s.active,null);assert.equal(s.profile.bw,80)});
test('cleanState leaves valid data unchanged',()=>{
  const ok={profile:{bw:80},plan:[{name:'A',ex:[{id:0,sets:3,rep:[8,12]}]}],sessions:[],sched:{'2026-12-24':{d:0}},nutrition:{},notes:{},lessons:{},ready:{},myFoods:{},cardio:[],weights:[],meals:[],custom:[],habits:{list:[],log:{}},active:null};
  assert.deepEqual(plain(F.cleanState(ok)),ok);assert.equal(F.cleanState(null),null)});
test('extendSched carries the rotation on when the schedule is running out',()=>{
  const S={profile,plan,sched:{'2026-12-23':{d:1}}},r=F.extendSched(S,now),next=Object.keys(r).sort().filter(k=>k>'2026-12-23');
  assert.equal(next[0],'2026-12-25');assert.equal(r[next[0]].d,2);assert.equal(r[next[1]].d,0);assert.equal(r['2026-12-23'].d,1);assert.ok(next.length>70)});
test('extendSched does nothing while there is enough left, or no plan',()=>{
  const S={profile,plan,sched:{'2027-03-01':{d:1}}};assert.equal(F.extendSched(S,now),S.sched);
  const E={profile,plan:[],sched:{'2026-12-01':{d:0}}};assert.equal(F.extendSched(E,now),E.sched)});
test('mkSched with an empty plan schedules nothing',()=>assert.deepEqual(plain(F.mkSched(0,3,[1,3,5],'2026-12-24')),{}));
test('wkStreak ends even with a missing or zero goal',()=>{assert.equal(F.wkStreak([],0),0);assert.equal(F.wkStreak([],undefined),0)});
test('every program uses exercises that exist',()=>{for(const p of F.PROGRAMS)for(const[,l]of p.w)for(const[n]of l)assert.ok(F.byName(n),p.n+': '+n)});
const wk=(o={})=>({ex:[0,11,20].map(id=>({id,sets:[{w:50,r:8,d:0},{w:50,r:8,d:0}]})),...o});
test('ticking sets keeps the place, then moves to the next exercise with sets left',()=>{let a=F.tickSet(wk({cur:0}),1,0);assert.equal(a.cur,1);a=F.tickSet(a,1,1);assert.equal(a.cur,2);
  a=F.tickSet(F.tickSet(a,2,0),2,1);assert.equal(a.cur,0);assert.equal(a.ex[1].sets.every(q=>q.d),true)});
test('ticking a superset set moves to the partner',()=>{const a=wk();a.ex[0].ss=a.ex[1].ss=7;assert.equal(F.tickSet(a,0,0).cur,1);assert.equal(F.tickSet(F.tickSet(a,0,0),1,0).cur,0)});
test('an empty next weight takes the weight just lifted',()=>{const a=wk();a.ex[0].sets[1].w='';assert.equal(F.tickSet(a,0,0).ex[0].sets[1].w,50)});
test('a workout saved without a place continues from the last ticked exercise',()=>{const a=wk();assert.equal(F.curEx(a),0);a.ex[1].sets[0].d=1;assert.equal(F.curEx(a),1);a.ex[1].sets[1].d=1;assert.equal(F.curEx(a),2);assert.equal(F.curEx({ex:[]}),0);assert.equal(F.curEx(wk({cur:9})),0)});
