// v8.3.122 perf audit: infinite tweens on destroyed objects are swept every 2 s
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const src=fs.readFileSync(__dirname+'/../src/29-game-bosses-vfx-update.js','utf8');
const at=src.indexOf('\n  tweenSweep(');assert(at>0,'tweenSweep exists');const body=src.slice(at+3,src.indexOf('\n  update(time,delta)',at));
assert(src.includes('this.tweenSweep?.(delta);this.tickBossInk'),'runs every frame before the menu early-return');
const K=vm.runInNewContext('class K{'+body+'}K');const removed=[];const mk=(tg)=>({targets:tg,remove(){removed.push(this);}});
const live={scene:{}},dead={scene:undefined},plain={r:1};const L=[mk([dead]),mk([live]),mk([plain]),mk([dead,live]),mk([dead,dead])];
const k=new K();k.tweens={getTweens:()=>L};k.tweenSweep(1000);assert.equal(removed.length,0,'waits 2 s');k.tweenSweep(1000);
assert.deepEqual(removed,[L[0],L[4]],'only tweens whose targets are all destroyed game objects');assert.equal(k._twSwept,2);
console.log('tween-sweep-83122 ok');
