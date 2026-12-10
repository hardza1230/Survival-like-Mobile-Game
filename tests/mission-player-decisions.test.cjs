const assert=require('node:assert/strict'),{test}=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('src/24-game-missions.js','utf8');
function m(n){const a=src.indexOf('\n  '+n+'('),z=src.slice(a+1),i=z.slice(2).search(/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/);assert.ok(a>=0&&i>=0,n);return z.slice(0,i+2);}
const K=vm.runInNewContext('class K{'+['ultDecisionOpen','ultDecisionClose','ultTick'].map(m).join('\n')+'};K',{RENDER_DPR:2});
function setup(stacked=false){
 const obj=()=>new Proxy({destroy(){this.dead=true;},setText(x){this.text=x;return this;}},{get:(t,key,r)=>Reflect.has(t,key)?Reflect.get(t,key,r):()=>r});
 let tap,step,stop,shutdown;const calls=[],o={type:'ultimatum'},S={phase:'decide',r:1,rounds:4,pot:89,boxes:3,dt:8,base:24,mult:1};const k=Object.assign(new K,{
  W:400,H:750,state:'play',player:{x:0,y:0},add:{container:obj,graphics:obj,text:obj},camUI:q=>q,
  time:{now:0,addEvent({callback}){step=callback;return {remove(){stop=true;}};}},
  physics:{pause:()=>calls.push('pause'),resume:()=>calls.push('resume')},input:{on:(n,cb)=>{tap=cb;},off:(n,cb)=>{if(tap===cb)tap=null;}},
  events:{once:(n,cb)=>{shutdown=cb;},off:(n,cb)=>{if(shutdown===cb)shutdown=null;}},
  ultFinish:(o,S,how)=>calls.push(how),ultNextPick:()=>calls.push('next'),stackRun:f=>{calls.push('stack');f();},
 });
 if(stacked)k._stack={o};else k.waveObjective=o;
 return {k,o,S,calls,tap:(x,y)=>tap?.({x:2*x,y:2*y}),step:()=>step(),shutdown:()=>shutdown?.(),stopped:()=>stop};
}
test('tap target follows resize; movement/fast tap cannot commit; risk once on stacked trial',()=>{
 const x=setup(true);x.k.ultTick(.1,x.o,x.S);assert.equal(x.k.state,'cinematic');
 let go=x.S.decision.z[1];x.tap(go.x,go.y);assert.deepEqual(x.calls,['pause']);
 x.k.time.now=500;x.tap(4,5);assert.deepEqual(x.calls,['pause']);
 x.k.W=300;x.k.H=574;x.step();go=x.S.decision.z[1];x.tap(go.x,go.y);x.tap(go.x,go.y);
 assert.deepEqual(x.calls,['pause','resume','stack','next']);assert.equal(x.k.state,'play');assert.ok(x.stopped());
});
test('timeout cashes out only with a current mission; shutdown cancels without action',()=>{
 const x=setup();x.k.ultTick(.1,x.o,x.S);x.k.time.now=8100;x.step();assert.deepEqual(x.calls,['pause','resume','take']);assert.equal(x.S.decision,null);
 const y=setup();y.k.ultTick(.1,y.o,y.S);y.shutdown();y.k.time.now=8100;y.step();assert.deepEqual(y.calls,['pause']);assert.ok(y.stopped());
 const z=setup();z.k.ultTick(.1,z.o,z.S);z.k.waveObjective=null;z.k.time.now=8100;z.step();assert.deepEqual(z.calls,['pause','resume']);
});
