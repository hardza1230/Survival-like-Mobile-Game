const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
// 2) cloud sync: same rev from two different devices = ask, never a silent overwrite (audit 1.3)
const s0=src.indexOf('  async syncCloud(){'),s1=src.indexOf('\n  isFreshSave(){');assert(s0>0&&s1>s0);
const run=(local,remote,fresh=false)=>{ const log=[]; const ctx={Cloud:{init:async()=>true,pull:async()=>remote,base:()=>null,setBase:r=>log.push('same:'+r),push:()=>log.push('push'),queueStats(){},_remoteStats:null},Tele:{id:()=>'devA'},Stats:{merge(){}},log};
  vm.createContext(ctx); vm.runInContext('this.S={data:'+JSON.stringify(local)+',isFreshSave(){return '+fresh+';},adoptCloud(r){log.push("adopt");},'+src.slice(s0,s1)+'};',ctx); return ctx.S.syncCloud().then(()=>({log,S:ctx.S})); };
(async()=>{
  let r=await run({rev:120,lastDev:'devA',savedAt:1},{rev:120,lastDev:'devA',savedAt:1}); assert.deepEqual([...r.log],['same:120'],'same save = quiet');
  r=await run({rev:120,lastDev:'devA',savedAt:1},{rev:120,lastDev:'devB',savedAt:2}); assert.deepEqual([...r.log],[],'two devices at rev 120 = no push/adopt'); assert.ok(r.S._cloudConflict,'conflict popup asked');
  r=await run({rev:3,lastDev:'devA',savedAt:1},{rev:3,lastDev:'devB',savedAt:2},true); assert.deepEqual([...r.log],['adopt'],'fresh save adopts cloud');
  r=await run({rev:7},{rev:7}); assert.deepEqual([...r.log],['same:7'],'old saves without lastDev keep old rule');
  console.log('QA fixes 8.3.163: same-rev saves from two devices ask instead of overwriting passed');
})().catch(e=>{ console.error(e); process.exit(1); });
