// v8.3.208 owner: "add the missing VFX and improve the poor old ones" — 12 spots, visuals only, old drawing kept as fallback
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const m=n=>{ const i=src.indexOf('\n  '+n+'('); assert(i>0,n); let j=src.indexOf('{',src.indexOf(')',i)),d=0,k=j; for(;k<src.length;k++){ const c=src[k]; if(c==='{')d++; else if(c==='}'&&!--d)break; } return src.slice(i+3,k+1); };
const line=n=>{ const i=src.indexOf('\n  '+n+'('); return src.slice(i+3,i+5200); };
const ctx=vm.createContext({Math,Phaser:{BlendModes:{ADD:1},Math:{Clamp:(v,a,b)=>Math.max(a,Math.min(b,v))}},Save:{data:{settings:{vfx:1}}},PERF:{lvl:0}});
const cls=vm.runInContext(`(class{${['supFxOn','supGlow','fxNew','glowPop','shockPop','healGlow','stunStars','blastWarn'].map(m).join('\n')}})`,ctx);
const mk=()=>{ const o=new cls(),log=[]; const obj=k=>{ const q={key:k,active:true,scaleX:1,scaleY:1}; for(const f of ['setDisplaySize','setTint','setBlendMode','setDepth','setAlpha','setScale','setPosition'])q[f]=(...a)=>{ q['_'+f]=a; return q; }; q.destroy=()=>{ q.active=false; }; log.push(q); return q; };
  Object.assign(o,{log,art:true,elapsed:0,time:{now:1000},player:{x:0,y:0,depth:5},textures:{exists:()=>true},realTex(){ return this.art; },add:{image:(x,y,k)=>obj(k)},camWorld:q=>q,tweens:{add:t=>{ (o.tw||(o.tw=[])).push(t); },killTweensOf(){}},spawnFxAnim:(k,x,y,a)=>Object.assign(obj(k),{opt:a}),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),_emit(){},codeShock(){ o.code=(o.code||0)+1; },codeTelegraph:()=>({fill:obj('fill'),rim:obj('rim'),clock:{}}),
    events:{l:[],on(e,f){ this.l.push(f); },off(e,f){ this.l=this.l.filter(g=>g!==f); }}}); return o; };
// shared helpers obey the VFX setting and the slow-phone level
{ const o=mk(); assert.equal(o.shockPop(0,0,100,0xff0000),true); const s=o.log.find(q=>q.key==='vfx_body_shockwave'); assert.equal(s.opt.scale,200/235); assert.equal(s.opt.tint,0xff0000);
  o.art=false; assert.equal(o.shockPop(0,0,100,1),true); assert.equal(o.code,1,'code-drawn wave when the stage has no art');
  ctx.PERF.lvl=2; assert.equal(o.shockPop(0,0,100,1),false); assert.equal(o.blastWarn(0,0,90,800,1),null); ctx.PERF.lvl=0; ctx.Save.data.settings.vfx=0; assert.equal(o.fxNew('x',0,0),null); assert.equal(o.supGlow(0,0,1,1,1,1),null); ctx.Save.data.settings.vfx=1; }
// heal light: near the hero only, at most twice a second
{ const o=mk(),n=()=>o.log.filter(q=>q.key==='st_fx_apply').length; o.healGlow(0,0); o.healGlow(0,0); assert.equal(n(),1); o.time.now+=600; o.healGlow(400,0); assert.equal(n(),1); o.healGlow(10,0); assert.equal(n(),2); }
// stun stars follow the boss, end with the stun and never pile up
{ const o=mk(),b={x:5,y:9,active:true,displayWidth:120,displayHeight:100,depth:3}; const a=o.stunStars(b,2),c=o.stunStars(b,2); assert(a&&!a.active&&c.active); b.x=50; o.events.l.forEach(f=>f()); assert.equal(c._setPosition[0],50); o.elapsed=2.1; o.events.l.slice().forEach(f=>f()); assert(!c.active); assert.equal(o.events.l.length,0); o.art=false; assert.equal(o.stunStars(b,2),null); }
// warning ring cleans up everything it made
{ const o=mk(),off=o.blastWarn(0,0,90,800,1); assert.equal(typeof off,'function'); off(); assert(o.log.every(q=>!q.active)); }
// numbers untouched, fallbacks kept
for(const [n,re] of [['eliteAffixDeath',/<R\)this\.hurtPlayer\(Math\.max\(1,Math\.round\(\(pl\.maxhp\|\|100\)\*ELITE_AFX\.volatileHp\)\),\.6\)/],['eliteAffixDeath',/fillCircle/],['hhMutDeath',/hurtPlayer\?\.\(Math\.round\(8\+si\*1\.5\)\)/],['bossBigMove',/<R\)this\.hurtPlayer\(Math\.max\(15,Math\.round\(\(b\.dmg\|\|20\)\*\.9\)\)\)/],['bossBigMove',/add\.circle/],['bossStun',/add\.circle/],['consumeShell',/add\.circle/],['spawnRise',/add\.ellipse/],['supportBuff',/add\.ellipse/],['bossDefeat',/add\.circle/]])assert(re.test(line(n)),n+' '+re);
assert(/scale:p\._jam\?0:0\.1/.test(src),'jam blobs shrink, not grow');
for(const k of ['vfx_body_shockwave','st_stun','st_fx_apply','st_fx_barrier_break','hn92_poison_puddle','sup100_call','sup104_dust','vfx_relic_jam','vfx_shell_bubble','vfx_shotgun_muzzle','vfx_unique_crescendo','fx_boom'])assert(new RegExp('\\b'+k+' *:').test(src),k);
console.log('vfx-refresh-83208 ok');
