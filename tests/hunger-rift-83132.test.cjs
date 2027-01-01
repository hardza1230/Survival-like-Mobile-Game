// v8.3.132 Hunger Rift (Rift Gate phase 1, owner 9 Dec): 4-colour Hunger fragments by chapter → coloured stones
// → Event page → long 3-layer run with a colour hazard and a unique (tinted) boss · old splinters split 4 ways · Domain takes any stone
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
function fn(name){const at=s.indexOf('function '+name+'(');assert(at>=0,name);let i=s.indexOf('{',at),dep=0;for(;i<s.length;i++){if(s[i]==='{')dep++;else if(s[i]==='}'&&--dep===0)break;}return s.slice(at,i+1);}
const cfg=s.slice(s.indexOf('const GATE_ON=true'),s.indexOf(';',s.indexOf("GATE_RULE={"))+1);assert(cfg.includes('HFRAG_PER_STONE=60,GATE_LEN=3'),'config');
const ctx={Math,Save:{data:{splinters:203,hungerStones:1},save(){}},delveBestDepth:()=>12};const ctx2={Math,Save:{data:{splinters:450},save(){}}};
vm.runInNewContext(cfg.replace(/^const /,'var ')+';'+['hrData','hrColorOf','hrDef','gateCur','hrStonesAll','hrSeen','gateDepth','domainStones','domainSpendStone'].map(fn).join('\n'),ctx);
// migration: 203 splinters → 50 each, remainder 3 to yellow; old stone untouched
const h=ctx.hrData();assert.equal(JSON.stringify(h.frag),JSON.stringify({y:53,r:50,b:50,g:50}));assert.equal(ctx.Save.data.splinters,0);assert.equal(ctx.Save.data.hungerStones,1);
vm.runInNewContext(cfg.replace(/^const /,'var ')+';'+fn('hrData'),ctx2);const h2=ctx2.hrData();assert.equal(JSON.stringify([h2.frag,h2.stone]),JSON.stringify([{y:54,r:52,b:52,g:52},{y:1,r:1,b:1,g:1}]),'old 450 splinters → 1 stone + 52 of each colour');
assert.deepEqual(['hrColorOf(0)','hrColorOf(4)','hrColorOf(5)','hrColorOf(9)','hrColorOf(10)','hrColorOf(14)','hrColorOf(3,true)'].map(e=>vm.runInContext(e,ctx)),['y','y','r','r','b','b','g'],'colour by chapter, Delve green');
assert.equal(ctx.gateDepth(),12);ctx.delveBestDepth=()=>2;assert.equal(ctx.gateDepth(),5,'min depth 5');
// Domain: plain stone first, then the colour with the most
h.stone.r=2;h.stone.b=1;assert.equal(ctx.domainStones(),4);assert.equal(ctx.domainSpendStone(),true);assert.equal(ctx.Save.data.hungerStones,0);
assert.equal(ctx.domainSpendStone(),true);assert.equal(h.stone.r,1);assert.equal(ctx.domainSpendStone(),true);ctx.domainSpendStone();assert.equal(ctx.domainStones(),0);assert.equal(ctx.domainSpendStone(),false);
// Mouth fragments: colour of the chapter, 60 → stone (v8.3.176, was 100)
const K=vm.runInContext('(class K{'+method('hmSplinters')+'\n'+method('hmFragTag')+'})',ctx);const k=new K(),ban=[];k.showBanner=t=>ban.push(t);k.stageIndex=6;k.recipeMode=false;
h.frag.r=50;k.hmSplinters(25);assert.equal(h.frag.r,15);assert.equal(h.stone.r,1);assert(ban[0].includes('Chili Hunger Stone'),'stone banner');
assert.equal(k.hmFragTag(),'🔴🔮 15/60 → 🔴🪨');k.recipeMode=true;k.hmSplinters(5);assert.equal(h.frag.g,55,'Delve = green');
// gate run: spends the stone, synthetic depth node, 3-layer meter, hazards scale with layer
const G=vm.runInContext('(class G{'+['gateBegin','gateSetupRun','gateTick','gateBossSetup','gatePayout','gateTele'].map(method).join('\n')+'})',Object.assign(ctx,{delveMul:()=>({dmg:1}),delveLoot:()=>({tier:'legend'})}));
const g=new G();g.player={x:0,y:0};g.state='play';const hz=[];g.spawnHazard=(x,y,r,d,c)=>hz.push(r);g.showBanner=()=>{};g.time={delayedCall:()=>{}};
assert.equal(g.gateBegin(),null,'no request');g._gateRequested='b';h.stone.b=0;assert.equal(g.gateBegin(),null,'no stone');
h.stone.b=2;g._gateRequested='b';const R=g.gateBegin();assert.equal(h.stone.b,1,'stone spent on entry');assert.equal(R.k,'b');assert.equal(g._gateRequested,null);
g.gateSetupRun();assert.equal(JSON.stringify([g._amapNode.id,g._amapNode.type,g._amapNode.d]),JSON.stringify(['gate','gate',5]));
g.gateTick(3.1,.1);assert.equal(hz.length,4,'layer 1 shards = 4');assert.equal(R.layer,1);g.gateTick(.01,.4);assert.equal(R.layer,2);g.gateTick(9,.4);assert.equal(hz.length,9,'layer 2 = 5 more');
// boss: tinted, renamed, HP ×1.5
const b={hp:1000,setTint(c){this.t=c;}};g.bossName={setText(t){this.t=t;}};assert.equal(g.gateBossSetup(b),true);assert.equal(b.maxhp,1500);assert.equal(b.t,0x8fd0ff);assert(g.bossName.t.includes('The Frozen Jelly Snail'));
// payout once: sugar ×2, currency, gear, telemetry
const ev=[];ctx.Tele={ev:(n,d)=>ev.push([n,d])};g.sugarStage=100;g.sugarRun=100;let cur=0,gear=[];g.grantCurrencyReward=(n,t)=>cur+=n;g.grantGear=t=>gear.push(t);
g.gatePayout();g.gatePayout();assert.equal(g.sugarStage,200);assert.equal(cur,2);assert.equal(gear.join(),'legend');assert.equal(ctx.Save.data.gateClears,1);assert.equal(ev.length,1);assert.equal(ev[0][0],'gate_end');assert.equal(ev[0][1].ok,true);
// wiring
assert(method('recipeHungerGoal').includes('*(this._gateRun?(typeof GATE_LEN'),'meter ×3');
assert(method('tickRecipeHunger').includes('this.gateTick?.(dt,this._hunger/goal);'),'tick');
assert(method('finishRecipeBoss').includes('this.gatePayout?.();'),'payout');
assert(method('startRecipeRun').includes('domainSpendStone()')&&method('startRecipeRun').includes('this.gateBegin?.();')&&method('startRecipeRun').includes('this.gateSetupRun?.();'),'run start');
assert(s.indexOf("if(this._gateRun&&this.recipeMode&&this.gateBossSetup?.(b))return;")>0&&s.indexOf("if(this._gateRun&&this.recipeMode&&this.gateBossSetup?.(b))return;")<s.indexOf('if(this.delveGuardianBoss?.(b))return;'),'boss hook before the Delve guardian');
assert(s.includes("b._gateBoss&&typeof hrDef==='function'?hrDef(b._gateBoss).boss:b._delveGuard?"),'boss bar keeps the Rift name');
assert(s.includes('*(this._frHasteT>0?1.35:1)*(this._gateSpd||1)*(this.wardSpd?.()??1)*(this.cardSpd?.()??1);'),'honey slow');
assert(method('buildEvent').includes("this.menuScreen='gate'")&&method('buildGate').includes('this.startGate(C.k)'),'event entry + gate screen');
assert(method('startGate').includes("uid:'gate',node:null,theme:C.theme"),'start gate');
console.log('hunger-rift-83132 ok');

