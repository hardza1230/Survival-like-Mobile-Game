// v8.3.72 Phase 3: 5 Rare + 5 Very Rare (Mythic) Combat Situations + Collect Goal + Jackpot Rewards (Full 30-Situation Pool)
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
  Phaser: { Utils: { Array: { Shuffle: a => a } }, Math: { Clamp: (v, a, b) => Math.max(a, Math.min(b, v)) }, BlendModes: { ADD: 1 } },
  STAGES: Array.from({ length: 15 }, () => ({ waves: 5, miniAt: 2 })),
  Sfx: { clear: () => {}, orderCue: () => {} },
  storyXpNext: () => 100
};
vm.createContext(ctx);
vm.runInContext(
  consts.replace(/^const /gm, 'var ') +
  '\nfunction inMapPt(x,y,m=80){const L=WORLD/2-m;return[Math.max(-L,Math.min(L,x)),Math.max(-L,Math.min(L,y))];}' +
  '\nclass G{\n' +
  ['sitAvail', 'rollCombatSituation', 'chapterCombatFormation', 'initSituationMechanics', 'tickSituationMechanics', 'clearSituationMechanics', 'endChapterSituation', 'awardSituationJackpot', 'c1SitArrowTarget'].map(method).join('\n') +
  '\n}\nthis.G=G;',
  ctx
);

const { SIT_POOL, SIT_RARITY_META, C1_SIT_EMOJI } = ctx;

// 1) Full 30-situation pool: 15 Common + 5 Weird + 5 Rare + 5 Mythic
// v8.3.83: one deck of 45 cards (v8.3.200: Root Lure out) in 5 item tiers
assert.equal(SIT_POOL.length, 45, '45 Combat Situations in one deck');
assert.equal(SIT_POOL.filter(s => s.rarity === 'common').length, 24, '24 Common');
assert.equal(SIT_POOL.filter(s => s.rarity === 'rare').length, 11, '11 Rare');
assert.equal(SIT_POOL.filter(s => s.rarity === 'epic').length, 5, '5 Epic');
assert.equal(SIT_POOL.filter(s => s.rarity === 'legend').length, 3, '3 Legend');
assert.equal(SIT_POOL.filter(s => s.rarity === 'mythic').length, 2, '2 Mythic');

const g = new ctx.G();
for (const sit of SIT_POOL.filter(s => ['epic','legend','mythic'].includes(s.rarity))) {
  assert(C1_SIT_EMOJI[sit.pattern], 'emoji exists for ' + sit.pattern);
  const pts = g.chapterCombatFormation(sit.pattern, sit.pattern === 'Elite Triumvirate' ? 3 : 6, 260);
  assert(pts.length >= 3, 'formation works for ' + sit.pattern);
}

// 2) Rarity roll can produce all 4 tiers (common, weird, rare, mythic) on late stage
g.stageIndex = 10;
const seenR = new Set();
const dRoll = { sitSeen: [] };
for (let k = 0; k < 4000; k++) {
  const r = g.rollCombatSituation(dRoll, 1);
  if (r?.rarity) seenR.add(r.rarity);
}
for (const r of ['common', 'rare', 'epic', 'legend', 'mythic']) {
  assert(seenR.has(r), 'Rarity roll produces ' + r);
}

// 3) Behavioral tests: Starfall collect goal + arrow pointer + AoE blast + Mythic Jackpot Epic gear
g.player = { x: 0, y: 0, maxhp: 100, hp: 50, dmgMul: 1 };
g.dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
g.camWorld = o => o;
const mockObj = () => ({ x: 0, y: 0, visible: true, setVisible(v) { this.visible = v; return this; }, setPosition(x, y) { this.x = x; this.y = y; return this; }, setOrigin() { return this; }, setDepth() { return this; }, setDisplaySize() { return this; }, setAlpha() { return this; }, setStrokeStyle() { return this; }, setBlendMode() { return this; }, destroy() { this._dead = true; } });
g.add = { text: mockObj, circle: mockObj, ellipse: mockObj, image: mockObj, sprite: mockObj };
const floats = [];
const damaged = [];
const lootDropped = [];
const orbs = [];
let sugar = 0;
g.floatText = (x, y, m) => floats.push(m);
g.vfxHitRing = () => {};
g.screenFlash = () => {};
g.damage = (e, dmg) => damaged.push(dmg);
g.dropOrb = (x, y, xp) => orbs.push(xp);
g.spawnSugarCoins = n => { sugar += n; };
g.spawnLoot = (x, y, tier) => { const item = { lootTier: tier >= 3 ? 'epic' : 'rare' }; lootDropped.push({ tier, item }); return item; };
g.lootHold = () => {};
g.level = 1;

const starDef = SIT_POOL.find(s => s.id === 'starfall');
const starSit = { def: starDef, state: 'active', marks: new Map(), left: 18, meta: SIT_RARITY_META.legend };
g.initSituationMechanics({}, starSit);
assert.equal(starSit.mech.total, 5, 'Starfall spawns 5 star ingredients');
g._c1Combat = { sit: starSit };
assert.ok(g.c1SitArrowTarget(), 'c1SitArrowTarget points to nearest uncollected star ingredient');

// Collect all 5 items and verify AoE star blast
const dummyFoe = { active: true, x: starSit.mech.items[0].x, y: starSit.mech.items[0].y };
g.enemies = { children: { iterate: fn => fn(dummyFoe) } };
for (const it of starSit.mech.items) {
  g.player.x = it.x; g.player.y = it.y;
  g.tickSituationMechanics({}, starSit, 0.1);
}
assert.equal(starSit.mech.got, 5, 'All 5 Starfall items collected');
assert(damaged.length >= 1, 'Starfall pickup triggers AoE star blast');

// End Starfall -> Mythic Jackpot (Epic gear box + double EXP + bonus Sugar)
g.endChapterSituation({ sit: starSit }, true);
assert.equal(lootDropped.length, 1, 'Mythic Jackpot drops gear box');
assert.equal(lootDropped[0].tier, 3, 'Mythic Jackpot drops Epic tier (3)');
assert(sugar >= 65, 'Mythic Jackpot awards big bonus Sugar (got ' + sugar + ')');
assert(orbs.reduce((a, b) => a + b, 0) >= 120, 'Mythic Starfall awards massive EXP burst');

// 4) Rare Jackpot: Rift Tear awards Recipe Ink + Hunger Splinters
let splinters = 0;
g.hmSplinters = n => { splinters += n; };
g._runCurrency = {};
const riftSit = { def: SIT_POOL.find(s => s.id === 'rift_tear'), state: 'active', marks: new Map(), left: 10, meta: SIT_RARITY_META.epic };
g.awardSituationJackpot(riftSit, g.player);
assert.equal(g._runCurrency.recipeink, 1, 'Rift Tear awards Recipe Ink');
assert.equal(splinters, 5, 'Rift Tear awards Hunger Splinters');

console.log('Phase 3 (v8.3.72): 5 Rare + 5 Mythic Combat Situations (30 total), Collect Goal, and Jackpot Rewards passed');
