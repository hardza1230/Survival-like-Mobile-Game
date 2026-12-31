// UX fix 17: normal hits flash white far less; bosses keep their flash and death keeps the dough puff
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const C=vm.runInNewContext('(class{'+method('whiteFlashOk')+method('hitFlash')+'})',{Save:{data:{settings:{}}},Math}),g=new C();g.time={now:5000,delayedCall(d,f){f();}};
let n=0;const foe=o=>({active:true,frozen:0,setTintFill(){n++;},clearTint(){},...o});
for(let i=0;i<20;i++)g.hitFlash(foe());assert.equal(n,3,'three monsters per 0.1 s');g.hitFlash(foe({isBoss:true}));assert.equal(n,4,'boss outside the budget');
g.time.now+=100;const e=foe();n=0;for(let i=0;i<9;i++){g.hitFlash(e);g.time.now+=100;}assert.equal(n,1);g.hitFlash(e);assert.equal(n,2,'same monster: once per 0.9 s');
assert(method('mochiPop').includes('setTintFill?.(0xffffff)'));console.log('Less white flash passed');
