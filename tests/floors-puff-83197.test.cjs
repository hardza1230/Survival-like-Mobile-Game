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
