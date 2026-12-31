// v8.3.284: a Dream Gate win is paid and saved the moment the boss falls
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const Save={sugar:0,saves:0,addSugar(n){this.sugar+=n;},save(f){assert(f);this.saves++;}};let paid=0,shown=0,later=null;const G=new Function('Sfx','Save','return {'+m('dreamWin')+m('dreamBossFell')+m('dreamPayRest')+m('dreamFinish')+'}');
const mk=()=>Object.assign({},G({},Save),{dreamSweep(){},openRunBoxes(){return ['late box'];},_dream:{},player:{setVelocity(){}},time:{delayedCall(ms,f){assert.equal(ms,1500);later=f;}},physics:{pause(){}},hudVisible(){},dreamClear(){},dreamDrawResult(){shown++;},dreamPay(w){assert(w);paid++;this._dream.result={};}});
let g=mk();g.dreamWin();assert.deepEqual([paid,shown],[1,0],'paid before the result page');later();assert.deepEqual([paid,shown,g.state],[1,1,'rushDone']);later();g.dreamWin();assert.deepEqual([paid,shown],[1,1]);
g=mk();g.dreamWin();g.dreamFinish(false,'quit');later();assert.deepEqual([paid,shown],[2,2],'Quit in the pause shows the same win once');
{const g=mk();paid=shown=0;g.dreamPay=function(){paid++;this._dream.result={got:['box'],sugar:100};};g.dreamBossFell();assert.equal(paid,1,'paid on the killing blow, before the 1.6s death scene');g.dreamBossFell();g.sugarStage=7;g.dreamWin();later();assert.deepEqual([paid,shown],[1,1]);assert.deepEqual(g._dream.result,{got:['box','late box'],sugar:107},'loot after the blow is added');assert.equal(Save.sugar,7);assert.equal(Save.saves,1);}
{const g=mk();paid=shown=0;g.dreamPay=function(){paid++;this._dream.result={got:[],sugar:0};};g.dreamBossFell();g.dreamFinish(false,'quit');assert.deepEqual([paid,shown],[1,1]);}
assert(src.includes('if(this._dream)this.dreamBossFell?.();'));
assert(m('dreamPay').includes('r.result=P; Save.save(true);'));assert(m('dreamSweep').includes('!this._dream?.won'));
console.log('dream-win-pay-83284 ok');
