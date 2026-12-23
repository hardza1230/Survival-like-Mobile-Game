// v8.3.197: Chapter 1 floors tile without a seam, death puff is pale, sniper scope has no bright box corners
const fs=require('fs'),assert=require('assert');
const imgs=fs.readFileSync('src/03-assets-images.js','utf8'),fx=fs.readFileSync('src/27-game-hero-skills.js','utf8');
for(let i=1;i<=5;i++){const f='assets/art/floors/floor_c1'+i+'.webp';assert(imgs.includes('bg'+i+":'"+f+"'"),'bg'+i+' uses '+f);assert.strictEqual(fs.readFileSync(f).toString('latin1',8,12),'WEBP');}
assert(imgs.includes("vfx_poof:'assets/art/floors/fx_puff_neutral.webp'"));assert(fs.existsSync('assets/art/floors/fx_puff_neutral.webp'));
const m=/fxScopeStart\(\)\{([\s\S]*?)\n  fxScopeStop/.exec(fx);assert(m);
const poly=[],rect=[],g=new Proxy({},{get:(_,k)=>(...a)=>{if(k==='fillPoints')poly.push(a[0]);if(k==='fillRect')rect.push(a);return g;}});
const o={fxScopeStop(){},screenFx(l,d){d(g,400,800,0,2);return{};}};
new Function(m[1].replace(/\}\s*$/,'')).call(o);
assert.strictEqual(rect.length,4);assert.strictEqual(poly.length,4,'four dark corners');
const R=400*.4;for(const p of poly){assert(Math.abs(Math.hypot(p[0].x-200,p[0].y-400)-R*Math.SQRT2)<1e-6);for(const q of p.slice(1))assert(Math.abs(Math.hypot(q.x-200,q.y-400)-R)<1e-6);}
console.log('floors-puff-83197: PASS');
// hero shots: 30% bigger picture once, one tail each, never more than 24, none on lowest VFX, body untouched
{
  const up=fs.readFileSync('src/29-game-bosses-vfx-update.js','utf8'),dec=fs.readFileSync('src/08-economy-gear-shop.js','utf8');
  const a=up.indexOf('  drawShotTrails(){'),b=up.indexOf('  drawPlayerLight(){');assert(a>0&&b>a);
  const run=(vfx,hero='momo')=>{let lines=0;const g={active:true,setDepth(){return g;},clear(){},lineStyle(){return g;},lineBetween(){lines++;return g;}};
    const mk=()=>({active:true,x:0,y:0,scaleX:.13,body:{velocity:{x:900,y:0}},_chargeFx:{active:true,scaleX:1,scaleY:2,setScale(x,y){this.scaleX=x;this.scaleY=y;}}}),L=Array.from({length:40},mk);
    const C=new Function('Save','PERF','SHOT_UP','SHOT_TRAIL_MAX','SHOT_TRAIL','return class{'+up.slice(a,b)+'}')({data:{settings:{vfx}}},{lvl:0},1.3,24,{momo:1});
    const o=new C();Object.assign(o,{character:hero,state:'play',bullets:{children:{iterate:f=>L.forEach(f)}},add:{graphics:()=>g},camWorld:x=>x});o.drawShotTrails();o.drawShotTrails();return{lines,L};};
  let r=run(2);assert.strictEqual(r.lines,24*2*2);assert.strictEqual(r.L[0]._chargeFx.scaleX,1.3);assert.strictEqual(r.L[0]._chargeFx.scaleY,2.6);assert.strictEqual(r.L[0].scaleX,.13);
  r=run(0);assert.strictEqual(r.lines,0);assert.strictEqual(r.L[0]._chargeFx.scaleX,1.3);
  r=run(2,'cocoa');assert.strictEqual(r.lines,0);assert.strictEqual(r.L[0]._chargeFx.scaleX,1);
  assert(/SHOT_UP=1\.3,SHOT_TRAIL_MAX=24/.test(dec));
  const x=dec.indexOf('const STAGE_DECOR={'),D=new Function(dec.slice(x,dec.indexOf('\n};',x)+3)+';return STAGE_DECOR')();
  for(let i=0;i<15;i++){assert(D[i],'decor '+i);for(const it of D[i].items)if(i<5)assert(imgs.includes(it.key+":'"),it.key);if(i<5)assert.deepStrictEqual(D[i].per,[2,4]);}
  assert(fx.includes('g.fillStyle(0xffffff,.25*(1-k))'));assert(fx.includes('near5.slice(0,5)'));
}
console.log('hero-shots-83197: PASS');
