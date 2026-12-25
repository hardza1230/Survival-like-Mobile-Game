// v8.3.218 owner: reroll = choose old or new; no repeated mod in one item; shield-only mods not rolled; every +5 raises the weakest mod; ATK rises every upgrade; merge reveal
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {fixture,source}=require('./forge-fixture.cjs'),{ctx,base}=fixture({simple:true}),run=c=>vm.runInContext(c,ctx),J=x=>JSON.stringify(x);
const mk=(slot,grade,lv=0,affixes=[])=>({uid:'u',baseId:'test',slot,grade,itemLevel:60,enhanceLv:lv,affixes});
for(const slot of ['weapon','gloves','armor','boots','amulet','ring'])for(let i=0;i<150;i++){base.slot=slot;const it=mk(slot,'divine');ctx.gearFillLines(it);const ids=ctx.forgeLines(it).map(a=>a.id);assert.equal(ids.length,6);assert.equal(new Set(ids).size,6,slot+' repeated mod');
  for(const id of ids)assert(![43,61,62,71,95].includes(ctx.affixDef(id).number),id+' needs a shield');
  const before=J(it),r=ctx.gearModReroll(it,2,true);assert(r&&!ids.includes(r.id),'new mod differs from every row');assert.equal(J(it),before,'peek keeps the item');
  const dr=ctx.rollAffixes('mythic',60,base).map(a=>a.id);assert.equal(new Set(dr).size,dr.length,'drops never repeat');}
base.slot='weapon';
const m=mk('weapon','epic',4,[{id:'f_might',t:3,v:12,line:0},{id:'f_precision',t:4,v:1,line:1},{id:'f_deadly_sweet',t:9,v:17,line:2}]);
assert.equal(ctx.gearMilestones(m,3,4).length,0);let ms=ctx.gearMilestones(m,4,5);assert.equal(ms.length,1);assert.equal(ctx.forgeLines(m)[ms[0].line].t,[3,4,9][ms[0].line]-1);assert.equal(ms[0].line,1,'weakest = lowest share of its own tiers');
assert.equal(ctx.gearMilestones(m,0,15).length,3,'one per +5 passed');assert.equal(ctx.gearMilestones(mk('weapon','rare',4,[{id:'f_might',t:0,v:16,line:0}]),4,5).length,0,'already best');
// ATK never sticks
const src=fs.readFileSync('game.js','utf8');ctx.ensureImplicit=()=>null;
const A=src.indexOf('function gearBaseStats('),B=src.indexOf('function armorDamageMultiplier(',A);run(src.slice(A,B).replace(/^function weaponLocalPct/m,'function weaponLocalPct')+(src.slice(A,B).includes('function weaponLocalPct')?'':'\nfunction weaponLocalPct(){return 0;}'));
for(const slot of ['weapon','ring'])for(const g of ['common','rare','epic','legend'])for(const L of [1,15,40]){base.slot=slot;let p=null;for(let lv=0;lv<=10;lv++){const q=ctx.gearBaseStats(Object.assign(mk(slot,g,lv),{itemLevel:L}));if(p){assert(q.attackMin>p.attackMin&&q.attackMax>p.attackMax,slot+g+L+' +'+lv);}else assert(Number.isInteger(q.attackMin),'+0 unchanged');p=q;}}
const P={gearAttackMin:1.04,gearAttackMax:2.5};for(const r of [0,.5,.99999]){const v=ctx.gearAttackRoll(P,()=>r);assert(v>=1.04&&v<=2.5);}
// choose old / new
base.slot='weapon';const it=mk('weapon','epic');it.uid='r';ctx.gearFillLines(it);const a=src.indexOf('  /* v8.3.218 สุ่มแล้วเก็บไว้'),b=src.indexOf('  // v8.3.33 ',a),c0=src.indexOf('  modRerollOpen(){');
Object.assign(ctx,{storyCleared:()=>15,MOD_REROLL_COST:{cream:10,sugar:300},MOD_REROLL_OPEN:10});const S=run('({data:{},'+src.slice(c0,src.indexOf('\n',src.indexOf('  modRerollCan(){'))+1)+src.slice(a,b)+'})');
Object.assign(S,{data:{sugar:900,currency:{transmute:30,glaze:1}},save(){},gearItem:u=>u==='r'?it:null,currency(k){return this.data.currency[k]||0;},spendCurrency(k,n){this.data.currency[k]-=n;return true;},spend(n){this.data.sugar-=n;return true;}});
const old=J(it.affixes);let r=S.modReroll('r',1);assert(r);assert.equal(J(it.affixes),old,'old mod stays until chosen');assert.equal(S.modReroll('r',1),null,'choose first');assert.equal(S.modRerollGlaze('r',1),null);assert.equal(S.data.sugar,600);
assert(S.modRollPick(false));assert.equal(J(it.affixes),old);r=S.modRerollGlaze('r',1);assert(r);assert.equal(S.data.currency.glaze,0);S.modRollPick(true);assert.equal(ctx.forgeLines(it)[1].id,r.id);assert.equal(S.modRollPending(),null);
S.data.modRr={uid:'gone',line:0,mod:r};assert.equal(S.modRollPending(),null);assert.equal(S.data.modRr,null,'sold or merged item clears the choice');
for(const k of ['mod_keep_old','mod_take_new','merge_show_ok'])assert(src.includes("'"+k+"'"),k);assert(!src.includes("this.showBanner('🔗 Merged! '"),'one merge result, no overlapping banners');
console.log('gear polish ok');
