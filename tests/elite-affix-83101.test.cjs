// v8.3.101 owner: elites can carry 1–2 of 8 affixes (Story C3+ · Delve) with name tag + ring, more XP and drop chance
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
const consts=src.match(/const ELITE_AFX_CHANCE=[^\n]+\nconst ELITE_AFX=[^\n]+\nconst ELITE_AFFIXES=\[[\s\S]*?\n\];/)[0];
const names=['storyMedium','eliteAffixChance','eliteAffixRoll','eliteAffixApply','eliteAffixHas','eliteAffixFxOff','eliteAffixClear','eliteAffixTick','eliteAffixAbsorb','eliteAffixOnHit','eliteAffixDeath'];
const K=vm.runInNewContext(consts+';class K{'+names.map(method).join('\n')+'\n};[K,ELITE_AFFIXES,ELITE_AFX,ELITE_AFX_CHANCE]',{Math,STORY_DIFF_ON:true,Sfx:{a32:()=>true}});   /* v8.3.103 A32 sound hooks */
const [Cls,AFF,AX,CH]=K;
assert.equal(AFF.length,8,'8 affixes');assert.equal(AFF.map(a=>a.id).join(),'swift,armored,volatile,vampiric,splitter,frost,warden,toxic');
const mk=()=>{const destroyed=[];const g=()=>{const o={clear(){},lineStyle(){},strokeEllipse(){},strokeCircle(){},fillStyle(){},fillEllipse(){},fillCircle(){},setDepth(){return o;},setAlpha(){},destroy(){destroyed.push(o);}};return o;};
  const k=new Cls();k.destroyed=destroyed;k.add={graphics:g,text(){const o=g();o.setOrigin=()=>o;o.setPosition=()=>o;return o;}};k.camWorld=o=>o;k.dist=(a,b,c,d)=>Math.hypot(a-c,b-d);k.player={x:0,y:0,maxhp:200,hp:200};k.state='play';return k;};
// chance by chapter
const k=mk();k.stageIndex=4;assert.equal(k.eliteAffixChance(),0,'C1 none');k.stageIndex=9;assert.equal(k.eliteAffixChance(),0,'C2 none');
k.stageIndex=10;assert.equal(k.eliteAffixChance(),.25,'C3 25%');k.stageIndex=15;assert.equal(k.eliteAffixChance(),.40,'C4 40%');
for(const [i,d,want] of [[1,2,0],[2,2,.5],[7,2,.5],[12,2,.5],[7,1,0],[12,1,.25]]){const q=mk();q.stageIndex=i;q.stageDiff=d;assert.equal(q.eliteAffixChance(),want,'Medium from C1-3: '+i+' '+d);}
k.recipeMode=true;assert.equal(k.eliteAffixChance(),.5,'Delve 50%');k._inTutorial=true;assert.equal(k.eliteAffixChance(),0,'tutorial none');
// roll: Delve depth 15+ gives 2 distinct affixes; non-elite never rolls
const d=mk();d.recipeMode=true;d._delveRun={depth:15};const R=Math.random;Math.random=()=>0;
const e={active:true,isElite:true,x:100,y:0,spd:48,hp:100,maxhp:100};assert.equal(d.eliteAffixRoll(e).length,2,'depth 15 -> 2 affixes');assert.notEqual(e._afx[0],e._afx[1]);
const m={active:true,isElite:false};assert.equal(d.eliteAffixRoll(m),null,'normal mob never');
d._delveRun={depth:3};const e2={active:true,isElite:true,x:0,y:0,spd:48};assert.equal(d.eliteAffixRoll(e2).length,1,'shallow -> 1');Math.random=R;
// effects
const a=mk();const s={active:true,isElite:true,x:0,y:0,spd:48,hp:100,maxhp:100};a.eliteAffixApply(s,['swift','armored']);assert.equal(s.spd,Math.round(48*1.4),'Swift +40%');assert.equal(a.eliteAffixAbsorb(s,100),70,'Armored -30%');
const mob={_afxShield:20};assert.equal(a.eliteAffixAbsorb(mob,30),10,'Warden shield absorbs first');assert.equal(mob._afxShield,0);
const v={active:true,hp:50,maxhp:100,_afx:['vampiric'],x:0,y:0};a.floatText=()=>{};a.eliteAffixOnHit(v);assert.equal(v.hp,65,'Vampiric heals 15%');
// frost aura slows; toxic pool hurts; tick cleans tags when the elite dies
const t=mk();const fr={active:true,isElite:true,x:50,y:0,spd:48,hp:1,maxhp:1,dmg:20};t.eliteAffixApply(fr,['frost','toxic']);let hurt=0;t.mobHurt=(dmg)=>{hurt+=dmg;};
t.eliteAffixTick(1.01);assert(t._afxSlowT>0,'Frost slows inside 120 px');t.player.x=50;t.player.y=fr.y+Math.max(24,60*.4)*.4;t.eliteAffixTick(.01);assert(hurt>0,'standing in poison hurts');
fr.active=false;t.eliteAffixTick(.01);assert.equal(t._afxList.length,0,'dead elite tag removed');t.eliteAffixClear();assert.equal(t._afxPools.length,0,'pools cleared');
// volatile: telegraph then explode 15% max HP if close; splitter spawns 2
const x=mk();let calls=[];x.time={delayedCall(ms,f){calls.push(ms);f();}};x.tweens={add(){}};x.codeShock=()=>{};x.screenShake=()=>{};let hp=0;x.mobHurt=d=>{hp+=d;};let spawned=0;x.spawnEnemy=()=>{spawned++;return{setPosition(){},xp:4};};
x.eliteAffixDeath({_afx:['volatile','splitter'],x:10,y:0});assert(calls.includes(800),'0.8 s warning');assert.equal(hp,30,'boom = 15% of 200');assert.equal(spawned,2,'splits into 2');
// wiring
assert(method('killEnemy').includes('this.eliteAffixDeath?.(e)'),'death hook');assert(method('killEnemy').includes('xv*(1+ELITE_AFX_XP*e._afx.length)'),'XP +50% per affix');assert(method('killEnemy').includes('0.06*(1+(e._afx?e._afx.length:0))'),'drop chance up');
assert(method('touchEnemy').includes('this.eliteAffixOnHit?.(e)'),'vampiric hook');assert(method('damage').includes('this.eliteAffixAbsorb(e,amount)'),'armor/shield hook');
assert(method('spawnElite').includes('e._afx=null'),'pool reset elite');assert(method('spawnEnemy').includes('e._afx=null'),'pool reset mob');
assert(src.includes('this.eliteAffixRoll?.(this.spawnElite())'),'regular elites roll');assert(method('showMenu').includes('this.eliteAffixClear?.()'),'menu clears');
assert(src.includes('this._afxSlowT>0?ELITE_AFX.frostSlow:1'),'frost slows player speed');assert(src.includes('this.eliteAffixTick?.(dt)'),'ticked');
console.log('Elite affixes 8.3.101: 8 affixes, C3 25% / C4 40% / Delve 50% (2 at depth 15), effects, tags cleanup, XP/drop bonus passed');
