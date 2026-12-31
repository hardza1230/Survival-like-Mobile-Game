// UX fix 10: the first time Unique turns from TAP into HOLD (Sniper) the game says how to use it, once per save
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index);};
const Save={data:{},save(){this.n=(this.n||0)+1;}},C=vm.runInNewContext('(class{'+method('sniperHoldTip')+method('updateUniqueHint')+'})',{Save,Math,Sfx:{}});
const mk=path=>{const g=new C(),t=[],ev=[];Object.assign(g,{state:'play',uniqueCd:0,isSniperUnique:()=>path==='sniper',isBlastUnique:()=>path==='shotgun',mintChargeKind:()=>null,uniqueHint:{setText(){return this;},setAlpha(){return this;}},uniqueBtn:{visible:true,x:330,y:600,radius:38},camUI:o=>o,add:{text:(x,y,s)=>{const o={x,s,active:true,setOrigin:()=>o,setDepth:()=>o,destroy(){o.active=false;}};t.push(o);return o;}},tweens:{add(){},killTweensOf(){}},time:{now:0,addEvent:e=>{ev.push(e);return {remove(){e.off=1;}};}}});return {g,t,ev};};
let q=mk('shotgun');q.g.updateUniqueHint();assert.equal(q.t.length,0);
q=mk('sniper');q.g.updateUniqueHint();assert.equal(q.t[0].s,'HOLD, aim, let go ›');q.g.updateUniqueHint();assert.equal(q.t.length,1);assert.equal(Save.n,1);
q.ev[0].callback();assert(q.t[0].active);q.g._snipe={};q.ev[0].callback();assert(!q.t[0].active,'gone once the player holds');
q=mk('sniper');q.g.updateUniqueHint();assert.equal(q.t.length,0,'once per save');console.log('Sniper HOLD tip passed');
