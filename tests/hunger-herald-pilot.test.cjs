const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const names=['hhChargeEligible','hhMutate','hhChargeRelease','hhChargeMove','hhChargeGuide','hhUpdateTag','hhPresentationClear','heraldHud','resetEnemyRuntime','sigOnKill'];
const meth=n=>{const tail=src.split('\n  '+n+'(')[1];assert.ok(tail,n);return n+'('+tail.split(/\n  (?:[A-Za-z_$][\w$]*\(|\/\*)/)[0];};
const K=vm.runInNewContext(src.slice(src.indexOf('const HH_MUT='),src.indexOf('const STRICT_LOAD_PARALLEL'))+
  '\nclass K{'+names.map(meth).join('\n')+'};K',{HH_EMPOWER_GOAL:12,HH_GEAR_AT:8,ASSET_SHEETS:{}});
const scene=()=>{
  const s=new K(), S={t:0,chargeFoes:new Set()}, e=(x=0,y=0,basic=true)=>({x,y,_hhBasic:basic,_hhPow:true,active:true,setVelocity(x,y){this.vx=x;this.vy=y;}});
  s.stageIndex=0;s.player={x:168,y:0};s.hints=[];s.floatText=(_x,_y,t)=>s.hints.push(t);s.hhMutDeath=()=>{};
  return {s,S,e};
};
test('only eligible basic ants get Curse Rush; legacy pools unchanged',()=>{
  const {s,S,e}=scene(),normal=e(),shooter=e(0,0,false),mini={...e(),isMini:true};
  assert.equal(s.hhMutate(normal,S),'charge');assert.equal(S.chargeFoes.size,1);
  for(const foe of [shooter,mini,e()])assert.match(s.hhMutate(foe,foe===shooter||foe===mini?S:null),/^(shell|bloat|split)$/);
  assert.equal(s.hhMutate(normal,S),null);
});
test('locked path, visible telegraph, no simultaneous charge, and recovery',()=>{
  const {s,S,e}=scene(),a=e(),b=e(0,8);
  const moves=[];s.enemyAction=(_e,kind)=>moves.push(kind);
  assert.equal(s.hhChargeMove(e(),1),false);
  s.hhMutate(a,S);s.hhMutate(b,S);
  assert.equal(s.hhChargeMove(a,.65),true);assert.equal(a.vx,0);assert.equal(a._hhCharge.phase,'wind');
  assert.equal(s.hhChargeMove(b,.65),false);assert.equal(S.chargeOwner,a);
  const guide=[];s.hhChargeGuide({lineStyle(){},lineBetween(...xy){guide.push(xy);}},S);assert.equal(guide.length,8);
  s.player.y=85; // the dash must not track the player after the telegraph appears
  s.hhChargeMove(a,.33);assert.equal(a.vx,0);
  s.hhChargeMove(a,.36);assert.equal(a._hhCharge.phase,'dash');assert.ok(a.vx>0);assert.equal(a.vy,0);
  a.x=192;s.hhChargeMove(a,.016);assert.equal(a._hhCharge.phase,'recover');assert.equal(a.vx,0);
  s.hhChargeMove(a,.49);assert.equal(S.chargeOwner,null);assert.equal(s.hhChargeMove(b,.016),false);
  S.t+=.46;s.hhChargeMove(b,.016);assert.equal(S.chargeOwner,b);
  assert.deepEqual(moves,['windup','dash','windup']);
  assert.equal(s.hints.filter(t=>t.includes('step sideways')).length,1);
});
test('enemy kill hook counts a mutated kill only once and releases its slot',()=>{
  const {s,S,e}=scene(),a=e();s.waveObjective={type:'hungerHerald',done:false};s._sig=S;
  s.hhMutate(a,S);s.hhChargeMove(a,1);a._hhOwner=S;
  s._sig={};s.sigOnKill(a);assert.equal(a._hhPow,true,'unrelated concurrent mission cannot consume the kill');
  s._sig=S;s.sigOnKill(a);s.sigOnKill(a);
  assert.equal(S.powKills,1);assert.equal(S.mutKills,1);assert.equal(S.chargeOwner,null);
  assert.equal(a._hhCharge,null);assert.ok(s.hints.includes('💜 +1'));
});
test('right HUD fits its anchor after resize, updates, then disappears on cleanup',()=>{
  const {s,S,e}=scene(),a=e();s.hhMutate(a,S);s.hhChargeMove(a,1);s.hhChargeMove(a,1);
  const stub={active:true,text:'',setOrigin(x){this.edge=x;return this;},setDepth(){return this;},setScrollFactor(){return this;},
    setText(t){this.text=t;return this;},setPosition(x,y){this.x=x;this.y=y;return this;},setVisible(){return this;},destroy(){this.active=false;}};
  s.state='play';s.W=320;s.barG={visible:true};s._hudBottom=112;s._safeR=20;s.add={text:()=>stub};s.camUI=x=>x;
  s.hhUpdateTag(S,5.2);assert.equal(stub.text,'💜 0/12 · 6s');assert.equal(stub.x,300);assert.equal(stub.edge,1);assert.ok(stub.y>112);
  S.powKills=8;s.W=390;s.hhUpdateTag(S,4.8);assert.equal(stub.text,'💜 8/12 · 5s · 🎁');assert.equal(stub.x,370);
  s.hhPresentationClear(S);assert.equal(a.vx,0);assert.equal(a._hhCharge,null);assert.equal(S.chargeFoes.size,0);assert.equal(stub.active,false);
});
test('interruption releases the lane and pooled enemies do not inherit the curse',()=>{
  const {s,S,e}=scene(),a=e();s.hhMutate(a,S);s.hhChargeMove(a,1);s.hhChargeRelease(a);
  assert.equal(a._hhCharge.phase,'ready');assert.equal(S.chargeOwner,null);
  s.resetEnemyRuntime(a);assert.equal(a._hhCharge,null);assert.equal(a._hhMut,null);assert.equal(a._hhPow,false);
  assert.match(src,/e\.frozen>0\|\|e\._timeStop\|\|e\.knock>0\)\)this\.hhChargeRelease/);
  assert.match(src,/if\(e\._hhCharge&&this\.hhChargeMove\(e,dt\)\)return;/);
});

test('Hex Orbs warns for 400ms, locks six directions and ignores other Herald owners',()=>{
  const C=vm.runInNewContext('class C{'+meth('hhMutTick')+'};C',{HH_MUT:{orbs:{c:1}},HH_MUT_ICONS:12,HH_ORB_CD:3.5});
  const S={},e={x:0,y:0,active:true,_hhOwner:S,_hhPow:true,_hhMut:'orbs',_hhPh:'idle',_hhMT:0};
  const shots=[],lines=[],g={lineBetween:(...args)=>lines.push(args)};
  const s=Object.assign(new C(),{player:{x:10,y:0},dist:()=>10,enemies:{children:{iterate:f=>f(e)}},foeShot:(x,y,a)=>shots.push(a)});
  s.hhMutTick(.1,{},g);assert.equal(lines.length,0);
  s.hhMutTick(.1,S,g);assert.equal(lines.length,6);
  s.player={x:0,y:10};s.hhMutTick(.399,S,g);assert.equal(shots.length,0);
  s.hhMutTick(.002,S,g);s.hhMutTick(.1,S,g);
  assert.deepEqual(shots,Array.from({length:6},(_,i)=>i*Math.PI/3));
});
