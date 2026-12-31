// UX fixes 21–22: the win-page ad button stays still; slow phones lose decorations first, monsters last
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const ad=method('summaryAdButton');assert(!ad.includes('angle:')&&!ad.includes('to:1.07')&&ad.includes('targets:shine')&&ad.includes('0x27c265'));
const PERF={mob:0,lvl:0,low:0,high:0,acc:0};let q=0,fps=30;const C=vm.runInNewContext('(class{'+method('applyPerfLive')+method('tickPerf')+'})',{PERF,Math,perfQuality:()=>q}),g=new C();g._baseMaxLive=100;g.maxLive=100;g.game={loop:{get actualFps(){return fps;}}};
const run=n=>{for(let i=0;i<n;i++)g.tickPerf(1);};run(3);assert.deepEqual([PERF.lvl,PERF.mob,g.maxLive],[1,0,100]);run(3);assert.deepEqual([PERF.lvl,PERF.mob,g.maxLive],[2,0,100]);run(3);assert.deepEqual([PERF.lvl,PERF.mob,g.maxLive],[2,1,85]);run(9);assert.equal(g.maxLive,70);
fps=60;run(36);assert(PERF.mob<2&&PERF.lvl===2,'monsters come back first');run(60);assert.deepEqual([PERF.lvl,PERF.mob,g.maxLive],[0,0,100]);q=1;g.tickPerf(1);assert.equal(g.maxLive,70,'Low setting as before');q=2;g.tickPerf(1);assert.equal(g.maxLive,100);
console.log('Calm ad button, decorations first passed');
