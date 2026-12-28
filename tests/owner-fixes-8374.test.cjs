// v8.3.74 Owner feedback pack:
// 1. All 6 Support heroes have 3 selectable builds in SUPPORT_UQ
// 2. Longer Support cut-in (950ms) + cast windup (1500ms) + charge glow + visible rain/beam/ring release
// 3. Sugar double-deposit prevention (_sugarDeposited) + legacy gardenMigrate crumbs cap
// 4. Lobby defaults to Endgame (STAGES.length) after clearing C3-5
// 5. Boss HP bar liquidTube recreates Graphics if stale/destroyed after scene.restart()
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

// 1) All 6 Support heroes have 3 selectable builds
const supSlice = src.slice(src.indexOf('const SUPPORT_UQ='), src.indexOf('SUPPORT_JUMP_MS='));
const ctx1 = {};
vm.createContext(ctx1);
vm.runInContext(supSlice.replace('const SUPPORT_UQ=', 'this.SUPPORT_UQ=').replace(/,\s*$/, ';'), ctx1);
for (const hero of ['momo', 'mint', 'cocoa', 'taro', 'yuzu', 'sesame']) {
  assert.equal(ctx1.SUPPORT_UQ[hero].length, 3, hero + ' has 3 selectable Support builds');
}

// 2) Longer cut-in & cast windup + visible release
assert(src.includes('SUPPORT_JUMP_MS=350,SUPPORT_CAST_MS=1500,SUPPORT_CUTIN_SLOW_MS=950;'), 'Support cut-in/cast timings lengthened');
assert(src.includes('this.vfxHitRing?.(p.x,p.y,col,true); this.popDmg?.(B.em+'), 'v8.3.90 Support buff shows ring + buff name');

// 3) Sugar double-deposit guard + gardenMigrate cap
assert(src.includes('Math.min(5000,Math.floor(e.crumbs))'), 'gardenMigrate caps legacy crumbs conversion');
assert(src.includes('if(!this._sugarDeposited){this._sugarDeposited=true;Save.addSugar(this.sugarStage||0);}'), 'quitStage/onStageClear/enterPortal guarded by _sugarDeposited');
assert(src.includes('if(!this._sugarDeposited){this._sugarDeposited=true;Save.addSugar(this._deathSugar);}'), 'die() guarded by _sugarDeposited');
assert(src.includes('if(!this._sugarDeposited&&(this.sugarStage||0)>0){this._sugarDeposited=true;Save.addSugar(this.sugarStage);}'), 'exitStage() guarded by _sugarDeposited');

// 4) Lobby defaults to Endgame after clearing C3-5 (only while ENDGAME_SLOT_ON · v8.3.243 off · v8.3.246 on again for the Dream Gate)
const ctx4 = {
  ENDGAME_SLOT_ON: true,
  STAGES: Array.from({ length: 15 }, (_, i) => ({ id: i })),
  isStageReady: () => true,
  Save: { data: { unlockedStage: 14, stageMastery: { 14: true } }, endgameUnlocked: () => true }
};
vm.createContext(ctx4);
vm.runInContext('class G{\n' + method('lobbyStage') + '\n}\nthis.G=G;', ctx4);
const g4 = new ctx4.G();
assert.equal(g4.lobbyStage(), 15, 'Lobby defaults to Endgame (STAGES.length) when C3-5 is cleared');
g4._lobbyStage = 14;
assert.equal(g4.lobbyStage(), 14, 'Player can still swipe back to C3-5');
ctx4.ENDGAME_SLOT_ON = false; g4._lobbyStage = null;
assert.equal(g4.lobbyStage(), 14, 'Slot off: Lobby stays on C3-5');
ctx4.ENDGAME_SLOT_ON = true;
ctx4.Save.endgameUnlocked = () => false;
g4._lobbyStage = null;
assert.equal(g4.lobbyStage(), 14, 'Before clearing C3-5, Lobby stays on C3-5');
assert(src.includes("if(isEndgame){ Sfx.select?.(); this.menuScreen='dream'; this.buildMenuScreen(); return; }"), 'Lobby ENDGAME button opens the Dream Gate (v8.3.246)');

// 5) Boss HP bar liquidTube recreates Graphics when stale/destroyed after scene.restart()
assert(src.includes('this.hudLiqG=null; this.hudBossLiqG=null;'), 'create() resets hudLiqG and hudBossLiqG');
assert(src.includes('if(!g||g.active===false){ if(!L)return null; g=this.add.graphics().setScrollFactor(1).setDepth(53); this.camUI?.(g); }'), 'liquidTube recreates Graphics if destroyed (!g.scene)');

console.log('Owner fixes (v8.3.74): 6-hero Support builds, longer cut-in/cast + visible skill, Sugar guard, Lobby Endgame, and Boss HP bar passed');
