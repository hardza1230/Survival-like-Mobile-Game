// v8.3.108 owner 6 Dec: 4 new field items (C2+, decoy C3+) · 6 new Grandma dishes · gear opens on pickup · golem part pickup is visible
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const cfg=['FIELD_ITEM_FROM','FIELD_ITEMS','FIELD_ITEM_DROP','GP_DISH_FX'].map(k=>{const m=new RegExp('const '+k+'=[^\\n]*').exec(s);assert(m,k);return m[0];}).join('\n');
assert(s.includes('const FIELD_ITEM_DROP={crate:.1,elite:.3,gap:25},FIELD_ITEM_FX={dangoPct:1,dangoElite:.5,dangoMini:.25,dangoBoss:.1,freeze:3,freezeBoss:.8,tornadoT:8,tornadoR:260,decoyT:6,decoyR:400};'),'field numbers');
assert(s.includes('const GP_DISH_FX={teaSpd:1.2,teaT:20,lootMul:1.5,stewHp:.15,threads:2,curryDmg:.2,brothHeal:.4,shield:3,crumbs:5},GEAR_OPEN_NOW=true;'),'dish numbers');
const K=vm.runInNewContext(cfg.replace(/,GEAR_OPEN_NOW=true;/,';')+'\nconst GP_LEGEND={cost:35,p:.08};const GEAR_SLOTS=[{slot:"hat",emoji:"🎩"}];class K{'+['fieldItemPool','fieldItemRoll','fieldItemUse','gpDishFx','gpMenu','openOneBox','openRunBoxes','gearOpenNow'].map(method).join('\n')+'\n};K',{Math,Save:{data:{},addThreads(n){this.t=(this.t||0)+n;}}});
// unlock by chapter
{ const k=new K(); k.stageIndex=0; assert.equal(k.fieldItemPool().length,0,'C1-1 none'); k.stageIndex=1; assert.equal(k.fieldItemPool().length,4,'v8.3.161 all 4 from C1-2'); k.stageIndex=10; assert.equal(k.fieldItemPool().length,4); }
// one at a time + 40 s gap
{ const k=Object.assign(new K(),{stageIndex:6,elapsed:0,player:{},add:{circle(){}},fieldItemDrop(x,y,def){ return this._fItem={def},this._fItemAt=this.elapsed,this._fItem; }}); const R=Math.random; Math.random=()=>0;
  try{ assert(k.fieldItemRoll(0,0,'crate')); assert.equal(k.fieldItemRoll(0,0,'elite'),null,'only one on ground'); k._fItem=null; k.elapsed=20; assert.equal(k.fieldItemRoll(0,0,'elite'),null,'gap 25 s'); k.elapsed=26; assert(k.fieldItemRoll(0,0,'elite')); k._fItem=null; k.elapsed=90; Math.random=()=>.12; assert.equal(k.fieldItemRoll(0,0,'crate'),null,'crate 10%'); assert(k.fieldItemRoll(0,0,'elite'),'elite 20%'); }finally{ Math.random=R; } }
// dango + jelly
{ const hits=[],E=[{active:true,maxhp:100,x:0,y:0},{active:true,maxhp:1000,isBoss:true,x:0,y:0},{active:true,maxhp:100,x:9999,y:0},{active:true,maxhp:100,isElite:true,x:0,y:0},{active:true,maxhp:100,isMini:true,isElite:true,x:0,y:0}],k=Object.assign(new K(),{player:{x:0,y:0},W:360,H:780,viewZoom:1,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),enemies:{children:{iterate(f){E.forEach(f);}}},damage(e,d){hits.push(d);}});
  k.fieldItemUse({k:'dango',name:'x',em:'x',c:0},0,0); assert.equal(hits.join(),'100,100,50,25','normal 100 / boss 10 / Elite 50 / mini 25% · off-screen untouched');
  k.fieldItemUse({k:'jelly',name:'x',em:'x',c:0},0,0); assert.equal(E[0].frozen,3); assert.equal(E[1].frozen,.8); assert.equal(E[2].frozen,undefined);
  const seen=[]; k.fieldItemBlast=(c,r,L,b)=>seen.push([L.length,b]); k.fieldItemUse({k:'dango',c:0},0,0); k.fieldItemUse({k:'jelly',c:0},0,0); assert.deepEqual(seen,[[4,true],[4,false]],'v8.3.198 every use shows a blast'); }
// dishes
{ const p={hp:50,maxhp:100,dmgMul:1,xpMul:1,x:0,y:0},k=Object.assign(new K(),{player:p,xp:3,xpNext:10,gainXp(n){this.got=n;}});
  k.gpDishFx('tea'); assert.equal(p.hp,100); assert.equal(k._gpTeaT,20); k.gpDishFx('stew'); assert.equal(Math.round(p.maxhp),115); assert.equal(Math.round(p.hp),115);
  k.gpDishFx('curry'); assert.equal(p.dmgMul,1.2); k.gpDishFx('loot'); assert.equal(k._gpLootMul,1.5); k.gpDishFx('cake'); assert(k.got>=7,'one full level'); }
{ const k=new K(); k.stageIndex=4; for(let i=0;i<200;i++)assert(!k.gpMenu({full:true}).some(m=>['tea','onigiri','stew','spool','curry','cake'].includes(m.id)),'C1 no new dishes');
  k.stageIndex=6; let seen=new Set(); for(let i=0;i<400;i++)k.gpMenu({full:true}).forEach(m=>seen.add(m.id)); assert(['tea','onigiri','stew','spool'].every(x=>seen.has(x))&&!seen.has('curry')&&!seen.has('cake'),'C2 dishes');
  k.stageIndex=11; seen=new Set(); for(let i=0;i<400;i++)k.gpMenu({full:true}).forEach(m=>seen.add(m.id)); assert(seen.has('curry')&&seen.has('cake'),'C3 dishes'); }
// gear opens now and still shows on the result list
{ const k=Object.assign(new K(),{player:{x:0,y:0},grantGear:t=>({slot:'hat',name:'Cap '+t,id:1})}); const r=k.gearOpenNow('epic',0,0); assert.equal(r.name,'Cap epic'); k._runBoxes=['rare']; const all=k.openRunBoxes(); assert.equal(all.map(x=>x.name).join(),'Cap epic,Cap rare'); assert.equal(k._preOpened.length,0); }
assert(method('collectLoot').includes("this.gearOpenNow(tier+(g._up?'+'+g._up:''),g.x,g.y); return;"),'pickup opens');
assert(method('g2Tick').includes("this.pickupLog?.('g2_'"),'golem part shows in pickup log');
assert(s.includes('this.tickStage(dt);if(this._mouthRed?.finished||this._dream?.finished)return;this.fieldItemTick?.(dt);')&&method('breakCrate').includes("this.fieldItemRoll?.(x,y,'crate');")&&method('killEnemy').includes("this.fieldItemRoll?.(e.x,e.y,'elite');"),'wiring');
console.log('Items 8.3.108: field items, new dishes, gear opens on pickup, golem part log passed');
