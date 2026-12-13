// v8.3.71 Phase 2: 15 Common + 5 Weird Combat Situations + Rarity Weight System + Weird Mechanics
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

const consts = src.slice(src.indexOf('const C1_COMBAT_PATTERNS='), src.indexOf('// v7.9.50 Card types unlock'));
const ctx = { CARD_RATE: { common: 1.5, rare: 1.25, epic: 1.2, legend: .8, mythic: .3 },
  Math,
  TAU: Math.PI * 2,
  WORLD: 2400,
  Phaser: { Utils: { Array: { Shuffle: a => a } }, Math: { Clamp: (v, a, b) => Math.max(a, Math.min(b, v)) } },
  STAGES: Array.from({ length: 15 }, () => ({ waves: 5, miniAt: 2 })),
  Sfx: { clear: () => {}, orderCue: () => {} },
  storyXpNext: () => 100
};
vm.createContext(ctx);
vm.runInContext(
  consts.replace(/^const /gm, 'var ') +
  '\nfunction inMapPt(x,y,m=80){const L=WORLD/2-m;return[Math.max(-L,Math.min(L,x)),Math.max(-L,Math.min(L,y))];}' +
  '\nclass G{\n' +
  ['sitAvail', 'rollCombatSituation', 'chapterCombatFormation', 'initSituationMechanics', 'tickSituationMechanics', 'clearSituationMechanics', 'endChapterSituation'].map(method).join('\n') +
  '\n}\nthis.G=G;',
  ctx
);

const { SIT_POOL, SIT_RARITY_WEIGHT, SIT_RARITY_META, C1_SIT_EMOJI } = ctx;

// 1) Verify pool counts: 15 Common + 5 Weird
// v8.3.83: one deck, 5 item tiers (old Weird -> Rare)
const commons = SIT_POOL.filter(s => s.rarity === 'common');
const weirds = SIT_POOL.filter(s => ['hot_potato','syrup_floor','giant_tiny','red_light','pinata_parade'].includes(s.id));
assert.equal(commons.length, 24, '24 Common combat situations');
assert(weirds.length === 5 && weirds.every(s => s.rarity === 'rare'), 'old Weird situations are Rare now');
assert.deepEqual({ ...SIT_RARITY_WEIGHT }, { common: 60, rare: 25, epic: 10, legend: 4, mythic: 1 }, 'Rarity weights match design');

// 2) Every situation has unique id, English name/hint, valid goal, emoji, and non-empty formation
const g = new ctx.G();
const ids = new Set();
for (const sit of SIT_POOL) {
  assert(!ids.has(sit.id), 'unique id: ' + sit.id);
  ids.add(sit.id);
  assert(sit.hint.length > 15 && !/[\u0E00-\u0E7F]/.test(sit.name + sit.hint), 'English name & hint: ' + sit.name);
  assert(['pack', 'leader', 'dodge', 'collect', 'lure'].includes(sit.goal), 'valid goal: ' + sit.goal);
  assert(C1_SIT_EMOJI[sit.pattern], 'emoji defined for ' + sit.pattern);
  if (sit.goal === 'lure') continue;
  const pts = g.chapterCombatFormation(sit.pattern, sit.pattern === 'Giant & Tiny' ? 7 : 6, 260);
  assert(pts.length >= 4, 'formation produces points for ' + sit.pattern);
}

// 3) C1-1 Wave 0 always keeps signature Tunnel Ambush; later stages roll from SIT_POOL with rarity weights & non-repeat
g.stageIndex = 0;
assert.equal(g.rollCombatSituation({}, 0).id, 'ambush', 'C1-1 Wave 0 keeps signature intro');
g.stageIndex = 5;
const seenRarities = new Set();
const dRoll = { sitSeen: [] };
for (let k = 0; k < 80; k++) {
  const r = g.rollCombatSituation(dRoll, 1);
  if (r && r.rarity) seenRarities.add(r.rarity);
}
assert(seenRarities.has('common') && seenRarities.has('rare'), 'Rarity weight roll picks both common and rare situations');
assert(dRoll.sitSeen.length <= 6 && dRoll.sitSeen.length > 0, 'Recent situation history tracked for non-repeat');

