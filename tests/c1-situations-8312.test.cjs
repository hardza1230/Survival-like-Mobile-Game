// v8.3.12 owner: C1 main missions = a combat situation every wave · side missions = map objects all stage (touch to start)
// Combat Director picks by stage identity × time × enemies on field (not random-only) · no enemy/boss HP scaling from player power in C1
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'(');assert(at>=0,name);const tail=s.slice(at+1),next=/\n  (?:async )?[A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return s.slice(at,at+1+next.index);}
const consts=s.slice(s.indexOf('const C1_COMBAT_PATTERNS='),s.indexOf('// v7.9.50 Card types unlock'));
const ctx={Math,Phaser:{Utils:{Array:{Shuffle:a=>a}},Math:{Clamp:(v,a,b)=>Math.max(a,Math.min(b,v))}},STAGES:[{waves:5,miniAt:2},{waves:5,miniAt:2},{waves:5,miniAt:2},{waves:5,miniAt:2},{waves:5,miniAt:2}],
  Save:{power:()=>9999,data:{stageMastery:Object.fromEntries([...Array(15).keys()].map(i=>[i,1]))}},stageRecommendedPower:()=>100,WAVE_OBJECTIVES:{},SIDE_RATE:1,SIDE_DEAL_N:3,sideDealN:i=>(i|0)===0?2:3,sideKey:m=>(m&&(m.mission||m.key))||''};
vm.createContext(ctx);
vm.runInContext(consts.replace(/^const /gm,'var ')+'\nclass G{'+['sidePool','c1SideDeck','sideRollDeck','chapterCombatPatternScore','chapterCombatPick','getPowerGuide','bossHpMul'].map(method).join('\n')+'\n}\nthis.G=G;',ctx);
const {SIT_POOL,SIT_STAGE_THEME,C1_SIDE_EVENTS,C1_COMBAT_PATTERNS}=ctx;
// every C1 stage: 4 situations (waves 1,2,4,5), valid patterns + goals, readable hint
const formation=method('chapterCombatFormation');
assert.equal(SIT_STAGE_THEME.length,15);   /* v8.3.83 stage pile folded into SIT_POOL; only stage theme weights remain */
const old=SIT_POOL.filter(x=>SIT_STAGE_THEME.some(r=>r.includes(x.pattern)));assert.equal(old.length,15);
for(const x of old){assert(['pack','leader','dodge','lure'].includes(x.goal),x.name);if(x.goal==='lure')continue;assert(x.hint.length>12&&!/[฀-๿]/.test(x.hint+x.name));
  assert(x.pattern==='Last Stand'||formation.includes("'"+x.pattern+"'"),x.pattern);if(x.goal==='leader')assert(['Commander','Shield Carrier'].includes(x.pattern),x.pattern);if(x.goal==='dodge')assert.equal(x.pattern,'Hazard Shift');}
const g=new ctx.G();g.stageIndex=0;
// v8.3.156 side events = gacha: 3 draws WITH repeats from unlocked events (home <= stage), v8.3.256 owner: equal weights, Golem at most once · v8.3.157 C1-1 deals 2
let deck=g.c1SideDeck(0);assert.equal(JSON.stringify(deck.map(e=>e.name)),'["Hunger Herald","Hunger Herald"]');
for(let i=0;i<5;i++)for(let n=0;n<50;n++){const dk=g.c1SideDeck(i);assert.equal(dk.length,i?3:2);assert(dk.every(e=>e.home<=i),'only events met before');assert(dk.filter(e=>e.g2).length<=1,'golem once');}
{let own=0;const N=30000;for(let n=0;n<N;n++)own+=g.c1SideDeck(3).filter(e=>e.home===3).length;assert(Math.abs(own/N/3-.25)<.02,'one pile, equal odds: 1/4 per slot at C1-4: '+own/N/3);}
// v8.3.256 owner: a stage not cleared yet always deals its own new missions, then they join the shared pile
{const keep=ctx.Save.data.stageMastery;ctx.Save.data.stageMastery={};const own=i=>{for(let n=0;n<60;n++){const d=g.c1SideDeck(i);assert.equal(d.length,i?3:0,'first run of C1-1: none');const L=d.filter(e=>e.home===i&&!e.g2).map(e=>e.mission);if(i===5)assert.equal([...new Set(L)].sort().join(),'capture,hunt,purge');else if(i===4)assert.equal(d.filter(e=>e.g2).length,1);else if([1,2,3,6,11,12,13].includes(i))assert(L.length>=1,'first time at '+i);}};for(let i=0;i<15;i++)own(i);ctx.Save.data.stageMastery=keep;
  const seen=new Set();for(let n=0;n<900;n++)for(const m of g.c1SideDeck(14))seen.add(m.mission||'golem');assert.equal(seen.size,12,'every mission is in the late pile: '+[...seen]);}
