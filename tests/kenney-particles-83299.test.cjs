// v8.3.299 Kenney Particle Pack (CC0): licence kept, stage-lazy sheet, old round dots stay as fallback, same particle count
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
assert(/Creative Commons Zero, CC0/.test(fs.readFileSync('assets/incoming/kenney_particles/LICENSE.txt','utf8')));
const b=fs.readFileSync('assets/art/kenney_particles/kp_particles.webp');assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length<60000);
const game=fs.readFileSync('game.js','utf8'),hud=fs.readFileSync('src/20-game-core-hud.js','utf8'),vfx=fs.readFileSync('src/29-game-bosses-vfx-update.js','utf8');
assert(game.includes("kp_particles:{url:'assets/art/kenney_particles/kp_particles.webp',fw:128,fh:128,frames:9"));assert(game.includes("if(k==='kp_particles')return 'stage'"),'stage art, not boot');
const cut=(s,a,z)=>{const i=s.indexOf(a),j=s.indexOf(z,i);assert(i>=0&&j>i,a);return s.slice(i,j);};
const made=[],ctx={Math,vfxMid:()=>false,KP_BURST_PX:36,KP_STAR_PX:32,KP_DUST:3.6,Phaser:{Math:{FloatBetween:a=>a,Between:a=>a}}};vm.createContext(ctx);
const C=vm.runInContext('(class{'+cut(hud,'  kpOn(){','  kpStar(){')+cut(vfx,'  burst(x,y,color,cell){','  squash(o')+'})',ctx),o=new C();
const img=k=>{const p={texture:{key:k},scene:1,frames:[]};for(const f of ['setActive','setVisible','setPosition','setAlpha','setTint','setScale','setRotation','setDepth','setDisplaySize'])p[f]=(...a)=>{(p[f].calls??=[]).push(a);return p;};p.setTexture=(t,f)=>{p.texture.key=t;p.frames.push(f);return p;};made.push(p);return p;};
let asked=0,ready=false;Object.assign(o,{state:'play',realTex:()=>ready,artFollowWant:()=>asked++,add:{image:(x,y,k)=>img(k)},camWorld:q=>q,tweens:{add:t=>t.onComplete()}});
o.burst(0,0,1);assert.equal(made.length>0,true);assert(made.every(p=>p.texture.key==='dot'),'not loaded = round dots');assert.equal(asked,1);
ready=true;made.forEach(p=>p.frames.length=0);o.burst(0,0,1);assert.equal(made.reduce((n,p)=>n+p.frames.length,0),7,'still 7 pieces');assert(made.flatMap(p=>p.frames).every(f=>f===0||f===2));
made.forEach(p=>p.frames.length=0);o.burst(0,0,1,5);assert(made.flatMap(p=>p.frames).every(f=>f===5),'hearts on heal');
ready=false;o.burst(0,0,1);assert(made.every(p=>p.texture.key==='dot'),'pooled pieces go back to dots when the sheet is gone');
// v8.3.300 set B: null/false until the sheet is loaded (callers keep the old shapes), capped scorch marks, old circles kept in code
const B=vm.runInContext('(class{'+cut(hud,'  kpImg(','  _emit(em')+'})',Object.assign(ctx,{Save:{data:{settings:{vfx:2}}},KP_SCORCH:{max:6,px:190,a:.7,hold:1,fade:1,depth:-99380,mapDepth:-99030}})),q=new B();let on=false;const depths=[];
ctx.Phaser.BlendModes={ADD:1};Object.assign(q,{kpOn:()=>on,camWorld:o=>o,tweens:{add(){}},add:{image:()=>{const o=img('kp_particles');o.active=true;o.scaleX=o.scaleY=1;o.setBlendMode=()=>o;const d=o.setDepth;o.setDepth=v=>{depths.push(v);return o;};return o;}}});
assert.equal(q.kpImg(6,0,0,10,1,1),null);assert.equal(q.kpFlash(0,0,10,1),false);assert.equal(q.kpPuffs(0,0,3,10,10,1),false);assert.equal(q.kpScorch(0,0,50),false);
on=true;assert.equal(q.kpPuffs(0,0,3,10,10,1),true);depths.length=0;for(let i=0;i<9;i++)q.kpScorch(0,0,50);assert.equal(depths.length,6,'scorch cap');assert(depths.every(d=>d<-98000),'scorch lies under actors and warnings');
ctx.Save.data.settings.vfx=0;assert.equal(q.kpFlash(0,0,10,1),false,'VFX off = nothing');
assert(/keys\.add\('kp_particles'\)/.test(hud),'loaded and pinned with every stage');assert(hud.includes("||this.camWorld(this.add.circle(X,Y,3.5"),'Unique windup fallback');assert(/_dashPuffed=true/.test(vfx));
console.log('kenney-particles-83299 ok');