// A failed Event load must never turn the next Delve into a paid Rift.
{
  const window={}, calls=[];
  const Scene=vm.runInNewContext('(class Scene{'+['startGate','stageLoadFailure','cancelMissionEntry','gateBegin','hmUpdateRedTag'].map(method).join('\n')+'})',{window,Save:{save(){}},GATE_ON:true,hrData:()=>h,hrDef:()=>({theme:2}),gateDepth:()=>5});
  const scene=Object.assign(new Scene(),{state:'menu',startRun:i=>calls.push(i),buildMenuScreen(){}});
  let retry,back;
  window.GameLoader={error(_msg,a,b){retry=a;back=b;}};
  h.stone.b=2;
  assert(scene.startGate('b'));
  assert.equal(scene.startGate('b'),false);
  scene.stageLoadFailure(2);
  back();retry();
  assert.equal(scene._recipeRequested,null);
  assert.equal(scene._farmFocusRequested,null);
  assert.equal(scene.gateBegin(),null);
  assert.equal(h.stone.b,2);
  assert.deepEqual(calls,[2]);
  assert(scene.startGate('b'));
  scene.stageLoadFailure(2);
  retry();retry();back();
  assert.deepEqual(calls,[2,2,2]);
  assert.equal(scene.gateBegin().k,'b');
  assert.equal(h.stone.b,1);
  assert.equal(scene.gateBegin(),null);
  window.GameLoader=null;
  scene._recipeRequested={uid:'ordinary'};
  scene.stageLoadFailure(2);
  assert.equal(scene._recipeRequested.uid,'ordinary');
  scene._recipeRequested=null;
  scene._mouthRedRequest='event';
  scene.stageLoadFailure(1);
  assert.equal(scene._mouthRedRequest,null);
  const tagHud={active:true,setText(v){this.text=v;},setPosition(){return this;},setVisible(v){this.visible=v;}};
  Object.assign(scene,{W:320,add:{text(){}},camUI(){},hmRedWallet:()=>({fragments:7,stones:1}),hmFragTag:()=>'🟡🔮 29/100'});
  scene.hmUpdateRedTag({red:true,tagHud});
  assert.match(tagHud.text,/Ember 7\/100.*\nRift .*29\/100/);
  scene.hmUpdateRedTag({red:false,tagHud});
  assert.equal(tagHud.visible,false);
}

