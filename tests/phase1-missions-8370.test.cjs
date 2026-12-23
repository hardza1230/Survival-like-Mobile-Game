// v8.3.70 Phase 1: Mission Progress 5 upgrades + 7 Side Mission completions + Art Order 105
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

// 1) Art Order 105 exists and lists all 9 assets
const ao = fs.readFileSync('docs/art_orders/105_COMBAT_SITUATIONS_AND_SIDES.md', 'utf8');
for (const key of [
  'cs105_hot_potato.png', 'cs105_blessing_ring.png', 'cs105_secret_ing.png',
  'cs105_rift_tear.png', 'cs105_syrup_puddle.png', 'cs105_rarity_frames.png',
  'cs105_mirror_obj.png', 'cs105_lantern_obj.png', 'cs105_golem_ready.png'
]) {
  assert(ao.includes(key), 'Art Order 105 lists ' + key);
}

// 2) C2_SIDE_MISSIONS includes mirrorPath (home 12) & lastLight (home 14) + drain skill is slowing splash
assert(src.includes("{mission:'mirrorPath',home:12,key:'cs105_mirror_obj',icon:'🔮',color:0x9fe0ff}"), 'mirrorPath in C2_SIDE_MISSIONS');
assert(src.includes("{mission:'defendNectar',home:14,key:'objective_nectar_flower',icon:'🌸',color:0xff8fb0}")&&!src.includes("{mission:'lastLight',home:14"), 'v8.3.130 C3-5 side mission: Defend Nectar replaces Last Light');
assert(src.includes("skill:'slowing splash'"), 'G2 drain skill updated to slowing splash');
assert(!src.includes('Q.pull=1.4'), 'G2 drain pull removed');

// 3) Mission Progress 5 upgrades: behavioral tests
const ctx = {
  Math,
  TAU: Math.PI * 2,
  C1_SIT_SEC: 24,
  C1_SIT_XP: 0.4,
  Phaser: { Math: { Clamp: (v, a, b) => Math.max(a, Math.min(b, v)) } },
  Sfx: { clear: () => {}, orderCue: () => {} },
  RUBY_TIPS: {},
  storyXpNext: () => 100
};
vm.createContext(ctx);
vm.runInContext(
  'class S{\n' +
  ['renderWaveObjectiveHUD', 'objBonusTag', 'tickChapterSituation', 'endChapterSituation', 'c1SitArrowTarget', 'gpMenu', 'g2GolemDown'].map(method).join('\n') +
  '\n}\nthis.S=S;',
  ctx
);

const s = new ctx.S();
const floats = [];
const orbs = [];
const mockText = () => {
  const o = { text: '', visible: false, color: '', setText(t) { o.text = t; return o; }, setVisible(v) { o.visible = v; return o; }, setColor(c) { o.color = c; return o; } };
  return o;
};
const mockBar = () => {
  const o = { visible: false, width: 0, fill: 0, setVisible(v) { o.visible = v; return o; }, setFillStyle(c) { o.fill = c; return o; } };
  return o;
};
s.W = 390;
s.state = 'play';
s.elapsed = 100;
s.player = { x: 0, y: 0, maxhp: 100, hp: 50 };
s.waveObjTxt = mockText();
s.waveObjBg = mockBar();
s.waveObjBar = mockBar();
s.floatText = (x, y, msg) => floats.push(msg);
s.dropOrb = (x, y, xp) => orbs.push(xp);
s.level = 1;

// 3a) _v83Mission countdown + red/orange alert + 50% & Almost done milestones + clearer bonus tag
const obj = { type: 'hunt', emoji: '🎯', name: 'Hunt', color: 0xffd166, progress: 5, target: 10, bonus: { ok: true, kind: 'hits', lim: 5, n: 4 } };
s.waveObjective = obj;
s._v83Mission = { o: obj, until: 108 }; // 8s left -> orange alert
s.renderWaveObjectiveHUD();
assert(s.waveObjTxt.text.includes('· 8s'), 'HUD shows _v83Mission countdown');
assert(s.waveObjTxt.text.includes('· ⭐ 1 hit left!'), 'Clearer bonus tag at 1 hit left');
assert.equal(s.waveObjTxt.color, '#ffb347', 'Orange color in final 10s');
assert(floats.some(m => m.includes('Halfway')), '50% milestone micro-feedback');
obj.progress = 9;
s._v83Mission.until = 104; // 4s left -> red alert
s.renderWaveObjectiveHUD();
assert.equal(s.waveObjTxt.color, '#ff5f7a', 'Red color in final 5s');
assert(floats.some(m => m.includes('Almost done')), 'Almost done milestone micro-feedback');

