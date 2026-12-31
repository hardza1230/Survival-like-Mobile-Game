// v8.3.284: a full Gear Bag stops a chest before it costs Sugar
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const Save={full:true,data:{sugar:1000},gearInventoryFull(){return this.full;},save(){}};let built=0;
const G=new Function('Save','Sfx','localDayKey','chestSugarCost','return class{'+m('bagFullGo')+m('chestKeep')+'\n'+m('openChest').split('\n')[0]+'}}')(Save,{},()=>'d',()=>320);
const g=Object.assign(new G(),{buildMenuScreen(){built++;},menuToast(){}});
g.openChest({id:'gold'},false);assert.equal(Save.data.sugar,1000);assert.equal(g.menuScreen,'gear');g.openChest({id:'silver'},true);assert(!Save.data.chestFreeDay,'the free chest waits');assert.equal(built,2);
{Save.data.loginChest='gold';g.openChest({id:'gold'},'login');g.openChest({id:'gold'},'weekly');assert.deepEqual(Save.data.chestHold,['gold','gold'],'gift chests are kept');assert(!Save.data.loginChest&&!Save.data.pendingChest);
 const C=new Function('Save','CHESTS','shopLvRange','pickWeighted','chestSugarCost','return {'+m('chestPendingClaim')+'}'),given=[],h=Object.assign(C(Save,[{id:'silver'},{id:'gold',odds:{}}],()=>({lo:4,hi:4}),()=>'rare',()=>100),{state:'menu',grantGear(t){given.push(t);Save.full=true;return {name:t};}});
 Save.data.pendingChest={o:['epic'],lv:3};assert.equal(h.chestPendingClaim(),null);assert.equal(given.length,0,'nothing is salvaged while full');Save.full=false;h.chestPendingClaim();assert.deepEqual(given,['epic']);assert.deepEqual(Save.data.chestHold,['gold','gold']);Save.full=false;h.chestPendingClaim();assert.deepEqual(Save.data.chestHold,['gold'],'one by one as room appears');Save.full=false;h.chestPendingClaim();assert(!Save.data.chestHold);assert.equal(given.length,3);
 h.grantGear=t=>{given.push(t);return {name:t};};given.length=0;Save.full=false;Save.data.chestHold=Array(25).fill('gold');h.chestPendingClaim();assert.equal(given.length,20);assert.equal(Save.data.chestHold.length,5,'more than 20 kept chests: the rest wait');delete Save.data.chestHold;}
{const c=src.slice(src.indexOf('const o=Save.data; if(o.loginChest)'));assert(c.indexOf('.push(o.loginChest)')<c.indexOf('o.loginChest=chest'));const D={loginChest:'silver'};new Function('Save','chest',c.slice(0,c.indexOf('o.loginChest=chest;')+19))({data:D},'gold');assert.deepEqual(D,{loginChest:'gold',chestHold:['silver']},'an unopened calendar chest is not replaced');}
Save.full=false;g.openChest({id:'gold'},false);assert.equal(Save.data.sugar,680);
const r=m('openGachaReveal');assert(r.indexOf('this.bagFullGo?.()')<r.indexOf('Save.spend(cost)'));assert(src.includes("can&&full?'Bag full · Equipment ›'"));
console.log('chest-bag-full-83284 ok');
