// v8.3.284: a Dream Gate win is paid and saved the moment the boss falls
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
let paid=0,shown=0,later=null;const G=new Function('Sfx','return {'+m('dreamWin')+m('dreamFinish')+'}');
const mk=()=>Object.assign({},G({}),{_dream:{},player:{setVelocity(){}},time:{delayedCall(ms,f){assert.equal(ms,1500);later=f;}},physics:{pause(){}},hudVisible(){},dreamClear(){},dreamDrawResult(){shown++;},dreamPay(w){assert(w);paid++;this._dream.result={};}});
let g=mk();g.dreamWin();assert.deepEqual([paid,shown],[1,0],'paid before the result page');later();assert.deepEqual([paid,shown,g.state],[1,1,'rushDone']);later();g.dreamWin();assert.deepEqual([paid,shown],[1,1]);
g=mk();g.dreamWin();g.dreamFinish(false,'quit');later();assert.deepEqual([paid,shown],[2,2],'Quit in the pause shows the same win once');
assert(m('dreamPay').includes('r.result=P; Save.save(true);'));assert(m('dreamSweep').includes('!this._dream?.won'));
console.log('dream-win-pay-83284 ok');
