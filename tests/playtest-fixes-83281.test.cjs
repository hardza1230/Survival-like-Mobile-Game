// v8.3.281 playtest round 1: paid chests survive an app close, cloud save guards, revive stats, quit EXP, C3 rest wave, queued boss
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');const src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
const cut=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i+1);assert(i>0&&j>i,a);return src.slice(i,j);};
const store=()=>{const m={};return {m,getItem:k=>k in m?m[k]:null,setItem(k,v){m[k]=String(v);},removeItem(k){delete m[k];}};};
(async()=>{
  // cloud sync
  const sync=cut('  async syncCloud(){','\n  saveSummary(d){');
  const run=async(local,remote,o={})=>{const log=[],Cloud={user:{id:'u1'},init:async()=>true,pull:async()=>{log.push('hold:'+Cloud.hold);Cloud._pullErr=!!o.err;return remote;},base:()=>o.base??null,setBase(){},resetPending:()=>!!o.reset,push:d=>log.push('push'+d.rev),queueStats(){}};
    const ctx=vm.createContext({Cloud,Tele:{id:()=>'A'},Stats:{merge(){}},setTimeout:()=>log.push('retry'),clearTimeout(){},localStorage:store()});
    vm.runInContext('this.S={data:'+JSON.stringify(local)+',load(){},'+sync+'};this.SAVE_DEFAULTS={};',ctx);ctx.S.adoptCloud=()=>log.push('adopt');await ctx.S.syncCloud();return {log,Cloud,S:ctx.S};};
  const full={rev:500,rank:3,unlockedStage:6,lastDev:'A'};
  let r=await run({rev:2},full,{base:500});assert.deepEqual(r.log,['hold:true','adopt'],'lost local save takes the cloud copy');assert.equal(r.Cloud.hold,false);
  r=await run({rev:510,unlockedStage:6},full,{base:500});assert.deepEqual(r.log,['hold:true','push510'],'normal play still pushes');
  r=await run({rev:3},{rev:2},{base:2});assert.deepEqual(r.log,['hold:true','push3'],'a real new player still pushes');
  r=await run({rev:2},full,{reset:true});assert.deepEqual(r.log,['hold:true','push501'],'offline reset wins');
  r=await run({rev:2},null,{err:true});assert.deepEqual(r.log,['hold:true','retry'],'failed pull never pushes');assert.equal(r.Cloud.hold,true);
  // reset mark is tied to one account
  { const ls=store(),c=vm.createContext({localStorage:ls,JSON});vm.runInContext('this.C={user:null,'+cut('  markReset(){','\n  async pull(){').replace(/},\s*$/,'}')+'}',c);ls.setItem('mochi_cloud_base','{"uid":"u1","rev":5}');c.C.markReset();c.C.user={id:'u2'};assert.equal(c.C.resetPending(),false);c.C.user={id:'u1'};assert.equal(c.C.resetPending(),true);c.C.setBase(9);assert.equal(c.C.resetPending(),false); }
  // chest: result stored before the scene, delivered once in the menu
  { const o=cut('  openChest(c,isFree){','\n  chestPlan(');assert(o.indexOf('d.pendingChest={')<o.indexOf('Save.save()')&&o.indexOf('Save.save()')<o.indexOf('this.chestCharge('));assert(o.indexOf('delete Save.data.pendingChest')<o.indexOf('this.grantGear('));
    assert(o.indexOf('this.eqArt?.([pick.id])')<o.indexOf('this.chestCharge(')&&o.includes('pick:t===tier?pick:null'),'the icon loads while the chest is smashed');
    const given=[],Save={data:{},save(){},addSugar(n){given.push('s'+n);},addThreads(n){given.push('t'+n);}},c=vm.createContext({Save,CHESTS:[{id:'silver',odds:{}},{id:'gold',odds:{}}],shopLvRange:()=>({lo:4,hi:4}),pickWeighted:()=>'rare',chestSugarCost:()=>100,Math});
    const g=vm.runInContext('({'+cut('  chestPendingClaim(){','\n  openChest(c,isFree){')+'})',c);Object.assign(g,{state:'menu',grantGear(t,x){given.push(t+x.itemLevel);return g.full?null:{name:t};}});
    Save.data.pendingChest={o:['epic','rare'],lv:12,s:50,t:0};g._chestOpen=true;assert.equal(g.chestPendingClaim(),null);g._chestOpen=false;g.chestPendingClaim();assert.deepEqual(given,['epic12']);assert.equal(g.chestPendingClaim(),null);
    given.length=0;Save.data.loginChest='gold';g.chestPendingClaim();assert.deepEqual(given,['rare4']);assert(!Save.data.loginChest);
    given.length=0;g.full=true;Save.data.pendingChest={o:['epic'],lv:3,s:120,t:6};g.chestPendingClaim();assert.deepEqual(given,['epic3','s120','t6']); }
  // revive keeps the run: the dead row goes away and the later win is counted
  { const ls=store(),c=vm.createContext({localStorage:ls,JSON,Array,STATS_MAX:50});vm.runInContext('this.S={_cur:null,'+cut("  load(){ try{ const a=JSON.parse(localStorage.getItem('mochi_stats')","  modeOf(g)")+cut('  resume(c){','\n  merge(remote){')+'}',c);const cur={t:7,hero:'momo',result:'dead'};c.S.saveAll([{t:1,hero:'momo',result:'dead'},cur]);c.S.resume(cur);assert.equal(c.S._cur,cur);assert.equal(c.S.load().length,1); }
  // rest wave follows the miniboss
  { const c=vm.createContext({STAGES:[{miniAt:2},{miniAt:3}],C1_WAVE_SEC:[48,60,0,60,60,60,60],C1_RECOVERY_SEC:8});const g=vm.runInContext('new (class{'+cut('  chapterRestWave(){','\n  tickChapterCombat(dt){')+'})',c);
    const ph=(s,w,t=30)=>{g.stageIndex=s;g.waveIndex=w;g.waveTimer=t;return g.chapterCombatPhase();};
    assert.deepEqual([0,1,3,4].map(w=>ph(0,w)),['warm','pressure','escalation','swarm']);assert.equal(ph(0,3,58),'recovery');assert.deepEqual([0,1,2,4,5,6].map(w=>ph(1,w)),['warm','pressure','pressure','escalation','swarm','swarm']);assert.equal(ph(1,4,58),'recovery'); }
  assert(src.includes('if(!this._quitExpPaid)this.gainCharExp(Math.max(0,Math.floor(this.kills*0.5)-(this._adRevived?this._runExpPaid||0:0)))'));
  // a queued boss waits for another popup to close
  { const i=src.indexOf('if(queued){const go='),j=src.indexOf('this.time.delayedCall(80,go);}',i),q=[],g={state:'paused',mode:'miniWarning',time:{delayedCall:(m,f)=>q.push(f)},n:0,spawnMiniBoss(){this.n++;}};new Function('queued',src.slice(i,j+31)).call(g,'mini');q.shift()();assert.equal(g.n,0);g.state='play';q.shift()();assert.equal(g.n,1);assert.equal(q.length,0); }
  console.log('playtest-fixes-83281 ok');
})().catch(e=>{console.error(e);process.exit(1);});
