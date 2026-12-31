// v8.3.221 owner: monsters keep up with the player — wave HP, Hunger Meter, stronger Elites and Hunt targets
const fs=require('fs'),assert=require('assert'),vm=require('vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  (?:\/\*|[A-Za-z_$][\w$]*\()/g;r.lastIndex=i+4;return src.slice(i,r.exec(src).index);};
const K=['ELITE_TOUGH','ELITE_UP','STORY_WAVE_HP','HUNGER','HUNGER_HERALD'].map(k=>new RegExp('const '+k+'=[^\\n]*').exec(src)[0]).join('\n');
const make=o=>Object.assign(vm.runInNewContext(K+'\nconst BOSS_HP_PER_CARD=.02,Sfx={},Save={data:{},save(){}};\n(new (class{'+['eliteBig','eliteUpOn','eliteUp','hungerOn','hungerMax','hungerLv','hungerMul','hungerTick','hungerHerald','hungerHeraldDown','hungerHeraldClear'].map(m).join('')+'})())',{Math}),{stageIndex:10,waveIndex:2,mode:'wave',sugarRun:0,sugarStage:0,usesStoryBudget:()=>true,player:{hp:100,maxhp:100,x:0,y:0}},o);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' vs '+b);
assert.ok(src.includes('ELITE_UP={hp:[2,3,4],dmg:1.3,rareHp:6,rareDmg:1.5},HUNT_UP={hp:2,cap:4.5,dmg:2,cd:1.2}')&&src.includes('STORY_WAVE_HP=[1,1.1,1.3,1.6,1.9,2.2,2.5]')&&src.includes('up:12,hi:.6,lo:.35,downEvery:5,dmg:.15,spd:.04,spawn:.1,sugar:.05,heal:.6'),'owner numbers');
// Elite HP lands on ×2 / ×3 / ×4, C1-1 unchanged, eliteBig still peels the bonus off
for(const [si,old,want] of [[0,1,1],[1,1.3,2],[5,2,3],[10,2.5,4]]){ const g=make({stageIndex:si}),e={hp:100*old,_tough:old,dmg:100}; g.eliteUp(e); near(e.hp,100*want); near(e.dmg,si?130:100); g.eliteBig(e,20); near(e.hp,2000); }
{ const g=make({_noEliteUp:true}),e={hp:5,dmg:5}; g.eliteUp(e); assert.equal(e.hp,5,'Golden Thief unchanged'); }
{ const g=make({usesStoryBudget:()=>false}),e={hp:5,dmg:5}; g.eliteUp(e); assert.equal(e.hp,5,'endgame unchanged'); }
// meter: 12 s above 60% per step, max 5, runs from the first wave of Chapter 2, paused in boss fights
{ const g=make({}); for(let i=0;i<119;i++)g.hungerTick(.1); assert.equal(g._hgr.lv,0); for(let i=0;i<3;i++)g.hungerTick(.1); assert.equal(g._hgr.lv,1); for(let i=0;i<900;i++)g.hungerTick(.1); assert.equal(g._hgr.lv,5);
  near(g.hungerMul('dmg'),1.75); near(g.hungerMul('spd'),1.2); near(g.hungerMul('spawn'),1.5);
  g.sugarRun=100; g.sugarStage=100; g.hungerTick(.1); assert.equal(g.sugarRun,125); assert.equal(g.sugarStage,125); g.hungerTick(.1); assert.equal(g.sugarRun,125,'bonus is not compounded');
  g.mode='boss'; near(g.hungerMul('dmg'),1); g.mode='wave';
  g.player.hp=30; g.hungerTick(.1); assert.equal(g._hgr.lv,4); g.hungerTick(.1); assert.equal(g._hgr.lv,4); for(let i=0;i<55;i++)g.hungerTick(.1); assert.equal(g._hgr.lv,3,'one step every 5 s while in danger');
  g.player.hp=55; for(let i=0;i<200;i++)g.hungerTick(.1); assert.equal(g._hgr.lv,3,'between 35% and 60% nothing changes'); }
