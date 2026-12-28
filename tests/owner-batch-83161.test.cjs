// v8.3.161 owner batch (14 Dec 2026): side missions never pause the timer, field items from C1-2,
// hero basic damage equal to Strawberry (HERO_BASIC_DMG), Greed cards, Cursed Oath.
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const s=fs.readFileSync('game.js','utf8');
const has=(t,m)=>assert(s.includes(t),m||t);
const method=n=>{const i=s.indexOf('\n  '+n+'(');assert(i>0,n);const m=/\n  [A-Za-z_$][\w$]*\(/g;m.lastIndex=i+3;const j=m.exec(s).index;return s.slice(i+3,j);};
const cfg=k=>{const m=new RegExp('const '+k+'=[^\\n]*').exec(s);assert(m,k);return m[0];};

// 1 side missions: timer always runs
assert(/SIDE_PAUSE_TIMER=false;/.test(s),'side pause off');
// 2 field items from C1-2
has('const FIELD_ITEM_FROM=1;');
// 3 hero basic damage table + hooks
has("const HERO_BASIC_DMG={momo:1,");
has("basicDmg*(basic&&typeof heroBasicMul==='function'?heroBasicMul(this.character,this.level||1):1),",'castSkill basic mul');
has("skillPower:BALANCE.skillPower.thunder*(typeof heroBasicMul==='function'?heroBasicMul('taro',this.level||1):1),",'taro path mul');
has("amount*=(typeof heroBasicMul==='function'?heroBasicMul('yuzu'):1);",'yuzu mul');
has("inf*(typeof heroBasicMul==='function'?heroBasicMul('mint',this.level||1):1);",'glacier mul');
{ const c=vm.createContext({});vm.runInContext(cfg('HERO_BASIC_DMG')+'\n'+/function heroBasicMul\([^\n]*/.exec(s)[0],c);
  assert.equal(vm.runInContext('heroBasicMul("momo")',c),1);assert(vm.runInContext('heroBasicMul("cocoa")',c)<1);assert.equal(vm.runInContext('heroBasicMul("nobody")',c),1); }

// 4 Greed cards
const CF=cfg('GREED_ON')+'\n'+cfg('OATH_ON');
const K=vm.runInNewContext(CF+'\nclass K{'+['greedOk','greedN','greedSum','greedSlot','greedTake','oathOk','oathCheck','oathTake','rpMul'].map(method).join('\n')+'};K',{Math,RP_FX:{},Save:{data:{unlockedStage:10}}});
const norm=()=>[{kind:'Basic Attack'},{kind:'Basic Attack'},{kind:'Basic Attack'}];
{ const R=Math.random;Math.random=()=>0;try{
  const k=Object.assign(new K(),{stageIndex:2,rpIds:()=>[],showBanner(){}});
  let r=k.greedSlot(norm());assert.equal(r[2].kind,'Greed','greed card replaces last slot');
  k.stageIndex=1;assert.equal(k.greedSlot(norm())[2].kind,'Basic Attack','not before C1-3');
  k.stageIndex=2;k.recipeMode=true;assert.equal(k.greedSlot(norm())[2].kind,'Basic Attack','story only');k.recipeMode=false;
  assert.equal(k.greedSlot([{kind:'Build Path',special:true},{},{}])[2].kind,undefined,'never on special drafts');
  const juicy={id:'juicy',hp:.15,sugar:.25},feast={id:'feast',eliteRate:.3,eliteDrop:2};
  k.greedTake(juicy);k.greedTake(feast);k.greedTake(feast);
  assert.equal(k._greed.n,3);assert.equal(k.greedOk(),false,'max 3 per stage');
  assert(Math.abs(k.greedSum('hp')-.15)<1e-9);assert(Math.abs(k.greedSum('sugar')-.25)<1e-9);
  assert(Math.abs(k.rpMul('eliteRate')-1.6)<1e-9,'elite rate +30% each');assert.equal(k.rpMul('eliteDrop'),4,'elite drop x2 each');
}finally{Math.random=R;} }
// 5 Cursed Oath
{ const k=Object.assign(new K(),{stageIndex:11,state:'play',level:3,showBanner(){},drawBars(){},screenFlash(){},openLevelUp(){this.opened=true;},player:{dmgMul:1,maxhp:100,hp:100,cdMul:1,pickup:100}});
  assert.equal(k.oathCheck('lv'),false,'needs Lv 15');
  assert.equal(k.oathCheck('mini'),true,'after miniboss');assert(k.opened);assert.equal(k._forcedOpts.length,3,'2 oaths + refuse');assert.equal(k._forcedOpts[2].key,'oath_skip');
  assert.equal(k.oathCheck('mini'),false,'once per stage');
  k.oathTake({id:'glass',dmg:.4,hp:-.25});assert(Math.abs(k.player.dmgMul-1.4)<1e-9);assert.equal(k.player.maxhp,75);assert.equal(k._oath,'glass');
}
{ const K2=vm.runInNewContext(CF+'\nclass K{'+['oathOk'].map(method).join('\n')+'};K',{Math,Save:{data:{unlockedStage:9}}});assert.equal(new K2().oathOk(),false,'locked before Chapter 2 is cleared'); }
has("pactHealMul(){ return (this._dream&&this.recipeHas('pantry')?.5:1)*(this._oath==='restless'?0:1)*",'restless: no healing');
has("if(this._oath==='greedy')e.spd=(e.spd||50)*1.15;",'greedy: faster foes');
has("this._greed=null; this._greedSeen=false; this._oath=null; this._oathDone=false; this._oathWant=false;",'reset per run');
has("(r=>this.greedSlot?.(r)||r)(this.rollUpgrades(",'greed slot in level-up');
has("n=(T?T.gear:[end?1:0,end?2:1,end?3:2][ch])+(this.greedSum?.('gear')||0),",'Hungry Boss +gear');
console.log('owner-batch-83161: ok');
