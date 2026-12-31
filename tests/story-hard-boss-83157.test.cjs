// v8.3.157 owner 14 Dec: Hard bosses/minibosses get 1 named mod (no Swift/Splitter) · C1-1 deals 2 side cards, later stages 3 · A38 star-tip voice
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
assert(s.includes("HARD_BOSS_AFX_SKIP=['swift','splitter']"));
assert(s.includes('this.miniIntro(b);this.storyCardBossHp?.(b);this.hardBossAffix?.(b);'),'miniboss hook');
assert(s.includes("st.boss);this.storyCardBossHp?.(b);this.hardBossAffix?.(b);"),'boss hook');
assert(s.includes('function sideDealN(i){ return (i|0)===0?SIDE_DEAL_N_FIRST:SIDE_DEAL_N; }')&&s.includes('SIDE_DEAL_N_FIRST=2'));
assert(s.includes('c1SideDeck(i){ if(i===0&&!((Save.data||{}).stageMastery||{})[0])return []; const n=sideDealN(i)'),'side deck uses sideDealN');
const m=/  hardBossAffix\(b\)\{[^\n]*\n/.exec(s);assert(m);
const ctx={ELITE_AFFIXES:['swift','armored','volatile','vampiric','splitter','frost','warden','toxic'].map(id=>({id})),HARD_BOSS_AFX_SKIP:['swift','splitter'],Math};vm.createContext(ctx);
vm.runInContext('class G{'+m[0]+'\n}; this.G=G;',ctx);const g=new ctx.G();let hard=true,applied=[];g.storyHard=()=>hard;g.eliteAffixApply=(b,ids,lite)=>{b._afx=ids;applied.push([ids,lite]);};
const seen=new Set();for(let i=0;i<400;i++){const b={active:true,isBoss:i%2===0,isMini:i%2===1};g.hardBossAffix(b);assert.equal(b._afx.length,1);assert(!['swift','splitter'].includes(b._afx[0]));seen.add(b._afx[0]);}
assert.equal(seen.size,6,'all 6 allowed mods appear');assert(applied.every(a=>!a[1]),'boss mods show their name tag');
hard=false;const nb={active:true,isBoss:true};assert.equal(g.hardBossAffix(nb),null);
const el={active:true,isElite:true};hard=true;assert.equal(g.hardBossAffix(el),null,'elites keep their own roll');
console.log('story-hard-boss-83157 ok');