// Phase 2. Exercise the actual save, entry, combat and reward methods together.
{
  const state={Save:{data:{hungerStones:2,sideGates:{shards:47,marks:{r:-9}}},save(){}},
    GATE_ON:true,GATE_BOSS_HP:1.5,GATE_REWARD:{cur:3,box:1,sugar:2},WORLD:4000,inMapPt:(x,y,m=80)=>{const L=2000-m;return [Math.max(-L,Math.min(L,x)),Math.max(-L,Math.min(L,y))];},HUNT_THROW_CD:1,
    Phaser:{Utils:{Array:{Shuffle:a=>a}}},GATE_RULE:{shards:{},lava:{}},Math};
  const methods=['startGate','cancelMissionEntry','gateBegin','gateBossSetup','gatePayout','pantryShard',
    'hunterAssign','hunterReward','hunterAttack','crackSoul','kitchenApply','ggDown','hhShellBlock','sideBossTick','frostRow'];
  const src=s.slice(s.indexOf('const RIFT_HUNTERS='),s.indexOf('function delveLoot('));
  const {Scene,sideWallet,RIFT_HUNTERS}=vm.runInNewContext(src+'\n'+fn('hrData')+'\nclass Scene{'+methods.map(method).join('\n')+'\n};({Scene,sideWallet,RIFT_HUNTERS})',state);
  const x=Object.assign(new Scene(),{state:'menu',startRun(){},stageIndex:3,player:{x:20,y:30},sugarStage:0,sugarRun:0});
  const w=sideWallet();assert.equal(w.marks.r,0);const jar={};x.pantryShard(jar);x.pantryShard(jar);
  assert.deepEqual([w.keys,w.shards],[1,2]);assert(x.startGate('pantry'));assert.equal(w.keys,1);
  x.cancelMissionEntry();assert.equal(x.gateBegin(),null);assert.equal(w.keys,1);
  assert(x.startGate('pantry'));assert.equal(x.startGate('pantry'),false);
  x.gateBegin();assert.equal(w.keys,0);assert.equal(state.Save.data.hungerStones,2);
  const b={hp:100,active:true};x.gateBossSetup(b);x.boss=b;x.state='play';let ice=0;
  x.spawnHazard=()=>ice++;x.sideBossTick(3);assert.equal(ice,8);x.state='menu';x.cancelMissionEntry();
  const objective={},seen=new Set();
  for(let i=0;i<7;i++){
    const e={};x.hunterAssign(objective,e);seen.add(e._hunter.k);
    x.hunterReward({},e);x.hunterReward(objective,e);x.hunterReward(objective,e);
  }
  assert.equal(seen.size,7);assert.deepEqual(Object.values(w.marks),Array(7).fill(1));
  assert(!x.startGate('hunt2'));assert(x.startGate('hunt1'));w.marks.g=0;
  assert.equal(x.gateBegin(),null);assert.equal(w.marks.r,1);x.cancelMissionEntry();
  for(let tier=1;tier<=4;tier++){
    for(const h of RIFT_HUNTERS)w.marks[h.k]=tier;
    assert(x.startGate('hunt'+tier));x.gateBegin();assert.deepEqual(Object.values(w.marks),Array(7).fill(0));
    let paid=0;x.grantCurrencyReward=n=>paid+=n;
    x.gatePayout();x.gatePayout();assert.equal(paid,[3,6,10,14][tier-1]);x.cancelMissionEntry();
  }
  let dash=0,blast=0,lob=0,blink=0;const shots=[];
  x.tweens={add:()=>dash++};x.spawnHazard=()=>blast++;x.huntLob=()=>lob++;
  x.foeShot=()=>{const b={};shots.push(b);return b;};
  const rival={x:10,y:15,setPosition:()=>blink++};
  for(const h of RIFT_HUNTERS)x.hunterAttack(rival,h,10);
  assert.deepEqual([dash,blast,lob,blink,shots.length,shots.filter(b=>b.frost).length],[1,3,1,1,12,2]);
  const c=x._crack={tag:'cr',souls:0,soulGoal:30};
  for(const e of [{_hcTag:'stale'},{isMini:true},{isElite:true},{isElite:true}]){
    const q={active:true,_hcTag:'cr',...e};x.crackSoul(q);x.crackSoul(q);
  }
  assert(c.portal);assert.equal(c.souls,30);let loot=0;x.spawnLoot=()=>loot++;
  const keeper={active:true,_soulBoss:true,_hcTag:'cr'};x.crackSoul(keeper);x.crackSoul(keeper);assert.equal(loot,1);
  const e={hp:100,spd:100,dmg:20},S={kitchen:true,golem:e,phase:'fight',parts:['head','arms'],seasonings:['salty','spicy','bitter'],sides:[],bonus:55,flavor:4};
  x.kitchenApply(e,S);assert.deepEqual([e.hp,e.dmg,e._hhShell],[130,25,3]);
  for(let i=0;i<3;i++){x.elapsed=i;assert(x.hhShellBlock(e));}assert(!x.hhShellBlock(e));
  x.ggGoldLoot=()=>{};x.ggDown(e,{},S);x.ggDown(e,{},S);
  assert.equal(S.phase,'serve');assert.equal(S.flavor,18);assert.equal(x.sugarRun,Math.round(14*1.7*1.55));
  console.log('Side gates, seven marks, soul gate and Kitchen: PASS');
}

