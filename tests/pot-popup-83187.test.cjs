// v8.3.187 owner: Grandma's Pot follows the player (no ring, no cage) with a serve / cook-on choice · missions ask Start / Skip first
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
const cfg=/const GP_SEC=[^\n]*/.exec(s)[0];
assert(cfg.includes('GP_SEC=15,GP_GOALS={c1:[8,12],full:[10,14,18]}')&&cfg.includes('salty:{mult:1.3,hp:1.3},spicy:{mult:1.5}')&&cfg.includes('GP_BURN=.3'),'owner numbers');
assert(!/gpClamp|gpLeftovers|gpPlate|GP_LEFT/.test(s.replace(/\/\*[\s\S]*?\*\//g,'')),'cage and walk-on plates are gone');
const names=['gpSetup','gpCard','gpHud','gpRound','gpSalt','gpSpawn','gpOnKill','gpTick','gpRoundEnd','gpCourse','gpOut','msnChoice','sideAsk','missionAsk'];
const env={TAU:Math.PI*2,Save:{data:{potStory:1},save(){}},WAVE_OBJECTIVES:{hunt:{emoji:'H',name:'Hunt',desc:'d'},grandmasPot:{emoji:'P',name:'Pot',desc:'d'}},RUBY_TIPS:{hunt:{say:'Beat the [Elite]'}},MISSION_WAVE_DUR:{_:90,hunt:80},C1_SIDE_HALF:.5,SIG_MISSIONS:['grandmasPot'],Sfx:{}};
const K=vm.runInNewContext(cfg+'\nclass K{'+names.map(method).join('\n')+'};K',env);
const obj=()=>new Proxy({},{get:(t,k)=>k in t?t[k]:k==='active'||k==='scene'?true:k==='height'?18:k==='width'?50:()=>obj(),set:(t,k,v)=>(t[k]=v,true)});
function mk(full){ const en=[],L={}; const sc=Object.assign(new K(),{W:390,H:844,state:'play',mode:'wave',stageIndex:2,waveIndex:1,sugarStage:0,sugarRun:0,player:{x:0,y:0},_sigForceFull:!full,fpFull:()=>true,
  add:{container:obj,rectangle:obj,graphics:obj,text:obj,circle:obj},camUI:q=>q,camWorld:q=>q,tweens:{add(){}},sigAdd:q=>q,sigArt:obj,dist:(a,b,c,d)=>Math.hypot(a-c,b-d),hurtPlayer(){sc.hurt=(sc.hurt||0)+1;},
  sigSpawnAt:(x,y,el)=>{const e={x,y,hp:100,maxhp:100,isElite:!!el,active:true};en.push(e);return e;},enemies:{children:{iterate:f=>en.forEach(f)}},
  input:{on:(k,f)=>{L.tap=f;},off:()=>{L.tap=null;}},events:{once(){},off(){}},time:{now:1000},physics:{pause(){sc.paused=true;},resume(){sc.paused=false;}},missionRewardLine:()=>'',missionTele:(o,r)=>{(sc.tele||(sc.tele=[])).push([o.type,r]);},gpTable(o,S){S.phase='table';sc.table=S.flavor;}});
  const o={type:'grandmasPot'},S={};sc.waveObjective=o;sc._sig=S;sc.gpSetup(o,S);return {sc,o,S,en,L}; }
const kill=(x,n,el)=>{for(let i=0;i<n;i++)x.sc.gpOnKill({x:0,y:0,isElite:!!el},x.o,x.S);};
{ // C1: any kill counts from anywhere, 8 then popup; player is never moved; pot follows
  const x=mk(false),{sc,o,S,en}=x; assert.deepEqual([S.max,S.need,S.phase],[2,8,'cook']); assert.equal(en.length,4,'half the goal at once');
  sc.player.x=2000; for(let i=0;i<30;i++)sc.gpTick(.1,o,S); assert.equal(sc.player.x,2000); assert(Math.abs(S.x-2000)<90,'pot follows'); assert.equal(en.length,8,'the rest arrive');
  kill(x,7); sc.gpTick(.01,o,S); assert.equal(sc.state,'play'); kill(x,1); sc.gpTick(.01,o,S); assert.equal(sc.state,'cinematic'); assert(sc.paused&&sc._msnChoice.n===3); assert.equal(S.flavor,8);
  sc._msnChoice.pick(2); assert.equal(sc.state,'play'); assert.deepEqual([S.round,S.need,S.style],[2,12,'spicy']); let seen=0; for(let i=0;i<30;i++){ sc.gpTick(.1,o,S); seen+=S.spices.length; } assert(seen>0,'chilies fall');
  kill(x,12); sc.gpTick(.01,o,S); assert.equal(S.flavor,8+18,'×1.5'); assert.equal(S.phase,'serve','last round goes straight to the table'); assert.equal(sc.sugarRun,20,'Sugar that came from the Golem'); for(let i=0;i<12;i++)sc.gpTick(.1,o,S); assert.equal(sc.table,26); }
{ const x=mk(false),{sc,o,S}=x; kill(x,3); for(let i=0;i<170;i++)sc.gpTick(.1,o,S); assert.equal(sc.table,3,'first round too slow = keep what you have'); }
{ const x=mk(false),{sc,o,S,en}=x; kill(x,8); sc.gpTick(.01,o,S); sc._msnChoice.pick(1); assert.equal(en[0].hp,130,'salty +30% HP'); assert.equal(en.at(-1).hp,130); kill(x,2); for(let i=0;i<170;i++)sc.gpTick(.1,o,S); assert.equal(sc.table,7,'(8+2) −30%'); }
{ const x=mk(false),{sc,o,S}=x; kill(x,8); sc.gpTick(.01,o,S); sc._msnChoice.pick(0); assert.equal(S.phase,'serve'); }
{ const x=mk(true),{sc,o,S,en}=x; assert.deepEqual([...S.goals],[10,14,18]); kill(x,2,true); assert.equal(S.gain,8,'Elite +4'); }
// Start / Skip
{ const {sc}=mk(false); sc._sig=null; sc.waveObjective=null; let st=0; const d={},o={def:{mission:'hunt'},x:0,y:0,visuals:[]}; sc._c1Combat=d; sc.chapterSideObjectStart=()=>{st++;};
  sc.sideAsk(d,o); assert.equal(sc.state,'cinematic'); assert.equal(st,0,'does not start by itself'); sc._msnChoice.pick(1); assert.equal(st,0); assert(o.done,'skipped for this run'); assert.deepEqual(sc.tele,[['hunt','skip']]); assert.equal(sc.state,'play');
  const o2={def:{mission:'hunt'},visuals:[]}; sc.sideAsk(d,o2); sc._msnChoice.pick(0); assert.equal(st,1); assert(!sc._msnChoice&&!sc.paused);
  sc.sideAsk(d,{def:{mission:'hunt'},visuals:[]}); sc._msnChoice.cancel(); assert.equal(sc.state,'play','torn down elsewhere = never stuck'); assert.equal(st,1); }
{ const {sc,L}=mk(false); let got=-1; sc.msnChoice({title:'t',buttons:[{name:'a'},{name:'b'}],onPick:i=>{got=i;}}); const f=L.tap; f({x:5,y:5}); assert.equal(got,-1); sc.time.now=2000; f({x:5,y:5}); assert.equal(got,-1,'outside = nothing'); for(let y=300;y<600&&got<0;y+=10)f({x:290,y}); assert.equal(got,1); }
assert(method('tickChapterSideObjects').includes('this.sideAsk(d,o); return; }')&&method('replayBountyTick').includes('this.missionAsk?.(type,')&&method('stackTick').includes('this.missionAsk?.(ty,'),'side, stacked and bounty missions all ask');
assert(method('stackTick').includes("this.gpRoundEnd(K.o,K.S,false)"),'pot always reaches the table');
assert(method('fpTick').includes("S.phase==='seek'&&S.auto")&&method('hmTick').includes('S.auto?'),'jar and hand open by themselves after Start');
assert(fs.readFileSync(__dirname+'/../scripts/qa-bots.cjs','utf8').split('_msnChoice').length>=3,'bots answer the popup');
console.log('pot-popup-83187: ok');
