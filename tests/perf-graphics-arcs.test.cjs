// Perf: Graphics arcs use as many pieces as their size needs, convex fills skip earcut, and nothing moves on screen
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8'),a=src.indexOf('const GFX_ARC_ERR='),b=src.indexOf('gfxInstall(Phaser);');assert(a>0&&b>a,'installed at boot');
class TM{constructor(){this.loadIdentity();}loadIdentity(){[this.a,this.b,this.c,this.d,this.e,this.f]=[1,0,0,1,0,0];return this;}
  getX(x,y){return this.a*x+this.c*y+this.e;}getY(x,y){return this.b*x+this.d*y+this.f;}
  multiply(o,out){const {a,b,c,d,e,f}=this;out.a=a*o.a+c*o.b;out.b=b*o.a+d*o.b;out.c=a*o.c+c*o.d;out.d=b*o.c+d*o.d;out.e=a*o.e+c*o.f+e;out.f=b*o.e+d*o.f+f;return out;}
  translate(x,y){this.e+=this.a*x+this.c*y;this.f+=this.b*x+this.d*y;return this;}scale(x,y){this.a*=x;this.b*=x;this.c*=y;this.d*=y;return this;}rotate(r){const s=Math.sin(r),k=Math.cos(r),{a,b,c,d}=this;this.a=a*k+c*s;this.b=b*k+d*s;this.c=c*k-a*s;this.d=d*k-b*s;return this;}
  copyToArray(){return [this.a,this.b,this.c,this.d,this.e,this.f];}copyFromArray(v){[this.a,this.b,this.c,this.d,this.e,this.f]=v;return this;}}
const view=new TM(),ctx={Math,Number,Phaser:{}},P={VERSION:'3.80.1',GameObjects:{Graphics:function(){},GetCalcMatrix:()=>({calc:view}),Components:{TransformMatrix:TM}},Renderer:{WebGL:{Utils:{getTintAppendFloatAlpha:(c,al)=>c+'@'+al}}}};
const orig=P.GameObjects.Graphics.prototype.renderWebGL=function(){};
const api=vm.runInNewContext(src.slice(a,b)+';({gfxArcSteps,gfxConvex,gfxInstall,GFX_ARC_ERR})',ctx);
assert.equal(api.gfxInstall({...P,VERSION:'3.90.0'}),false,'another Phaser keeps its own renderer');assert.equal(api.gfxInstall(P),true);assert.equal(P.GameObjects.Graphics.prototype._mmGfx,orig);assert.equal(api.gfxInstall(P),false,'once');
// pieces: true to GFX_ARC_ERR of a pixel, never more than Phaser's 100
for(const r of [1,3,10,36,120,900])for(const k of [1,1.5,3]){const n=api.gfxArcSteps(r,Math.PI/2,k),err=r*k*(1-Math.cos(Math.PI/4/n));assert(n<=100&&(err<=api.GFX_ARC_ERR+1e-9||n===100),r+'×'+k+' '+n);}
assert(api.gfxArcSteps(4,Math.PI/2,1.5)<=12,'a small corner is a few pieces, not 100');
// convex test
const C=(...p)=>api.gfxConvex(p,p.length/2);assert(C(0,0,4,0,4,4,0,4)&&C(0,0,0,4,4,4,4,0)&&C(0,0,4,0,4,4,0,4,0,0)&&C(0,0,2,0,4,0,4,4));
assert(!C(0,0,4,0,2,1,4,4,0,4),'dent');assert(!C(0,0,4,4,4,0,0,4),'bow tie');const star=[];for(let i=0;i<5;i++)star.push(Math.cos(i*4*Math.PI/5),Math.sin(i*4*Math.PI/5));assert(!api.gfxConvex(star,5),'pentagram turns one way but goes round twice');
// render
function run(cmd){const tris=[],calls=[],tint={},pipe={fillTint:{},strokeTint:{},calcMatrix:new TM(),currentShader:{set1i(){}},batchTri(_,x0,y0,x1,y1,x2,y2,u,v,u1,v1,t){tris.push([x0,y0,x1,y1,x2,y2,t]);},batchFillPath(p){calls.push(['earcut',p.length]);},batchStrokePath(p,w,open){calls.push(['stroke',p.length,w,open,p[0],p[p.length-1],this.strokeTint.TL]);},batchFillRect(...z){calls.push(['rect',...z.slice(0,4)]);},batchFillTriangle(...z){calls.push(['tri',...z.slice(0,6)]);},batchStrokeTriangle(...z){calls.push(['stri',...z.slice(0,7)]);}};
  const R={pipelines:{set:()=>pipe,preBatch(){},postBatch(){calls.push(['end']);}}};pipe.renderer=R;P.GameObjects.Graphics.prototype.renderWebGL(R,{commandBuffer:cmd,alpha:.5,pipeline:pipe},{alpha:1,addToRenderList(){}});return {tris,calls};}
