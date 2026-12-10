const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const sources=['23-game-run-waves.js','24-game-missions.js','29-game-bosses-vfx-update.js'].map(n=>fs.readFileSync(__dirname+'/../src/'+n,'utf8'));
const method=(i,name)=>{
  const tail=sources[i].split('\n  '+name+'(')[1];
  assert.ok(tail,name);
  return name+'('+tail.split(/\n  (?:[A-Za-z_$][\w$]*\(|\/\*)/)[0];
};
const Hooks=vm.runInNewContext('class Hooks{'+[
  method(0,'hungerCrackHud'),method(0,'hungerCrackTarget'),method(0,'tickNectarGarden'),
  method(1,'heraldHud'),method(1,'hhOverheadMark'),method(1,'objBonusInit'),method(1,'objBonusTag'),
  method(2,'_nearestWaveObjective'),
].join('\n')+'};Hooks',{
  HH_EMPOWER_GOAL:12,HH_GEAR_AT:8,HC_FINAL_WAVES:4,HC_TOUCH:80,CLEANAIR_V3:true,Sfx:{boom(){},hurt(){}},
  Phaser:{Math:{Clamp:(x,a,b)=>Math.min(b,Math.max(a,x))}},
});
const k=new Hooks();
k.hungerCrackGlyph=()=>'trail';
assert.equal(k.heraldHud({powKills:7},3.1),'💜 7/12 · 4s');
assert.equal(k.heraldHud({powKills:8},-.1),'💜 8/12 · 0s · 🎁');
const mark=[];
k.hhOverheadMark({lineStyle(){},lineBetween(...xy){mark.push(xy);}}, {x:100,y:150,displayHeight:40});
assert.equal(mark.length,4);
assert.ok(mark.every(([,y,,z])=>y<125&&z<125));
assert.equal(k.hungerCrackHud(.4),'trail');
k.player={x:0,y:0,hp:99};
k.dist=(x,y,X,Y)=>Math.hypot(x-X,y-Y);
const a={x:200,y:10,active:true,_hcTag:'current'},b={x:50,y:10,active:true,_hcTag:'other'};
k.waveObjective={type:'capture',_hcLeft:1};
k._crack={tag:'current',st:'final',fwN:2,holes:[{x:120,y:0,pack:[a,b]}]};
assert.equal(k.hungerCrackHud(.9),'Final wave 2/4');
k._crack.elite=true;k._crack.fwN=4;
assert.equal(k.hungerCrackHud(.9),'Final wave 4/4 · 1 left');
assert.equal(k._nearestWaveObjective(),a,'arrow tracks tagged live foe instead of final hole or reused enemy');
k.objBonusInit(k.waveObjective,false);
assert.equal(k.waveObjective.bonus.kind,'crackClear');
assert.equal(k.waveObjective.bonus.label,'Finish the final hole');
k._crack=null;
k.objBonusInit(k.waveObjective,false);
assert.equal(k.waveObjective.bonus.kind,'bleed','legacy ring behavior remains');
let banner=null;
k.showBanner=(title,body)=>{banner=[title,body];};
k.state='play';k.elapsed=21;
const flower={x:800,y:800,alive:true,hp:0,maxhp:300};
k._nectarFlowers=[flower];
k.waveObjective={type:'defendNectar',progress:30,target:60};
k.enemies={children:{iterate(){}}};
k.burst=()=>{};
k.nectarRelocate=()=>({x:215,y:415});
k.tickNectarGarden(1);
assert.equal(k.player.hp,99);
assert.equal(k.waveObjective.progress,19);
assert.equal(flower.x,215);assert.equal(flower.y,415);assert.equal(flower._relocateUntil,25);
assert.match(banner[0],/progress −20% of goal/);
assert.equal(k._nearestWaveObjective(),flower,'pointer targets flower at new location');
assert.match(sources[0],/The fog rolls in again · hunt marked Fog Wraiths/);
assert.match(sources[0],/o.type==='hungerHerald'\?this.heraldHud\(K.S,K.T\)/);
assert.doesNotMatch(method(1,'renderWaveObjectiveHUD'),/heraldHud/);   // v8.3.137 merge: main-stage Herald keeps the v8.3.131 layout (timer in the bar, 💜 x/8 on the right side tag)
console.log('Mission clarity: Herald HP-independent marker and count, crack finale/bonus/arrow, Nectar relocation and progress, Delirium copy passed.');
