// v8.3.231 เจ้าของ: Light the Mirror Path → โลกในกระจก + เงาดำของฮีโร่ (แบบ Rogue Exile)
const fs=require('fs'),assert=require('assert'),vm=require('vm');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  [A-Za-z_$][\w$]*\(/g;r.lastIndex=i+4;const x=r.exec(src);return src.slice(i,x?x.index:undefined);};
const line=k=>src.match(new RegExp('^const '+k+'=.*$','m'))[0].replace(/^const /,'var ');
const M=['mwSetup','mwTick','mwEnter','mwVeil','mwGlass','mwKill','mwShatter','mwPct','mwShards','mwAlly','mwShade','mwSugar','mwOff','mwBreak','mwShadowRoll','mwShadowSpawn','mwShadowTick','mwShadowClear','mwShadowDown','mwShadowDrops','mwSkill','mwZone','mwFx','mwShot'];
const ctx={Math,console,TAU:Math.PI*2,CHARACTERS:{momo:{name:'Strawberry'}},Sfx:{},PERF:{lvl:2},forgeCurrency:()=>'transmute'};vm.createContext(ctx);
vm.runInContext(line('MW')+'\n'+line('MW_SHADOW')+'\n'+src.slice(src.indexOf('const MW_KIT='),src.indexOf('\n',src.indexOf('const MW_LOOK='))).replace(/^const /gm,'var ')+'\nclass K{'+M.map(m).join('')+'};this.K=K;this.MW=MW;this.T=MW_SHADOW;this.KIT=MW_KIT;this.CAST=MW_CAST;this.LOOK=MW_LOOK;',ctx);
const {MW,T}=ctx,obj=()=>{const o={active:true,visible:true,x:0,y:0,destroy(){o.active=false;}};return new Proxy(o,{get:(t,k)=>k in t?t[k]:k==='displayHeight'?70:typeof k==='string'&&/^(set|clear|fill|stroke|play)/.test(k)?(...a)=>{ if(k==='setPosition'){t.x=a[0];t.y=a[1];} if(k==='setVisible')t.visible=a[0]; return new Proxy(o,this_h);}:undefined,set:(t,k,v)=>{t[k]=v;return true;}});};
const this_h={get:(t,k)=>k in t?t[k]:(()=>new Proxy(t,this_h))};
const mob=(x,y,o={})=>Object.assign({x,y,hp:100,maxhp:100,active:true,tintColor:null,setTint(){},clearTint(){this.cl=1;},setAlpha(a){this.alpha=a;},setBlendMode(b){this.bm=b;}},o);
const mk=()=>{const s=new ctx.K(),en=[],hits=[],loot=[];const add=new Proxy({},{get:(t,k)=>k==='triangle'?undefined:()=>obj()});
  Object.assign(s,{character:'momo',state:'play',stageIndex:12,elapsed:10,sugarStage:0,sugarRun:0,en,hits,loot,shots:0,done:0,player:{x:0,y:0,texture:{key:'c'},frame:{name:0},scaleX:1,scaleY:1,flipX:false,displayHeight:60},textures:{exists:()=>true},add,tweens:{add(){},killTweensOf(){}},camWorld:o=>o,cameras:{main:{worldView:{x:0,y:0,width:400,height:800}}},
    bgTile:{isTinted:false,setTint(c){this.t=c;this.isTinted=true;},clearTint(){this.t=null;this.isTinted=false;}},enemies:{children:{iterate:f=>en.forEach(f)},getChildren:()=>en},objectivePosition:()=>({x:200,y:0}),sigAdd:o=>o,sigArt:()=>obj(),artIsSpr:()=>true,sigText:()=>obj(),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),sigNear:(x,y,R)=>Math.hypot(s.player.x-x,s.player.y-y)<R,
    sigSpawnAt:(x,y,el)=>{const e=mob(x,y,{isElite:!!el,dmg:10,spd:50});en.push(e);return e;},damage:(e,d)=>{hits.push([e,d]);e.hp-=d;if(e.hp<=0&&e.active){if(s._mw||e._shadow)s.mwKill(e);e.active=false;}},finSide:()=>true,completeWaveObjective:()=>s.done++,foeShot:()=>s.shots++,spawnLoot:(x,y,b)=>loot.push(['gear',b,!!s._lootMinRare]),spawnCurrencyDrop:()=>loot.push(['cur']),currencyTierFor:()=>'epic',eliteAffixRoll:(e,n)=>{e._afx=Array(n).fill('x');}});
  s.mwSugar=(x,y,v)=>loot.push(['sugar',v]);return s;};
