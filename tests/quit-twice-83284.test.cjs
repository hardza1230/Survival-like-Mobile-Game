// v8.3.284: Quit stage needs a second tap
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
let now=1000,dive=false;const G=new Function('Date','Sfx','return class{'+['quitLabel','quitAsk','delveQuitLabel'].map(m).join('\n')+'}')({now:()=>now},{});let quits=0,built=0;
const g=Object.assign(new G(),{delveQuitCost:()=>dive,quitStage(){quits++;},buildPause(){built++;}});
assert.equal(g.quitLabel(),'Quit stage');g.quitAsk();assert.equal(quits,0);assert.equal(built,1);assert.equal(g.quitLabel(),'Tap again to quit');now+=100;g.quitAsk();assert.equal(quits,0,'a double tap is not an answer');now+=900;g.quitAsk();assert.equal(quits,1);assert.equal(g.quitLabel(),'Quit stage');
dive=true;g.quitAsk();assert.equal(g.quitLabel(),'Tap again · −50%');assert(m('togglePause').includes('this._quitArm=0')&&m('buildPauseSettings').includes('this._quitArm=0'));
assert.equal(src.split('this.quitStage()').length,2,'only quitAsk ends the run');assert.equal(src.split('()=>this.quitAsk()').length,4,'all three pause screens');
console.log('quit-twice-83284 ok');
