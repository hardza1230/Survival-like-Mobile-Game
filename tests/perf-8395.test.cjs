// v8.3.95 owner (perf): A 60 FPS cap (90/120 Hz screens) · B pooled drop shadows · C pooled one-shot VFX
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
// A: limiter
assert(/const FPS_CAP=60;/.test(src)&&src.includes('fps: FPS_CAP>0?{ limit:FPS_CAP }:undefined'),'60 FPS cap configured');
const fn=/function fpsCapStep\(t,rate\)\{[\s\S]*?\n  if\(t<this\._capNext-1\)return false;\n[^\n]*\}/.exec(src)[0];
const step=vm.runInNewContext('('+fn.replace('function fpsCapStep','function')+')',{Math});
function run(hz,sec,jitter=0){ let calls=0,ds=[];const L={lastTime:0,time:0,frame:0,nextFpsUpdate:1e9,framesThisSecond:0,smoothStep:false,updateFPS(){},callback:(t,d)=>{calls++;ds.push(d);}};
  for(let i=1;i<=hz*sec;i++){ const t=i*1000/hz+(jitter?(i%2?-jitter:jitter):0); step.call(L,t,1000/60); } return {fps:calls/sec,ds}; }
for(const [hz,want] of [[60,60],[90,60],[120,60],[144,60],[30,30]]){ const r=run(hz,5); assert(Math.abs(r.fps-want)<=1,hz+' Hz -> '+r.fps+' fps'); }
assert(Math.abs(run(60,5,.4).fps-60)<=1,'60 Hz with rAF jitter is not halved');
assert(run(120,2).ds.slice(2).every(d=>Math.abs(d-16.67)<.1),'delta = real time between drawn frames');
// v8.3.97 owner: 30 FPS option in Settings
function run30(hz,sec){ let calls=0;const L={lastTime:0,time:0,frame:0,nextFpsUpdate:1e9,framesThisSecond:0,smoothStep:false,updateFPS(){},callback:()=>calls++};for(let i=1;i<=hz*sec;i++)step.call(L,i*1000/hz,1000/30);return calls/sec; }
for(const hz of [60,90,120])assert(Math.abs(run30(hz,5)-30)<=1,'30 cap at '+hz+' Hz');
assert(src.includes('stepLimitFPS=function(t){ return fpsCapStep.call(this,t,1000/fpsCapNow()); };'),'live cap (applies without restart)');
assert(/function fpsCapNow\(\)\{ return FPS_CAP_SET===30\?30:60; \}/.test(src)&&src.includes("_sv.settings.fps===30)FPS_CAP_SET=30;"),'saved choice read at boot');
assert(src.includes("{k:'fps',e:'🔋',n:'Frame Rate',")&&src.includes("toggle:()=>{st.fps=st.fps===30?60:30;FPS_CAP_SET=st.fps;}"),'Settings row');
assert(method('tickPerf').includes('fps<cap*.7')&&method('tickPerf').includes('fps>cap*.92'),'auto effect reducer judges FPS against the cap');

// B: shadows
const sh=method('tickDropShadows');assert(!sh.includes('fillEllipse'),'no per-frame ellipse drawing');assert(sh.includes('this.dropShadowTex?.()'));
{ const made=[],img=()=>{const o={scene:1,visible:true,x:0,y:0,setPosition(x,y){o.x=x;o.y=y;return o;},setDisplaySize(w,h){o.w=w;o.h=h;return o;},setVisible(v){o.visible=v;return o;},setDepth(){return o;}};made.push(o);return o;};
  const K=vm.runInNewContext('class K{'+method('tickDropShadows')+'}K',{PERF:{lvl:0}}),s=new K();const orbs=[{active:true,visible:true,x:10,y:20,displayWidth:20,displayHeight:20},{active:true,visible:true,x:50,y:60}];
  Object.assign(s,{camWorld:o=>o,add:{image:img},dropShadowTex:()=>'mm_drop_shadow',orbs:{children:{iterate:f=>orbs.forEach(f)}}});
  s.tickDropShadows();assert.equal(made.length,2);assert.equal(made[0].y,20+20*.42);assert.equal(made[0].w,20*.7*1.4);
  s.tickDropShadows();assert.equal(made.length,2,'pooled, not recreated');orbs.pop();s.tickDropShadows();assert.equal(made[1].visible,false,'unused shadow hidden'); }
// C: pools
const sp=method('spawnFxAnim');assert(sp.includes('this.fxAnimGet?.(key,x,y)||')&&sp.includes('this.fxAnimFree?this.fxAnimFree(s,key):s.destroy()'));
{ const ctx={FX_POOL_MAX:2};const K=vm.runInNewContext('class K{'+['fxAnimGet','fxAnimFree','fxImg','fxFree'].map(method).join('\n')+'\n}K',ctx),s=new K();let killed=0;s.tweens={killTweensOf(){killed++;}};
  const spr=()=>{const L={};const o={scene:1,active:true,visible:true,anims:{timeScale:2,stop(){}},emit(e){(L[e]||[]).forEach(f=>f());},once(e,f){(L[e]=L[e]||[]).push(f);},removeAllListeners(e){delete L[e];},
    setTexture(){return o;},setPosition(x){o.x=x;return o;},setActive(v){o.active=v;return o;},setVisible(v){o.visible=v;return o;},setAlpha(){return o;},setRotation(){return o;},setFlip(){return o;},setScrollFactor(){return o;},setScale(){return o;},setOrigin(){return o;},setDepth(){return o;},setBlendMode(){return o;},clearTint(){o.tinted=false;return o;},destroy(){o.dead=true;o.scene=null;},texture:{key:'vfx_ring'}};return o;};
  const a=spr();let tracked=true;a.once('destroy',()=>{tracked=false;});a.tinted=true;s.fxAnimFree(a,'fx_x');assert(!tracked,'trackers released');assert(!a.visible&&!a.active&&!a.dead);
  const b=s.fxAnimGet('fx_x',33,0);assert.equal(b,a,'reused');assert(b.visible&&b.active&&!b.tinted&&b.anims.timeScale===1);assert.equal(s.fxAnimGet('fx_x',0,0),null,'empty pool -> caller creates');
  const o2=spr();o2._battleOutline810={};s.fxAnimFree(o2,'fx_x');assert(o2.dead,'outline sprites destroyed as before');
  const q=[spr(),spr(),spr()];q.forEach(x=>s.fxAnimFree(x,'fx_y'));assert(q[2].dead,'pool capped');
  s.add={image:()=>spr()};const r=s.fxImg(1,2,'vfx_ring');s.fxFree(r);assert.equal(s.fxImg(5,6,'vfx_ring'),r);assert(killed>0); }
assert.equal((src.match(/this\.fxImg\(/g)||[]).length,8,'8 one-shot ring/glow sites pooled');
console.log('perf 8395 ok');
