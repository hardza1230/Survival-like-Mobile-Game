// v8.3.203 owner: Elites and special foes are tougher in Story · Sticky Mochi random event (nearby foes merge into one big foe).
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const grab=n=>{ const i=src.indexOf('\n  '+n+'('); assert(i>0,n); let k=src.indexOf('\n',i+1); while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1); if(src.startsWith('\n  }',k))k+=4; return src.slice(i+3,k); };
const c1=/const ELITE_TOUGH=[^\n]*/.exec(src)[0],c2=/const SM_ON=[^\n]*/.exec(src)[0];
assert(c1.includes('ELITE_TOUGH=[1.3,2,2.5]')&&c2.includes('SM_FROM=2,SM_CHANCE=.15')&&c2.includes('SM_DUR=25')&&c2.includes('SM_MAX=12,SM_BLOBS=3,SM_HP=1.3,SM_XP=1.5'),'owner numbers');
let rnd=.5; const M=Object.create(Math); M.random=()=>rnd; for(const k of ['hypot','round','min','max','floor','sqrt'])M[k]=Math[k];
const names=['eliteTough','eliteStageMul','eliteBig','foeTough','stickyBusy','stickyTick','stickyStart','stickyOk','stickyLive','stickyRun','stickyMerge','stickySeed','stickyEat','stickyPop','stickyDraw','stickyEnd'];
const T=vm.runInNewContext('const BOSS_HP_PER_CARD=.02;'+c1+c2+'class T{'+names.map(grab).join('\n')+'}; T',{Math:M,Sfx:{}});
const near=(a,b,m)=>assert(Math.abs(a-b)<1e-6,(m||'')+' '+a+' vs '+b);
const mk=(si=5,o={})=>{ const t=new T(),mobs=[],ev={loot:0,banner:[]}; const label=()=>{ const l={setOrigin(){return l;},setDepth(){return l;},setText(s){l.s=s;},setPosition(){},destroy(){l.dead=true;}}; return l; };
  Object.assign(t,{stageIndex:si,level:1,state:'play',mode:'wave',waveIndex:1,usesStoryBudget:()=>true,player:{x:0,y:0},time:{now:9999},camWorld:x=>x,add:{graphics:()=>({setDepth(){return this;},destroy(){this.dead=true;}}),text:label},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),showBanner:s=>ev.banner.push(s),floatText(){},burst(){},screenShake(){},spawnLoot:()=>{ev.loot++;return {};},enemies:{getChildren:()=>mobs}},o); return {t,mobs,ev}; };
