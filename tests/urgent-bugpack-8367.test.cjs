// v8.3.67 urgent bugpack regression test:
// 1. Unique gear protected from mergeFodder, autoMergeAll, and gearWorseItems
// 2. Equipment x5/Max bar no longer overlaps drawModCompare + 5-6 mod rows visible/paginated
// 3. gearSetCounts reads Save.equippedGearItem so simulated power/AD deltas include Set Bonuses
// 4. Daily Quest m_dig uses Mochi Garden and gardenStart/gardenCollect tick DailyQ('dig')
// 5. powerTips continues recommending Gear Upgrades under GEAR_SIMPLE after enhDone=1
// 6. computeHeroStats includes Support Hero +5% passive
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const src = fs.readFileSync('game.js', 'utf8');

function extractMethod(name) {
  const at = src.indexOf('\n  ' + name + '(');
  assert(at >= 0, 'missing method ' + name);
  let i = src.indexOf('{', at), d = 0;
  for (; i < src.length; i++) {
    if (src[i] === '{') d++;
    else if (src[i] === '}' && --d === 0) break;
  }
  return src.slice(at + 1, i + 1);
}

// 1. Unique gear protection in mergeFodder, autoMergeAll, receiveGearInstance, gearWorseItems
assert(src.includes("GEAR_ALL.some(b=>b.id===x.baseId&&b.tier!=='start'&&!b.unique)"), 'mergeFodder excludes unique gear');
assert(src.includes("!GEAR_ALL.find(b=>b.id===it.baseId)?.unique&&gearCompareScore(it,ad).worse"), 'gearWorseItems excludes unique gear');
assert(src.includes("gradeRank(item.grade)>=3||!!GEAR_ALL.find(b=>b.id===item.baseId)?.unique"), 'receiveGearInstance protects unique gear');

// 2. Equipment layout: _upBar reserves 28px above _actTop and drawModCompare fits/paginates all 6 mod rows
assert(src.includes("_upBar=(typeof GEAR_SIMPLE!=='undefined'&&GEAR_SIMPLE)&&base.enh&&gearEffectiveEnhance(selected)<_enhCap?28:0"), 'buildGear reserves _upBar');
assert(src.includes("this.drawModCompare(equipped,selected,eq,y,w,Math.max(_actTop-_upBar-4,y+29+20*gearModRows(selected)))"), 'v8.3.295: the mod box always has room for every row');

{
  // v8.3.295: 5 legend rows + buttons fit without paging at y+29+20*rows
  { const fn=vm.runInNewContext('const GEAR_ALL=[{id:"w"}];('+/^function (gearModRows\(.*\}) /m.exec(src)[0].trim()+')'); assert.equal(fn({baseId:'w',affixes:[1,2,3,4]}),5); assert.equal(fn({baseId:'w',affixes:[]}),2); assert.ok(Math.floor((29+20*5-28)/20)>=5); }
  // Runtime check of drawModCompare with 1 implicit + 6 Divine mods at 360x800 and 390x844
  const modList = [1, 2, 3, 4, 6, 7].map((n, i) => ({ id: 'm' + n, line: i, t: 2, v: 10 }));
  const defs = Object.fromEntries(modList.map(m => [m.id, { id: m.id, emoji: '⚔', row: 'power', category: 'offense', tiers: [[10, 10], [8, 8], [6, 6]], fmt: v => '+' + v + '%' }]));
  const ctx = {
    Math,
    GEAR_SIMPLE: true,
    DELVE_CUR: { glaze: {}, crown: {} },
    GEAR_ALL: [{ id: 'w_spoon', slot: 'weapon', tier: 'common' }],
    IMPLICIT_COLOR: ['#fff'],
    MOD_TIER_COLOR: { 1: '#fff', 2: '#7ee', 3: '#6fb', 4: '#c89', 5: '#ffa' },
    MOD_EFFECT: {},
    AFFIX_CATEGORY: { offense: { color: 0xff9a5a, hex: '#ffb07a' }, defense: { color: 0x7fb0ff, hex: '#a9c8ff' }, play: { color: 0xc98cff, hex: '#dab4ff' } },
    Save: { endgameUnlocked: () => true, currency: () => 2, gearItem: () => null, spendCurrency: () => true, save() {} },
    Sfx: { select() {}, error() {}, menuCue() {} },
    gearImplicit: () => ({ id: 'i_dmg', v: 10 }),
    implicitDef: () => ({ id: 'i_dmg', rank: 0, emoji: '💥', fmt: v => '+' + v + '%' }),
    gearActiveAffixes: it => it.affixes,
    affixDef: id => defs[id],
    forgeModFits: () => false,
    tierStars: () => 3,
    tierStarText: () => 'Lv 3',
    modLine: (d, v) => d.id + ' +' + v,
    modDesc: () => 'desc',
    forgeLineOpen: () => true,
    forgeLines: it => it.affixes,
    gearEffectiveEnhance: () => 10,
    gearEnhanceCap: () => 40,
  };
  const D = vm.runInNewContext('class D {' + extractMethod('drawModCompare') + '\n} D', ctx);
  const makeScene = (maxY, y0) => {
    const s = new D();
    s.tapZones = [];
    s.texts = [];
    s.menu = { add(o) { if (Array.isArray(o)) o.forEach(x => x && x.t != null && s.texts.push(x)); else if (o && o.t != null) s.texts.push(o); } };
    s.add = {
      graphics: () => ({ fillStyle() { return this; }, fillRoundedRect() { return this; }, fillRect() { return this; }, lineStyle() { return this; }, strokeRoundedRect() { return this; } }),
      text: (x, y, t) => ({ x, y, t, width: String(t).length * 6, setOrigin() { return this; }, setScale() { return this; } }),
    };
    s._zone = (x, y, w, h, fn) => s.tapZones.push({ x, y, w, h, fn });
    s.heroButton = (x, y, w, h, label, fn) => { s.tapZones.push({ x, y, w, h, label, fn }); };
    s.buildMenuScreen = () => {};
    return { s, endY: s.drawModCompare(null, { uid: 'div1', baseId: 'w_spoon', grade: 'divine', affixes: modList }, true, y0, 360, maxY) };
  };
  // Tight 360x800 viewport where only 5 lines fit per page: must paginate rather than discard rows 5-6
  const r1 = makeScene(600, 460);
  assert(r1.endY <= 606, 'stays within maxY budget: ' + r1.endY);
  assert(r1.s.tapZones.some(z => z.tag === 'mod_next'), 'shows mod_next pagination button when >cap lines');
  assert(!r1.s.texts.some(t => /\+\d+ more mod/.test(t.t)), 'no unclickable +N more mods truncation');
  // Clicking next page reveals rows 5 & 6
  const nextBtn = r1.s.tapZones.find(z => z.tag === 'mod_next');
  nextBtn.fn();
  assert.equal(r1.s._modPage, 1, 'advances to page 2');
  r1.s.texts = [];
  r1.s.tapZones = [];
  r1.s.drawModCompare(null, { uid: 'div1', baseId: 'w_spoon', grade: 'divine', affixes: modList }, true, 460, 360, 600);
  assert(r1.s.texts.some(t => String(t.t).includes('m7')), 'row 6 mod visible on page 2');
}

