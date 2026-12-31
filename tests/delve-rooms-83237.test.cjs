// v8.3.237 Delve phase 1: the mission is the room (opening → mission + miniboss → boss) · flavor tricks · boss loot boom
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..');
const s=fs.readFileSync(path.join(R,'game.js'),'utf8'),line=re=>{ const m=s.match(re); assert(m,'found '+re); return m[0]; };
const method=n=>{ const i=s.indexOf('\n  '+n+'('); assert(i>0,n); const a=s.indexOf('{',s.indexOf(')',i)); let d=0,j=a; for(;j<s.length;j++){ if(s[j]==='{')d++; else if(s[j]==='}'&&!--d)break; } return s.slice(i+3,j+1); };
const names=['delveRoom','delveRoomSetup','delvePhaseAt','delvePhaseTick','delveRoomMissionStart','delveRoomFrac','delveRoomTick','delveRoomMiniDown','delveRoomWait','delveRoomBossHold','delveRoomMissionDone','delveBossLoot','delveTrickOn','delveTrick','delveShieldMul','delveTrickKill'];
let banners=[],rnd=0.1; const M=Object.create(Math); M.random=()=>rnd;
const ctx=vm.createContext({Math:M,Object,Phaser:{},WAVE_OBJECTIVES:{hunt:{},cleanAir:{},hungersMouth:{}},BOSS_BOMB:{1:{gear:1,piles:12},2:{gear:2,piles:20},3:{gear:3,piles:30}},FOG_WRAITH_PCT:.1,atlasLv:()=>0,Sfx:{},STAGES:[{bossHp:1}],console});
vm.runInContext(line(/const DELVE_MISSIONS=.*/)+'\n'+line(/const DELVE_ROOM=.*/)+'\n'+line(/const DELVE_TRICK=.*/)+'\n'+s.slice(s.indexOf('const DELVE_DEEP='),s.indexOf('function delveRoomKind'))+'\n'+line(/function delveRoomKind.*/)+'\nclass G{'+names.map(method).join('\n')+'}\nthis.G=G;this.DELVE_ROOM=DELVE_ROOM;this.DELVE_MISSIONS=DELVE_MISSIONS;this.DELVE_TRICK=DELVE_TRICK;',ctx);
const {DELVE_ROOM:Q,DELVE_MISSIONS}=ctx,mk=(mission,d=5,type='normal')=>{ const g=new ctx.G(); g.delveDiveLast=()=>true; Object.assign(g,{recipeMode:true,state:'play',mode:'wave',_hunger:0,_hungerT:0,_amapNode:{d,type,mission,flavor:{id:'frosty'}},_delveRun:{risks:[]},stageIndex:0,sugarStage:0,sugarRun:0,player:{x:0,y:0},
  recipeHungerGoal:()=>270,diffMul:()=>({reward:1}),setupWaveObjective(w,o){ g.waveObjective={type:o.forceType,progress:0,target:3}; g.full=g._sigForceFull; },clearWaveObjective(){ g.waveObjective=null; },showBanner:t=>banners.push(t),setupSpawnRates(){},recipeSpawnMods(){},delveDive:()=>null,delveRoomMini(){ g.minis=(g.minis|0)+1; g.boss={active:true,isMini:true}; }}); g.room=g.delveRoomSetup(g._amapNode); return g; };
