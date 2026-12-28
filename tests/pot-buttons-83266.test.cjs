// v8.3.266: the pot popup has two code-drawn buttons that show the real result and play a press effect
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),R=f=>fs.readFileSync(f,'utf8');
const mis=R('src/24-game-missions.js'),feel=R('src/29-game-feel.js'),cfg=R('src/00-config.js').match(/const GP_SEC=[^\n]+/)[0];
const a=mis.indexOf('\n  gpCourse('),src=mis.slice(a,mis.indexOf('\n  gpOut(',a));
for(const [roll,tw,win] of [[.1,'salty',36],[.9,'spicy',38]]){ let P=null; const K=vm.runInNewContext(cfg+';(class{'+src+'})',{Math:Object.assign(Object.create(Math),{random:()=>roll,round:Math.round})}),k=new K(),o={},S={flavor:20,cook:{need:25,get:12},objs:[]}; let ran=null;
  Object.assign(k,{waveObjective:o,msnChoice:q=>{P=q;return true;},gpOut:()=>ran='out',gpRound:(x,y,t)=>ran=t}); assert.equal(k.gpCourse(o,S),true); assert.equal(P.cards.length,2); assert(P.rnd);
  assert.deepEqual([...P.cards].map(c=>c.pot),['stop','cook']); assert.equal(P.cards[0].chips[0][0],'Keep 20'); assert.deepEqual([...P.cards[1].chips].map(c=>c[0]),['Win '+win,'Fail 14']); assert(P.cards[1].txt.includes('Win '+win),'fallback card says the same');
  P.onPick(1); assert.equal(ran,tw,'the shown twist is the one played'); P.onPick(0); assert.equal(ran,'out'); }
const m=mis.slice(mis.indexOf('\n  msnChoice('),mis.indexOf('\n  chapterSideObjectStart('));
assert(m.includes('if(done||busy||!p||')&&m.includes('busy=true;'),'one press only'); assert(m.includes('()=>C.pick(i)'),'pick after the press'); assert(m.includes('if(c.pot){ const b=this.potBtn?.('));
assert(feel.includes("ic.once?.('destroy'"),'endless flame tween stops with the popup'); assert(feel.includes('if(!ti)return null;'),'no canvas = old cards');
assert(R('scripts/qa-bots.cjs').includes('C.n>2||C.rnd'),'bots try both');
console.log('Pot buttons: two choices, real results, rolled twist, press once passed');
