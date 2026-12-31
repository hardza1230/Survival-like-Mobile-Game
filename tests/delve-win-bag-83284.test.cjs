// v8.3.284: Root Hollow boss is down = the whole bag is safe
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const Save={data:{},save(){}},G=new Function('Save','return class{'+['delveBagSave','delveQuitCost'].map(m).join('\n')+'}')(Save);
const g=Object.assign(new G(),{delveDive:()=>({n:5}),state:'play',mode:'boss',sugarStage:300,_runBoxes:['rare']});assert(g.delveBagSave());assert.deepEqual(Save.data.delveBag,{s:150,half:1,b:['rare']});
g.mode='reward';g.sugarStage=500;g._runBoxes.push('epic+3');assert(g.delveBagSave());assert.deepEqual(Save.data.delveBag,{s:500,b:['rare','epic+3']},'full Sugar and the new boxes');
g._sugarDeposited=true;assert.equal(g.delveBagSave(),false);g._sugarDeposited=false;g.mode='clear';assert.equal(g.delveBagSave(),false);
assert(m('delveBossLoot').includes('this.delveBagSave?.(true)')&&m('onBossDown').includes('this.delveBagSave?.(true)'));
console.log('delve-win-bag-83284 ok');
