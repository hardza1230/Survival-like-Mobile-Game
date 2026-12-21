// v8.3.107 owner 6 Dec: Ritual ring 300 px, fixed, player kept inside · Reroll 3 then +3 · 🌟 Legend Box 35 (8%/slot)
// · final "Grandma's leftovers" course revives up to 3 elites/minibosses killed this stage (6/10 🍲) · wave timer pauses in side missions
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const CFG='const GP_R=300,GP_REROLL=[3,3],GP_LEGEND={cost:35,p:.08},GP_LEFTOVER_MAX=3,GP_LEFTOVER_PTS={elite:6,mini:10},SIDE_PAUSE_TIMER=true;';   // v8.3.130 config line gained GP_LEFT_FREE / GP_LEFT_LEAK (see audit-picks-83130 test)
assert(s.includes('const GP_R=300,GP_REROLL=[3,3],GP_LEGEND={cost:35,p:.08},GP_LEFTOVER_MAX=3,GP_LEFTOVER_PTS={elite:6,mini:10},')&&s.includes('const GP_FOLLOW=false,'),'config');
const K=vm.runInNewContext(CFG+'const TAU=Math.PI*2;class K{'+['gpClamp','gpLeftovers','gpReroll','gpMenu','gpOnKill','sideMissionPaused','killEnemy'].map(method).join('\n')+'};K',{Math,Save:{data:{}}});
// clamp: player pushed back inside the ring
{ const k=new K(),p={x:1000,y:0,body:{reset(x,y){p.rx=x;}}},S={x:0,y:0,R:300}; k.gpClamp(p,S); assert.equal(Math.round(p.x),281,'kept inside (1 px in · v8.3.172)'); assert.equal(Math.round(p.rx),281,'body reset');
  const q={x:100,y:50}; k.gpClamp(q,S); assert.equal(q.x,100,'inside untouched'); }
// leftovers: none killed -> skipped; else revive last 3 with tags
{ const k=Object.assign(new K(),{_gpKilled:[],gpCard(){},gpDark(){},floatText(){}}); const S={x:0,y:0,R:300,maxFlavor:0}; assert.equal(k.gpLeftovers({},S),false,'skip when none'); assert(S.leftDone);
  const spawned=[]; Object.assign(k,{_gpKilled:['elite','mini','elite','mini'],sigSpawnAt(x,y,el){ assert(el); const e={hp:100,setTint(){},setScale(){}}; spawned.push(e); return e; }});
  const S2={x:0,y:0,R:300,maxFlavor:0}; assert.equal(k.gpLeftovers({},S2),true); assert.equal(spawned.length,3,'max 3'); assert.equal(S2.phase,'left');
  assert.deepEqual(spawned.map(e=>e._gpLeft),['mini','elite','mini'],'latest kills'); assert.equal(spawned[0].hp,300,'mini tougher'); assert.equal(S2.maxFlavor,26);
  const S3={x:0,y:0,R:300,flavor:0}; k.sigNear=()=>true; k.a12=()=>{}; k.gpOnKill(spawned[0],{},S3); k.gpOnKill(spawned[1],{},S3); assert.equal(S3.flavor,16,'mini 10 + elite 6'); }
// reroll: 3, 6, 9 · keeps taken dishes · fails when poor
{ const k=Object.assign(new K(),{gpCard(){}}),S={tribute:20,plates:[{id:'a',taken:true,x:1,y:2},{id:'sugar_s',cost:4,x:1,y:2},{id:'ink',cost:12,x:1,y:2}]};
  assert(k.gpReroll(S)); assert.equal(S.tribute,17); assert.equal(S.plates[0].id,'a','taken kept'); assert(k.gpReroll(S)); assert.equal(S.tribute,11); assert(k.gpReroll(S)); assert.equal(S.tribute,2); assert.equal(k.gpReroll(S),false,'12 > 2'); assert.equal(S.rr,3); }
// menu: legend appears sometimes, at most once, costs 35
{ const k=new K(); let seen=0; for(let i=0;i<400;i++){ const m=k.gpMenu({full:true}); assert(m.filter(x=>x.id==='legend').length<=1); const L=m.find(x=>x.id==='legend'); if(L){ seen++; assert.equal(L.cost,35); assert.equal(L.box,'legend'); } } assert(seen>20&&seen<160,'about 8% per slot: '+seen); }
// wave timer pauses in side missions
{ const k=new K(); assert.equal(k.sideMissionPaused(),false); k._stack={o:{done:false}}; assert(k.sideMissionPaused()); k._stack=null; k._c1Combat={event:{}}; assert(k.sideMissionPaused()); k._c1Combat={}; k.waveObjective={done:false}; k._v83Mission={}; assert(k.sideMissionPaused()); k.waveObjective.done=true; assert.equal(k.sideMissionPaused(),false); }
assert(method('tickStage').includes('if(_timed&&!this.sideMissionPaused?.())this.waveTimer-=dt;'),'timer gate');
// kill memory
assert(method('killEnemy').includes("K.push(e.isMini?'mini':'elite')")&&s.includes('this._gpKilled=[];')&&method('gpTick').includes('this.gpClamp?.(p,S);')&&method('gpPopup').includes('this.gpReroll(S)'),'wiring');
console.log('Ritual 8.3.107: fixed 300 ring, reroll, legend box, leftovers course, side-mission timer pause passed');