{
  const data=s.slice(s.indexOf('const KITCHEN_FLAVORS='),s.indexOf(';',s.indexOf('const GOLEM_PARTS='))+1);
  const methods=['kitchenStart','kitchenTick','kitchenEffects','kitchenApply','ggSetup','ggList','ggPick','ggTick','ggAsk','ggBake','ggSpawnGolem','ggDown','sigOnKill','gpTick','gpCard'];
  const ctx={GG_GOLD:0,GG_REASK:15,WORLD:4000,TAU:2*Math.PI,Phaser:{Utils:{Array:{Shuffle:a=>a}},Math:{Clamp:(x,l,r)=>Math.max(l,Math.min(x,r))}},Save:{data:{}}};
  const Scene=vm.runInNewContext(data+'\nclass Kitchen{'+methods.map(method).join('\n')+'\n};Kitchen',ctx);
  const obj=()=>new Proxy({},{get:(t,k,r)=>()=>r});
  for(const type of ['grandmasGolem']){   // v8.3.187 the Pot no longer becomes a Golem fight
    const o={type},S={type,phase:'ritual',half:true,flavor:5,foes:[],round:1,rounds:1,rt:0,spices:[],spice:5};
    const sc=Object.assign(new Scene(),{waveObjective:o,_sig:S,player:{x:0,y:0},stageIndex:4,sugarStage:0,sugarRun:0,
      fpFull:()=>false,objectivePosition:()=>({x:0,y:0}),add:{text:obj,circle:obj},sigAdd:t=>t,sigArt:obj,
      sigSpawnAt:()=>({x:0,y:0,active:true,hp:100,maxhp:100,dmg:20,spd:100}),sigNear:()=>true,
      msnChoice(P){sc.ask=P;return true;},dist:()=>0,ggGoldLoot(){},gpTable(o,S){S.phase='table';},ggCarrier(){}});
    sc.kitchenStart(o,S);
    assert.equal(S.phase,'collect');assert.equal(S.sides.length,3);
    S.parts=S.want.map(p=>p.k);sc.kitchenTick(1,o,S);assert.equal(S.phase,'collect','asks first');sc.ask.cards.forEach(c=>{c.q.on=true;});sc.ask.onPick(0);
    assert.equal(S.phase,'fight');assert.equal(S.bonus,50);
    const e=S.golem;assert.equal(e.dmg,25);assert.equal(e.spd,120);
    sc.sigOnKill(e);sc.sigOnKill(e);assert.equal(S.phase,'serve');assert.equal(S.flavor,23);
    sc.kitchenTick(.1,o,S);assert.equal(S.phase,'table');
  }
  console.log('Golem Kitchen: gather, season, bake, defeat and serve passed');
}

