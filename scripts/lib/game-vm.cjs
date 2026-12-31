// Loads the built game.js in Node without a browser, so balance tools read the numbers the game really uses.
// Nothing is drawn, saved or sent: Phaser, the page and the network are stubs. Used by validate-balance.mjs and balance-report.mjs.
const fs=require('fs'),path=require('path'),vm=require('vm');
module.exports=function loadGame(file=path.join(__dirname,'..','..','game.js')){
  const src=fs.readFileSync(file,'utf8');
  /* any: a value that accepts every property, call and `new` */
  const any=(()=>{ const f=function(){}; const p=new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='prototype'?f.prototype:p,apply:()=>p,construct:()=>({})}); return p; })();
  const store={},mid=(a,b)=>(a+b)/2;
  const Phaser=new Proxy({Scene:class{},Game:function(){},Math:{Clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),Between:(a,b)=>Math.round(mid(a,b)),FloatBetween:mid,Distance:{Between:(a,b,c,d)=>Math.hypot(a-c,b-d)}},AUTO:0},{get:(t,k)=>k in t?t[k]:any});
  const win={addEventListener(){},removeEventListener(){},innerWidth:390,innerHeight:844,devicePixelRatio:2,location:{search:'',href:'http://localhost/',hostname:'localhost'},matchMedia:()=>({matches:false,addEventListener(){}})};
  const ctx={Phaser,window:win,document:any,location:win.location,history:any,navigator:{userAgent:'node'},screen:{width:390,height:844},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},
    performance:{now:()=>0},setTimeout:()=>0,setInterval:()=>0,clearTimeout(){},clearInterval(){},requestAnimationFrame(){},addEventListener(){},console:{log(){},info(){},warn(){},error(){}},
    Image:function(){},Audio:function(){},AudioContext:function(){ return any; },fetch:()=>new Promise(()=>{}),crypto:{randomUUID:()=>'node'},URL,URLSearchParams};
  ctx.globalThis=ctx; ctx.self=ctx; vm.createContext(ctx);
  vm.runInContext(src+'\n;globalThis.__get=s=>eval(s);',ctx,{timeout:30000});
  const get=ctx.__get,Game=get('Game'); get('Save').data.tutorialDone=true;
  const body=()=>{ const o={active:true,x:0,y:0},p=new Proxy(o,{get:(t,k)=>k in t?t[k]:k==='body'||k==='anims'?any:k==='texture'?{key:''}:typeof k==='string'&&/^(set|clear|play|emit|on|off|once|destroy|refresh|stop)/.test(k)?()=>p:undefined}); return p; };
  /* foe(kind,o): the enemy the game itself makes · kind = basic/fast/tank/…, elite, mini, boss · o = {stage,diff,wave,level,dream} */
  const foe=(kind,o={})=>{ const s=Object.create(Game.prototype),made=[];
    Object.assign(s,{state:'play',mode:'wave',stageIndex:o.stage||0,stageDiff:o.diff||1,waveIndex:o.wave||0,level:o.level||1,elapsed:0,kills:0,stageKills:100,character:'momo',W:390,H:844,viewZoom:1,_v83Run:!o.dream,recipeMode:false,riftMode:false,bossRush:false,_inTutorial:false,_finalStoryShown:true,_dream:o.dream||null,
      moveDir:{x:0,y:-1},player:{x:0,y:0,hp:100,maxhp:100},time:{now:0,delayedCall(){}},bossUI:[],bossName:any,textures:{exists:()=>false,get:()=>any,addCanvas(){}},anims:{exists:()=>false,create(){}},
      enemies:{create(){ const e=body(); made.push(e); return e; },getFirstDead:()=>null,getFirstAlive:()=>null,getChildren:()=>made,countActive:()=>made.length,children:{iterate(){}}}});
    for(const k of ['add','tweens','cameras','physics','sound','load','make','scale','input','game'])s[k]=any;
    for(const k of ['showBanner','screenShake','screenFlash','updateWaveText','applyBossInk','miniIntro','bossIntro','rubyTip','voiceBark','texBossGate','smapWait','smapSeal','smapBossAt','resetBossObjective','vfxSpawnPoof','floatText','spawnBossEscorts','hardBossAffix','hardMobAffix','clearObjectiveTargetFx','resetEnemyRuntime','tagTaroEnemy','playStoryPanel','mcStory','eliteAffixRoll','dreamKitSetup','softGlowTex'])s[k]=()=>undefined;
    s.camWorld=x=>x;
    if(kind==='boss'){ s.spawnFinalBoss(); return {hp:s.boss.hp,dmg:s.boss.dmg}; } if(kind==='mini'){ s.spawnMiniBoss(); return {hp:s.boss.hp,dmg:s.boss.dmg}; }
    if(kind==='elite'){ try{ s.spawnElite(); }catch(e){ if(!made.length)throw e; } } else s.spawnEnemy(kind);
    const e=made[made.length-1]; return {hp:e.hp,dmg:e.dmg}; };
  return {src,get,foe};
};
