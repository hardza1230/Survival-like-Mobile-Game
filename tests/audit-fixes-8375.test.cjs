// v8.3.75 Audit Fixes Pack:
// 1. Support Hero counts toward DailyQ win_<hero> & Save.data.heroWins
// 2. Delve (recipeMode) enabled in endgameDropActive() & endgameDepth()
// 3. Pre-stage c1PreviewDeal pre-rolls waveSits so cards match actual wave situations 100%
// 4. cs105_rarity_frames drawn on Weird/Rare/Mythic pre-stage mission cards
// 5. _menuScrollbar & _shellG reset in create() and guarded against destroyed Graphics
// 6. Lobby ENDGAME card reads real delveBestDepth()
// 7. Generic Talent Capstones (capA/capB/capC) are active instead of 'Coming soon'
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const src = fs.readFileSync('game.js', 'utf8');

function method(name) {
  const a = src.indexOf('\n  ' + name + '(');
  assert(a > 0, 'method ' + name + ' found');
  let i = src.indexOf('{', a), d = 0;
  for (; i < src.length; i++) {
    if (src[i] === '{') d++;
    else if (src[i] === '}' && --d === 0) break;
  }
  return src.slice(a + 3, i + 1);
}

// 1) Support Hero counts toward win_<hero> & heroWins
assert(src.includes("if(g&&g._supId&&g._supId!==g.character)DailyQ.tick('win_'+g._supId);"), 'Support hero ticks DailyQ win_<hero>');
assert(src.includes("if(g._supId&&g._supId!==g.character){ const sr=hw[g._supId]||(hw[g._supId]={wins:0,builds:{}}); sr.wins=(sr.wins||0)+1;"), 'Support hero increments Save.data.heroWins');

// 2) Delve (recipeMode) enabled in endgameDropActive & endgameDepth
const ctx2 = { storyComplete: () => true, DELVE_AREA_DEEP: 8 };
vm.createContext(ctx2);
vm.runInContext('class G{\n' + ['endgameDropActive', 'endgameDepth'].map(method).join('\n') + '\n}\nthis.G=G;', ctx2);
const g2 = new ctx2.G();
g2.recipeMode = true;
g2._amapNode = { d: 10 };
assert.equal(g2.endgameDropActive(), true, 'Delve (recipeMode) activates endgame drops');
assert.equal(g2.endgameDepth(), 20, 'Delve depth feeds into endgameDepth()');
for (const [d, n] of [[12, 24], [15, 27], [20, 32], [60, 32]]) { g2._amapNode = { d }; assert.equal(g2.endgameDepth(), n, 'Gear Lv keeps rising to depth 20'); }

// 3 & 4) Pre-stage mission cards sync with waveSits & draw cs105_rarity_frames
assert(src.includes('if(d)d.waveSits={};') && src.includes('const def=(d.waveSits&&d.waveSits[w])||this.rollCombatSituation(d,w);'), 'c1PreviewDeal pre-rolls waveSits consumed by startChapterSituationWave');
assert(src.includes("parts.push(this.add.image(0,0,'cs105_rarity_frames',rfIdx).setDisplaySize(cw*160/132,chh*208/188))"), 'Pre-stage mission cards draw cs105_rarity_frames (v8.3.83: Epic/Legend/Mythic)');

// 5) _menuScrollbar & _shellG reset and active-guarded
assert(src.includes('this._menuScrollbar=null; this._shellG=null;'), 'create() resets _menuScrollbar and _shellG');
assert(src.includes('if(!this._menuScrollbar||this._menuScrollbar.active===false)'), 'drawMenuScrollIndicator guards destroyed Graphics');
assert(src.includes('if(!this._shellG||this._shellG.active===false)'), 'drawShellBubble guards destroyed Graphics');

// 6) Lobby ENDGAME card reads real delveBestDepth()
assert(src.includes("typeof delveBestDepth==='function'?delveBestDepth():0"), 'Lobby ENDGAME uses real delveBestDepth()');

// 7) Generic Talent Capstones have real effects (no soon:true)
const ptIdx = src.indexOf('function _ptGeneric(pt)');
const ptEnd = src.indexOf('function talentBranch(pt)');
const ptBlock = src.slice(ptIdx, ptEnd);
assert(!ptBlock.includes('soon:true'), '_ptGeneric has no Coming soon placeholders');
assert(ptBlock.includes('Power Capstone') && ptBlock.includes('Tempo Capstone') && ptBlock.includes('Fortress Capstone'), 'All 3 generic capstones have real effects');

console.log('Audit fixes (v8.3.75): Support DailyQ/Awards, Delve endgame drops, Preview/Wave sync + cs105_rarity_frames, stale Graphics guards, real Delve Floor, and generic Capstones passed');