// Heart Seed, Grudge and temporary Crack slots share a save but spend independently.
{
  const item={uid:'test',slot:'ring'},Save={data:{sideGates:{seedBoard:['bogus'],gems:{Ruby:-1}}},save(){},
    gearItem:()=>item,equippedGearItem:()=>item};
  const env={Save,GATE_ON:true,GATE_BOSS_HP:1,GATE_REWARD:{cur:3,box:1,sugar:2},Math:Object.create(Math)};
  const methods=['openRawStones','startGate','cancelMissionEntry','gateBegin','seedStart','seedExplore','gateBossSetup','sideBossTick','gatePayout','gateTele','recipeHas','crackDrop','crackCleared','setJewel','clearJewels'];
  const src=s.slice(s.indexOf('const RIFT_HUNTERS='),s.indexOf('function delveLoot('));
  const {Scene,sideWallet,seedSocket,seedLayout,weaveMark,jewelSlots,CRACK_JEWELS}=vm.runInNewContext(src+'\n'+fn('hrData')+'\nclass Scene{'+methods.map(method).join('\n')+'\n};({Scene,sideWallet,seedSocket,seedLayout,weaveMark,jewelSlots,CRACK_JEWELS})',env);
  const x=Object.assign(new Scene(),{state:'menu',startRun(){},player:{x:0,y:0,hp:40,maxhp:100,dmgMul:1,armor:0},_rawStones:8});
  const w=sideWallet();assert.equal(w.seedBoard.length,16);assert.equal(w.seedBoard[0],null);
  env.Math.random=()=>0;x.openRawStones();x.openRawStones();assert.equal(w.gems.Ruby,8);
  for(let i=0;i<4;i++)assert(seedSocket(i,'Ruby'));
  for(const [j,name]of ['Diamond','Moonstone','Emerald','Onyx'].entries()){w.gems[name]=1;assert(seedSocket(j+4,name));}
  assert.equal(seedLayout(w.seedBoard).same,1);assert.equal(seedLayout(w.seedBoard).lines,2);
  assert(seedSocket(0,'Ruby'));assert.equal(w.gems.Ruby,5);assert(!x.startGate('seed'));assert(seedSocket(0,'Ruby'));
  assert(x.startGate('seed'));x.cancelMissionEntry();assert.equal(w.seedBoard.filter(Boolean).length,8);
  assert(x.startGate('seed'));const G=x.gateBegin();assert(!w.seedBoard.some(Boolean));assert.equal(G.seed.chests,4);
  x.recipeMode=true;assert(x.recipeHas('noheal'));let drops=0,shots=0;
  Object.assign(x,{time:{delayedCall(){}},add:{text:()=>({setOrigin(){return this},setDepth(){return this},destroy(){}})},camWorld:q=>q,
    spawnLoot:()=>drops++,sugarStage:0,sugarRun:0,foeShot:()=>shots++,stageIndex:5,state:'play'});
  x.seedStart(G);assert.equal(G.treasures.length,4);x.seedExplore(G,G.treasures[0]);x.seedExplore(G,G.treasures[0]);assert.equal(drops,1);
  x.boss={hp:100,active:true};x.gateBossSetup(x.boss);assert.equal(x.boss._hhShell,3);x.sideBossTick(4);assert.equal(shots,10);
  const awards=[];x.grantGear=t=>awards.push(t);x.gatePayout();x.gatePayout();assert.deepEqual(awards,['epic','legend','epic']);
  const reserve={seed:{count:{Pearl:1},chests:0}};x._gateRun=reserve;x.player.hp=100;x.seedStart(reserve);
  x.player.hp=95;x.seedExplore(reserve,x.player);assert.equal(x.player.hp,100);assert.equal(reserve.healReserve,10);
  x.player.hp=80;x.seedExplore(reserve,x.player);assert.equal(x.player.hp,90);assert.equal(reserve.healReserve,0);
  w.marks.r=w.marks.g=1;assert(weaveMark(item.uid,'r'));assert(!weaveMark(item.uid,'g'));assert.equal(w.marks.g,1);
  assert(weaveMark(item.uid,'g','r'));assert.equal(item.grudge,'g');assert.equal(w.marks.g,0);
  const c={brute:{_soulBoss:true}};x.crackDrop(c,c.brute);assert.equal(jewelSlots(w),0);
  x.crackCleared();assert.equal(jewelSlots(w),1);c.brute={};x.crackDrop(c,c.brute);assert.equal(jewelSlots(w),3);
  x.setJewel(0,CRACK_JEWELS[0]);assert.equal(x.player.dmgMul,1.04);
  x.setJewel(0,CRACK_JEWELS[4]);assert.equal(x.player.dmgMul,1);assert.equal(x.player.armor,1);
  x.clearJewels();assert.equal(x.player.armor,0);assert.equal(x._jewelQueue.length,0);assert.equal(jewelSlots(sideWallet()),3);
  console.log('Heart Seed, Grudge and Crack slots passed');
}