// 3b) Combat Situation: progress bar + co-exist sitPill + c1SitArrowTarget + 25% partial EXP at >=60%
const f1 = { active: true, _c1SpawnId: 1, x: 200, y: 0 };
const f2 = { active: true, _c1SpawnId: 2, x: 400, y: 0 };
const d = { sit: { def: { name: 'Tunnel Ambush', goal: 'pack' }, wave: 0, state: 'active', total: 5, marks: new Map([[f1, 1], [f2, 2]]), left: 10 } };
s.waveIndex = 0;
s._c1Combat = d;
s._v83Mission = null;
assert.equal(s.c1SitArrowTarget(), f1, 'Arrow points to nearest active marked foe');
s.tickChapterSituation(d, 0.1);
assert.equal(s.waveObjBar.visible, true, 'Combat Situation shows progress bar');
assert(s.waveObjBar.width > 10, 'Progress bar reflects 3/5 cleared');
// Co-exist mini-pill when _v83Mission active
s._v83Mission = { o: obj, until: 120 };
d.sitPill = mockText();
s.tickChapterSituation(d, 0.1);
assert.equal(d.sitPill.visible, true, 'Co-exist sitPill shown when _v83Mission active');
assert(d.sitPill.text.includes('3/5'), 'sitPill shows cleared/total');
// Expire at 3/5 (60%) -> partial EXP awarded
s.endChapterSituation(d, false);
assert(orbs.length === 3, 'Partial EXP orbs dropped at >=60%');
assert(floats.some(m => m.includes('Almost! (3/5)')), 'Partial EXP float text shown');

// 4) Grandma's Pot half-mode cost scaling + no walk-away 520px close
s.stageIndex = 2;
const fullMenu = s.gpMenu({ full: true, half: false });
const halfMenu = s.gpMenu({ full: true, half: true });
const fullSugar = fullMenu.find(m => m.id === 'sugar_s');
const halfSugar = halfMenu.find(m => m.id === 'sugar_s');
assert(halfSugar.cost < fullSugar.cost, 'Half-mode scales down Grandma Pot dish costs');
assert(!src.includes('if(S.tt<=0||!any||!this.sigNear(S.x,S.y,520))'), 'Grandma Pot table does not auto-close on walk-away');

// 5) Grandma's Golem: Master Roast (3 distinct kinds) + full side-mission clear hooks
const lootCalls = [];
let doubleClear = null;
s.spawnSugarCoins = () => {};
s.spawnLoot = (x, y, t) => { lootCalls.push(t); return {}; };
s.lootHold = () => {};
s.doubleClearMark = k => { doubleClear = k; };
const golemEnt = { x: 10, y: 10, _g2Id: 7 };
s._g2 = { golem: { e: golemEnt, id: 7, kinds: ['acid', 'frost', 'oven'], pts: 5, lab: { destroy() {} }, hpG: { destroy() {} } } };
s.g2GolemDown(golemEnt);
assert.equal(lootCalls.length, 1, 'Master Roast awards Rare+ Gear box even at pts < 6');
assert.equal(s._runCurrency.recipeink, 1, 'Master Roast awards Recipe Ink');
assert.equal(doubleClear, 'side', 'Golem down triggers doubleClearMark(side)');
assert(src.includes('⚡ Auto-Fill Best'), 'Golem oven has Auto-Fill Best button');
assert(src.includes('G2_ASK=3'), 'Bake panel opens by itself at 3 parts (v8.3.189)');

// 6) Structural checks for Shake Trees, Hunger Herald, Frozen Pantry, Mirror Path, Clear the Fog, Escort
assert(src.includes('t.waitFoes=[]'), 'Shake Trees tracks hive/mimic foes before incrementing progress');
assert(src.includes('HH_EMPOWER_GOAL=12')&&src.includes('S.powKills>=HH_EMPOWER_GOAL'), 'Hunger Herald early-clear at 12 empowered kills');
assert(src.includes('👑 Speed burst!'), 'Frozen Pantry Captain paint grants speed burst');
assert(src.includes('const dm=Math.round(12+si*2.5)'), 'Mirror Path lit-beam burn buffed');
assert(src.includes('e._fogShade&&this.dist(e.x,e.y,w.x,w.y)<360'), 'Clear the Fog Wisp stuns fogShades');
assert(src.includes('const h=Math.max(1,Math.round(P.maxhp*.08))'), 'Escort purifyCore heals 8% + pushback');

console.log('Phase 1 (v8.3.70): Mission Progress 5 upgrades, 7 Side Mission completions, and Art Order 105 passed');
