// v8.3.155 owner: card piles work like gacha — every card has its own rate in one pile.
// Combat: 4 special cards 10% each + normal cards by tier (common 1.5 / rare 1.25 / epic 1.2 / legend .8 / mythic .3 = 100%), theme x2, C1 Epic+ x0.5.
// Side events: equal weight, home stage x2, both slots drawn. Atlas: per-card ranks x1.5/x2/x3 for 1/2/3 stars; % shown only in Atlas.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
function method(n){const at=src.indexOf('  '+n+'('),tail=src.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,n);return src.slice(at,at+1+next.index);}
function fn(n){const at=src.indexOf('function '+n+'(');assert(at>=0,n);let end=src.indexOf('\nfunction ',at+1);const e2=src.indexOf('\nconst ',at+1);if(e2>0&&e2<end)end=e2;return src.slice(at,end);}
function cst(name){const at=src.indexOf('const '+name+'=');assert(at>=0,name);let i=src.indexOf('=',at)+1,dep=0;for(;i<src.length;i++){const c=src[i];if('[{('.includes(c))dep++;else if(']})'.includes(c))dep--;else if((c===';'||c==='\n')&&dep===0)break;}return 'var '+src.slice(at+6,i)+';';}
assert(src.includes('const CARD_RATE={common:1.5,rare:1.25,epic:1.2,legend:.8,mythic:.3},SITU_SPECIAL_RATE=10,SIDE_RATE=1,SIDE_HOME_MUL=2,CARD_RANK_MUL=[1,1.5,2,3];'));
const ctx={Math,Save:{data:{matlas:{pts:10,nodes:{},focus:[],situ:{horde:1}}}},storyCleared:()=>10,MISSION_CUT:[],WAVE_OBJECTIVES:{}};
vm.createContext(ctx);
vm.runInContext(['CARD_RATE','SITU_SPECIAL','SIT_POOL','SIT_STAGE_THEME','SIT_RARITY_META','C1_SIT_EMOJI','C1_SIDE_EVENTS','C2_SIDE_MISSIONS'].map(cst).join('\n')+'\nvar SIDE_DEAL_N=3,SIT_STORY_REPEAT=true,sideDealN=i=>(i|0)===0?2:3,MA_COST=[1,2,3],SITU_RANK_COST=[1,2,3],SITU_SPECIAL_RATE=10,SIDE_RATE=1,SIDE_HOME_MUL=2,CARD_RANK_MUL=[1,1.5,2,3],MA_CAP0=15,MA_CAP_CH3=15,MA_CAP_DELVE=2,MA_CAP_MAX=90,SIT_STAGE_THEME_MUL=2,SIT_C1_HIGH_MUL=.5,SIT_FIRST_ID="ambush",HORDE_FROM=2;\n'+
  ['maData','maUnlocked','maCap','maSpent','maFree','maReset','maCardRank','maCardCost','maCardSet','cardRankMul','situRate','sideKey','cardPct','maCardKeys','maCardInfo'].map(fn).join('\n'),ctx);
