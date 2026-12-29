// v8.3.200 owner: Lure the Crown Root is no longer a mission → a random stage event like the Seed Rift (20 s, hurts the hero and monsters).
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const grab=n=>{ const i=src.indexOf('\n  '+n+'('); assert(i>0,n); let k=src.indexOf('\n',i+1); while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1); if(src.startsWith('\n  }',k))k+=4; return src.slice(i+3,k); };
const cr=/const CR_WARN=[^;]+;/.exec(src)[0],ev=/const CR_EVENT_ON=[^\n]*/.exec(src)[0];
assert(ev.includes('CR_EVENT_FROM=5,CR_EVENT_HOME=9,CR_EVENT_CHANCE=[.15,.35],CR_EVENT_AT=[8,20],CR_EVENT_DUR=20,CR_EVENT_WARN=1.5;'),'owner numbers');
let rnd=0; const M=Object.create(Math); M.random=()=>rnd; for(const k of ['hypot','round','min','max','PI'])M[k]=Math[k]; const cur=[];
const T=vm.runInNewContext(cr+ev+'class T{'+['crownRootEventTick','spawnCrownRoot','crownRootRun','crownRootLeave','clearCrownRoot','crownRootTickHead','crownRootStrike'].map(grab).join('\n')+' drawCrownRoot(){} }; T',{Math:M,Sfx:{},Save:{addCurrency:(k,n)=>cur.push([k,n])}});
const mk=(si=5)=>{ const t=new T(),e={hurt:[],stop:[],texts:[]},mobs=[]; Object.assign(t,{state:'play',mode:'wave',stageIndex:si,waveIndex:0,sugarStage:0,sugarRun:0,player:{x:0,y:0},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),floatText:(x,y,s)=>e.texts.push(s),screenShake(){},hitStop:ms=>e.stop.push(ms),burst(){},screenFlash(){},hurtPlayer:d=>e.hurt.push(d),damage:(m,d)=>{m.hp-=d;if(m.hp<=0)m.active=false;},camWorld:o=>o,add:{graphics:()=>({active:true,setDepth(){return this;},destroy(){this.active=false;}})},objectivePosition:()=>({x:450,y:0}),enemies:{getChildren:()=>mobs}}); return {t,e,mobs}; };
const run=(t,s)=>{ for(let i=0;i<Math.round(s*20);i++)t.crownRootEventTick(.05); };
// chance per wave: 15% from Chapter 2, 35% in C2-5, never in Chapter 1, special modes or next to a Seed Rift
const starts=(si,r,o={})=>{ rnd=r; const {t}=mk(si); Object.assign(t,o); t.crownRootEventTick(.05); rnd=0; run(t,21); return !!t._lure; };
assert(starts(5,.14)&&!starts(5,.16)&&starts(9,.34)&&!starts(9,.36)&&!starts(4,0));
for(const o of [{recipeMode:true},{riftMode:true},{bossRush:true},{_srEv:{}},{waveObjective:{type:'cleanAir'}}])assert(!starts(9,0,o),JSON.stringify(o));
assert(src.includes("if(this._lure||this._sticky||o&&(o.type==='cleanAir'||o.type==='seedRift'))return;"),'Seed Rift waits for the root too');
{ rnd=0; const {t,e,mobs}=mk(9); run(t,8.1); const L=t._lure; assert(L&&L.st==='wake'); assert.equal(L.left,20,'the 1.5 s warning is not part of the 20 s'); run(t,1.6); assert.notEqual(L.st,'wake');
  let hits=0,last=''; for(let i=0;i<20*20+40&&t._lure;i++){ t.crownRootEventTick(.05); if(L.st==='strike'&&last!=='strike')hits++; last=L.st; }
  assert(!t._lure&&!L.g.active,'leaves and is cleaned up'); assert(hits>=6&&hits<=14,'strikes: '+hits); assert.equal(e.hurt.length,hits,'standing still hurts every time'); assert.equal(e.hurt[0],Math.round(10+9*1.6)); assert(!cur.length); }
{ const {t,e,mobs}=mk(9); const L=t.spawnCrownRoot(); L.st='warn'; L.tx=300; L.ty=0; L.warn=.9; L.t=.9-.2; t.player={x:300,y:0}; for(let i=0;i<3;i++)mobs.push({active:true,hp:20,maxhp:20,x:330,y:0,setVelocity(){}}); const el={active:true,isElite:true,hp:100,maxhp:100,x:330,y:0}; mobs.push(el);
  t.crownRootRun(L,.01); assert(L.close); t.player={x:500,y:0}; t.crownRootRun(L,.2); assert.equal(L.st,'strike'); assert.equal(e.hurt.length,0); assert.equal(L.hold,1.6,'perfect dodge: stuck longer'); assert(e.stop.includes(140)); assert.equal(t.sugarRun,3+3,'perfect +3, 3 kills +3'); assert.equal(el.hp,70,'Elite loses 30%'); assert.equal(L.kills,3);
  t._rel={rootpact:true}; t.crownRootLeave(L); assert.deepEqual(cur,[['recipeink',1]],'Root Pact pays on survival'); }
{ const {t}=mk(9); const L=t.spawnCrownRoot(); t.mode='mini'; t.crownRootRun(L,.05); assert.equal(t._lure,null); }
assert(src.includes("if(this.mode!=='wave'){ if(this._srEv)this.seedRiftEventEnd?.(false); if(this._lure)this.clearCrownRoot?.(); if(this._sticky)this.stickyEnd?.(); this.harvestEventClear?.(); }"),'a miniboss or boss clears both events');
assert.equal(src.split('this.seedRiftEventEnd?.(false); this.clearCrownRoot?.();').length,3,'stage start and end clean up'); assert(!/clearHungerCrack\?\.\(\);this\.clearCrownRoot/.test(src),'finishing a mission does not remove the root');
// no longer a mission anywhere
assert(src.includes("objectives:['hunt','purge','capture'],lead:null,   /* v8.3.200")&&!/MISSION_HOME=\{[^}]*breakRoots/.test(src)&&src.includes("DELVE_MISSIONS=['hunt','purge','capture','cleanAir','mirrorPath','hungersMouth','frozenPantry','grandmasGolem'];")&&!src.includes("id:'root_lure'"));
{ const line=n=>src.split('\n').find(l=>l.startsWith('function '+n+'(')),d={matlas:{pts:9,nodes:{breakRoots:[1,1,0],hunt:[1,0,0]},focus:['breakRoots','hunt'],card:{'sit:root_lure':3,'sit:ambush':1}}}; const c=vm.createContext({Save:{data:d},MISSION_CUT:['breakRoots'],SIT_POOL:[{id:'ambush'}],MA_COST:[1,2,3],maCardCost:r=>r}); vm.runInContext(line('maData')+line('maSpent'),c); assert.equal(c.maSpent(),2,'Atlas stars in removed things come back'); assert.deepEqual([...d.matlas.focus],['hunt']); }
console.log('crown-root-83200 event: ok');
