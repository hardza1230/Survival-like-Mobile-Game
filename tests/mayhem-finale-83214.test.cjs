// v8.3.214 Mayhem Finale: ฝูงท้าย 80 ตัว + ระเบิดปิดฉากของภารกิจรอง
const fs=require('fs'),vm=require('vm'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(n){const at=src.indexOf('\n  '+n+'(')+1;assert(at>0,n);const tail=src.slice(at+1),nx=/\n  (?:\/\*|[A-Za-z_]\w*\([^\n]*\)\s*\{)/.exec(tail);return src.slice(at,at+1+nx.index);}
const a=src.indexOf('const FIN_HORDE='),C=vm.createContext({Math,Object,Array,TAU:Math.PI*2,PERF:{lvl:0},Save:{data:{settings:{}}},Sfx:{},WAVE_OBJECTIVES:{hungerHerald:{emoji:'H',name:'Herald'}}});
vm.runInContext(src.slice(a,src.indexOf('const CHARM_PER',a))+';class S{'+['finOk','finSide','finLine','finStep','finaleHorde','finRing','finCandy','finFoes','finHit','finOpen','mayhemFinale','missionJuice'].map(method).join('\n')+'};this.S=S;',C);
const foe=(x,o={})=>({x,y:0,active:true,hp:100,maxhp:100,setPosition(a,b){this.x=a;this.y=b;},...o});
function mk(foes,o={}){ const q=[],s=new C.S(); Object.assign(s,{state:'play',mode:'wave',stageIndex:3,elapsed:10,_finEp:1,player:{x:0,y:0},H:800,small:0,slams:[],spawned:0,time:{delayedCall:(ms,fn)=>q.push(fn)},enemies:{children:{iterate:f=>foes.forEach(f)}},cameras:{main:{worldView:{x:-200,y:-400,width:400,height:800}}},
  killEnemy(e){e.active=false;},damage(e,n){assert(this._rawPctHit);e.hp-=n;if(e.hp<=0)e.active=false;},spawnHordeBatch(n){this.spawned+=n;},playSlam(p){this.slams.push(p.title);return true;},hitStop(){this.small++;}},o); s.run=()=>{let n=0;while(q.length&&n++<500)q.shift()();}; s.q=q; return s; }
const set=()=>[foe(50),foe(100),foe(150),foe(-60),foe(-90),foe(120),foe(60,{isElite:true}),foe(70,{isMini:true}),foe(80,{isBoss:true}),foe(90,{_golem:true}),foe(900)];
for(const T of ['hungerHerald','hungersMouth','grandmasPot','frozenPantry','grandmasGolem','hunt','capture','cleanAir','seasonCycle','shakeTrees','mirrorPath','purge','defendNectar','vaultAltar']){ const L=set(),s=mk(L),o={type:T,_stack:true,_finPts:[{x:1,y:1}]};
  assert.equal(s.mayhemFinale(o),true); s.run(); assert(L.slice(0,6).every(e=>!e.active),T+' clears the screen'); assert.equal(L[6].hp,70,'Elite -30%'); for(const i of [7,8,9,10])assert(L[i].active&&L[i].hp===100,T+' spares '+i); assert(s.slams[0].endsWith('×6')); assert(!L.some(e=>e._timeStop),'nobody stays frozen');
  const M=[foe(10)],s2=mk(M); s2.missionJuice(o); s2.run(); assert(M[0].active,'one finale per mission'); }
{ const L=[foe(100),foe(-180),foe(60,{isElite:true}),foe(190,{y:380})],s=mk(L); s.mayhemFinale({type:'seedRift',_stack:true}); s.run(); assert(!L[0].active&&!L[1].active&&L[3].active,'medium blast has a radius'); assert.equal(L[2].hp,100); assert.equal(s.slams.length,0); }
{ const e=foe(10),h=foe(20,{_xpMul:.25}),s=mk([e,h]); s.mayhemFinale({type:'hunt',_stack:true}); s.run(); assert.equal(e._xpMul,.5); assert.equal(h._xpMul,.125,'blast EXP is halved'); }
for(const o of [{recipeMode:true},{riftMode:true},{bossRush:true},{_inTutorial:true}]){ const s=mk([foe(10)],o); assert.equal(s.mayhemFinale({type:'hungerHerald',_stack:true}),false); s.missionJuice({type:'hungerHerald',_stack:true}); assert.equal(s.small,1,'old small juice stays'); }
{ const s=mk([foe(10)]); assert.equal(s.mayhemFinale({type:'survive'}),false,'main missions unchanged'); }
{ const L=[foe(10)],s=mk(L); s.mayhemFinale({type:'frozenPantry',_stack:true}); s._finEp=2; s.run(); assert(L[0].active,'a new stage cancels it'); }
const K={type:'hungerHerald',_stack:true};
{ const s=mk([]),S={}; assert.equal(s.finaleHorde(K,S,9),0); assert(!S._finH); assert.equal(s.finaleHorde(K,S,6),80); assert.equal(s.finaleHorde(K,S,5),0); s.run(); assert.equal(s.spawned,80); }
C.PERF.lvl=1;{ const s=mk([]); assert.equal(s.finaleHorde(K,{},0),60); }C.PERF.lvl=2;{ const s=mk([]); assert.equal(s.finaleHorde(K,{},0),40); }C.PERF.lvl=0;
for(const o of [{stageIndex:0},{mode:'boss'},{mode:'mini'},{recipeMode:true}])assert.equal(mk([],o).finaleHorde(K,{},0),0,JSON.stringify(o));
assert.equal((src.match(/this\.finaleHorde\?\.\(/g)||[]).length,14,'all 14 missions call the horde');
assert(/if\(!e\|\|!e\.active\|\|e\._hhPow\|\|e\.isBoss\|\|e\._horde\)return false/.test(src),'horde foes cannot be empowered for Herald Sugar');
console.log('Mayhem Finale (v8.3.215): 14 themed finales, horde 80/60/40, Elite -30%, bosses spared, Story side missions only passed');
