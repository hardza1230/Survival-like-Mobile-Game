// v8.3.188 owner: choices are popups, not places to walk to · Golem bake + spices, Trial / Vault first curse, Seasonal Harvest next season
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
const names=['kitchenStart','kitchenTick','kitchenEffects','kitchenApply','ggSetup','ggList','ggPick','ggTick','ggAsk','ggBake','ggSpawnGolem','msnChoice','ultTick','seasonAskTick'];
const data=s.slice(s.indexOf('const KITCHEN_FLAVORS='),s.indexOf(';',s.indexOf('const GOLEM_PARTS='))+1);
const K=vm.runInNewContext(data+'\nclass K{'+names.map(method).join('\n')+'};K',{TAU:Math.PI*2,GG_GOLD:0,GG_REASK:15,SEASON_PETALS:12,Sfx:{},Phaser:{Utils:{Array:{Shuffle:a=>a}}}});
const obj=()=>new Proxy({},{get:(t,k)=>k in t?t[k]:k==='active'||k==='scene'?true:k==='height'?18:k==='width'||k==='x'||k==='y'?50:()=>obj(),set:(t,k,v)=>(t[k]=v,true)});
function mk(){ const L={},sc=Object.assign(new K(),{W:390,H:844,state:'play',stageIndex:4,player:{x:900,y:900},add:{container:obj,rectangle:obj,graphics:obj,text:obj,circle:obj},camUI:q=>q,sigAdd:q=>q,sigArt:obj,fpFull:()=>true,
  objectivePosition:()=>({x:sc.player.x+200,y:sc.player.y}),ggCarrier(){},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),sigSpawnAt:(x,y)=>({x,y,hp:100,maxhp:100,dmg:20,spd:100,active:true}),
  input:{on:(k,f)=>{L.tap=f;},off:()=>{L.tap=null;}},events:{once(){},off(){}},time:{now:1000},physics:{pause(){},resume(){}},seasonInfo:k=>({emoji:'E'+k,name:'S'+k,color:1})}); return {sc,L}; }
{ // Golem: enough parts → ask, keep gathering, ask again with the next part, bake with a tapped spice near the player
  const {sc,L}=mk(),o={type:'grandmasGolem'},S={flavor:0,objs:[]}; sc.waveObjective=o; sc._sig=S; sc.kitchenStart(o,S); sc.player.x=-900;
  const wk=S.want.map(p=>p.k); S.parts=wk.slice(0,2); sc.kitchenTick(.1,o,S); assert(!sc._msnChoice,'2 of 5 = no question'); S.parts.push(wk[2]); sc.kitchenTick(.1,o,S); assert(sc._msnChoice&&sc._msnChoice.n===2); assert.equal(sc.state,'cinematic');
  sc._msnChoice.pick(1); assert.equal(S.phase,'collect'); assert.equal(sc.state,'play'); sc.kitchenTick(.1,o,S); assert(!sc._msnChoice,'does not nag'); for(let i=0;i<152;i++)sc.kitchenTick(.1,o,S); assert(sc._msnChoice,'asks again after 15s so the run cannot dead-end'); sc._msnChoice.pick(1);
  S.parts.push(wk[3]); sc.kitchenTick(.1,o,S); assert(sc._msnChoice,'new part = asks again'); sc._msnChoice.pick(1); S.parts.push(wk[4]); sc.kitchenTick(.1,o,S); assert.equal(sc._msnChoice.n,1,'all parts = bake only');
  sc.time.now=2000; const f=L.tap; let y=0; for(y=200;y<700&&!S.sides[0].on;y+=10)f({x:195,y}); assert(S.sides[0].on&&sc._msnChoice,'tap = spice on, popup stays'); f({x:195,y:y-10}); assert(!S.sides[0].on,'tap again = off'); f({x:195,y:y-10});
  sc._msnChoice.pick(0); assert.equal(S.phase,'fight'); assert.equal(S.seasonings.length,1); assert.equal(S.bonus,S.sides[0].f.bonus); assert.equal(S.golem.x,-700,'golem rises near the player'); }
{ // Trial / Vault: far from the altar still opens the curse popup
  for(const type of ['ultimatum','vaultAltar']){ const {sc}=mk(); let n=0; sc.ultCursePopup=()=>n++; const S={phase:'pick',offer:[{}],r:1,rounds:4,x:5000,y:5000,pickT:.6,pot:0}; sc.ultTick(.1,{type},S); assert.equal(n,0); for(let i=0;i<6;i++)sc.ultTick(.1,{type},S); assert(n>0,type); }
  assert(!/Step up to the altar|'near'/.test(method('ultNextPick'))); }
{ // Harvest: season full → popup with unfinished seasons; last one is called by itself; closed popup is not lost while another is open
  const {sc}=mk(),o={type:'seasonCycle',storm:{passed:[true,false,false,false],harvest:[12,3,0,0],ask:true}}; sc.waveObjective=o; sc._seasonState={idx:0,t:4};
  sc.state='cinematic'; sc.seasonAskTick(o); assert(o.storm.ask,'waits'); sc.state='play'; sc.seasonAskTick(o); assert.equal(sc._msnChoice.n,3); assert(!o.storm.ask); sc._msnChoice.pick(1); assert.deepEqual([sc._seasonState.idx,sc._seasonState.t,sc.state],[2,10,'play']);
  o.storm.passed=[true,true,true,false]; o.storm.ask=true; sc.seasonAskTick(o); assert(!sc._msnChoice); assert.equal(sc._seasonState.idx,3); assert(!/shrines/.test(s.replace(/msn71_season_shrines/g,'').match(/seasonAskTick[\s\S]{0,900}/)[0])); }
{ // v8.3.189 stage golem oven: not on the map · enough spots filled (g2Ready) = bake panel opens once per stage, never over another mission
  assert(/G2_ASK=4;/.test(s)); const G=vm.runInNewContext('const SIDE_AUTO=true,SIDE_AUTO_DELAY=4,SIDE_AUTO_MIN_LEFT=25,SIDE_AUTO_FIRST=20,G2_ASK=3;class G{'+['tickChapterSideObjects','placeChapterSideObjects'].map(method).join('\n')+'};G',{});
  const d={deck:[{g2:true}]},inv=[1,2]; let n=0; const sc=Object.assign(new G(),{player:{x:0,y:0},mode:'wave',state:'play',waveTimer:5,elapsed:30,g2Ready:()=>inv.length>=3,objectivePosition:()=>({x:200,y:0}),chapterSideObjectStart(q,o){ n++; this._g2.popup=true; }});
  sc.placeChapterSideObjects(d); assert.equal(d.objects[0].visuals.length,0,'nothing to walk to'); assert(sc._g2); const tick=()=>sc.tickChapterSideObjects(d);
  tick(); assert.equal(n,0,'not enough spots'); inv.push(3); sc._stack={}; tick(); assert.equal(n,0,'mission running'); sc._stack=null; sc.elapsed=10; tick(); assert.equal(n,0,'not in the first 20 s'); sc.elapsed=30; tick(); assert.equal(n,1); sc._g2.popup=false; sc.elapsed=99; tick(); assert.equal(n,1,'once per stage'); }
console.log('choice-popups-83188 ok');