const run=(g,sec,f)=>{ for(let t=0;t<sec;t+=.25){ g._hungerT+=.25; g.delveRoomTick(.25); f&&f(g); } };
// which nodes are rooms
assert.equal(DELVE_MISSIONS.length,8); for(const t of ['trial','siege','gauntlet','delirium','goldvault','vault','shrine','boss'])assert.equal(mk('hunt',5,t).room,null,t+' keeps its own rules');
{ const g=mk('hunt'); g._delveRun={risks:[]}; g._gateRun={}; assert.equal(g.delveRoomSetup(g._amapNode),null,'Rift Gate is not a room'); }
// opening 15 s, then the full version of the mission; the miniboss comes once at half way; finishing calls the boss at once
{ const g=mk('hunt'); run(g,14.5); assert(!g.waveObjective); assert.equal(g._hunger,0); run(g,1); assert.equal(g.waveObjective.type,'hunt'); assert.equal(g.full,true); assert(!g._sigForceFull);
  g._hungerT=30; g.waveObjective.progress=2; run(g,1); assert.equal(g.minis,1); run(g,5); assert.equal(g.minis,1); assert(g._hunger<270);
  g.delveRoomMissionDone(g.waveObjective,'done'); assert(g.room.done&&!g.room.late); assert.equal(g.sugarRun,40); run(g,.25); assert.equal(g._hunger,270); assert(g.delveRoomBossHold(),'boss waits for a living miniboss'); g.boss=null; g._hungerT=74; assert(g.delveRoomBossHold(),'the room lasts at least 75 s'); g._hungerT=75; assert(!g.delveRoomBossHold()); }
{ const g=mk('grandmasGolem'); run(g,15.5); g.delveRoomMissionDone(g.waveObjective,'done'); run(g,.25); assert.equal(g._hunger,270); g._hungerT=30; assert(g.delveRoomBossHold()); assert.equal(g.minis,1,'the miniboss comes even when the mission ends early'); g.boss=null; assert(g.delveRoomBossHold()); assert.equal(g.minis,1); g._hungerT=76; assert(!g.delveRoomBossHold()); }
{ const g=mk(null); g._hunger=270; g._hungerT=40; assert(g.delveRoomBossHold()&&g.minis===1,'Feast rooms follow the same rule'); }
assert.equal(Q.min,75); assert.equal(Q.rounds.frozenPantry,3);
// time limit: the boss still comes, loot is halved
{ const g=mk('hunt'); run(g,15.5); const o=g.waveObjective; run(g,Q.limit+1); assert(g.room.late&&g.room.done); assert(!g.waveObjective&&o); assert.equal(g._hunger,270); assert.equal(g.delveBossLoot().piles,6); }
// Mouth and Pantry are played in parts
{ const g=mk('hungersMouth'); run(g,15.5); for(let k=1;k<Q.rounds.hungersMouth;k++){ g.delveRoomMissionDone(g.waveObjective,'done'); assert(!g.room.done); run(g,2.5); assert.equal(g.room.round,k+1); assert(g.waveObjective); } g.delveRoomMissionDone(g.waveObjective,'done'); assert(g.room.done); }
{ const g=mk('cleanAir'); run(g,15.5); assert.equal(g.waveObjective.target,75); }
// a Feast room keeps the kill meter; the Elite phase opens at 70%
{ const g=mk(null); assert.equal(g.delveRoomTick(1),false); g.delvePhaseTick(.2); assert(!g.waveAllowsElite); g.eliteAcc=20; g.delvePhaseTick(.72); assert.equal(g.waveAllowsElite,true); assert.equal(g.eliteAcc,3); }
// boss loot by depth
for(const [d,n,p] of [[5,1,12],[15,2,20],[25,3,30]]){ const L=mk('hunt',d).delveBossLoot(); assert.deepEqual([L.boxes,L.piles],[n,p]); }
// tricks: 30% of plain foes, never on Elites; the Frosty shield only covers the front; Sweet splits once
{ const g=mk('hunt'); const e=()=>({x:100,y:0,maxhp:100}); rnd=.29; const a=e(); assert.equal(g.delveTrick(a,'basic'),'frosty'); rnd=.31; assert.equal(g.delveTrick(e(),'basic'),null); rnd=.1; assert.equal(g.delveTrick({...e(),isElite:true},'basic'),null); assert.equal(g.delveTrick(e(),'shooter'),null);
  assert.equal(g.delveShieldMul(a),ctx.DELVE_TRICK.shieldMul); g.player={x:200,y:0}; assert.equal(g.delveShieldMul(a),1);
  let jobs=[],kids=[]; Object.assign(g,{time:{delayedCall:(t,f)=>jobs.push(f)},enemies:{countActive:()=>10},maxLive:110,spawnEnemy:()=>{ const m={setPosition(){},baseScale:1}; kids.push(m); return m; }}); const k={x:0,y:0,maxhp:100,_dvT:'sweet'}; g.delveTrickKill(k); jobs.forEach(f=>f()); assert.equal(kids.length,2); assert.equal(kids[0].hp,40); jobs=[]; g.delveTrickKill({...kids[0],_dvT:'sweet'}); assert.equal(jobs.length,0,'kids never split'); }
