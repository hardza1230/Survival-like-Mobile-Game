// v8.3.222 owner: Chapter 1 floors have a gimmick each + jar piles, a buff shrine and a guarded nest
// v8.3.230 owner: Chapter 3 floors (creeping fire, falling fruit, crystal shards, rune plates, plates + currents)
// v8.3.229 owner: Chapter 2 floors (ferment rain, chain pods, honey, one kind per wave in C2-4, thorn roots)
const fs=require('fs'),assert=require('assert'),vm=require('vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  (?:\/\*|[A-Za-z_$][\w$]*\()/g;r.lastIndex=i+4;return src.slice(i,r.exec(src).index);};
const grab=k=>{const i=src.indexOf('\nconst '+k+'=');assert.ok(i>0,k);return src.slice(i,src.indexOf('\nconst ',i+5)).replace(/\/\*[^]*?\*\//g,'');};
const K=grab('FLOOR_KIND')+grab('FLOOR_LOOK')+grab('POI')+grab('POI_LOOK');
assert.ok(K.includes('n:4,mob:.3,mini:.02,player:.04,warn:1')&&K.includes('jars:3')&&!K.includes('shrine')&&K.includes('nestFrom:1,mobs:8'),'owner numbers');
const names=['floorOn','floorKind','floorArtKeys','floorDrop','floorShow','floorFill','floorMoved','floorFall','floorStain','floorHeat','floorPods','floorCalm','floorLoop','floorFire','floorRune','floorLines','floorShoot','floorShards','floorClear','floorStart','floorMake','floorSpot','floorPlace','floorHit','floorHurt','floorBlast','floorIn','floorStreamDraw','floorTick','floorWarn','floorComet','poiTick','poiMake','poiGone','poiRing','poiJar','poiNest','poiTarget'];
const T=vm.runInNewContext(K+"\nconst TAU=Math.PI*2,WORLD=4000,ASSET_FX={},Sfx={},Save={data:{},save(){}};const inMapPt=(x,y,q=80)=>{const L=2000-q;return [Math.max(-L,Math.min(L,x)),Math.max(-L,Math.min(L,y))];};\n(class{"+names.map(m).join('')+'})',{Math});
let live=0; const obj=()=>{live++;const o=new Proxy({x:0,y:0,dead:false},{get:(t,k)=>k==='destroy'?()=>{if(!t.dead){t.dead=true;live--;}}:k in t||typeof k==='symbol'?t[k]:()=>o,set:(t,k,v)=>{t[k]=v;return true;}});return o;};
const make=(si,o={})=>{ const list=[],g=new T(); Object.assign(g,{state:'play',mode:'wave',stageIndex:si,waveIndex:0,elapsed:0,_v83Run:true,player:{x:0,y:0,hp:1000,maxhp:1000,dmgMul:1,cdMul:1},log:[],hurt:[],add:{image:obj,sprite:obj,graphics:obj,text:obj},tweens:{add(){},killTweensOf(){}},
  spawnCrate:()=>null,camWorld:q=>q,realTex:()=>true,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),enemies:{getChildren:()=>list,children:{iterate:f=>list.forEach(f)}},damage(e,a){ e.hp-=a; if(e.hp<=0)e.active=false; },hurtPlayer(d){ this.hurt.push(d); },list},o); return g; };
const mob=(g,x,y,o={})=>{ const e=Object.assign({active:true,x,y,hp:100,maxhp:100},o); g.list.push(e); return e; };
const run=(g,s)=>{ for(let i=0;i<s*20;i++){ g.elapsed+=.05; g.floorTick(.05); } };
// all 15 Story stages, nothing else; four spots, away from the hero and from each other
for(const o of [{stageIndex:15},{_v83Run:false},{recipeMode:true},{_gateRun:{}},{_inTutorial:true}]){ const g=make(1,o); run(g,1); assert.equal(g._flo,undefined); }
for(let si=0;si<15;si++){ const g=make(si); run(g,.1); assert.equal(g._flo.z.length,4); for(const z of g._flo.z)assert.ok(Math.abs(z.x)<=1830&&Math.abs(z.y)<=1830); }
// damage shares: mobs 30%, Elite / miniboss 2%, boss none, player 4%
{ const g=make(2); g.floorTick(.05); const z=g._flo.z[0]; z.x=z.y=0; const a=mob(g,10,0),b=mob(g,0,10,{isElite:true}),c=mob(g,5,5,{isMini:true}),d=mob(g,1,1,{isBoss:true}),f=mob(g,400,0); g.floorBlast(z); assert.deepEqual([a.hp,b.hp,c.hp,d.hp,f.hp],[70,98,98,100,100]); assert.deepEqual(g.hurt,[40]); assert.ok(!g._rawPctHit); }
// vent: 1 s warning ring before each blast
{ const g=make(2); g.floorTick(.05); let warned=0,blast=0; for(const z of g._flo.z){ z.t=0; } g.floorWarn=()=>{warned++;}; g.floorBlast=()=>{blast++;}; run(g,6.3); assert.ok(blast>=4,'every vent erupts within 6.2 s'); assert.ok(Math.abs(warned/blast-20)<=2.5,'about one second of warning: '+warned/blast); }
// acid never hurts the hero, hits each mob at most once per 3 s; ice freezes and slows
{ const g=make(0); g.floorTick(.05); const z=g._flo.z[0]; z.x=z.y=0; const e=mob(g,0,0); run(g,2.5); assert.equal(e.hp,70); run(g,1.5); assert.equal(e.hp,40); assert.deepEqual(g.hurt,[]); }
{ const g=make(3); g.floorTick(.05); const z=g._flo.z[0]; z.x=z.y=0; const e=mob(g,0,0),el=mob(g,0,0,{isElite:true}); run(g,.5); assert.equal(e.frozen,1.6); assert.ok(!el.frozen); assert.ok(g.moveSlowT>0); assert.deepEqual(g.hurt,[]); }
// stream: one hit per surge, then pushes along the channel
{ const g=make(1); g.floorTick(.05); const z=g._flo.z[0]; g._flo.z.length=1; Object.assign(z,{x:0,y:0,ux:1,uy:0,t:z.per-1}); const e=mob(g,-100,0),b=mob(g,-100,0,{isMini:true}); run(g,.9); assert.equal(e.x,-100,'still during the warning'); run(g,1.2); assert.equal(e.hp,70); assert.ok(e.x>40); assert.equal(b.x,-100); assert.equal(g.hurt.length,1); assert.ok(g.player.x>50); }
// comet: buff instead of damage
{ const g=make(4); g.sugarRush=()=>{g.rush=1;}; g.floorTick(.05); const z=g._flo.z[0]; z.x=z.y=0; g.floorBlast(z,{rush:true}); assert.equal(g.rush,1); assert.deepEqual(g.hurt,[]); }
// pause during side missions, all cleared for the boss without leaks
{ const g=make(2,{sideMissionPaused:()=>true}); g.floorTick(.05); for(const z of g._flo.z)z.t=z.per-.1; g.floorBlast=()=>assert.fail('paused'); run(g,3); }
{ live=0; const g=make(2,{spawnCrate:()=>({setPosition(){}})}); run(g,8); assert.ok(live>4&&g._flo.poi.length===1); g.mode='bossWarning'; g.floorTick(.05); assert.equal(g._flo,null); assert.equal(live,0,'no leaked objects'); }
// visits: 3 piles, nest from C1-2
{ const count=si=>{ const g=make(si),L=[]; g.poiMake=(F,k)=>{L.push(k);return null;}; for(const w of [0,1,2,3,4]){ g.waveIndex=w; g.mode=w===2?'mini':'wave'; run(g,12); } return L.sort().join(); }; assert.equal(count(0),'jar,jar,jar'); assert.equal(count(1),'jar,jar,jar,nest'); }
// v8.3.256 owner: Shrine Blessing is out of the game (floor visit + random run event)
assert.ok(!/Shrine Blessing|Sugar Shrine|poiShrine|tickRecipeShrine/.test(src.slice(src.indexOf('class Game'))));
// nest: sleeps until approached, 9 guards, exactly one box, pooled sprites do not block it
{ const g=make(1); let loot=0,elite=0; g.spawnLoot=()=>loot++; g.spawnElite=()=>{elite++;return mob(g,0,0,{isElite:true});}; g.spawnEnemy=()=>mob(g,0,0); run(g,.1); g._flo.z.length=0; g._flo.plan=[]; const P=g.poiMake(g._flo,'nest'); run(g,2); assert.equal(P.guards.length,0); g.player.x=P.x; g.player.y=P.y; run(g,2); assert.deepEqual([P.guards.length,elite,loot],[9,1,0]);
  P.guards.slice(1).forEach(e=>e.active=false); run(g,.5); assert.equal(loot,0); P.guards[0]._nest=null; run(g,.5); assert.equal(loot,1); run(g,2); assert.equal(loot,1); assert.equal(g._flo.poi.length,0); }
// jars: the last jar of a pile pays the bonus
{ const g=make(1); let orbs=0; g.dropOrb=()=>orbs++; g.dropHeal=()=>null; const cr=[]; g.spawnCrate=()=>{const c={setPosition(){}};cr.push(c);return c;}; run(g,.1); const P=g.poiMake(g._flo,'jar','heart'); assert.equal(cr.filter(c=>c._pile===P).length,3); g.poiJar(P,0,0); g.poiJar(P,0,0); assert.equal(orbs,0); g.poiJar(P,0,0); assert.equal(orbs,6,'no heart allowed → EXP'); }
assert.ok(m('resetEnemyRuntime').includes('e._nest=null')&&m('spawnElite').includes('e._nest=null')&&m('spawnCrate').includes('c._pile=null')&&m('breakCrate').includes('this.poiJar?.(P,x,y)')&&m('clearStageProps').includes('this.floorClear?.()')&&m('stageArtKeys').includes('this.floorArtKeys?.(idx)'));
// every picture of every kind is a real key, loads with the stage only, and its file ships
{ const g=make(1),all=new Set(); for(let si=0;si<15;si++){ const L=g.floorArtKeys(si); assert.ok(L.length>=1&&L.every(k=>typeof k==='string')); L.forEach(k=>all.add(k)); } assert.equal(g.floorArtKeys(15).length,0);
  for(const k of all){ const u=new RegExp("[\\s{,]"+k+":(?:\\{url:)?'([^']+)'").exec(src); assert.ok(u&&fs.existsSync(__dirname+'/../'+u[1]),k); } assert.ok(['fl_brew','fl_pod','fl_mycel','fl_honey','fl_root','fl_thorn','fl_acid','fl_stream','fl_tinder','fl_rot','fl_crystal','fl_shard','fl_rune','fl_seal','fl_flow','st_burn','tw95_fruit_splat'].every(k=>all.has(k))); assert.ok(/if\(\/\^\(\?:fl_\|[^\n]*?\.test\(k\)\)return 'stage'/.test(src)); }
// C2-1 rain: each spot falls after 1 s of warning, then moves on; 30% / 4%
{ const g=make(5); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; z.x=z.y=0; z.t=z.per-1.02; const e=mob(g,0,0); run(g,.9); assert.equal(e.hp,100); assert.ok(z.bomb); run(g,.3); assert.equal(e.hp,70); assert.deepEqual(g.hurt,[40]); assert.ok(!z.bomb&&(z.x||z.y),'next spot'); }
// C2-2 pods: asleep until the hero is close, 1 s fuse, neighbours follow, a mob is hit once per chain, regrow
{ const g=make(6); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; z.x=0; z.y=0; z.a=0; g.floorMoved(z); assert.equal(z.pods.length,3); g.player.x=900; run(g,5); assert.ok(z.pods.every(q=>q.st==='calm')); const at=[]; const fb=g.floorBlast; g.floorBlast=function(q,o){ at.push([+g.elapsed.toFixed(2),o.at.x]); return fb.call(this,q,o); };
  const e=mob(g,0,0),el=mob(g,0,0,{isElite:true}); g.player.x=-150; const t0=g.elapsed; run(g,.9); assert.equal(at.length,0); g.player.x=900; run(g,1.2); assert.equal(at.length,3,'the whole cluster pops'); assert.deepEqual(at.map(q=>Math.round(q[1])),[-92,0,92]); assert.ok(at[0][0]-t0>=1&&at[2][0]-at[0][0]>=.5); assert.equal(e.hp,70); assert.equal(el.hp,98); assert.deepEqual(g.hurt,[]); run(g,7); assert.ok(z.pods.every(q=>q.st==='calm')); }
// C2-3 honey: slows mobs and the hero, 30% per 3 s, never hurts the hero, bosses ignore it
{ const g=make(7); g.floorTick(.05); const z=g._flo.z[0]; z.x=z.y=0; const e=mob(g,0,0),b=mob(g,0,0,{isBoss:true}),mi=mob(g,0,0,{isMini:true}); run(g,.5); assert.ok(e._honeyT>g.elapsed&&!b._honeyT&&!mi._honeyT); assert.deepEqual([e.hp,b.hp,mi.hp],[70,100,98]); run(g,1.5); assert.equal(e.hp,70); assert.ok(g.moveSlowT>0); assert.deepEqual(g.hurt,[]); }
// C2-4: one kind per wave, old pictures are freed; C2-5: 1 s warning, then the hit
{ live=0; const g=make(8),seen=[]; for(let w=0;w<5;w++){ g.waveIndex=w; run(g,.1); assert.ok(g._flo.z.length===4&&g._flo.z.every(z=>z.kind===g._flo.kind)); seen.push(g._flo.kind); } assert.deepEqual(seen,['pod','honey','rain','ice','pod']); g.floorClear(); assert.equal(live,0); }
{ const g=make(9); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; z.x=z.y=0; z.t=z.per-1.02; const e=mob(g,0,0); run(g,.9); assert.equal(e.hp,100); run(g,.3); assert.equal(e.hp,70); assert.deepEqual(g.hurt,[40]); }
// C3-1 fire: 1 s warning, patches catch one after another, burning patches hurt; the hero at most once per 3 s; ash, then dry again
{ const g=make(10); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; z.x=z.y=0; z.a=0; g.floorMoved(z); assert.equal(z.pods.length,4); z.t=z.per-1.02; run(g,.1); const L=z.pods.slice(); assert.deepEqual(L.map(q=>q.st),['lit','calm','calm','calm']); const e=mob(g,L[0].x,L[0].y),b=mob(g,L[0].x,L[0].y,{isBoss:true}); g.player.x=L[0].x; g.player.y=L[0].y; run(g,.8); assert.equal(e.hp,100); assert.equal(g.hurt.length,0); run(g,.3); assert.equal(e.hp,70); assert.equal(b.hp,100); assert.deepEqual([L[0].st,L[1].st],['burn','lit']); assert.deepEqual(g.hurt,[40]);
  const late=mob(g,L[0].x,L[0].y); run(g,.4); assert.equal(late.hp,70,'walking into flames'); run(g,1.8); assert.equal(g.hurt.length,1); g.player.x=700; run(g,3.4); assert.ok(L.every(q=>q.st==='ash'),L.map(q=>q.st).join()); run(g,5); assert.ok(L.every(q=>q.st==='calm')); }
// C3-2 fruit: aims near the hero, 1 s warning
{ const g=make(11); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; g.player.x=900; z.t=z.per-1.02; run(g,.1); assert.ok(g.dist(z.x,z.y,900,0)<=281&&z.bomb,'falls around the hero'); const e=mob(g,z.x,z.y); run(g,.8); assert.equal(e.hp,100); run(g,.3); assert.equal(e.hp,70); }
// C3-3 crystal: lines first, then eight shards; one hit per volley; safe between the lines
{ const g=make(12); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; z.x=z.y=0; g.floorMoved(z); z.a=0; z.t=z.per-1.02; const on=mob(g,200,0),off=mob(g,200*Math.cos(Math.PI/8),200*Math.sin(Math.PI/8)),far=mob(g,420,0); g.player.x=0; g.player.y=150; run(g,.9); assert.equal(on.hp,100); assert.equal(g.hurt.length,0); run(g,1.2); assert.deepEqual([on.hp,off.hp,far.hp],[70,100,100]); assert.deepEqual(g.hurt,[40]); assert.ok(!z.fly); }
// C3-4 rune: monsters do not arm it, the hero does; 1 s to leave; recharges
{ const g=make(13); g.floorTick(.05); g._flo.z.length=1; const z=g._flo.z[0]; z.x=z.y=0; g.player.x=600; const e=mob(g,20,0); run(g,8); assert.equal(e.hp,100); g.player.x=0; run(g,.1); assert.equal(z.st,'lit'); g.player.x=600; run(g,.8); assert.equal(e.hp,100); run(g,.3); assert.equal(e.hp,70); assert.deepEqual(g.hurt,[]); g.player.x=0; run(g,3); assert.equal(e.hp,70,'recharging'); g.player.x=600; run(g,4); assert.equal(z.st,'calm'); }
// C3-5: two plates and two currents, freed without leaks; a side mission resets everything
{ live=0; const g=make(14); g.floorTick(.05); assert.deepEqual(g._flo.z.map(z=>z.kind).sort(),['rune','rune','stream','stream']); g.floorClear(); assert.equal(live,0); }
for(const si of [10,12,13]){ live=0; const g=make(si); g._flo=null; run(g,.1); g._flo.z.forEach(z=>{ z.t=z.per; if(z.kind==='rune'){ g.player.x=z.x; g.player.y=z.y; } }); run(g,1.3); g.sideMissionPaused=()=>true; run(g,.1); assert.ok(g._flo.z.every(z=>!z.fly&&z.t<=0&&(z.kind!=='rune'||z.st==='calm')&&(z.pods||[]).every(q=>q.st==='calm'))); g.floorClear(); assert.equal(live,0); }
// a white hit flash must not block the floor (both used _flAt before v8.3.229)
{ const g=make(0); g.floorTick(.05); const z=g._flo.z[0]; z.x=z.y=0; const e=mob(g,0,0,{_flAt:1e6}); run(g,.5); assert.equal(e.hp,70); assert.ok(m('resetEnemyRuntime').includes('e._floorAt=0; e._honeyT=0')); }
console.log('chapter 1–3 floors and points of interest ok');
