// v8.3.284: Hunger’s Mouth side tag shows the real time left and kills
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const G=new Function('STACK_ON','return class{'+m('stackTick')+'}')(true);let txt='';
const run=(S,T)=>{const g=Object.assign(new G(),{mode:'wave',state:'play',stackRun(f){f();},sigTick(){},_stack:{T,S,txt:{setText(t){txt=t;return this;},setVisible(){}},o:{type:'hungersMouth',emoji:'E',name:'Hunger’s Mouth',progress:S.kills,target:80}}});g.stackTick(0);return txt;};
assert.equal(run({phase:'open',life:13.2,kills:2},87),'➕ E Hunger’s Mouth · 2 defeated · closes in 14s');assert.equal(run({phase:'open',life:13.2,kills:2},5),'➕ E Hunger’s Mouth · 2 defeated · closes in 5s');assert.equal(run({phase:'seek',life:14,kills:0},87),'➕ E Hunger’s Mouth · Touch the hand');
console.log('mouth-timer-83284 ok');
