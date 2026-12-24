// v8.3.210 owner: smash the chest 3 times, upgrade surprise (only ever upward), mystery silhouette
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const cfg=src.match(/const CHEST_HITS=[\s\S]*?CHEST_COL=[^;]+;/)[0],a=src.indexOf('\n  chestPlan('),b=src.indexOf('\n  chestPillar(');
const seq=[],M=Object.create(Math,{random:{value:()=>seq.length?seq.shift():.5}});for(const k of Object.getOwnPropertyNames(Math))if(k!=='random')Object.defineProperty(M,k,{value:Math[k]});
const ctx=vm.createContext({Math:M,Array,Phaser:{BlendModes:{ADD:1}},Save:{data:{settings:{}}},Sfx:{orderCue:()=>true}});
const K=vm.runInContext(cfg+`({cls:class{${src.slice(a,b)}},C:[CHEST_HITS,CHEST_AUTO_MS,CHEST_FLIP,CHEST_FLIP_MS,CHEST_SIL_MS]})`,ctx);
assert.deepEqual([...K.C],[3,1200,.25,800,600]);
const T=['common','rare','epic','legend'],P=new K.cls();
// plan: colours only climb, end on the shown tier, never above the real one; about 1 in 4 Epic/Legend flips
for(const [i,t] of T.entries()){ let f=0; for(let n=0;n<4000;n++){ const p=P.chestPlan(t,Math.random); f+=p.flip; assert.equal(p.levels.length,3); assert.equal(p.levels[2],p.shown); assert(p.levels.every((v,k)=>v<=i&&v>=(k?p.levels[k-1]:0)&&v-(k?p.levels[k-1]:0)<=1)); assert.equal(p.shown,p.flip?i-1:i); } if(i<2)assert.equal(f,0); else assert(f>800&&f<1200,t+' '+f); }
const mk=()=>{ let now=5000; const q=[],o=new K.cls(); const obj=()=>{ const t={active:true,scaleX:1,scaleY:1,x:0,y:0,texts:[]}; const px=new Proxy(t,{get:(a,k)=>k in a?a[k]:(...v)=>{ if(k==='setText')a.texts.push(v[0]); if(k==='setScale'){a.scaleX=v[0];a.scaleY=v[1]??v[0];} if(k==='setPosition'){a.x=v[0];a.y=v[1];} if(k==='destroy')a.active=false; return px; }}); return px; };
  Object.assign(o,{W:360,H:780,tapZones:[],menu:obj(),time:{get now(){ return now; },delayedCall(ms,f){ const e={at:now+ms,f,remove(){ this.dead=true; }}; q.push(e); return e; }},add:new Proxy({},{get:()=>()=>obj()}),tweens:{killTweensOf(){},add(){}},_zone(x,y,w,h,fn,sound){ this.tapZones.push({w,fn,sound}); }});
  for(const k of ['uiShake','uiPunch','ringFx','screenFlash'])o[k]=()=>{};
  o.go=ms=>{ const end=now+ms; for(;;){ q.sort((a,b)=>a.at-b.at); if(!q.length||q[0].at>end)break; const e=q.shift(); now=e.at; if(!e.dead)e.f(); } now=end; };
  o.open=(tier,flip)=>{ o.n=0; seq.length=0; if(tier==='epic'||tier==='legend')seq.push(flip?0:.9); o.status=obj(); o.P=o.chestCharge({tier,chest:o.chest=obj(),glow:obj(),status:o.status,anim:true},s=>{ o.n++; o.at=now-5000; o.skip=s; }); }; return o; };
// nobody taps: it smashes itself; the longest case matches what the owner was told (about 4.8 s + 0.6 s silhouette)
for(const [t,f] of [['common',0],['rare',0],['epic',0],['epic',1],['legend',0],['legend',1]]){ const o=mk(); o.open(t,f); assert.equal(!!o.P.flip,!!f); o.go(20000); assert.equal(o.n,1); assert.equal(o.skip,false); assert.equal(o.tapZones.length,0); assert(o.at>3800&&o.at<=4850,t+f+' '+o.at); if(f)assert(o.status.texts.some(s=>/LEGENDARY!|EPIC!/.test(s))); }
// fast tapper: three taps open it, extra taps never open twice
{ const o=mk(); o.open('legend',0); const z=o.tapZones[0]; assert(z.rapid&&z.noBounce); z.fn(); o.go(230); for(let i=0;i<12;i++){ z.fn(); o.go(60); } o.go(5000); assert.equal(o.n,1); assert(o.at<1100,'fast '+o.at); }
// Skip works, ignores the tap that bought the chest, and the skip button sits above the smash zone
{ const o=mk(); o.open('legend',1); const z=o.tapZones[1]; assert.equal(z.w,100); z.fn(); assert.equal(o.n,0); o.go(300); z.fn(); z.fn(); o.go(9000); assert.equal(o.n,1); assert.equal(o.skip,true); }
// skip in the middle of the surprise, and effects off
{ const o=mk(); o.open('epic',1); o.go(4300); o.tapZones[1].fn(); o.go(9000); assert.equal(o.n,1); }
{ const o=mk(); ctx.Save.data.settings.vfx=0; o.open('legend',0); o.go(9000); assert.equal(o.n,1); assert(o.at<=700&&o.skip); ctx.Save.data.settings.vfx=1; }
// the item name and Collect wait for the reveal
{ const i=src.indexOf('\n  openChest('),m=src.slice(i,a),r=m.indexOf('sil?370+CHEST_SIL_MS:400'); assert(r>0&&m.indexOf('it.name+')>r&&m.indexOf("'Collect'")>r); assert(/if\(!status\.active\|\|!this\._chestOpen\)return/.test(m)); }
console.log('chest-smash-83210 ok');