const foe=(x,y,o={})=>({active:true,x,y,hp:20,maxhp:20,xp:2,spd:60,dmg:10,baseScale:1,scaleX:1,setScale(s){this.scaleX=s;},setTint(){},setActive(a){this.active=a;},setVisible(){},body:{enable:true},...o});
// 1) toughness: C1-1 unchanged, 1.3 / 2 / 2.5 per chapter, +2% per level, Story only
for(const [si,m] of [[0,1],[1,1.3],[4,1.3],[5,2],[9,2],[10,2.5],[14,2.5]])near(mk(si).t.eliteTough(),m,'stage '+si);
near(mk(5,{level:11}).t.eliteTough(),2.4); near(mk(0,{level:11}).t.eliteTough(),1); near(mk(9,{usesStoryBudget:()=>false}).t.eliteTough(),1);
{ const {t}=mk(5,{_greed:{},greedSum:()=>.15,_runTrait:{hp:1.2},rpMul:()=>1.2}); near(t.eliteStageMul(),1.15*1.2*1.2,'Juicy Foes, run trait and relic reach Elites'); near(mk(5).t.eliteStageMul(),1); }
{ const {t}=mk(5); const a={hp:200,_tough:2}; t.eliteBig(a,4); near(a.hp,400,'x4 is not stacked'); const b={hp:200,_tough:2}; t.eliteBig(b,2.2); near(b.hp,250,'never weaker than a normal Elite'); const c={hp:100}; t.eliteBig(c,2.6); near(c.maxhp,260); }
{ const {t}=mk(5); const g=foe(0,0); t.foeTough(g); assert.equal(g.hp,40); const e=foe(0,0,{isElite:true}); t.foeTough(e); assert.equal(e.hp,20,'an Elite is not multiplied twice'); }
// 2) event: chance, gates, once per stage
const starts=(si,r,o={})=>{ rnd=r; const {t}=mk(si,o); t.stickyTick(.05); rnd=0; for(let i=0;i<450;i++)t.stickyTick(.05); return !!t._smDone; };
assert(starts(2,.14)&&!starts(2,.16)&&!starts(1,.01)&&starts(14,.14));
for(const o of [{_lure:{}},{_srEv:{}},{_stack:{}},{waveObjective:{type:'hunt',done:false}},{usesStoryBudget:()=>false},{_smDone:false,mode:'boss'}])assert(!starts(5,.01,o),JSON.stringify(Object.keys(o)));
assert(starts(5,.01,{waveObjective:{type:'survive',done:false}}));
// 3) merge: HP x1.3 of what is left, max 12 per blob, max 3 blobs, protected foes stay
{ const {t,mobs,ev}=mk(5); for(let i=0;i<20;i++)mobs.push(foe(i%5*10,Math.floor(i/5)*10)); const thief=foe(5,5,{_goldMochi:true}),el=foe(5,5,{isElite:true}),spl=foe(5,5,{_c1SpawnId:7,_c1Split:7}),pack=foe(6,6); mobs.push(thief,el,spl,pack); t._c1Combat={loot:new Map(),sit:{marks:new Map([[pack,1]])}};
  const R=t.stickyStart(); for(let i=0;i<200;i++)t.stickyRun(R,.05); const blobs=mobs.filter(e=>e.active&&e._smId); assert(blobs.length>=1&&blobs.length<=3,'blobs '+blobs.length); assert(blobs.every(b=>b._smN<=12)&&blobs.some(b=>b._smN===12)); assert([thief,el,spl,pack].every(e=>e.active&&!e._smId),'special foes never merge');
  const b=blobs.find(x=>x._smN===12); near(b.hp,12*20*1.3,'hp'); near(b.maxhp,b.hp); near(b.xp,12*2*1.5,'xp'); assert(b.spd<60&&b.dmg>10&&b.scaleX>2&&b.scaleX<2.6);
  t.stickyPop(b); assert.equal(t.stageKills,11); assert.equal(t.kills,11); assert.equal(t.sugarRun,11); assert.equal(ev.loot,1); assert.equal(b._smId,0); t.stickyPop({x:0,y:0,_smId:9,_smN:12}); assert.equal(ev.loot,1,'one box per event');
  // time over: no more merging, living blobs stay, clean end when they are gone
  R.left=0; const g=R.g; for(const e of mobs)if(e._smId)e.active=false; t.stickyRun(R,.05); assert(!t._sticky&&g.dead); }
{ const {t,mobs}=mk(5); for(let i=0;i<6;i++)mobs.push(foe(i*10,0)); const R=t.stickyStart(); t.stickyRun(R,.05); const lab=R.blobs[0].lab; t.mode='mini'; t.stickyRun(R,.05); assert(!t._sticky&&lab.dead&&R.g.dead); }
{ const {t,mobs}=mk(5); for(let i=0;i<8;i++)mobs.push(foe(i*10,0)); const R=t.stickyStart(); t.waveObjective={type:'hunt',done:false}; for(let i=0;i<40;i++)t.stickyRun(R,.05); assert(mobs.every(e=>e.active),'a mission pauses merging'); }
// 4) wiring
assert(src.includes('if(e&&e.active&&e._smId)this.stickyPop?.(e);')&&src.includes('this.stickyTick?.(dt);')&&grab('resetEnemyPresentation').includes('e._smId=0; e._smN=0;'));
assert.equal(src.split('this.clearCrownRoot?.(); this.stickyEnd?.();').length,3,'stage start and end clean up'); assert(src.includes('this._smDone=false;this._smWave=null;'));
assert(grab('spawnElite').includes('e._tough=tg')&&grab('awakenMimic').includes('this.eliteBig(e,2.6)')&&grab('tickGoldMochi').includes('this.foeTough?.(g)')&&grab('fogWraith').includes('this.foeTough?.(e)')&&grab('g2SpawnGolem').includes('this.foeTough?.(e)'));
console.log('sticky-elite-83203: OK');
