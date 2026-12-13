// v8.3.154 owner: 4 special Combat Situation cards (Horde Rush, Frenzy, Shooter Ambush, Elite Squad) in the Story situation pile,
// 10% each per wave from C1-3 (not mini/boss), +5% per Atlas rank (3 ranks, 1/2/3 stars); level curve +4%/level after Lv5.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
function method(n){const at=src.indexOf('  '+n+'('),tail=src.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,n);return src.slice(at,at+1+next.index);}
function fn(n){const at=src.indexOf('function '+n+'(');assert(at>=0,n);const end=src.indexOf('\n',at);return src.slice(at,end);}
assert(/const SITU_RATE=\.10,SITU_RANK_COST=\[1,2,3\],SITU_AT=10,FRENZY_SPD=1\.5,FRENZY_HP=\.8,AMBUSH_N=12,AMBUSH_R=260,SQUAD_N=4,/.test(src));
assert(!src.includes("horde:{emoji:'🌊'"),'Horde left the old mission deck');
// v8.3.155: Atlas ranks + the 40% special roll moved to tests/card-gacha-83155.test.cjs
// deal + wave start + tick wiring
assert(method('startChapterSituationWave').includes('const sp=d.waveSpec?.[w];if(sp){d.sit=null;this._situ={id:sp.id,w,'));
const G={Math,HORDE_N:100,HORDE_AT:10,HORDE_WARN:2,HORDE_BATCH:25,HORDE_STEP:1,HORDE_DMG:.5,HORDE_XP:.25,HORDE_SCALE:.85,SITU_AT:10,FRENZY_SPD:1.5,FRENZY_HP:.8,AMBUSH_N:12,AMBUSH_R:260,SQUAD_N:4,SQUAD_R:280,PERF:{lvl:0},Sfx:{bossWarn(){}}};
const T=vm.runInNewContext('class C{'+['tickSitu','situRing','spawnHordeBatch','storyCanSpawn'].map(method).join('\n')+'}C',G);
const mk=id=>{const t=new T();Object.assign(t,{mode:'wave',state:'play',waveIndex:1,player:{x:0,y:0},showBanner(){},_situ:{id,w:1,t:0,left:0,warned:false,acc:0}});return t;};
{const t=mk('horde');let n=0;t.spawnHordeBatch=m=>{n+=m;};for(let i=0;i<200;i++)t.tickSitu(.1);assert.equal(n,100);}
{const t=mk('shooterAmbush');const got=[];t.spawnEnemy=function(ty){assert(this._hordeSpawn);got.push(ty);return {setPosition(){}};};for(let i=0;i<120;i++)t.tickSitu(.1);assert.equal(got.length,12);assert(got.every(x=>x==='shooter'));}
{const t=mk('eliteSquad');let n=0;t.spawnElite=function(){assert(this._sigForce&&this._hordeSpawn);n++;return {setPosition(){}};};for(let i=0;i<120;i++)t.tickSitu(.1);assert.equal(n,4);}
{const t=mk('frenzy');const e={active:true,spd:100,hp:10,maxhp:10};t.enemies={children:{iterate(f){f(e);}}};t.tickSitu(.3);t.tickSitu(.3);assert.equal(e.spd,150);assert.equal(e.hp,8);}
{const t=mk('horde');t.waveIndex=2;t.tickSitu(.1);assert.equal(t._situ,null,'ends with the wave');}
// horde fodder + cap lift kept
{const t=new T();const made=[];t.spawnEnemy=function(){const e={dmg:10,baseScale:1,setScale(){}};made.push(e);return e;};t.spawnHordeBatch(3);assert(made.every(e=>e.hp===1&&e._xpMul===.25&&e.dmg===5));}
assert(method('resetEnemyRuntime').includes('e._xpMul=null;e._horde=false;e._frenzy=false;'));
// Atlas rows
// level curve
const xp=vm.runInNewContext(fn('storyXpNext')+'\n;storyXpNext',{Math,XP_LATE_GROW:.04,XP_LATE_FROM:5});
assert.deepEqual([5,10,20,30].map(l=>xp(l)),[36,79,202,372]);
console.log('combat-situ-83154 ok');
