const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=__dirname+'/../',src=fs.readFileSync(root+'game.js','utf8');
const names=['hmRedWallet','hmRedAward','hmRedAdmission','hmRedEnter','hmRedStart','hmRedBound','hmRedTick','hmRedAnimTick','hmRedHud','hmRedFinish'];
const method=n=>{const t=src.split('\n  '+n+'(')[1];assert.ok(t,n);return n+'('+t.split(/\n  (?:[A-Za-z_$][\w$]*\(|\/\*)/)[0];};
function sandbox(){
  const Save={data:{tutorialDone:true,splinters:55,hungerStones:3},writes:[],save(x){this.writes.push(x);},endgameUnlocked:()=>true};
  const runs=[],ends=[],events=[];
  const K=vm.runInNewContext('class K{'+names.map(method).join('\n')+'};K',{HM_RED_HP:20,Save,Stats:{end:(_s,r)=>ends.push(r)},Tele:{ev:(_n,v)=>events.push(v)},Sfx:{playStageBgm(){},clear(){},dead(){}}});
  const s=new K(),actor=(x,y)=>({x,y,hp:110,maxhp:110,active:true,spd:36,body:{reset(){}},setPosition(x,y){this.x=x;this.y=y;return this;},setVelocity(){return this;}});
  const gr={clear(){return this;},fillStyle(){return this;},fillRect(){return this;},lineStyle(){return this;},strokeRect(){return this;},lineBetween(){return this;},setDepth(){return this;}};
  Object.assign(s,{state:'menu',stageIndex:1,player:actor(0,0),gridBg:{},startRun:i=>runs.push(i),getPowerGuide:()=>({}),spawnEnemy:()=>actor(180,0),hmRedFloor(){},camWorld:x=>x,add:{graphics:()=>gr},stageTxt:{setText(){}},physics:{pause(){}},hudVisible(){},time:{},hmRedDrawResult(){},hmRedSetupFailed(k){this.failed=k;},grantGear(tier){assert.equal(tier,'rare');this.pay=(this.pay||0)+1;return {};},hurtPlayer(n){this.hurt=(this.hurt||0)+n;}});
  return {s,Save,runs,ends,events};
}
test('Red fragments auto fuse 99+3 into one red stone plus two; legacy resources untouched',()=>{
  const {s,Save}=sandbox();s.hmRedAward(99);assert.equal(s.hmRedWallet().stones,0);
  s.hmRedAward(3);const w=s.hmRedWallet();assert.equal(w.fragments,2);assert.equal(w.stones,1);assert.equal(w.seen,1);
  assert.equal(Save.data.splinters,55);assert.equal(Save.data.hungerStones,3);
});
test('failed arena setup charges nothing; repeated taps do not start a second run',()=>{
  const {s,Save,runs}=sandbox();s.hmRedAward(100);
  assert.equal(s.hmRedEnter('event'),true);assert.equal(s.hmRedEnter('event'),false);assert.deepEqual(runs,[1]);
  assert.equal(s.hmRedWallet().stones,1);
  s.spawnEnemy=()=>null;s.hmRedStart();assert.equal(s.failed,'event');
  assert.equal(s.hmRedWallet().stones,1);assert.equal(Save.writes.filter(Boolean).length,0);
});
test('paid run saves once at combat entry, one free retry on loss, no second refund',()=>{
  const {s,Save,ends}=sandbox();s.hmRedAward(100);s.hmRedEnter('event');s.state='play';s.hmRedStart();
  const w=s.hmRedWallet();assert.equal(w.stones,0);assert.equal(Save.writes.filter(Boolean).length,1);
  s.hmRedFinish(false);s.hmRedFinish(false);assert.equal(w.retry,1);assert.deepEqual(ends,['dead']);
  s.state='menu';s.hmRedEnter('event');s.state='play';s.hmRedStart();assert.equal(w.retry,0);
  s.hmRedFinish(false);assert.equal(w.retry,0);assert.equal(w.wins,0);
});
test('boss pays once; Delve practice spends nothing and never pays Event loot',()=>{
  const {s,events}=sandbox();s.hmRedAward(200);s.hmRedEnter('event');s.state='play';s.hmRedStart();
  s.hmRedFinish(true);s.hmRedFinish(true);assert.equal(s.pay,1);assert.equal(s.hmRedWallet().wins,1);
  s.state='menu';s.hmRedEnter('delve');s.state='play';s.hmRedStart();assert.equal(s.hmRedWallet().stones,1);
  s.hmRedFinish(true);assert.equal(s.pay,1);assert.equal(s.hmRedWallet().wins,1);
  assert.equal(events.at(-1).entry,'practice');
});
test('quit never creates retry; zero funds do not launch paid entry',()=>{
  const {s}=sandbox();assert.equal(s.hmRedEnter('event'),false);
  s.hmRedAward(100);s.hmRedEnter('event');s.state='play';s.hmRedStart();s.hmRedFinish(false,'quit');
  assert.equal(s.hmRedWallet().retry,0);assert.equal(s.hmRedWallet().stones,0);
});
test('rooms do not permit crossing the partition; the center corridor does',()=>{
  const {s}=sandbox();assert.deepEqual([...s.hmRedBound(50,150,-68)],[-48,150]);
  assert.deepEqual([...s.hmRedBound(50,35,-68)],[50,35]);
  assert.deepEqual([...s.hmRedBound(900,-600,68)],[376,-274]);
});
test('vents warn without damage, hit hot side only, then alternate',()=>{
  const {s}=sandbox();s.hmRedEnter('delve');s.state='play';s.hmRedStart();const r=s._mouthRed;
  s.hmRedTick(3.22);assert.equal(r.phase,'warn');assert.equal(s.hurt,undefined);
  s.player.x=100;s.hmRedTick(1.66);assert.equal(r.phase,'hot');assert.equal(s.hurt,undefined);
  s.player.x=-100;s.hmRedTick(.15);assert.equal(s.hurt,17);
  s.hmRedTick(.30);assert.equal(s.hurt,17);
  s.hmRedTick(1);assert.equal(r.phase,'quiet');assert.equal(r.side,1);
});
test('public entry points, distinct boss and legacy currency use candidate source path',()=>{
  assert.match(src,/this\.menuScreen='mouthEvent';this\.buildMenuScreen\(\)/);
  assert.match(src,/Cinder Maw practice · free',\(\)=>this\.hmRedEnter\('delve'\)/);
  assert.match(src,/this\._mouthRed\?\.boss===e[\s\S]{0,300}this\.hmRedFinish\(true\)/);
  assert.match(src,/if\(S\.red\)this\.hmRedAward\(sh\.n\); this\.hmSplinters\(sh\.n\)/);
  for(const cue of ['vo_ruby_hm_red_fragment','vo_ruby_hm_vent_warning']){assert.ok(src.includes("a22Voice?.('"+cue));assert.ok(fs.statSync(root+'assets/audio/acting/'+cue+'.mp3').size>1000);}
  for(const name of ['boss','boss_anim','fragment','vent'])assert.ok(fs.statSync(root+'assets/art/mouth_red/mouth_red_'+name+'.webp').size>1000);
});

test('Mouth chests keep Rift progress and add separate Ember progress only in red encounters',()=>{
  const Chest=vm.runInNewContext('(class Chest{'+method('hmChest')+'})');
  const s=new Chest(),red=[],rift=[];
  s.hmRedAward=n=>red.push(n);
  s.hmSplinters=n=>rift.push(n);
  s.sugarStage=s.sugarRun=0;
  s.hmChest({red:true,full:true,gotSp:0},{x:1,y:2});
  s.hmChest({red:false,full:false,gotSp:0},{x:1,y:2});
  assert.deepEqual(red,[6]);
  assert.deepEqual(rift,[6,3]);
});
