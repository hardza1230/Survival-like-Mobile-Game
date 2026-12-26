// v8.3.235: hung stage downloads recover by themselves · fog drawn small and ~15×/s · Delve labels never overlap · bots reach the boss · short QA list
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');const src=fs.readFileSync('game.js','utf8');
function method(n){const a=src.indexOf('\n  '+n+'(');assert(a>=0,n);const m=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(src.slice(a+2));return src.slice(a+1,a+2+m.index);}
const C={};for(const k of ['STAGE_RESCUE_MS','STAGE_RESCUES','STAGE_STALL_MS'])C[k]=+new RegExp(k+'=(\\d+)').exec(src)[1];
function fixture(){let now=0,timers=[],real=new Set(),done=0,failed=[],aborted=[];const ev={},doc={hidden:false};
  const load={list:{entries:[]},inflight:{entries:[]},queue:{entries:[]},maxParallelDownloads:32,on(n,f){(ev[n]??=[]).push(f);},off(n,f){ev[n]=(ev[n]||[]).filter(x=>x!==f);},
    image(k){this.list.entries.push({key:k,xhrLoader:{abort:()=>aborted.push(k)},onError(){load.inflight.entries=load.inflight.entries.filter(x=>x!==this);(ev.loaderror||[]).slice().forEach(f=>f(this));}});},spritesheet(k){this.image(k);},isLoading:()=>true,start(){},
    take(){this.inflight.entries.push(...this.list.entries.splice(0));}};
  const ctx={...C,document:doc,Date:{now:()=>now},setTimeout:(f,ms)=>timers.push({at:now+ms,f}),HTMLCanvasElement:class{},ASSET_IMAGES:{a:'assets/a.webp',b:'assets/b.webp'},ASSET_SHEETS:{},ASSET_FX:{},STAGE_SHEET_KEYS:new Set(),deferredImage:()=>false,verUrl:u=>u,window:{}};
  const K=vm.runInNewContext('class K{'+method('ensureGroup')+'}K',ctx),s=new K();Object.assign(s,{load,textures:{exists:k=>real.has(k),get:()=>({getSourceImage:()=>({})})},texSafeRemove(){},prioritizeLoad(){},buildDeferredAnims(){}});
  s.ensureGroup(()=>true,()=>done++,{all:true,strict:true,onError:(k,r)=>failed.push(r)});
  return {load,real,doc,failed,aborted,run(ms){const end=now+ms;for(;;){timers.sort((a,b)=>a.at-b.at);const t=timers[0];if(!t||t.at>end)break;timers.shift();now=t.at;t.f();}now=end;},sleep(ms){now+=ms;timers.forEach(t=>{t.at=Math.max(t.at,now);});},get done(){return done;}};}
// 1. hung requests are dropped and asked again, without counting as failed requests
let f=fixture();f.load.take();f.run(9000);assert.deepEqual(f.aborted.sort(),['a','b'],'hung requests aborted');assert.equal(f.load.list.entries.length,2,'asked again');assert.equal(f.load.inflight.entries.length,0);assert.equal(f.failed.length,0);
f.real.add('a');f.real.add('b');f.run(200);assert.equal(f.done,1,'stage continues by itself');
// 2. three rescues at most, then the error screen
f=fixture();f.load.take();for(let i=0;i<40;i++){f.run(1000);f.load.take();}assert.deepEqual(f.failed,['stalled']);assert.equal(f.aborted.length,6);
// 3. time away from the game (hidden tab / frozen timers) is not a stall
f=fixture();f.load.take();f.run(500);f.doc.hidden=true;f.run(60000);f.doc.hidden=false;assert.equal(f.failed.length,0,'hidden');assert.equal(f.aborted.length,0);
f=fixture();f.load.take();f.run(500);f.sleep(300000);f.run(500);assert.equal(f.failed.length,0,'frozen WebView');f.real.add('a');f.real.add('b');f.run(200);assert.equal(f.done,1);
// 4. fog: quarter-size picture scaled up, redrawn at most every FOG_REDRAW_MS, still follows the camera each frame
{const V=/const CLEANAIR_V3=[^\n;]*;/.exec(src)[0].replace(/^const /,'var '),ctx=vm.createContext({Math});vm.runInContext(V,ctx);const K=vm.runInContext('class K{'+method('cleanAirV2Fog')+'}K',ctx);
  let made=null,draws=0,pos=0;const brush={setPosition(){return this;},setScale(){return this;},setAlpha(){return this;}};
  const s=Object.assign(new K(),{cameras:{main:{worldView:{x:0,y:0,width:390,height:844}}},_fogBrush:brush,camWorld:o=>o,time:{now:1000},add:{renderTexture:(x,y,w,h)=>made={scene:1,width:w,height:h,setOrigin(){return this;},setScale(q){this.scale=q;},setDepth(){},setVisible(){},setPosition(){pos++;},clear(){},fill(){},draw(){draws++;},destroy(){this.scene=null;}}}});
  const c={v3:true,puffs:[{x:.5,y:.5,s:1,v:.01,ph:0}]};s.cleanAirV2Fog(c,[],.3);assert(made.width<150&&made.scale===ctx.FOG_RES&&made.width*made.scale>=510,'small picture covers the screen');
  s.time.now+=16;s.cleanAirV2Fog(c,[],.3);assert.equal(draws,1);assert.equal(pos,2);s.time.now+=ctx.FOG_REDRAW_MS;s.cleanAirV2Fog(c,[],.3);assert.equal(draws,2);
  const small=made;s.cleanAirV2Fog({v2:true},[],.3);assert(!small.scene&&made!==small&&made._q===1,'the old fog mode never reuses the small picture');}
// 5. Delve labels stay inside their own flavour zone
{const a=src.indexOf('// ป้ายเขตรส'),b=src.slice(a,src.indexOf('// เส้นทาง',a));assert(b.includes("room=(e-x+1)*L.CW-10")&&b.includes('l.destroy()')&&b.includes('l.setScale(k)'));}
// 6. bots: jump to the boss at half time, honest damage, game-time limit for missions
{const q=fs.readFileSync('scripts/qa-bots.cjs','utf8'),r=fs.readFileSync('scripts/qa-bots-report.cjs','utf8');assert(q.includes('MAX*.5)job.jump=true')&&q.includes('s.spawnFinalBoss()')&&q.includes("m==='wave/play'")&&q.includes('last.el-g0>130'));assert(r.includes('## Boss'));}
// 7. owner: 20 important phone checks, the rest archived
{const l=fs.readFileSync('docs/QA_PENDING.md','utf8');assert.equal((l.match(/^\d+\. /gm)||[]).length<=20,true);assert((l.match(/^- v\d/gm)||[]).length<=5);assert(l.includes('## รอ QA (AI เพิ่ม · เจ้าของเทสแล้วลบ)\n'));assert((fs.readFileSync('docs/QA_ARCHIVE.md','utf8').match(/^- v\d/gm)||[]).length>300);}
console.log('v8.3.235 stall rescue, fog cost, Delve labels, boss bots and short QA list passed');
