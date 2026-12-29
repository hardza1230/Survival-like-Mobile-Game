// v8.3.107 owner 6 Dec: Ritual ring 300 px, fixed, player kept inside · Reroll 3 then +3 · 🌟 Legend Box 35 (4%/slot, 8 slots since v8.3.268)
// · final "Grandma's leftovers" course revives up to 3 elites/minibosses killed this stage (6/10 🍲) · wave timer pauses in side missions
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const CFG='const GP_REROLL=[3,3],GP_LEGEND={cost:35,p:.04},SIDE_PAUSE_TIMER=true;';   // v8.3.130 config line gained GP_LEFT_FREE / GP_LEFT_LEAK (see audit-picks-83130 test)
assert(s.includes('const GP_REROLL=[3,3],GP_LEGEND={cost:35,p:.04},'),'config');
const K=vm.runInNewContext(CFG+'const TAU=Math.PI*2;class K{'+['gpReroll','gpMenu','sideMissionPaused'].map(method).join('\n')+'};K',{Math,Save:{data:{}}});
// reroll: 3, 6, 9 · keeps taken dishes · fails when poor
{ const k=Object.assign(new K(),{gpCard(){}}),S={tribute:20,plates:[{id:'a',taken:true,x:1,y:2},{id:'sugar_s',cost:4,x:1,y:2},{id:'ink',cost:12,x:1,y:2}]};
  assert(k.gpReroll(S)); assert.equal(S.tribute,17); assert.equal(S.plates[0].id,'a','taken kept'); assert(k.gpReroll(S)); assert.equal(S.tribute,11); assert(k.gpReroll(S)); assert.equal(S.tribute,2); assert.equal(k.gpReroll(S),false,'12 > 2'); assert.equal(S.rr,3); }
// menu: legend appears sometimes, at most once, costs 35
{ const k=new K(); let seen=0; for(let i=0;i<400;i++){ const m=k.gpMenu({full:true}); assert(m.filter(x=>x.id==='legend').length<=1); const L=m.find(x=>x.id==='legend'); if(L){ seen++; assert.equal(L.cost,35); assert.equal(L.box,'legend'); } } assert(seen>20&&seen<160,'about 4% per slot: '+seen); }
// wave timer pauses in side missions
{ const k=new K(); assert.equal(k.sideMissionPaused(),false); k._stack={o:{done:false}}; assert(k.sideMissionPaused()); k._stack=null; k._c1Combat={event:{}}; assert(k.sideMissionPaused()); k._c1Combat={}; k.waveObjective={done:false}; k._v83Mission={}; assert(k.sideMissionPaused()); k.waveObjective.done=true; assert.equal(k.sideMissionPaused(),false); }
assert(method('tickStage').includes('if(_timed&&!this.sideMissionPaused?.())this.waveTimer-=dt;'),'timer gate');
assert(method('gpPopup').includes('this.gpReroll(S)'),'wiring');
console.log('Ritual 8.3.107: reroll, legend box, side-mission timer pause passed');
