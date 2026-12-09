// Production methods, run in isolation with a fake renderer, scheduler, and telemetry sink.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const game=fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8');
function method(name){
  const start=game.indexOf('\n  '+name+'('); assert.ok(start>0,name);
  const rest=game.slice(start+2),end=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(rest);
  assert.ok(end,name); return rest.slice(0,end.index);
}
function fixture(options={}){
  const events=[],banners=[],timers=[],loot=[];
  const methods=['expireWaveObjective','clearWaveObjective','missionTele','missionEndRun','finishTrialFailure','ultFinish','completeWaveObjective','stackEnd','stackRun','stackComplete','g2GolemDown','g2Clear'];
  const C=vm.runInNewContext('class C{'+methods.map(method).join('\n')+'};C',{
    Sfx:new Proxy({},{get:()=>()=>{}}),Tele:{ev:(name,d,stage)=>events.push({name,d,stage})},window:{__qaBot:options.bot},
    TAU:Math.PI*2,MISSION_HALF_AT:.5,MISSION_HUNGER:.16,GOLD_WAVE_MUL:2,WAVE_WRAP:8,
  });
  const scene=Object.assign(new C(),{
    elapsed:42,stageIndex:5,waveIndex:2,mode:'wave',sugarStage:0,sugarRun:0,_hunger:0,
    time:{now:1,delayedCall:(_,fn)=>timers.push(fn)},
    clearWaveEvent(){},killPurifyWisp(){},diffMul:()=>({reward:1}),recipeHungerGoal:()=>100,
    showBanner(...args){banners.push(args);},ultPadsClear(){},missionLootBurst:(_,su)=>loot.push(su),
  });
  const say=()=>banners.map(b=>b[0]).join('\n'),report=()=>events.at(-1)?.d;
  return {scene,events,banners,timers,loot,say,report};
}
const objective=(type='hunt',progress=0,target=4)=>({type,progress,target,_teleT:30,_teleW:1,_teleStage:4});
const trialRound=()=>({pot:95,boxes:3,x:0,y:0});
test('timeout below half is missed, awards nothing and cannot report success',()=>{
  let {scene,events,report,say}=fixture(); scene.waveObjective=objective('hunt',1);
  scene.expireWaveObjective();scene.missionEndRun();
  assert.equal(scene.sugarRun,0);assert.equal(events.length,1);assert.match(say(),/mission missed/);
  assert.deepEqual([report().ok,report().how,report().outcome,report().sec,report().wave,events[0].stage],[false,'end','timeout',12,1,4]);
});
test('timeout at half pays and records only the consolation',()=>{
  let {scene,events,report,say,loot}=fixture();scene.waveObjective=objective('hunt',2);
  scene.expireWaveObjective();scene.missionEndRun();
  assert.equal(events.length,1);assert.ok(scene.sugarRun>0);assert.deepEqual(loot,[scene.sugarRun]);assert.match(say(),/half reward/);
  assert.deepEqual([report().ok,report().outcome,report().reason,report().sugar],[false,'partial','timeout',scene.sugarRun]);
});
test('Delve trial failure retains half the pot and boxes, receives no clear bonus or Hunger',()=>{
  let {scene,events,say,report,loot}=fixture();let o=scene.waveObjective=objective('ultimatum',3);
  o._rw={k:'gear'}; Object.assign(scene,{recipeMode:true,_amapNode:{d:5},_recipeMission:{done:false},_hunger:23,spawnLoot:()=>({}),lootHold:()=>{boxes++;}});
  let boxes=0;
  scene.ultFinish(o,trialRound(),'fail');
  scene.missionEndRun('death');
  assert.equal(scene._recipeMission,null);assert.equal(scene._hunger,23);assert.equal(scene.sugarRun,47);assert.deepEqual(loot,[47]);assert.equal(boxes,1);
  assert.match(say(),/Trial failed/);assert.doesNotMatch(say(),/Mission complete|Hunger \+/);assert.equal(events.length,1);
  assert.deepEqual([report().ok,report().how,report().outcome,report().reason,report().src,report().sugar,report().rw],[false,'end','partial','trial_failed','delve',47,null]);
});
test('Delve cash-out keeps previous progression and economics, without a full-clear report',()=>{
  const {scene,report,say}=fixture();let o=scene.waveObjective=objective('ultimatum',3);
  Object.assign(scene,{recipeMode:true,_amapNode:{d:5},_recipeMission:{done:false},_hunger:0});
  scene.ultFinish(o,trialRound(),'take');
  assert.equal(scene._recipeMission.done,true);assert.equal(scene._hunger,16);assert.equal(scene.sugarRun,135);
  assert.match(say(),/cashed out/);assert.doesNotMatch(say(),/Mission complete|Trial conquered/);
  assert.deepEqual([report().ok,report().outcome,report().sugar],[false,'cash_out',135]);
});
test('full Trial clear still grants progression and successful outcome',()=>{
  let {scene,report,say}=fixture();let o=scene.waveObjective=objective('ultimatum',4);
  Object.assign(scene,{recipeMode:true,_amapNode:{d:5},_recipeMission:{done:false}});
  scene.ultFinish(o,trialRound(),'clear');
  assert.equal(scene._hunger,16);assert.match(say(),/Trial conquered/);
  assert.deepEqual([report().ok,report().outcome],[true,'done']);
});
test('stack timeout, stack success and stacked trial failure each emit exactly once',()=>{
  for(const [action,outcome,sugar] of [['timeout','timeout',0],['done','done',22],['fail','partial',47]]){
    const {scene,events,report,say,timers}=fixture(); const main=scene.waveObjective=objective('hunt');
    const o=Object.assign(objective(action==='fail'?'vaultAltar':'grandmasPot'),{_teleSrc:'side',_telePath:'stack'});
    scene._stack={o};
    if(action==='timeout')scene.stackEnd(true,'timeout');
    if(action==='done')scene.stackRun(()=>scene.completeWaveObjective());
    if(action==='fail')scene.stackRun(()=>scene.ultFinish(o,trialRound(),'fail'));
    timers.forEach(fn=>fn()); scene.stackEnd(false);
    assert.equal(scene.waveObjective,main);assert.equal(scene._stack,null);assert.equal(events.length,1);
    assert.deepEqual([report().outcome,report().src,report().path,report().sugar],[outcome,'side','stack',sugar]);
    if(action==='fail')assert.doesNotMatch(say(),/Side mission complete/);
  }
});
test('death then abandon cleanup marks normal, stack, and Golem once with source and QA flag',()=>{
  const {scene,events}=fixture({bot:true});
  scene.waveObjective=Object.assign(objective(),{_teleSrc:'side',_telePath:'side'});
  scene._g2={picks:[],golem:{mission:Object.assign(objective('grandmasGolem'),{_teleSrc:'side',_telePath:'golem'})}};
  scene._stack={o:Object.assign(objective('grandmasPot'),{_teleSrc:'side',_telePath:'stack'})};
  scene.missionEndRun('death');scene.g2Clear();scene.clearWaveObjective(true);scene.missionEndRun();
  assert.deepEqual(events.map(x=>x.d.path).sort(),['golem','side','stack']);
  assert.ok(events.every(x=>x.d.how==='death'&&x.d.outcome==='death'&&x.d.bot&&!x.d.ok));
});
test('Golem defeat reports payout, outcome and origin once',()=>{
  const{scene,events,report}=fixture(); const e={_g2Id:42};
  scene._g2={picks:[],golem:{id:42,kinds:['a'],e,pts:4,mission:Object.assign(objective('grandmasGolem'),{_teleSrc:'side',_telePath:'golem'})}};
  scene.g2GolemDown(e);scene.g2Clear();scene.missionEndRun('death');
  assert.equal(events.length,1);assert.deepEqual([report().type,report().path,report().outcome,report().sugar],['grandmasGolem','golem','done',100]);
});

test('death in a stacked mission callback ends both objectives, then safely restores context',()=>{
  const {scene,events}=fixture();
  const main=scene.waveObjective=objective('hunt'),sub=Object.assign(objective('grandmasPot'),{_teleSrc:'side',_telePath:'stack'});
  scene._stack={o:sub}; scene.stackRun(()=>{ scene.missionEndRun('death');scene.missionEndRun();assert.equal(scene.waveObjective,sub);});
  assert.equal(scene._stack,null);assert.equal(scene.waveObjective,main);assert.equal(scene._stackSwap,false);
  assert.deepEqual(events.map(x=>[x.d.type,x.d.outcome]),[['hunt','death'],['grandmasPot','death']]);
});
test('tutorial objective is never tracked, even after the tutorial flag clears during teardown',()=>{
  const {scene,events}=fixture(); const o=Object.assign(objective('hunt'),{_teleTutorial:true});
  assert.equal(scene.missionTele(o,'end'),false);assert.equal(events.length,0);
});
