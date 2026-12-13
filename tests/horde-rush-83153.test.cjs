// v8.3.153 owner: Horde Rush card — random deck card from C1-3, ~100 weak monsters flood in, 1/4 EXP, cap lifted only while the horde spawns.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
function method(n){const at=src.indexOf('  '+n+'('),tail=src.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,n);return src.slice(at,at+1+next.index);}
assert(/const HORDE_FROM=2,HORDE_N=100,HORDE_XP=\.25,/.test(src));
assert(src.includes("horde:{emoji:'🌊',name:'Horde Rush'"));
// deck: only from stage index 2 (C1-3)
assert(method('missionDeckPool').includes("idx>=HORDE_FROM?['horde']:[]"));
// objective plays as survive with the horde flag
const sw=method('setupWaveObjective');
assert(sw.includes("const horde=type==='horde'; if(horde)type='survive';")&&sw.includes('Object.assign(o,{horde:true'));
// spawn caps lifted while the horde spawns
const G={Math,HORDE_N:100,HORDE_AT:10,HORDE_WARN:2,HORDE_BATCH:25,HORDE_STEP:1,HORDE_DMG:.5,HORDE_XP:.25,HORDE_SCALE:.85,PERF:{lvl:0},Sfx:{bossWarn(){}},STORY_WAVE_PLAN:[{live:14}]};
const C=vm.runInNewContext('class C{'+['storyCanSpawn','tickHorde','spawnHordeBatch'].map(method).join('\n')+'}C',G);
const s=new C();s.maxLive=60;let live=100;s.enemies={countActive:()=>live,children:{iterate(){}}};s.usesStoryBudget=()=>true;s._storyBudget={done:true};
s._hordeSpawn=true;assert.equal(s.storyCanSpawn(false,'basic'),true);live=160;assert.equal(s.storyCanSpawn(false,'basic'),false);
// horde batch makes weak 1/4-EXP fodder
const made=[];const t=new C();t.spawnEnemy=function(type){assert(this._hordeSpawn);assert(type==='basic'||type==='fast');const e={dmg:10,baseScale:1,shooter:true,setScale(){}};made.push(e);return e;};
t.spawnHordeBatch(5);assert.equal(made.length,5);assert(!t._hordeSpawn);
for(const e of made){assert.equal(e.hp,1);assert.equal(e.dmg,5);assert.equal(e._xpMul,.25);assert.equal(e.shooter,false);assert(e._horde);}
// tick: warns at 10 s then spawns 100 in batches of 25
const k=new C();let n=0,ban=0;Object.assign(k,{mode:'wave',state:'play',waveObjective:{horde:true,done:false},spawnHordeBatch(m){n+=m;},showBanner(){ban++;}});
for(let i=0;i<200;i++)k.tickHorde(.1);assert.equal(ban,1);assert.equal(n,100);
// pooled sprites must not keep an EXP multiplier
assert(method('resetEnemyRuntime').includes('e._xpMul=null;e._horde=false;'));
console.log('horde-rush-83153 ok');
