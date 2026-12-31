// v8.3.187 owner: Grandma's Pot follows the player (no ring, no cage) with a serve / cook-on choice · missions ask Start / Skip first
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
const cfg=/const GP_SEC=[^\n]*/.exec(s)[0];
assert(cfg.includes('GP_SEC=[30,20],GP_ROUNDS={c1:2,full:3},GP_LV={c1:{need:[10,25,45,65,90,110,135],get:[8,14,20,26,32,38,44]},full:{need:[25,60,100,150,200,250,300],get:[10,18,28,36,44,52,60]}},GP_COOK={c1:{need:25,get:12},full:{need:60,get:14}}')&&cfg.includes('salty:{mult:1.3,hp:1.3},spicy:{mult:1.5}')&&cfg.includes('GP_BURN=.3'),'owner numbers');
assert(!/gpClamp|gpLeftovers|gpPlate|GP_LEFT/.test(s.replace(/\/\*[\s\S]*?\*\//g,'')),'cage and walk-on plates are gone');
const names=['gpSetup','gpCard','gpHud','gpSec','gpLevel','gpFull','gpHeat','gpRound','gpSalt','gpSpawn','gpOnKill','gpTick','gpRoundEnd','gpCourse','gpOut','msnChoice','sideAsk','missionAsk'];
const env={TAU:Math.PI*2,Save:{data:{potStory:1},save(){}},WAVE_OBJECTIVES:{hunt:{emoji:'H',name:'Hunt',desc:'d'},grandmasPot:{emoji:'P',name:'Pot',desc:'d'}},RUBY_TIPS:{hunt:{say:'Beat the [Elite]'}},MISSION_WAVE_DUR:{_:90,hunt:80},C1_SIDE_HALF:.5,SIG_MISSIONS:['grandmasPot'],Sfx:{},Math:Object.assign(Object.create(Math),{random:()=>roll??Math.random()})}; let roll=null;   // v8.3.266: the twist is rolled when the popup opens (<.5 salty)
const K=vm.runInNewContext(cfg+'\nclass K{'+names.map(method).join('\n')+'};K',env);
const obj=()=>new Proxy({},{get:(t,k)=>k in t?t[k]:k==='active'||k==='scene'?true:k==='height'?18:k==='width'?50:()=>obj(),set:(t,k,v)=>(t[k]=v,true)});
function mk(full){ const en=[],L={}; const sc=Object.assign(new K(),{W:390,H:844,state:'play',mode:'wave',stageIndex:2,waveIndex:1,sugarStage:0,sugarRun:0,player:{x:0,y:0},_sigForceFull:!full,fpFull:()=>true,
  add:{container:obj,rectangle:obj,graphics:obj,text:obj,circle:obj},camUI:q=>q,camWorld:q=>q,tweens:{add(){}},sigAdd:q=>q,sigArt:obj,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),hurtPlayer(){sc.hurt=(sc.hurt||0)+1;},
  sigSpawnAt:(x,y,el)=>{const e={x,y,hp:100,maxhp:100,isElite:!!el,active:true};en.push(e);return e;},enemies:{children:{iterate:f=>en.forEach(f)}},
  input:{on:(k,f)=>{L.tap=f;},off:()=>{L.tap=null;}},events:{once(){},off(){}},time:{now:1000},physics:{pause(){sc.paused=true;},resume(){sc.paused=false;}},missionRewardLine:()=>'',missionTele:(o,r)=>{(sc.tele||(sc.tele=[])).push([o.type,r]);},gpTable(o,S){S.phase='table';sc.table=S.flavor;}});
  const o={type:'grandmasPot'},S={};sc.waveObjective=o;sc._sig=S;sc.gpSetup(o,S);return {sc,o,S,en,L}; }
const kill=(x,n,el)=>{for(let i=0;i<n;i++)x.sc.gpOnKill({x:0,y:0,isElite:!!el},x.o,x.S);};
const run=(x,sec)=>{for(let i=0;i<Math.round(sec*10)&&x.sc.state==='play';i++)x.sc.gpTick(.1,x.o,x.S);};
{ // v8.3.287 C1: 30 s for a pot that is not full, kills raise the pot level
  const x=mk(false),{sc,o,S,en}=x; assert.deepEqual([S.max,S.phase],[2,'cook']); assert.equal(en.length,9,'a first pack at once');
  sc.player.x=2000; kill(x,50); run(x,29); assert.equal(sc.state,'play','a pot that is not full keeps cooking'); assert.equal(sc.player.x,2000); assert(Math.abs(S.x-2000)<90,'pot follows'); assert.equal(en.length,25,'the rest arrive over the round');
  assert.equal(sc.gpHud(S).split(' · ')[0],'🍲 Lv.3 50/65'); roll=.9; run(x,1.2); roll=null; assert.equal(sc.state,'cinematic'); assert(sc.paused&&sc._msnChoice.n===2&&sc._msnChoice.rnd); assert.equal(S.flavor,20);
  sc._msnChoice.pick(1); assert.equal(sc.state,'play'); assert.deepEqual([S.round,S.need,S.style],[2,25,'spicy']); let seen=0; for(let i=0;i<30;i++){ sc.gpTick(.1,o,S); seen+=S.spices.length; } assert(seen>0,'chilies fall');
  kill(x,24); run(x,10); assert.equal(S.phase,'cook'); kill(x,1); run(x,.1); assert.notEqual(S.phase,'cook','a full cook-on ends at once'); assert.equal(S.flavor,20+18,'12 ×1.5'); assert.equal(S.phase,'serve','last round goes straight to the table'); assert.equal(sc.sugarRun,20,'Sugar that came from the Golem'); run(x,1.2); assert.equal(sc.table,38); }
for(const [n,v] of [[0,0],[5,4],[9,7],[10,8],[24,8],[25,14],[45,20],[65,26],[90,32],[110,38],[134,38],[135,44]]){ const x=mk(false); kill(x,n); run(x,30.2); assert.equal(x.S.flavor,v,'C1 '+n+' kills'); assert.equal(x.sc.state,'cinematic','always asks after the first round'); }
for(const [n,v] of [[25,10],[60,18],[100,28],[150,36],[200,44],[250,52],[300,60]]){ const x=mk(true); kill(x,n); run(x,30.2); assert.equal(x.S.flavor,v,'full '+n+' kills'); }
{ const x=mk(false),{sc,o,S,en}=x; kill(x,10); roll=.1; run(x,30.2); roll=null; sc._msnChoice.pick(1); assert.equal(en[0].hp,130,'salty +30% HP'); assert.equal(en.at(-1).hp,130); kill(x,2); run(x,20.2); run(x,1.2); assert.equal(sc.table,6,'8 −30%'); }
{ const x=mk(false),{sc,S}=x; kill(x,10); run(x,30.2); sc._msnChoice.pick(0); assert.equal(S.phase,'serve'); }
{ const x=mk(true),{sc,o,S}=x; kill(x,2,true); assert.equal(S.gain,8,'Elite +4'); kill(x,20); run(x,10); sc.gpRoundEnd(o,S,true); assert.equal(sc.state,'play'); assert.deepEqual([S.phase,S.flavor],['serve',10],'mission time over = served at once, nothing burnt'); }
{ const x=mk(true),{sc,o,S}=x; kill(x,100); roll=.1; run(x,30.2); sc._msnChoice.pick(1); kill(x,60); roll=.9; run(x,20.2); roll=null; assert.equal(S.flavor,28+18); sc._msnChoice.pick(1); kill(x,60); run(x,.2); assert.equal(S.flavor,46+21,'three rounds'); assert.equal(S.phase,'serve'); }
{ const x=mk(false),{sc,S}=x; run(x,8); kill(x,134); run(x,1); assert.equal(sc.state,'play'); kill(x,1); assert.equal(sc.gpHud(S).split(' · ')[0],'🍲 Lv.MAX'); run(x,.1); assert.equal(sc.state,'cinematic','a full pot does not wait for the clock'); assert.equal(S.flavor,44); }
// Start / Skip
{ const {sc}=mk(false); sc._sig=null; sc.waveObjective=null; let st=0; const d={},o={def:{mission:'hunt'},x:0,y:0,visuals:[]}; sc._c1Combat=d; sc.chapterSideObjectStart=()=>{st++;};
  sc.sideAsk(d,o); assert.equal(sc.state,'cinematic'); assert.equal(st,0,'does not start by itself'); sc._msnChoice.pick(1); assert.equal(st,0); assert(o.done,'skipped for this run'); assert.deepEqual(sc.tele,[['hunt','skip']]); assert.equal(sc.state,'play');
  const o2={def:{mission:'hunt'},visuals:[]}; sc.sideAsk(d,o2); sc._msnChoice.pick(0); assert.equal(st,1); assert(!sc._msnChoice&&!sc.paused);
  sc.sideAsk(d,{def:{mission:'hunt'},visuals:[]}); sc._msnChoice.cancel(); assert.equal(sc.state,'play','torn down elsewhere = never stuck'); assert.equal(st,1); }
{ const {sc,L}=mk(false); let got=-1; sc.msnChoice({title:'t',buttons:[{name:'a'},{name:'b'}],onPick:i=>{got=i;}}); const f=L.tap; f({x:5,y:5}); assert.equal(got,-1); sc.time.now=2000; f({x:5,y:5}); assert.equal(got,-1,'outside = nothing'); for(let y=300;y<600&&got<0;y+=10)f({x:290,y}); assert.equal(got,1); }
assert(method('tickChapterSideObjects').includes('this.sideAsk(d,o); return; }')&&method('replayBountyTick').includes('this.missionAsk?.(type,')&&method('stackTick').includes('this.missionAsk?.(ty,'),'side, stacked and bounty missions all ask');
assert(method('stackTick').includes("this.gpRoundEnd(K.o,K.S,true)"),'pot always reaches the table');
assert(method('fpTick').includes("S.phase==='seek'&&S.auto")&&method('hmTick').includes('S.auto?'),'jar and hand open by themselves after Start');
assert(fs.readFileSync(__dirname+'/../scripts/qa-bots.cjs','utf8').split('_msnChoice').length>=3,'bots answer the popup');
console.log('pot-popup-83187: ok');
