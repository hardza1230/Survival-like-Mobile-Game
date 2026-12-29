// v8.3.269 owner: every Hunt target has its own trick and a weak moment (2 s, damage ×2)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),R=f=>fs.readFileSync(f,'utf8');
const src=R('src/24-game-missions.js'),W=R('src/11-wave-objectives.js'),D=R('src/27-game-hero-skills.js'),grab=n=>{ const i=src.indexOf('\n  '+n+'('),j=src.slice(i+3).search(/\n  (?:[A-Za-z_]\w*\([^\n]*\)\s*\{|\/\*)/); assert(i>0,n); return src.slice(i,i+3+j); };
const ctx={Math,TAU:Math.PI*2,HUNT_FLEE:2.8,HUNT_THROW_CD:1.6,HUNT_WIND:.55,HUNT_THROW_R:300,HUNT_UP:{dmg:2},inMapPt:(x,y)=>[Math.max(-500,Math.min(500,x)),Math.max(-500,Math.min(500,y))]}; vm.createContext(ctx);
vm.runInContext(W.slice(W.indexOf('const RIFT_HUNTERS=['),W.indexOf('const SEED_GEMS=[')).replace(/const /g,'var ')+'\nvar G=class{'+['hunterTrick','hunterTrickStart','hunterNoTrick','hunterTrickEnd','hunterFoeOut','hunterBreak','hunterGuard','hunterArmor','hunterTrickTick','hunterWallAt','hunterBomb','huntThrowAI','hunterAttack'].map(grab).join('')+'}',ctx);
const gfx=new Proxy({active:true},{get:(t,k)=>k in t?t[k]:()=>gfx}),mk=(x=150)=>{ const L=[],jobs=[],g=Object.assign(new ctx.G(),{player:{x:0,y:0},state:'play',stageIndex:2,elapsed:0,L,jobs,shots:0,enemies:{getChildren:()=>L},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),camWorld:q=>q,add:{graphics:()=>gfx,image:()=>gfx},floatText(){},hurtPlayer(){},huntLob(){},burst(){},sideActorArt(){},foeShot(){ g.shots++; return {}; },spawnHazard(){},
    time:{delayedCall:(ms,f)=>jobs.push([g.elapsed+ms/1000,f])},tweens:{add:t=>{ jobs.push([g.elapsed+(t.duration||0)/1000,()=>{ if('x' in t){ t.targets.x=t.x; t.targets.y=t.y; } t.onComplete?.(); }]); return {stop(){}}; }},
    spawnEnemy(){ const f=foe(200,200); L.push(f); return f; }}); const e=g.e=foe(x,0); e._hunterOwner=1; L.push(e); return g; };
function foe(x,y){ return {x,y,active:true,hp:1000,maxhp:1000,setPosition(a,b){ this.x=a; this.y=b; },setVelocity(){},setAlpha(){},setActive(v){ this.active=v; return this; },setVisible(){ return this; }}; }
const run=(g,sec,f)=>{ for(let i=0;i<sec/.05;i++){ g.elapsed+=.05; for(const j of g.jobs.splice(0))j[0]<=g.elapsed?j[1]():g.jobs.push(j); g.huntThrowAI(g.e,.05); if(f?.(g))return true; } return false; };
const start=(k,x)=>{ const g=mk(x); g.e._hunter=ctx.RIFT_HUNTERS.find(h=>h.k===k); assert(g.hunterTrick(g.e,g.e._hunter,8),k); g.e._hnPh='trick'; return g; },broke=g=>g.e._hnBrk>0;
assert(ctx.RIFT_HUNTERS.length===7&&ctx.RIFT_HUNTERS.every(h=>h.tip));
// r: open floor = three dashes, then flees · near a wall = crash
{ const g=start('r'); g.player.x=0; assert(!run(g,8,broke)); assert.notEqual(g.e._hnPh,'trick'); const w=start('r',380); w.player.x=460; assert(run(w,3,broke),'wall crash'); }
// o: standing on the hero while the feet bombs land = own bomb; far away = no break
{ const g=start('o',300); assert(!run(g,5,broke)); const q=start('o',300); assert(run(q,4,z=>{ z.player.x=z.e.x-20; return broke(z); })); }
{ const g=start('y',250); assert(!run(g,3,broke)); assert.equal(g.shots,3); const q=start('y',250); run(q,.6); q.player.x=200; assert(run(q,.3,broke)); }
{ const g=start('g'); g.e.hp=500; run(g,2); assert(g.e.hp>540&&g.e.hp<580,'plant heals 3%/s, '+g.e.hp); g.e._hnTk.plant.active=false; assert(run(g,.2,broke)); const q=start('g'),pl=q.e._hnTk.plant; assert(!run(q,7,broke)); assert(!pl.active&&!pl._hnPlant,'withers'); }
{ const g=start('b'); assert.equal(g.e._hnTk.arm,120); g.hunterArmor(g.e,60); assert(!broke(g)); g.hunterArmor(g.e,61); assert(broke(g)); }
{ const g=start('p'),L=g.e._hnTk.foes.slice(); assert.equal(L.length,3); assert(g.hunterGuard(g.e,0,0),'immune while chained'); L.forEach(f=>f.active=false); assert(run(g,.2,broke)); assert(!g.hunterGuard(g.e,0,0)); const q=start('p'); run(q,8); assert(q.L.every(f=>!f._hnLink),'chains fade'); }
{ const g=start('k'),F=g.e._hnTk.foes.slice(); assert.equal(F.length,2); assert(g.hunterGuard(F[0],0,0)); assert(!F[0].active&&!broke(g)); assert(!g.hunterGuard(g.e,0,0)); assert(broke(g)); assert(!F[1].active,'the other fake leaves'); }
// weak moment ends and the AI goes on
{ const g=start('b'); g.hunterArmor(g.e,999); run(g,2.2); assert.equal(g.e._hnPh,'approach'); assert(!g.e._hnHold); }
// damage hooks, pool reset, tutorial
assert(D.includes('if((e._hnTk||e._hnFake)&&this.hunterGuard(e,x,y))return;')&&D.includes('if(e._hnBrk>0)amount*=HN_TRICK.mul;')&&D.includes('e._hnTk=e._hnFake=e._hnPlant=e._hnLink=null'));
{ const g=mk(); g._inTutorial=true; assert.equal(g.hunterTrick(g.e,ctx.RIFT_HUNTERS[0],8),false); }
console.log('Hunt: 7 hunter tricks and weak moments passed');
