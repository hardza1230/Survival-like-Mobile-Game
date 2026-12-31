'use strict';
// Art stand-ins during play: common art is on every stage list, the boss waits for its sheet and is re-dressed when it lands late,
// pinned art that got lost is loaded again, and files are downloaded ahead of the moment they are shown.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const g=fs.readFileSync('game.js','utf8');
const body=n=>{ const i=g.indexOf('\n  '+n+'(')+3; assert(i>2,n); const re=/\n  (?:\/\*|\/\/|(?:async )?[A-Za-z_]\w*\([^\n]*\)\s*\{)/g; re.lastIndex=i+3; return g.slice(i,re.exec(g).index); };
const line=re=>{ const m=g.match(re); assert(m,String(re)); return m[0]; };
const consts=line(/const STAGE_COMMON_ART=.*/)+'\n'+line(/const ART_AHEAD_RE=.*/)+'\n';
const files=k=>{ const m=g.match(new RegExp('\\b'+k+":(?:\\{url:)?'([^']+)'")); return m&&m[1]; };
const mk=(names,extra={})=>{ const ctx=vm.createContext(Object.assign({Date,Math,Set,Object,Promise,setTimeout:()=>0,window:{},document:{hidden:false},navigator:{onLine:true},verUrl:u=>u+'?v=1',ASSET_IMAGES:{},ASSET_SHEETS:{},ASSET_FX:{}},extra)); vm.runInContext(consts+'this.K={STAGE_COMMON_ART,ART_AHEAD_RE,ART_AHEAD_PARALLEL,TEX_BOSS_WAIT_MAX_MS};this.T={'+names.map(body).join(',\n')+'};const TEX_BOSS_WAIT_MS=5000,TEX_LATE_RESULT=["sc44_background"];',ctx); return ctx; };

// 1. every common key is registered, on disk, and on the list of every stage
{ const {K}=mk([]); for(const k of K.STAGE_COMMON_ART){ const u=files(k); assert(u,'registered '+k); assert(fs.existsSync(u),'on disk '+u); }
  assert(body('stageArtKeys').includes('...(typeof STAGE_COMMON_ART'),'stage list has the common art');
  for(const k of ['sc117_common','fo116_commander','km_ant','hm_rim','msn71_crystal_blast'])assert(K.ART_AHEAD_RE.test(k),k); assert(!K.ART_AHEAD_RE.test('hm_rim2')); }

// 2. boss gate: waits past 5 s while the sheet is on its way, stops at 15 s, stops at once offline, and never lets a second call through
{ const run=(readyAt,online=true)=>{ let now=0,spawn=null,q=[]; const c=mk(['texBossGate'],{Date:{now:()=>now},navigator:{onLine:online}}),T=c.T; let calls=0;
    Object.assign(T,{_texLateOn:true,_artEpoch:3,state:'play',_busy:()=>true,showBanner(){},texLateKeys:()=>['boss2','sc44_background'],realTex:()=>now>=readyAt,texLateLoad(){},time:{delayedCall:(d,f)=>q.push([now+d,f])}});
    const go=()=>{ calls++; if(T.texBossGate(go))return; spawn=now; }; go(); assert.equal(T.texBossGate(()=>{}),spawn===null,'second call is held while waiting');
    while(q.length){ q.sort((a,b)=>a[0]-b[0]); const [t,f]=q.shift(); now=t; f(); } return spawn; };
  assert.equal(run(0),0,'art ready: no wait'); assert.equal(run(8200),8500,'late art: waits for it'); assert.equal(run(1e9),15000,'never comes: 15 s at most'); assert.equal(run(1e9,false),5000,'offline: 5 s'); }

// 2b. late art comes one group at a time: the boss sheet, its ink sheet (the boss may enter now), then the result page
{ const c=mk(['texLateLoad']),T=c.T,log=[],cb=[]; Object.assign(T,{texLateKeys:()=>['sc44_background','boss_ink816_boss2','boss2'],realTex:()=>false,ensureGroup(f,d){ log.push(['sc44_background','boss_ink816_boss2','boss2'].filter(f).join()); cb.push(d); }});
  T.texLateLoad(()=>log.push('done')); cb[0](); assert.deepEqual(log,['boss2','boss_ink816_boss2']); cb[1](); assert.deepEqual(log.slice(2),['done','sc44_background']); cb[2](); assert.equal(log.length,4); }

// 3. same body numbers as before the refactor, for all 15 stages, with and without the sheet
{ const c=mk(['bossBodyFit'],{ASSET_SHEETS:{late:1}}); const old=(i,isArt,sheet)=>{ let s=i===4?1.08:(i===5?0.96:(i===6?1.12:(i===7?1.06:([1,2,3].includes(i)?1.18:(isArt?1.55:2.5))))); if(i===8)s=1.08; if(i===9)s=1.12;
    let r=i===4?61:(i===5?60:(i===6?62:(i===7?58:([1,2,3].includes(i)?58:(isArt?54:26))))),o=i===4?67:(i===5?68:(i===6?66:(i===7?70:([1,2,3].includes(i)?70:(isArt?16:5))))); if(i===8){r=60;o=68;} if(i===9){r=62;o=66;}
    if(i>=10&&sheet){s=.88;r=82;o=46;} if(!isArt){s=2.5;r=26;o=5;} return {s,r,o,oy:isArt&&i>=10&&sheet?74:o}; };
  for(let i=0;i<15;i++)for(const a of [true,false])for(const k of ['late','x'])assert.deepEqual({...c.T.bossBodyFit(i,a,k)},old(i,a,k==='late'),i+' '+a+' '+k); }

// 4. a boss that had to start as the stand-in gets its own sheet when it lands
{ let ready=false,loads=0; const c=mk(['bossBodyFit','bossLateSwap']),T=c.T,b={active:true,texture:{key:'e_brute'},baseScale:2.5,scaleX:3,tintColor:7,anims:{stop(){}},setTexture(k){this.texture={key:k};return this;},setScale(s){this.scaleX=s;return this;},setCircle(...a){this.c=a;return this;},clearTint(){this.clear=1;},play(k){this.anim=k;}};
  Object.assign(T,{boss:b,_artEpoch:1,_bossLate:{b,key:'boss2',i:1,tint:7,ep:1},realTex:()=>ready,texLateLoad(){loads++;},anims:{exists:k=>k==='boss2_walk'}});
  assert.equal(T.bossLateSwap(),false); assert.equal(T.bossLateSwap(),false); assert.equal(loads,1,'asks again, not every frame'); ready=true; assert.equal(T.bossLateSwap(),true);
  assert.equal(b.texture.key,'boss2'); assert.equal(b.anim,'boss2_walk'); assert.equal(b.tintColor,null); assert.deepEqual([...b.c],[58,70,70]); assert(Math.abs(b.scaleX-1.18*1.2)<1e-9,'keeps its growth'); assert.equal(T._bossLate,null); }

// 5. lost pinned art comes back, with growing gaps, and never offline
{ let now=1e6,asked=[]; const real=new Set(['a']); const nav={onLine:true},c=mk(['stageArtHeal'],{Date:{now:()=>now},navigator:nav,ASSET_IMAGES:{a:1,b:1}}),T=c.T; let done;
  Object.assign(T,{_stagePinned:new Set(['a','b','not_an_asset']),realTex:k=>real.has(k),ensureGroup(f,d){ asked.push(['a','b'].filter(f).join()); done=d; }});
  assert.equal(T.stageArtHeal(),1); assert.deepEqual(asked,['b']); assert.equal(T.stageArtHeal(),0,'one at a time'); done(); assert.equal(T.stageArtHeal(),0,'gap'); now+=10001; assert.equal(T.stageArtHeal(),1); done(); now+=10001; assert.equal(T.stageArtHeal(),0,'gap doubles'); now+=1e6; nav.onLine=false; assert.equal(T.stageArtHeal(),0,'offline'); nav.onLine=true; real.add('b'); assert.equal(T.stageArtHeal(),0,'nothing missing'); }

// 6. ahead: download only, waits for a stage load, skips what is loaded, nothing in the installed app
(async()=>{ const got=[],t=[]; const img={sc117_common:'x/sc.webp',km_ant:'x/km.webp',other:'x/o.webp'}; const w={},c=mk(['artAheadKeys','artAhead'],{window:w,ASSET_IMAGES:img,setTimeout:f=>{ t.push(f); return 0; },fetch:u=>{ got.push(u); return Promise.resolve({ok:true,blob:()=>Promise.resolve({})}); }}),T=c.T;
  Object.assign(T,{state:'menu',realTex:k=>k==='km_ant',_strictLoads:1,texLateKeys:()=>[]}); assert.equal(T.artAhead(-1,true),1); assert.equal(got.length,0,'waits while a stage loads'); T._strictLoads=0; for(let i=0;i<9;i++){ t.splice(0).forEach(f=>f()); await new Promise(r=>setImmediate(r)); }
  assert.deepEqual(got,['x/sc.webp?v=1']); assert.equal(T._aheadOn,false); assert.equal(T.artAhead(-1,true),0,'once'); T._aheadDone=null; w.Capacitor={isNativePlatform:()=>true}; assert.equal(T.artAhead(-1,true),0,'installed app');
  // 7. memory relief keeps the stage's art while a card is open
  assert(body('texEvict').includes("['levelup','cinematic','paused','rewardChoice','rolling'].includes(this.state)"),'pinned art is kept while a card is open');
  console.log('art on time: PASS'); })().catch(e=>{ console.error(e); process.exit(1); });