// 4) Weird mechanics behavioral tests: Hot Potato pass & boom, Red Light freeze, Syrup Floor slow, Weird reward bonus
g.player = { x: 0, y: 0, dmgMul: 1 };
g.dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
g.camWorld = o => o;
const mockObj = () => ({ x: 0, y: 0, setPosition(x, y) { this.x = x; this.y = y; return this; }, setOrigin() { return this; }, setDepth() { return this; }, setDisplaySize() { return this; }, setAlpha() { return this; }, setStrokeStyle() { return this; }, destroy() { this._dead = true; } });
g.add = { text: mockObj, circle: mockObj, ellipse: mockObj, image: mockObj, sprite: mockObj };
const floats = [];
const damaged = [];
g.floatText = (x, y, m) => floats.push(m);
g.vfxHitRing = () => {};
g.screenShake = () => {};
g.damage = (e, dmg) => damaged.push({ e, dmg });
g.enemies = { children: { iterate: fn => { for (const [f] of hpSit.marks) fn(f); } } };

// 4a) Hot Potato
const foe1 = { active: true, x: 30, y: 0, _c1SpawnId: 1 };
const hpSit = { def: SIT_POOL.find(s => s.id === 'hot_potato'), state: 'active', marks: new Map([[foe1, 1]]), left: 15, meta: SIT_RARITY_META.rare };
g.initSituationMechanics({}, hpSit);
assert.equal(hpSit.mech.holder, 'player', 'Hot Potato starts on player');
g.tickSituationMechanics({}, hpSit, 0.1);
assert.equal(hpSit.mech.holder, foe1, 'Hot Potato passes to nearby marked foe');
g.tickSituationMechanics({}, hpSit, 4.1);
assert(damaged.length === 1 && damaged[0].dmg > 40, 'Hot Potato detonates for big AoE damage on foe');
assert.equal(hpSit.mech.holder, 'player', 'Hot Potato re-arms on player after boom');
g.clearSituationMechanics({}, hpSit);
assert.equal(hpSit.mech, null, 'Hot Potato cleaned up cleanly');

// 4b) Red Light, Green Light
const rlFoe = { active: true, x: 200, y: 0, spd: 100, setTint() {}, clearTint() {} };
const rlSit = { def: SIT_POOL.find(s => s.id === 'red_light'), state: 'active', marks: new Map([[rlFoe, 1]]), left: 15 };
g.initSituationMechanics({}, rlSit);
g.tickSituationMechanics({}, rlSit, 3.1);
assert.equal(rlSit.mech.phase, 'red', 'Red Light switches to red after 3s');
assert.equal(rlFoe.spd, 0, 'Red Light freezes marked foes');
assert.equal(rlFoe._c1Dr, -0.35, 'Red Light makes frozen foes take +35% damage');
g.clearSituationMechanics({}, rlSit);
assert.equal(rlFoe.spd, 100, 'Red Light restores foe speed on cleanup');

// 4c) Weird completion awards boosted EXP + bonus Sugar
const orbs = [];
let bonusSugar = 0;
g.dropOrb = (x, y, xp) => orbs.push(xp);
g.spawnSugarCoins = su => { bonusSugar += su; };
g.level = 1;
const dEnd = { sit: hpSit };
hpSit.state = 'active';
g.endChapterSituation(dEnd, true);
const totalXp = orbs.reduce((a, b) => a + b, 0);
assert(totalXp >= 60, 'Weird situation grants +25% EXP boost (got ' + totalXp + ')');
assert(bonusSugar >= 12, 'Weird situation grants bonus Sugar (got ' + bonusSugar + ')');

console.log('Phase 2 (v8.3.71): 15 Common + 5 Weird Situations, Rarity Weight Director, and Weird mechanics passed');
