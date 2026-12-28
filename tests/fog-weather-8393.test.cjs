// v8.3.93 owner (5 Dec): Clear the Fog = Delirium-like weather — light fog 45 s, stronger monsters, Fog Wraith every 12 s (6 s until v8.3.242), +10% reward per Wraith (max +100%)
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
const C=/const CLEANAIR_V3=[^\n;]*;/.exec(src)[0];
assert(/CLEANAIR_V3=true/.test(C)&&/FOG_SEC=45/.test(C)&&/FOG_HP=\.25/.test(C)&&/FOG_DMG=\.15/.test(C)&&/FOG_WRAITH_CD=12/.test(C)&&/FOG_WRAITH_PCT=\.10/.test(C)&&/FOG_WRAITH_MAX=1\b/.test(C),'owner numbers');

// static wiring
assert(method('tickCleanAir').includes('this._cleanAir?.v3)return this.fogWxTick'));
assert(src.includes("if(typeof CLEANAIR_V3!=='undefined'&&CLEANAIR_V3){ o._v3=true; this.fogWxSpawn(o); }"));
assert(method('sigOnKill').includes('this.fogWraithKill?.(e)'),'Wraith kills counted');
assert(method('cleanAirV2Clear').includes('if(!c?.v2&&!c?.v3)return'),'cleanup handles the weather');
assert(src.includes('if(!this._cleanAir?.v3)this.fogShadeTick?.(dt);'),'old shade spawns off in the weather');
assert(/fogWispIntro\(\)/.test(src)&&src.includes("!(typeof CLEANAIR_V3!=='undefined'&&CLEANAIR_V3))this.fogWispIntro();"),'no darkness intro');
const cwo=method('completeWaveObjective');assert.equal((cwo.match(/o\._fogMul\|\|1/g)||[]).length,3,'main, recipe and continuous-run Sugar scale with Wraith kills');
assert(method('missionRewardGive').includes('(o._fogMul||1)'),'currency count scales too');
assert(method('cleanAirV2Fog').includes('c?.v3?FOG_COL:0x1b2410'),'pale fog, not the dark poison fill');

// runtime
const ctx=vm.createContext({Math,TAU:Math.PI*2,Sfx:{orderCue(){}},inMapPt:(x,y)=>[x,y],graySelf(){}});
vm.runInContext(C,ctx);
const K=vm.runInContext('class K{'+['fogWxSpawn','fogWxPct','fogGray','fogWxTick','fogWxBuff','fogWraith','fogWraithKill','fogShardSpot','fogShard','fogShardTick','fogShardBreak','fogShardFoes'].map(method).join('\n')+'}K',ctx);
const foe=(o={})=>Object.assign({active:true,hp:100,maxhp:100,dmg:20,spd:60,scaleX:1,setTint(){},setAlpha(a){this.alpha=a;},setScale(s){this.scaleX=s;}},o);
function scene(){const list=[foe(),foe({isBoss:true})],s=Object.assign(new K(),{state:'play',player:{x:0,y:0},waveTypes:['basic'],enemies:{getChildren:()=>list},list,fogged:[],completed:0,
  cleanAirV2Fog(c,h,a){this.fogged.push(a);},completeWaveObjective(){this.completed++;},renderWaveObjectiveHUD(){},floatText(){},screenFlash(){},vfxSpawnPoof(){},vfxHitRing(){},
  spawnEnemy(){ assert(this._sigForce,'Wraith bypasses the story budget'); const e=foe(); list.push(e); return e; }});return s;}

{ const s=scene(),o={type:'cleanAir'}; s.fogWxSpawn(o); assert.equal(o.target,45); assert(s._cleanAir.v3);
  s.fogWxTick(.5,o); assert(s.fogged.at(-1)>0&&s.fogged.at(-1)<.31,'fog fades in, light only'); assert.equal(s.list[0].hp,125,'HP +25%'); assert.equal(s.list[0].dmg,23,'damage +15%'); assert.equal(s.list[1].hp,100,'boss untouched');
  s.fogWxTick(.5,o); assert.equal(s.list[0].hp,125,'buff applied once');
  s.fogWxTick(1,o); assert.equal(s._cleanAir.phase,'fog');
  s._cleanAir.shards=[]; s._cleanAir.shT=1e9; let w=0; for(let t=0;t<40;t+=.5){ s.fogWxTick(.5,o); } w=s.list.filter(e=>e._fogWraith).length; assert(w===4,'a Wraith every 12 s, at most 4 alive: '+w);
  const W=s.list.find(e=>e._fogWraith); assert.equal(W.hp,375,'Wraith HP x3 then +25%'); assert(W.dmg===23);
  for(let i=0;i<12;i++){ const e=foe({_fogWraith:true}); s.fogWraithKill(e); } assert.equal(s._cleanAir.kills,12); assert.equal(s.fogWxPct(s._cleanAir),1,'capped at +100%');
  for(let t=0;t<30;t+=.5)s.fogWxTick(.5,o); assert.equal(s._cleanAir.phase,'end'); assert.equal(o.progress,45);
  s.fogWxTick(1.1,o); assert.equal(s.completed,1,'surviving 45 s passes'); assert.equal(o._fogMul,2); s.fogWxTick(1,o); assert.equal(s.completed,1); }

{ const s=scene(),o={}; s.fogWxSpawn(o); s._cleanAir.phase='fog'; s._cleanAir.kills=3; s._cleanAir.t=44.9; s.fogWxTick(.2,o); s.fogWxTick(1.1,o); assert.equal(o._fogMul,1.3,'3 Wraiths = +30%'); }
// v8.3.242 mirror shards: 4 at the start, +1 every 6 s, at most 6 · stepping on one shatters it (no damage) and 4 foes + 1 Wraith come out
{ const Z=vm.runInContext('FOG_SHARD',ctx); assert.deepEqual([Z.start,Z.every,Z.max,Z.mobs],[4,6,6,4]); const s=scene(),o={}; s.maxLive=60; s.enemies.countActive=()=>s.list.length; s.fogWxSpawn(o); const c=s._cleanAir; s.fogWxTick(1.6,o); assert.equal(c.shards.length,4); c.wcd=1e9; for(const q of c.shards)assert(Math.hypot(q.x,q.y)>Z.near*.7,'never under the hero');
  for(let t=0;t<20;t+=.5)s.fogWxTick(.5,o); assert.equal(c.shards.length,6,'capped'); const n=s.list.length,q=c.shards[0],hp=s.player.hp; s.player.x=q.x; s.player.y=q.y; c.shT=1e9; s.fogWxTick(.1,o); assert(!c.shards.includes(q)); assert.equal(s.list.length,n,'the foes come a moment later'); s.fogWxTick(.5,o); assert.equal(s.list.length,n+5); assert.equal(s.list.filter(e=>e._fogWraith).length,1); assert.equal(s.player.hp,hp);
  s.maxLive=0; c.pend.push({x:0,y:0,t:0}); s.fogWxTick(.1,o); assert.equal(s.list.length,n+6,'a full screen only adds the Wraith'); s.player.x+=5000; s.fogWxTick(.1,o); assert(c.shards.every(k=>Math.hypot(k.x-s.player.x,k.y-s.player.y)<=Z.far+1),'far shards follow the hero'); c.t=44.95; s.fogWxTick(.1,o); assert.equal(c.shards.length,0,'gone with the fog'); }
console.log('fog weather 8393 ok');