if(typeof ctx.C2_SIDE_MISSIONS!=='undefined'||/C2_SIDE_MISSIONS/.test(consts)){ ctx.WAVE_OBJECTIVES=ctx.WAVE_OBJECTIVES||{};
  for(let n=0;n<200;n++){const d5=g.c1SideDeck(5);assert.equal(d5.length,3);assert(d5.every(m=>m.home===5||(m.home<5&&m.mission&&m.half===false&&!m.g2)),'v8.3.164 C2: own missions + full C1 side missions');assert(d5.filter(m=>m.g2).length<=1);}
  { const c1m=new Set(); for(let n=0;n<600;n++)for(const m of g.c1SideDeck(8))if(m.home<5)c1m.add(m.mission); assert.deepEqual([...c1m].sort(),['frozenPantry','grandmasPot','hungerHerald','hungersMouth'],'v8.3.164 owner: C1 side missions appear in C2-C3'); }
  for(let i=6;i<15;i++)for(let n=0;n<50;n++){const dk=g.c1SideDeck(i);assert(dk.every(m=>(m.mission||m.g2)&&m.home<=i),'only unlocked missions');}
  let seen=new Set();for(let n=0;n<500;n++)for(const m of g.c1SideDeck(6))seen.add(m.mission||'golem');assert(seen.has('cleanAir')&&seen.has('hunt')&&seen.has('golem'),[...seen].join()); }
// Director: identity weight wins on an even field; full field avoids heavy patterns; last 2 never repeat
Object.assign(g,{maxLive:40,storyLiveCap:()=>40,waveDur:35,waveTimer:30});
const pick=(st,phase,room,recent=[])=>{g.stageIndex=st;return g.chapterCombatPick({recent},phase,room);};
assert.equal(pick(1,'pressure',20),'Pincer','C1-2 identity: pipes on both sides');
assert.equal(pick(0,'warm',20),'Ambush','C1-1 identity: tunnel ambush');
assert.equal(pick(0,'warm',20,['Ambush']),'Stampede','recent pattern is skipped');
g.waveTimer=5;assert(!['Commander','Fortress','Pincer','Last Stand'].includes(pick(3,'escalation',4)),'crowded field → light pattern');
g.waveTimer=5;assert(['Commander','Fortress'].includes(pick(3,'escalation',36)),'empty field late → heavy identity pattern');
assert.equal(pick(0,'escalation',20,[]).length>0,true);
g.stageIndex=3;assert.equal(g.chapterCombatPatternScore('Hazard Shift','escalation',.5,false)>0,true);g.stageIndex=0;assert.equal(g.chapterCombatPatternScore('Hazard Shift','escalation',.5,false),0,'stage minimum still applies');
// no HP/damage scaling from player power or level in C1 continuous combat
g._v83Run=true;g.level=30;let pg=g.getPowerGuide(3);assert.equal(pg.enemyHp,1);assert.equal(pg.enemyDmg,1);g._powerGuide=pg;assert.equal(g.bossHpMul(),1);
g._v83Run=false;g._powerGuide=null;pg=g.getPowerGuide(3);assert.equal(pg.enemyHp,1,'v8.3.114 owner: player power never scales enemies');assert.equal(pg.enemyDmg,1);
// wiring
assert(s.includes('this.startChapterSituationWave?.(w);'));assert(s.includes('else if(!d.delve)this.tickChapterSideObjects(d);'));
assert(!/d\.nextEvent=w===1\|\|w===3/.test(s),'side events no longer start on a timer');
assert(s.includes("this.missionEndRun?.('death');this.clearChapterCombatWave?.(true);")&&s.indexOf("this.missionEndRun?.('death');")>s.indexOf('Revive Candle!'),'objects cleaned on final death, not a passive revive');
console.log('C1 situations: 5×4 combat situations, side objects (own + met), director identity/field/time pick, no power HP scaling passed');
// v8.3.25 Vault Altar popup + bigger Pot ring
{ const src=require('fs').readFileSync('game.js','utf8');
  require('assert').ok(src.includes("if(o.type==='vaultAltar'||(o.type==='ultimatum'&&typeof ULT_POPUP!=='undefined'&&ULT_POPUP)){ S.offer=pick;")&&src.includes('  ultCursePopup(o,S){')&&src.includes("this.physics?.pause?.(); this.state='cinematic';"),'Vault Altar curse popup freezes time');
  require('assert').ok(/const C1_POT_R=95;/.test(src)&&src.includes('<C1_POT_R)e.hold='),'Pot ring radius 95');
  require('assert').ok(src.includes("{mission:'vaultAltar',home:13"),'Vault Altar is the C3-4 stage mission'); }