// base pile sums to 60 so 4 specials x 10 = 40% of 100
const base=ctx.SIT_POOL.reduce((a,s)=>a+ctx.CARD_RATE[s.rarity||'common'],0);   // full pile incl. stage-only Root Lure
assert(Math.abs(base-60)<1e-9,'base pile = 60: '+base);
// migration of v8.3.154 special ranks + shared star budget
assert.equal(ctx.maCardRank('sp:horde'),1);assert(!ctx.Save.data.matlas.situ);assert.equal(ctx.maSpent(),1);
assert(Math.abs(ctx.situRate('horde')-.15)<1e-9);
assert(ctx.maCardSet('sit:starfall',3));assert.equal(ctx.maSpent(),7);assert.equal(ctx.cardRankMul('sit:starfall'),3);
assert(ctx.maCardSet('side:cleanAir',1));assert.equal(ctx.maFree(),2);assert(!ctx.maCardSet('side:hunt',2),'not enough stars');
ctx.maReset();assert.equal(ctx.maSpent(),0);assert.equal(ctx.situRate('horde'),.1);
// Atlas rows: specials + every situation + unique side events, all with info and a % / weight line
const keys=ctx.maCardKeys();assert.equal(keys.filter(k=>k.startsWith('sp:')).length,4);assert.equal(keys.filter(k=>k.startsWith('sit:')).length,ctx.SIT_POOL.length);
assert.equal(new Set(keys).size,keys.length);for(const k of keys){const i=ctx.maCardInfo(k);assert(i&&i.name&&i.rate(0)&&i.rate(3),k);assert(!/[฀-๿]/.test(i.name+i.hint+i.kind+i.rate(1)),k);}
assert.equal(ctx.maCardInfo('sp:horde').rate(0),'10% per wave');assert.equal(ctx.maCardInfo('sit:ambush').rate(2),'3% per wave');assert.equal(ctx.maCardInfo('sit:vault_guard').rate(0),'0.3% per wave');
const atlas=method('buildMissionAtlas');assert(atlas.includes("maCardKeys():[]).concat(maTypes())")&&atlas.includes('maCardSet(t,want)'));
// combat roll in one pile
const G=vm.runInContext('(class{'+['sitAvail','rollCombatSituation'].map(method).join('\n')+'})',Object.assign(ctx,{STAGES:Array.from({length:15},()=>({miniAt:2})),Events:{luckyMul:()=>1}}));
const g=new G();const roll=(si,n,sp=true)=>{g.stageIndex=si;const out=[];for(let i=0;i<n;i++)out.push(g.rollCombatSituation({},1,sp));return out;};
{const N=40000,r=roll(14,N);const sp=r.filter(x=>x.special).length/N;const th=ctx.SIT_STAGE_THEME[14],avail=ctx.SIT_POOL.filter(s=>!s.only||s.only.includes(14));
  const tot=avail.reduce((a,s)=>a+ctx.CARD_RATE[s.rarity||'common']*(th.includes(s.pattern)?2:1),0);assert(Math.abs(sp-40/(40+tot))<.015,sp+' vs '+40/(40+tot));}
{const r=roll(1,3000);assert(r.every(x=>!x.special),'no specials before C1-3');}
{g.stageIndex=0;assert.equal(g.rollCombatSituation({},0,true).id,'ambush');}
assert.equal(g.rollCombatSituation({},2,true),null,'no card on mini wave');
{ctx.Save.data.matlas.card={'sp:horde':3};const N=40000,r=roll(14,N);const h=r.filter(x=>x.special&&x.special.id==='horde').length/N,f=r.filter(x=>x.special&&x.special.id==='frenzy').length/N;assert(Math.abs(h/f-3)<.35,'rank 3 = x3: '+h/f);ctx.Save.data.matlas.card={};}
// deal uses the shared pile
assert(method('c1PreviewDeal').includes('this.rollCombatSituation(d,w,true):null,sp=got?.special;'));
assert(!src.includes('situSpecialRoll('),'old separate special roll removed');
// side events: rank multiplies draw weight
const S=vm.runInContext('(class{'+['c1SideDeck','c1SideDeckC1','sideRollDeck'].map(method).join('\n')+'})',ctx);const s=new S();
{ctx.Save.data.matlas.card={'side:hungerHerald':3};let hh=0;const N=30000;for(let i=0;i<N;i++)hh+=s.c1SideDeck(3).filter(e=>e.mission==='hungerHerald').length;
  // with repeats: per slot weight herald 3 / (home 2 + herald 3 + 1 + 1) = 3/7
  assert(Math.abs(hh/N/3-3/7)<.02,hh/N/3+' vs '+3/7);ctx.Save.data.matlas.card={};}
console.log('card-gacha-83155 ok');