for(const o of [{stageIndex:4},{stageIndex:5},{usesStoryBudget:()=>false},{_gateRun:{}}]){ const g=make(o); for(let i=0;i<300;i++)g.hungerTick(.1); assert.equal(g._hgr,null); near(g.hungerMul('dmg'),1); }
// a full meter calls one marked Elite: beat it in 25 s = meter back to 2 and Sugar, too late = nothing is lost and the next comes 30 s later
{ const E=[],gfx=()=>({destroy(){this.x=true;}}),mk=()=>make({add:{graphics:()=>({setDepth:gfx})},camWorld:x=>x,banners:0,showBanner(){this.banners++;},floatText(){},spawnElite(){const e={active:true,x:0,y:0,spd:48};E.push(e);return e;}});
  const go=(g,s)=>{for(let i=0;i<Math.round(s*10);i++)g.hungerTick(.1);}; let g=mk(); go(g,61); assert.equal(g._hgr.lv,5); assert.equal(E.length,0); go(g,11); assert.equal(E.length,1); assert.equal(E[0].spd,72);
  g.hungerHeraldDown({active:true,_hgrH:9}); assert.equal(g._hgr.lv,5,'only the marked one counts'); g.sugarRun=g.sugarStage=40; g.hungerTick(.1); const was=g.sugarRun; g.hungerHeraldDown(E[0]); assert.equal(g._hgr.lv,2); assert.equal(g.sugarRun,was+25); g.hungerTick(.1); assert.equal(g.sugarRun,was+25,'bonus not multiplied');
  g=mk(); E.length=0; go(g,72); assert.equal(E.length,1); go(g,26); assert.equal(E[0]._hgrH,0); assert.equal(g._hgr.lv,5); go(g,20); assert.equal(E.length,1); go(g,12); assert.equal(E.length,2); g.mode='boss'; g.hungerTick(.1); assert.equal(g._hgr.her,null,'gone when the boss comes'); assert.equal(E[1]._hgrH,0); }
// first meets: Easy tops out at 3 in C2-2 and 4 in C2-3, Medium and Hard keep all 5
for(const [si,df,want] of [[6,1,3],[7,1,4],[8,1,5],[6,2,5],[6,3,5]]){ const g=make({stageIndex:si,stageDiff:df,hungerHerald(){}}); for(let i=0;i<900;i++)g.hungerTick(.1); assert.equal(g._hgr.lv,want,si+' '+df); }
{ const g=make({stageIndex:6,floatText(){}}),e={active:true,_hgrH:1,x:0,y:0}; g._hgr={lv:3,her:{e,id:1,t:9,g:{}}}; g.hungerHeraldDown(e); assert.equal(g._hgr.lv,1,'beating the Ravenous One always takes 2 steps off'); }
// healing: full below half HP, 60% above it; max HP gains are not taxed
{ const g=make({}),p=g.player; p.hp=30; g.hungerTick(0); p.hp=45; g.hungerTick(0); near(p.hp,45); p.hp=70; g.hungerTick(0); near(p.hp,62); p.hp=72; g.hungerTick(0); near(p.hp,68); p.maxhp=120; p.hp=88; g.hungerTick(0); near(p.hp,88); p.hp=60; g.hungerTick(0); near(p.hp,60); g.mode='boss'; p.hp=100; g.hungerTick(0); near(p.hp,100); }
{ const g=make({waveIndex:0,stageIndex:6}); g.hungerTick(.1); assert.ok(g._hgr,'starts in C2-2'); }
assert.ok(m('hurtPlayer').includes("dmg*=(this.hungerMul?.('dmg')||1)")&&src.includes("(this.hungerMul?.('spawn')||1)")&&src.includes("*(e.isBoss||e.isMini?1:hgSpd)*"));
assert.ok(src.includes('STORY_WAVE_HP[Math.min(6,Math.max(0,this.waveIndex|0))]')&&m('spawnElite').includes('if(!objective)this.eliteUp?.(e)')&&m('spawnObjectiveElite').includes('cap?HUNT_UP.cap:HUNT_UP.hp')&&m('startStage').includes('this._hgr=null'));
console.log('hunger meter, wave HP, elites ok');
