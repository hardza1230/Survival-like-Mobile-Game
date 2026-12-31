// UX fix 25: monsters arrive right after the first Build pick
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const C=vm.runInNewContext('(class{'+method('buildPickRush')+'})',{BUILD_RUSH_N:12,Math});
const mk=(live,o={})=>{const g=new C();return Object.assign(g,{state:'play',elapsed:10,_pathRushT:13,maxLive:40,spawnAcc:1.6,storyLiveCap:()=>40,enemies:{countActive:()=>live},spawnWaveRing(n){g.n=n;},_c1Combat:{delay:6}},o);};
let g=mk(2);g.buildPickRush();assert.equal(g.n,10);assert.equal(g._c1Combat.delay,.5);assert.equal(g.spawnAcc,.4);g.n=0;g.buildPickRush();assert.equal(g.n,0,'once');
g=mk(30);g.buildPickRush();assert.equal(g.n,undefined,'busy field: nothing extra');g=mk(0,{elapsed:20});g.buildPickRush();assert.equal(g.n,undefined,'old pick');g=mk(0,{storyLiveCap:()=>5});g.buildPickRush();assert.equal(g.n,5,'inside the cap');
assert(src.includes("if(c.opt?.kind==='Build Path')this._pathRushT="));console.log('Build pick rush passed');
