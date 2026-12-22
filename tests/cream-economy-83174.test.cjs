// v8.3.174 owner: Twist Cream drops halved, new sink = reroll one mod for 10 Cream + 300 Sugar after Chapter 2
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {fixture,source}=require('./forge-fixture.cjs'),{ctx}=fixture({simple:true}),g=fs.readFileSync('game.js','utf8');
const m=g.match(/const FORGE_DROP_MUL=([\d.]+),CREAM_KILL_P=([\d.]+),CREAM_MISSION_P=([\d.]+),MOD_REROLL_COST=\{cream:(\d+),sugar:(\d+)\},MOD_REROLL_OPEN=(\d+);/);
assert.deepEqual(m.slice(1).map(Number),[.25,.014,.5,10,300,10]);
vm.runInContext(source.slice(source.indexOf('function gearModReroll('),source.indexOf('function gearUpCost(')),ctx);
const a=g.indexOf('  modRerollOpen(){'),b=g.indexOf('  // v8.3.33 ',a);let cleared=10;
const it={uid:'r',baseId:'test',slot:'weapon',grade:'epic',itemLevel:60,affixes:[{id:'f_might',v:5,t:5,line:0}]};ctx.gearFillLines(it);
ctx.storyCleared=()=>cleared;ctx.MOD_REROLL_COST={cream:10,sugar:300};ctx.MOD_REROLL_OPEN=10;
const S=vm.runInContext('({data:{},'+g.slice(a,b)+'})',ctx);
Object.assign(S,{data:{sugar:700,currency:{transmute:25}},gearItem:u=>u==='r'?it:null,currency(k){return this.data.currency[k]||0;},spendCurrency(k,n){this.data.currency[k]-=n;return true;},spend(n){this.data.sugar-=n;return true;}});
const old=ctx.forgeLines(it)[0].id,r=S.modReroll('r',0);assert(r&&r.line===0&&r.id!==old);assert.equal(S.data.sugar,400);assert.equal(S.data.currency.transmute,15);
const same=()=>{assert.equal(S.modReroll('r',0),null);assert.equal(S.data.sugar+'/'+S.data.currency.transmute,want);};let want='400/15';
cleared=9;same();cleared=10;it.locked=true;same();it.locked=false;S.data.currency.transmute=9;want='400/9';same();S.data.currency.transmute=15;S.data.sugar=299;want='299/15';same();
S.data.sugar=400;assert.equal(S.modReroll('r',5),null,'empty row');assert.equal(S.data.sugar,400);
assert(g.includes("grantCurrencyReward(curN,this.currencyTierFor(),'Boss wheel',true)")&&g.includes("sub:'×'+curN")&&g.includes("grantCurrencyReward(2,this.currencyTierFor(),'JACKPOT',true)")&&g.includes("' · Currency ×2'"),'wheel labels match the grant');
assert(g.includes('if(n>0&&!exact&&typeof FORGE_DROP_MUL'));
console.log('Cream economy 8.3.174 passed');