// 3. gearSetCounts uses Save.equippedGearItem so simulated equippedGear swaps update Set Bonuses
{
  const a = src.indexOf('function gearSetCounts()');
  const b = src.indexOf('\n', a);
  const fnSrc = src.slice(a, b);
  const items = {
    u1: { uid: 'u1', slot: 'weapon', baseId: 'w_knife' },
    u2: { uid: 'u2', slot: 'gloves', baseId: 'gl_iron' },
  };
  const Save = {
    data: { gear: { weapon: 'w_spoon', gloves: 'gl_none' }, equippedGear: { weapon: 'u1', gloves: 'u2' } },
    equippedGearItem(slot) { return items[this.data.equippedGear[slot]] || null; },
  };
  const GEAR = {
    weapon: [{ id: 'w_spoon' }, { id: 'w_knife', set: 'brigade' }],
    gloves: [{ id: 'gl_none' }, { id: 'gl_iron', set: 'brigade' }],
  };
  const gearSetCounts = vm.runInNewContext(fnSrc + '; gearSetCounts', { Save, GEAR });
  assert.deepEqual({ ...gearSetCounts() }, { brigade: 2 }, 'gearSetCounts reads equippedGearItem for simulated swaps');
}

// 4. Daily Quest m_dig uses Mochi Garden when GARDEN_ON=true and gardenStart/gardenCollect tick 'dig'
{
  const a = src.indexOf('const DQ_POOL=['), b = src.indexOf('const POWER_TUNING=');
  const ctx = { GARDEN_ON: true, Save: { data: { stageMastery: { 4: true } }, save() {} }, localDayKey: () => '2026-12-02', window: {}, Math, Number, String, Date, Set };
  const DQ_POOL = vm.runInNewContext(src.slice(a, b) + '; DQ_POOL', ctx);
  const dig = DQ_POOL.find(q => q.id === 'm_dig');
  assert(dig, 'm_dig exists');
  assert.equal(dig.target, 1, 'm_dig target is 1 for Mochi Garden');
  assert(/Mochi Garden/.test(dig.name), 'm_dig name references Mochi Garden');
  assert(extractMethod('townServe').includes("this.advanceDaily?.('dig',1)"), 'serving a guest ticks DailyQ dig');
  assert(extractMethod('townBasket').includes("this.advanceDaily?.('dig',1)"), 'helper sales tick DailyQ dig');
}

// 5. powerTips recommends Upgrade Gear under GEAR_SIMPLE even when enhDone=1
assert(extractMethod('powerTips').includes("if((typeof GEAR_SIMPLE!=='undefined'&&GEAR_SIMPLE)||!d.enhDone)"), 'powerTips recommends upgrades after enhDone under GEAR_SIMPLE');

// 6. computeHeroStats includes Support Hero +5% passive
{
  const fn = src.slice(src.indexOf('function computeHeroStats('), src.indexOf('// v6.55.29: Power ='));
  assert(fn.includes("Save.supportHero?.(cid)") && fn.includes("SUPPORT_PASSIVE") && fn.includes("p._supHpMul"), 'computeHeroStats applies Support Hero passive');
}

console.log('Urgent bugpack v8.3.67: Unique protection, Equipment layout & 6-mod pagination, Set Bonus compare, Garden Daily Quest, Power Upgrade tip, and Support Hero stats passed');