const start=()=>{const s=mk(),o={type:'mirrorPath',progress:0,_stack:true},S={type:'mirrorPath'};s.mwSetup(o,S);return [s,o,S];};
// ตัวเลขที่เจ้าของอนุมัติ
assert.deepStrictEqual([MW.sec,MW.ally,MW.mob,MW.elite,MW.shades],[20,.5,.35,.03,3]);
{ const [s,o,S]=start();assert.strictEqual(o.target,20);s.mwTick(1,o,S);assert.strictEqual(S.phase,'wait','waits until you walk in');assert.ok(!s._mw);
  s.en.push(mob(50,0),mob(60,0,{isBoss:true}));s.player.x=200;s.mwTick(.1,o,S);assert.ok(S.phase==='on'&&s._mw===S&&s.bgTile.isTinted,'walking into the mirror opens the world');s.player.x=0;s.mwTick(.1,o,S);
  assert.strictEqual(s.en[0].tintColor,MW.col);assert.strictEqual(s.en[1].tintColor,null,'boss is not glass');
  // แตกใส่ข้าง ๆ: มอน 35% · Elite 3% · บอสไม่โดน · ไกลไม่โดน
  s.en.push(mob(80,0),mob(40,0,{isElite:true}),mob(900,0));s.hits.length=0;const v=s.en[0];v.hp=1;s.damage(v,1);s.hits.length=0;s.mwShatter(S);const by=e=>s.hits.filter(h=>h[0]===e).map(h=>h[1]);
  assert.deepStrictEqual([by(s.en[2])[0],by(s.en[3])[0],by(s.en[1]).length,by(s.en[4]).length],[35,3,0,0]);S.brk.push({x:80,y:0});s.hits.length=0;s.mwShatter(S);assert.strictEqual(s.hits.length,0,'same foe only once per .25 s');
  // ร่างสะท้อน = 50% ของดาเมจที่เราทำได้
  s.hits.length=0;S.deal=200;S.allyT=0;S.ally.x=0;s.mwAlly(S,.01);assert.ok(Math.abs(s.hits.reduce((a,h)=>a+h[1],0)-100)<1e-6);assert.ok(s.hits.every(h=>!h[0].isBoss));assert.strictEqual(S.deal,0);
  // เงากระจก 3 ตัว + เงาดำ 1 ตัว แล้วโลกแตกครบ 20 วิ
  for(let i=0;i<230&&!s.done;i++){s.elapsed+=.1;s.mwTick(.1,o,S);} assert.strictEqual(S.shades.length,3);assert.ok(s._mwSh,'hero shadow came out');assert.strictEqual(s.done,1);assert.strictEqual(o.progress,20);
  assert.ok(!s._mw&&!s.bgTile.isTinted&&s.en.every(e=>e.tintColor!==MW.col&&(e.isBoss||e.bm!=='ADD')),'world restored');s.mwTick(1,o,S);assert.strictEqual(s.done,1,'finishes once');
  s.loot.length=0;const sh=s._mwSh.e,n=s._mwSh.R.n;assert.ok(sh.active,'shadow stays after the world breaks');s.mwShadowTick(.1);s.mwKill(sh);assert.strictEqual(s.loot.length,n);assert.ok(!s._mwSh&&!sh._shadow&&!sh._hideOk&&sh.alpha===1); }
// หมดเวลา/ถูกตัดกลางทาง = คืนสี
{ const [s,o,S]=start();s.en.push(mob(0,50,{tintColor:0x123456}));s.player.x=200;s.mwTick(.1,o,S);s.mwTick(.1,o,S);assert.strictEqual(s.en[0].tintColor,MW.col);s.mwOff(S);assert.strictEqual(s.en[0].tintColor,0x123456);assert.ok(!s._mw&&!s.bgTile.isTinted); }
// ตัวถูกเก็บเข้า pool โดยไม่ตาย → ล้างภาพ ไม่ดรอปของ
{ const s=mk();const e=s.mwShadowSpawn(0,0);s.loot.length=0;e.active=false;s.mwShadowTick(.1);assert.ok(!s._mwSh&&!e._shadow&&!s.loot.length); }
// RNG: ครบทุกดาว · ยิ่งแรงยิ่งดรอปดี
{ const s=mk(),c={};for(let i=0;i<6000;i++){const R=s.mwShadowRoll(),Q=T[R.star-1];c[R.star]=(c[R.star]||0)+1;assert.ok(R.hp>=Q.hp*.849&&R.hp<=Q.hp*1.151&&R.sk.length===Q.sk&&new Set(R.sk).size===Q.sk&&R.spd>=62&&R.spd<=108);}
  assert.strictEqual(T.reduce((a,q)=>a+q.w,0),100);for(let i=1;i<=5;i++)assert.ok(Math.abs(c[i]/6000-T[i-1].w/100)<.03,i+'★ '+c[i]);for(let i=1;i<5;i++)assert.ok(T[i].hp>T[i-1].hp&&T[i].dmg>T[i-1].dmg&&T[i].n>T[i-1].n);
  s.loot.length=0;s.mwShadowDrops(0,0,{star:5,n:6});assert.strictEqual(s.loot.length,6);assert.deepStrictEqual([...s.loot[0]],['gear',2,true]);assert.ok(!s._lootMinRare); }
