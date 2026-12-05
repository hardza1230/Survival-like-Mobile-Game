// v8.3.92 owner (5 Dec): side-mission rewards — preview line, rarity box + beam + slow-mo, left pickup log
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
const constLine=k=>{const m=new RegExp('const '+k+'=[^\\n]*').exec(src);assert(m,k);return m[0];};

// static wiring
const cwo=method('completeWaveObjective');
assert.equal((cwo.match(/this\.msnGive\?\.\(o,/g)||[]).length,3,'main + replay + continuous-run paths drop a box');
assert(!/const _rw=this\._inTutorial\?null:this\.missionRewardGive/.test(cwo),'reward is given inside the box');
assert(method('stackComplete').includes('this.msnGive?.(o,'),'stacked side mission drops a box');
const cl=method('collectLoot');assert.equal((cl.match(/this\.pickupLog\?\.\(/g)||[]).length,3,'sugar, currency and gear are logged');
assert(src.includes('this.pickupLogTick();'),'update ticks the pickup log');
assert(method('missionIntro').includes('this.missionRewardLine(o)'));
assert(method('v83MissionStart').includes('missionRewardLine'),'side mission start banner shows the reward');
assert(method('stackStart').includes('missionRewardLine'));
assert.equal((method('spawnLoot').match(/_msnCollect\?\.push/g)||[]).length,1);
assert.equal((method('spawnCurrencyDrop').match(/_msnCollect\?\.push/g)||[]).length,1);
assert(method('missionLootBurst').includes('this._msnCollect?.push(g)'));

// runtime
const mk=()=>{const o={x:0,y:0,active:true,visible:true,width:40,height:40,displayHeight:0,list:[],
  setDepth(){return o;},setScale(){return o;},setAlpha(){return o;},setOrigin(){return o;},setTint(){return o;},setBlendMode(){return o;},setDisplaySize(){return o;},setScrollFactor(){return o;},
  setVisible(v){o.visible=v;return o;},setPosition(x,y){o.x=x;o.y=y;return o;},setText(t){o.text=t;o.width=String(t).length*7;return o;},destroy(){o.active=false;},add(a){o.list.push(...a);return o;},clear(){},fillStyle(){},fillRoundedRect(){},lineStyle(){},strokeRoundedRect(){}};return o;};
const ctx=vm.createContext({Math,Phaser:{BlendModes:{ADD:1}},Sfx:{orderCue(){}},MISSION_JUICE_STOP:90,GOLD_WAVE_MUL:2,SIG_MISSIONS:[]});
vm.runInContext([constLine('MSN_BOX'),constLine('MSN_BOX_OPEN_MS'),constLine('PICKUP_LOG_ON')].join('\n'),ctx);
const names=['missionSugarPreview','missionBoxTier','missionRewardLine','msnSlowMo','missionBox','pickupLog','pickupLogText','pickupLogLayout','pickupLogDrop','pickupLogTick'];
const C=vm.runInContext('class C{'+names.map(method).join('\n')+'}C',ctx);
function scene(){const q=[];const s=Object.assign(new C(),{W:390,H:780,state:'play',stageIndex:4,waveIndex:2,gameSpeed:1,player:{x:100,y:100},
  physics:{world:{timeScale:1}},add:{image:mk,text:()=>{const t=mk();t.setOrigin=()=>t;return t;},graphics:mk,container:mk},camWorld:x=>x,camUI:x=>x,realTex:()=>true,
  tweens:{add(c){if(c.onComplete&&!c.repeat)q.push({at:s.time.now+(c.duration||0)+(c.delay||0),fn:c.onComplete});},killTweensOf(){}},
  time:{now:0,delayedCall(ms,fn){q.push({at:s.time.now+ms,fn});return {remove(){}};}},
  missionPoint:()=>({x:50,y:60}),missionReward:()=>({k:'gear',n:1,tier:1,txt:'🎁 Gear box (Rare+)'}),vfxHitRing(){},screenFlash(){},burst(){},lootPopIn(){}});
  s.run=ms=>{const end=s.time.now+ms;for(;;){q.sort((a,b)=>a.at-b.at);if(!q.length||q[0].at>end)break;const e=q.shift();s.time.now=e.at;e.fn();}s.time.now=end;};return s;}

{ const s=scene(),o={type:'capture'};
  assert.equal(s.missionBoxTier(o,null,0),'white'); assert.equal(s.missionBoxTier(o,{k:'chaos'},0),'blue'); assert.equal(s.missionBoxTier(o,{k:'gear'},0),'purple'); assert.equal(s.missionBoxTier({_gold:true},null,0),'gold'); assert.equal(s.missionBoxTier(o,{k:'chaos'},5),'gold');
  const line=s.missionRewardLine(o); assert(/🍬 ~\d+/.test(line)&&line.includes('Gear box')&&line.includes('Purple box'),line); }

{ const s=scene(),items=[];
  const res=s.missionBox({type:'capture'},'purple',()=>{ for(let i=0;i<3;i++){ const g=mk(); g.dropType=i?'sugar':'gear'; g._dropBeam=mk(); items.push(g); s._msnCollect?.push(g); } });
  assert(res&&res.got.length===3); assert.equal(s._msnCollect,null);
  assert(items.every(g=>!g.visible&&!g._dropBeam.visible&&g._holdUntil>=MSN_OPEN()),'loot hidden in the box until it opens');
  s.run(130); assert.equal(s.physics.world.timeScale,1/0.35,'slow-mo after the hit-stop'); assert(s._isHitStop);
  s.run(600); assert(items.every(g=>g.visible&&g._dropBeam.visible),'box opens and reveals loot');
  s.run(200); assert.equal(s.physics.world.timeScale,1,'slow-mo restored'); assert(!s._isHitStop); }
function MSN_OPEN(){return vm.runInContext("MSN_BOX_OPEN_MS",ctx);}

{ const s=scene(); s._isHitStop=true; assert.equal(s.msnSlowMo(500),false,'never stacks on a hit-stop'); s._isHitStop=false; s.gameSpeed=2; s.msnSlowMo(100); s.run(150); assert.equal(s.physics.world.timeScale,.5,'restores to the game-speed scale'); }

{ const s=scene(); s.state='menu'; let gave=0; assert.equal(s.missionBox({},'gold',()=>gave++),null); assert.equal(gave,1,'reward still given outside play'); }

{ const s=scene();
  s.pickupLog('sugar',5,'Sugar','ic_sugar','🍬',0xffc6df); s.pickupLog('sugar',7,'Sugar','ic_sugar','🍬',0xffc6df);
  assert.equal(s._pkLog.length,1,'same pickup merges'); assert.equal(s._pkLog[0].t.text,'+12 Sugar');
  for(const k of ['a','b','c','d','e','f'])s.pickupLog('c_'+k,1,k,null,'💠',0x9fe8ff);
  assert.equal(s._pkLog.length,5,'at most 5 rows'); assert.equal(s._pkLog[0].key,'c_b');
  s.time.now=3000; s.pickupLogTick(); s.run(500); assert.equal(s._pkLog.length,0,'rows fade out');
  s.pickupLog('x',1,'X',null,'✨',0xffffff); s.state='menu'; s.pickupLogTick(); assert.equal(s._pkLog.length,0); }

console.log('mission box 8392 ok');
