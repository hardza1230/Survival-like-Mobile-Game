// v8.3.284: Hunger’s Mouth completion Sugar grows with kills: x0.5 at none, x1 at the Elite step, x1.5 at the Hand step
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const g=new (new Function('HM_ELITE_FULL','HM_ELITE_LIGHT','return class{'+m('hmKillMul')+'}')(40,25))();
assert.deepEqual([0,10,25,50,300].map(kills=>+g.hmKillMul({kills}).toFixed(2)),[.5,.7,1,1.5,1.5]);assert.deepEqual([0,40,80,200].map(kills=>g.hmKillMul({kills,full:true})),[.5,1,1.5,1.5]);
assert(m('stackComplete').includes('*(o._killMul||1)'));assert.equal(m('completeWaveObjective').split('*(o._killMul||1)').length-1,3,'main, side and replay pay it');
console.log('mouth-kill-reward-83284 ok');