// v8.3.231 เจ้าของ: เงาถมดำ ออร่าตามดาว ใช้สกิลฮีโร่ใส่เรา
{ const {KIT,CAST,LOOK}=ctx;assert.strictEqual(Object.keys(KIT).sort().join(),'cocoa,mint,momo,sesame,taro,yuzu');
  for(const h in KIT){assert.strictEqual(KIT[h].length,3);for(const k of KIT[h])for(const x of [k.fx,k.hit])if(x)assert.ok(src.includes(x+':{url:'),h+' '+x);}
  for(let i=1;i<5;i++){assert.ok(LOOK[i].aura>=LOOK[i-1].aura&&LOOK[i].w>LOOK[i-1].w&&LOOK[i].a>=LOOK[i-1].a,'aura grows');assert.ok(CAST.cd[i]<CAST.cd[i-1]);}
  for(const n of [1,2,3])assert.ok(fs.existsSync(__dirname+'/../assets/art/mirror231/mw_aura'+n+'.webp'));assert.ok(/mirrorPath:\[[^\]]*'mw_aura'\]/.test(src),'aura loads with the mission');assert.ok(src.includes("if(this._mwSh)live.add('mirrorPath')"),'aura kept while the Shadow lives');
  assert.ok(m('mwShadowSpawn').includes('setTintFill(0x07040d)'),'solid black hero');
  const run=(S,px,py,mid)=>{const s=mk(),q=[],hurt=[];s.time={delayedCall:(t,f)=>q.push([t,f])};s.teleMs=t=>t+200;s.hurtPlayer=d=>hurt.push(d);const e=mob(0,0,{dmg:10});s._mwSh={e,R:{star:3},ov:{displayHeight:70},col:1};s.player.x=px;s.player.y=py;s.mwSkill(s._mwSh,S);assert.ok(!hurt.length&&!s.shots,'always warns first');mid?.(s,e);q.sort((a,b)=>a[0]-b[0]);while(q.length){const [t,f]=q.shift();if(S.t!=='fan'&&t<900)assert.ok(!hurt.length);f();q.sort((a,b)=>a[0]-b[0]);}return {s,hurt};};
  const L=KIT.mint[1],Z={n:'z',t:'zone',big:1},F=KIT.momo[0],D=KIT.cocoa[1];
  assert.deepStrictEqual([...run(L,200,0).hurt],[9]);assert.strictEqual(run(L,200,0,s=>{s.player.y=60;}).hurt.length,0,'step off the line');assert.strictEqual(run(L,200,0,(s,e)=>{e.active=false;}).hurt.length,0,'dead Shadow stops casting');assert.strictEqual(run(L,200,0,(s,e)=>{e.frozen=1;}).hurt.length,0,'frozen Shadow stops casting');
  assert.deepStrictEqual([...run(Z,200,0).hurt],[8]);assert.strictEqual(run(Z,200,0,s=>{s.time.delayedCall(1,()=>{s.player.x=400;});}).hurt.length,0,'leave the ring');assert.strictEqual(run(F,200,0).s.shots,4);assert.strictEqual(run(D,200,0).hurt.length,1); }
assert.ok(src.includes('if(this._mw)this._mw.deal+=a;')&&src.includes('(this._mw||e._shadow))this.mwKill?.(e);')&&src.includes('this.mwShadowTick?.(dt);')&&src.includes("if(S.type==='mirrorPath')this.mwOff?.(S);"),'hooks');
assert.ok(!/Charge every|mpShadeTick/.test(src.replace(/v:'\d[^\n]*/g,'').replace(/A07_CATALOG[^\n]*/g,'')),'old charging text gone');
console.log('Mirror World (v8.3.231): step in, glass foes, reflection 50%, 3 shades, hero Shadow RNG + drops passed');
