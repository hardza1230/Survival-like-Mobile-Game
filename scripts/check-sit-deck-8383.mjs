// v8.3.83 owner (3 Dec): every Combat Situation sits in one deck and can roll in any Story stage, with item tiers Common→Rare→Epic→Legend→Mythic.
import fs from 'node:fs'; import assert from 'node:assert'; import vm from 'node:vm';
const src=fs.readFileSync(new URL('../game.js',import.meta.url),'utf8');
const m=n=>{const a=src.indexOf('\n  '+n+'(');assert(a>0,n);let i=src.indexOf('{',a),d=0;for(;i<src.length;i++){if(src[i]==='{')d++;else if(src[i]==='}'&&--d===0)break;}return src.slice(a+3,i+1);};
const consts=src.slice(src.indexOf('const C1_COMBAT_PATTERNS='),src.indexOf('// v7.9.50 Card types unlock'));
const ctx={Math,CARD_RATE:{common:1.5,rare:1.25,epic:1.2,legend:.8,mythic:.3},STAGES:Array.from({length:15},()=>({waves:5,miniAt:2}))}; vm.createContext(ctx);
vm.runInContext(consts.replace(/^const /gm,'var ')+'\nclass G{'+m('sitAvail')+'\n'+m('rollCombatSituation')+'}\nthis.G=G;',ctx);
const {SIT_POOL,SIT_RARITY_WEIGHT:W,SIT_STAGE_THEME,SIT_RARITY_META}=ctx;
assert.deepEqual({...W},{common:60,rare:25,epic:10,legend:4,mythic:1});
assert.deepEqual(Object.keys(SIT_RARITY_META),['common','rare','epic','legend','mythic']);
assert(SIT_POOL.every(s=>W[s.rarity]&&s.minStage==null),'every card has an item tier and no stage minimum');
assert(!/C1_SITUATIONS/.test(src),'stage pile removed');
const g=new ctx.G(),N=40000,roll=si=>{g.stageIndex=si;const c={},t={};for(let k=0;k<N;k++){const r=g.rollCombatSituation({sitSeen:[]},1);c[r.id]=(c[r.id]||0)+1;t[r.rarity]=(t[r.rarity]||0)+1;}return {c,t};};
for(const si of [0,4,5,9,14]){ const {c,t}=roll(si);
  for(const s of SIT_POOL){ const can=!s.only||s.only.includes(si); assert(can?c[s.id]>0:!c[s.id],`${s.id} in stage ${si}`); }
  // v8.3.155 per-card rate: tier share = Σ card rate × theme ×2 × C1 Epic+ ×0.5
  const hi=si<5?.5:1,R=ctx.CARD_RATE,wt=s=>R[s.rarity]*(['epic','legend','mythic'].includes(s.rarity)?hi:1)*(SIT_STAGE_THEME[si].includes(s.pattern)?2:1),av=SIT_POOL.filter(s=>!s.only||s.only.includes(si)),tot=av.reduce((a,s)=>a+wt(s),0);
  for(const r of Object.keys(W)){ const exp=av.filter(s=>s.rarity===r).reduce((a,s)=>a+wt(s),0)/tot; assert(Math.abs((t[r]||0)/N-exp)<.012,`${r} share stage ${si}: ${((t[r]||0)/N).toFixed(3)} vs ${exp.toFixed(3)}`); }
  // stage theme ×2 inside its tier
  const th=SIT_POOL.find(s=>s.rarity==='common'&&SIT_STAGE_THEME[si].includes(s.pattern)),pl=SIT_POOL.find(s=>s.rarity==='common'&&!SIT_STAGE_THEME[si].includes(s.pattern));
  if(th&&pl){ const q=c[th.id]/c[pl.id]; assert(q>1.6&&q<2.5,`theme x2 stage ${si}: ${q.toFixed(2)}`); } }
g.stageIndex=0; assert.equal(g.rollCombatSituation({},0).id,'ambush','C1-1 wave 1 teaches Ambush'); assert.equal(g.rollCombatSituation({},2),null,'no situation on miniboss wave');
console.log('sit-deck-8383 OK');