// wiring + the three passives without an effect are hidden
for(const t of ["if(this.recipeMode&&this.delveRoomMissionDone?.(o,outcome))return;","if(fromMini&&this.recipeMode&&this.delveRoomMiniDown?.())return;","else if(isBoss&&!e.isDummy&&this.recipeMode)this.delveBossLoot?.();","const ATLAS_HIDDEN=['cartographer','bounty','rarity'];","if(e._dvT&&this.delveTrickMove(e,dt,ang,dd))return;","const TRK=depthTrackShown();"])assert(s.includes(t),t);
console.log('delve-rooms-83237: ok');
// v8.3.239: Splitting Jelly map mod + Sweet trick must not feed each other (13,661 kills in one room on the owner's phone)
{ const fs=require('fs'),p=require('path'),S=fs.readFileSync(p.join(__dirname,'../src/28-game-combat-enemies.js'),'utf8'),a=S.indexOf("if(this.recipeHas('splitter')&&!e._splitKid&&!e._horde){"),b=S.indexOf('e._splitKid=false;',a),W=fs.readFileSync(p.join(__dirname,'../src/23-game-run-waves.js'),'utf8'),i=W.indexOf('  delveTrickKill(e){'),j=W.indexOf('\n  ',W.indexOf('try{ for(let i=0;i<2;i++)',i));
  const G=new Function('DELVE_TRICK','DELVE_DEEP','return class{ jelly(e){ '+S.slice(a,b)+' e._splitKid=false; }\n'+W.slice(i,j)+'\n}')({splitHp:.4,splitXp:.5,tint:{}},{sugar:0,regrow:5,regrowHp:.7}),g=new G(); let n=0,q=[];
  Object.assign(g,{state:'play',mode:'wave',maxLive:1e9,recipeHas:id=>id==='splitter',enemies:{countActive:()=>0},time:{delayedCall:(t,f)=>f()},spawnEnemy(){ if(++n>200)throw Error('endless split'); const m={hp:100,maxhp:100,scaleX:1,baseScale:1,setPosition(){},setScale(){}}; if(!this._dvSplitting)m._dvT='sweet'; q.push(m); return m; }});
  q.push({x:0,y:0,hp:100,maxhp:100,_dvT:'sweet'}); while(q.length){ const e=q.pop(); if(e._dvT)g.delveTrickKill(e); g.jelly(e); }
  require('assert').equal(n,4,'one foe gives at most 2 Sweet + 2 Jelly kids'); assertPool(); function assertPool(){ require('assert').ok(fs.readFileSync(p.join(__dirname,'../src/27-game-hero-skills.js'),'utf8').includes('e._dvKid=false; e._splitKid=false;')); } console.log('split chain ok'); }
// v8.3.240: Delve draws from the Story pile (per-card rates, Atlas ranks, 4 special cards in rooms only)
{ const cfg=['SIT_POOL','CARD_RATE'],pool=[{id:'a',rarity:'common',pattern:'x'},{id:'m',rarity:'mythic',pattern:'y'}],src=method('delveSitPick'),mkp=(roll,rank)=>new Function('SIT_POOL','CARD_RATE','SITU_SPECIAL','situRate','cardRankMul','DELVE_MYTHIC_DEPTH','Math','return class{ '+src+' }')(pool,{common:1.5,mythic:.3},[{id:'horde',name:'Horde Rush',emoji:'w',hint:'h'}],()=>.1,k=>rank[k]||1,10,Object.assign(Object.create(Math),{random:()=>roll}));
  const pick=(roll,d,depth=5,rank={})=>{ const G=mkp(roll,rank),g=new G(); g._amapNode={d:depth,type:'normal'}; return g.delveSitPick(d); };
  assert.equal(pick(.99,{special:true}).sp.id,'horde'); assert.equal(pick(.99,{}).id,'m','special nodes get no special card');
  assert.equal(pick(.8,{}).id,'a'); assert.equal(pick(.8,{},10).id,'m','Mythic x2 from floor 10'); assert.equal(pick(.8,{},5,{'sit:m':3}).id,'m','Atlas card ranks count in Delve');
  assert.notEqual(pick(.99,{special:true,sitSeen:['horde']}).id,'horde','no repeat inside one room'); }
