// UX fix 8: while the menu/chest layer shakes, its zoom always covers the offset Phaser applies (intensity × size × zoom)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const line=n=>src.split('\n').filter(l=>l.startsWith('  '+n+'(')).at(-1),multi=n=>{const a=src.indexOf('\n  '+n+'(')+1;const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index);};
for(const DPR of [1,2,2.6,3.5]){ const Save={data:{settings:{shake:2}}},C=vm.runInNewContext('(class{'+['shakeMul','uiShake','uiZoomSet','uiZoomTo','uiPunch'].map(multi).join('\n')+'})',{Math,Save,RENDER_DPR:DPR});
  const g=new C(),q=[];let now=0,k=0,end=0;Object.assign(g,{time:{get now(){return now;},delayedCall:(ms,f)=>q.push({at:now+ms,f})},tweens:{killTweensOf(){q.tw=null;},add(t){q.tw={t,z0:t.targets.z,at:now};}},uiCam:{shake(ms,i){k=i;end=now+ms;},setZoom(z){this.z=z;}}});
  g.uiShake(464,.0136);g.uiPunch(.078,320);let peak=0;
  for(;now<1200;now+=8){ for(const e of q.splice(0))if(e.at<=now)e.f();else q.push(e); const w=q.tw;if(w){const p=Math.min(1,(now-w.at)/w.t.duration);w.t.targets.z=w.z0+(w.t.z-w.z0)*p;w.t.onUpdate();if(p>=1){q.tw=null;w.t.onComplete();}}
    const rel=g.uiCam.z/DPR; if(now<end){ assert(rel-1>=2*k*DPR-1e-9,'gap at '+now+' dpr '+DPR);peak=Math.max(peak,rel); } }
  assert(Math.abs(g.uiCam.z-DPR)<1e-9,'back to normal');assert(peak<1.12);assert(Math.abs(k*DPR-.0272)<1e-9,'same distance on every screen density'); }
console.log('UI shake never shows the screen edge at any pixel density passed');