const area=T=>T.reduce((s,t)=>s+Math.abs((t[2]-t[0])*(t[5]-t[1])-(t[4]-t[0])*(t[3]-t[1]))/2,0),H=Math.PI/2;
const box=(x,y,w,h,r)=>[1,5,x+r,y,4,x+w-r,y,0,x+w-r,y+r,r,-H,0,false,0,4,x+w,y+h-r,0,x+w-r,y+h-r,r,0,H,false,0,4,x+r,y+h,0,x+r,y+h-r,r,H,Math.PI,false,0,4,x,y+r,0,x+r,y+r,r,-Math.PI,-H,false,0,8];
{ const {tris,calls}=run([7,0xff0000,.8,...box(10,20,60,14,4)]);assert(!calls.some(c=>c[0]==='earcut'));assert(tris.length<60,'was ~400 triangles: '+tris.length);assert(Math.abs(area(tris)-(60*14-(4-Math.PI)*16))<.5,'same area');
  const xs=tris.flatMap(t=>[t[0],t[2],t[4]]),ys=tris.flatMap(t=>[t[1],t[3],t[5]]);assert.deepEqual([Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)].map(v=>+v.toFixed(6)),[10,70,20,34]);assert(tris.every(t=>t[6]==='16711680@0.4'),'colour and alpha kept'); }
{ const {tris}=run([7,1,1,1,0,0,0,50,0,Math.PI*2,false,0,2,8]);assert(Math.abs(area(tris)/(Math.PI*2500)-1)<.002,'circle'); }
{ const {calls,tris}=run([7,1,1,1,5,0,0,4,10,0,4,5,3,4,10,10,4,0,10,2,8]);assert.equal(tris.length,0);assert.deepEqual(calls[0],['earcut',6],'a dented shape still uses earcut'); }
{ const {calls}=run([21,1,1,1,1,1,2,3,4,...box(0,0,20,20,5)]);assert.equal(calls[0][0],'earcut','gradient fills keep Phaser vertex order'); }
{ const {calls}=run([6,3,0xffffff,1,1,0,0,0,36,-H,H,false,0,9]);const c=calls[0];assert(c[0]==='stroke'&&c[1]<=60&&c[2]===3&&c[3]===true);assert(Math.abs(c[4].x)<1e-9&&c[4].y===-36&&Math.abs(c[5].x)<1e-9&&Math.abs(c[5].y-36)<1e-9,'arc starts and ends where it did');assert.equal(c[4].width,3); }
{ const {calls}=run([14,16,5,6,17,2,2,18,1,3,1,2,3,4,15,10,1,2,3,4,5,6,6,2,9,1,11,1,2,3,4,5,6]);assert.deepEqual(calls.map(c=>c[0]),['rect','tri','stri','end']);assert.deepEqual(calls[2].slice(1),[1,2,3,4,5,6,2]); }
console.log('Graphics arcs: size-based pieces, convex fans, earcut fallback, colours and bounds passed');
