// v8.3.284: a full Gear Bag stops a chest before it costs Sugar
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const Save={full:true,data:{sugar:1000},gearInventoryFull(){return this.full;},save(){}};let built=0;
const G=new Function('Save','Sfx','localDayKey','chestSugarCost','return class{'+m('bagFullGo')+'\n'+m('openChest').split('\n')[0]+'}}')(Save,{},()=>'d',()=>320);
const g=Object.assign(new G(),{buildMenuScreen(){built++;},menuToast(){}});
g.openChest({id:'gold'},false);assert.equal(Save.data.sugar,1000);assert.equal(g.menuScreen,'gear');g.openChest({id:'silver'},true);assert(!Save.data.chestFreeDay,'the free chest waits');assert.equal(built,2);
Save.full=false;g.openChest({id:'gold'},false);assert.equal(Save.data.sugar,680);
const r=m('openGachaReveal');assert(r.indexOf('this.bagFullGo?.()')<r.indexOf('Save.spend(cost)'));assert(src.includes("can&&full?'Bag full · Equipment ›'"));
console.log('chest-bag-full-83284 ok');
