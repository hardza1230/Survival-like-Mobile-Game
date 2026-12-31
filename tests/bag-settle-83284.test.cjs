// v8.3.284: a tab that put a bag aside pays it before a new run can replace it
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const Save={_bagOff:true},l=[];const g=new (new Function('Save','return class{'+m('bagSettle')+'}')(Save))();Object.assign(g,{runBagClaim(){l.push('run');return {sugar:30,exp:20,gear:1};},delveBagClaim(){l.push('delve');return {sugar:5,gear:2};},menuToast(t){l.push(t);}});
assert.deepEqual(g.bagSettle(),{sugar:35,exp:20,gear:3});assert.deepEqual(l.slice(0,2),['run','delve']);assert(l[2].includes('+35'));assert.equal(g.bagSettle(),null,'once');assert.equal(l.length,3);
const r=m('startRun');assert(r.indexOf('this.bagSettle?.()')>r.indexOf("if(this.state!=='menu')return;")&&r.indexOf('this.bagSettle?.()')<r.indexOf('this.clearMysteryCards()'));
console.log('bag-settle-83284 ok');
