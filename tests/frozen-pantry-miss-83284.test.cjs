// v8.3.284: Frozen Pantry with nothing painted is a miss, not a win
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const G=new Function('return class{'+m('fpThaw')+'}')();
const run=(fill,crate)=>{const l=[],g=Object.assign(new G(),{fpTimeStop(){},fpWake(o,S,q){q.state='awake';},fpResolve(q,h){q.state=h;},fpCrateGone(){},add:{},completeWaveObjective(){l.push('win');},finishTrialFailure(o,a,b){l.push('miss',a,b);}});g.fpThaw({},{st:[{state:'frozen',fill}],cr:[{state:'frozen',fill:crate}]});return l;};
assert.deepEqual(run(0,0),['miss',0,0]);assert.deepEqual(run(.5,0),['miss',0,0]);assert.deepEqual(run(0,1),['win'],'crates count');assert.deepEqual(run(1,0),[],'the fight goes on');
console.log('frozen-pantry-miss-83284 ok');