// v8.3.26 Seasonal Harvest environment event
{ const src=require('fs').readFileSync('game.js','utf8'),A=require('assert');
  A.ok(/const SEASON_ENV_FROM=9,SEASON_ENV_CHANCE=1,SEASON_ENV_EVERY=10;/.test(src)&&src.includes('  seasonEnvPick(i){')&&src.includes('this.seasonEnvPick?.(i);'),'season environment picked per continuous stage');
  A.ok(!src.includes("pattern:'Root Lure'"),'v8.3.200 Root Lure card is gone: the Crown Root is a random event'); }
// v8.3.27 Grandma's Golem (Metamorph)
{ const src=require('fs').readFileSync('game.js','utf8'),A=require('assert');
  A.ok(/G2_DROP_MOB=\.05,G2_SLOTS=6,G2_MAX_INV=18/.test(src),'v8.3.273 owner: 5% mob drop, 6 slots, bag 18');
  A.ok(src.includes("if(e.isBoss){ for(let i=0;i<3;i++)this.g2Take(")&&src.includes("else if(e.isMini){ for(let i=0;i<2;i++)this.g2Drop("),'boss drops 3 epic, miniboss 2 rare');
  A.ok(src.includes('if(this.dist(P.x,P.y,q.x,q.y)<G2_PICK_R)')&&!/g2[^\n]*magnet/i.test(src),'parts stay on the ground until walked over');
  A.ok(src.includes('  g2OvenOpen(o){')&&src.includes('  g2SpawnGolem(o,sel){')&&src.includes("{name:'Patchwork Monster',home:4,key:'gg_oven',icon:'🗿',color:0xf2b06b,types:['tank','tank','fast'],reward:30,g2:true}"),'C1-5 oven opens the new golem popup');
  A.ok(src.includes("{g2:true,home:5,generic:true"),'golem oven can appear as a C2–C3 side object'); }
// v8.3.28 base missions (hunt/purge/capture/cleanAir/breakRoots) run as the main objective in continuous runs and persist across waves
{ const src=require('fs').readFileSync('game.js','utf8'),A=require('assert');
  A.ok(src.includes("const sig=typeof SIG_MISSIONS!=='undefined'&&SIG_MISSIONS.includes(o.def.mission); if(!(sig?this.stackStart?.(o.def.mission,o.def.half&&!this._storyReplay?{half:true}:undefined):this.v83MissionStart(o.def.mission)))return;"),'base missions are not sent to the side stack');
  // v8.3.30 owner 27 Nov: C1 side objects start the full league mission at half time / half target
  for(const [n,m] of [['Hunger Herald','hungerHerald'],['Hunger’s Mouth','hungersMouth'],['Grandma’s Pot','grandmasPot'],['Frozen Pantry','frozenPantry']]){ const e=C1_SIDE_EVENTS.find(x=>x.name===n); A.equal(e.mission,m); A.equal(e.half,true); }
  A.equal(C1_SIDE_EVENTS.find(x=>x.g2).mission,undefined,'golem keeps the oven popup');
  A.ok(src.includes("T=type==='grandmasPot'&&!boss?T0:half?Math.round(T0*C1_SIDE_HALF):T0;")&&src.includes("this._sigForceFull=half;")&&src.includes("o.target=Math.max(1,Math.ceil((o.target||1)*C1_SIDE_HALF)); if(S&&S.rounds)S.rounds=o.target;")&&src.includes("fpFull(){ if(this._sigForceFull)return true;"),'full version, half time and half target');
  A.ok(src.includes("clearWaveObjective(force,outcome='end'){const VM=this._v83Mission;if(!force&&VM&&this._v83Run&&this.waveObjective===VM.o&&!VM.o.done)return;"),'wave change keeps the running mission');
  A.ok(src.includes('  tickV83Mission(){'),'mission expiry / boss end'); }
