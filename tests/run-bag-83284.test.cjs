// v8.3.284: a Story run cut short by a dead phone pays like Quit, once
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
let sugar=0,exp=[],gear=[],saves=0;const Save={data:{character:'momo'},save(){saves++;},addSugar(n){sugar+=n;}};
const G=new Function('Save','CHARACTERS','rollAreaItem','return class{'+['runBagSave','runBagClear','runBagClaim'].map(m).join('\n')+'}')(Save,{momo:{},mint:{}},(a,u)=>a+u);
const mk=o=>Object.assign(new G(),{state:'play',mode:'wave',character:'mint',kills:101,sugarStage:55.4,_runBoxes:['rare','epic+3'],areaLevel:()=>9,gainCharExp(n){exp.push([this.character,n]);},grantGear(t,q){gear.push([t,q.tradeLv]);return {};}},o);
{const g=mk();assert(g.runBagSave());assert.deepEqual(Save.data.runBag,{s:55,x:40,b:['rare','epic+3'],c:'mint',a:9});Save.data=JSON.parse(JSON.stringify(Save.data));const h=mk({state:'menu',character:'momo'});assert.deepEqual(h.runBagClaim(),{sugar:55,exp:40,gear:2});assert.equal(sugar,55);assert.deepEqual(exp,[['mint',40]]);assert.equal(h.character,'momo');assert.deepEqual(gear,[['rare',9],['epic',12]]);assert.equal(h.runBagClaim(),null,'paid once');}
{const g=mk({_adRevived:true,_runExpPaid:30});g.runBagSave();assert.equal(Save.data.runBag.x,10,'a revive does not pay the same kills twice');g.runBagClear();assert(!Save.data.runBag);}
for(const o of [{recipeMode:true},{bossRush:true},{_dream:{}},{_inTutorial:true},{_sugarDeposited:true},{mode:'clear'},{state:'summary'},{state:'dead'}])assert.equal(mk(o).runBagSave(),false,JSON.stringify(o));
Save.data.runBag={s:'x',x:-5,b:['god'],c:'nobody'};assert.deepEqual(mk().runBagClaim(),{sugar:0,exp:0,gear:0});
for(const n of ['quitStage','exitStage','onStageClear','enterPortal','die'])assert(m(n).includes('this.runBagClear?.()'),n+' closes the bag');
for(const n of ['beginWave','autoPauseHidden'])assert(m(n).includes('this.runBagSave?.()'),n+' writes the bag');assert(m('onBossDown').includes('this.runBagSave?.(true)'));assert(src.includes('this.runBagSave?.(true); this.delveBagSave?.(true); if(this._dream)'),'boss down');{const f=[];Save.save=x=>f.push(x);mk().runBagSave(true);mk().runBagSave();assert.deepEqual(f,[true,false],'the boss write does not wait');}assert(src.includes("this._bagMsg=this.runBagClaim?.()"));
console.log('run-bag-83284 ok');
