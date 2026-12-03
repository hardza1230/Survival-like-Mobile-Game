'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'game.js'), 'utf8');

// 1. Main Hero is locked after initial pick / tutorial; other heroes stay available as Support.
assert(src.includes('function heroMainLocked()'), 'heroMainLocked helper must exist');
assert(src.includes('d.heroPicked=1; d.mainHeroLocked=1;'), 'heroPickIntro must set mainHeroLocked on confirm');
assert(src.includes("if(mainLocked){Sfx.error?.();this.menuToast?.('Main Hero is locked"), 'buildChars must block main hero switching when locked');
assert(src.includes("if(typeof heroMainLocked==='function'&&heroMainLocked()){ Sfx.error?.(); this.menuToast?.('Main Hero is locked"), 'stageHeroBar must block main hero switching when locked');

// 2. Per-hero distinct base attack range + scaling via Passive card, Gear affix, Weave Rank, Hero Level, and Support.
const rangeBlockStart = src.indexOf('const HERO_BASE_RANGE=');
const rangeBlockEnd = src.indexOf('function heroMainLocked()', rangeBlockStart);
assert(rangeBlockStart > 0 && rangeBlockEnd > rangeBlockStart, 'HERO_BASE_RANGE & heroAttackRange block must exist');
const rangeCtx = {};
vm.runInNewContext(src.slice(rangeBlockStart, rangeBlockEnd) + '\nthis.OUT={HERO_BASE_RANGE,heroAttackRange};', rangeCtx);
const { HERO_BASE_RANGE, heroAttackRange } = rangeCtx.OUT;

// Verify distinct starting ranges across heroes (not all identical / not 900px+)
const baseVals = ['cocoa', 'mint', 'yuzu', 'taro', 'momo', 'sesame'].map((id) => HERO_BASE_RANGE[id]);
assert.strictEqual(new Set(baseVals).size, 6, 'All 6 heroes must have distinct base attack ranges');
assert(HERO_BASE_RANGE.cocoa < HERO_BASE_RANGE.mint, 'Melee Cocoa must have shorter range than Mint');
assert(HERO_BASE_RANGE.momo <= 360 && HERO_BASE_RANGE.sesame <= 380, 'Ranged heroes must start at balanced mid-range, not 900px');

// Scaling: passive card (atkRangeMul) + gear affix (gearRange) increase attack range meaningfully
const rBase = heroAttackRange('momo', { atkRangeMul: 1, gearRange: 0 });
const rCard = heroAttackRange('momo', { atkRangeMul: 1.24, gearRange: 0 });
const rGear = heroAttackRange('momo', { atkRangeMul: 1.24, gearRange: 0.20 });
assert(rCard > rBase, 'Passive card must increase heroAttackRange');
assert(rGear > rCard, 'Gear affix must further increase heroAttackRange');

assert(src.includes("longreach:{ name:'Long Reach'"), 'PASSIVES.longreach card must exist');
assert(src.includes("id:'atkrange'") && src.includes("label:'Attack Range'"), 'AFFIX_POOL atkrange gear affix must exist');
assert(src.includes('p.atkRangeMul=1; p.gearRange=0;'), 'applyMeta must initialize atkRangeMul and gearRange');
assert(src.includes('Math.min(.24,rk*.03)'), 'applyMeta must scale range with Weave Rank and Hero Level');

// 3. Mochi Patrol removed from C1-3 feature unlocks (only Mochi Garden / dig:5 remains after Ch1).
const featOpenLine = src.split('\n').find((l) => l.includes('const FEATURE_OPEN='));
const featNameLine = src.split('\n').find((l) => l.includes('const FEATURE_NAME='));
assert(featOpenLine && !featOpenLine.includes('patrol:'), 'FEATURE_OPEN must not unlock patrol at C1-3');
assert(featOpenLine.includes('dig:5'), 'Mochi Garden (dig) stays unlocked after Chapter 1 (stage 5)');
assert(featNameLine && !featNameLine.includes('patrol:'), 'FEATURE_NAME must not include Mochi Patrol');

// 4. Bazaar chest opening bug fixed: _chestOpen & _gachaBusy always reset cleanly on openGachaReveal, openChest, buildBazaar, and Back key.
assert(src.includes('this._gachaBusy=true;this._chestOpen=true;'), 'openGachaReveal must set _chestOpen=true to prevent background rebuilds destroying status');
assert(src.includes("if(!status.active||this.state!=='menu'){ this._gachaBusy=false; this._chestOpen=false; return; }"), 'openGachaReveal early return must reset _gachaBusy and _chestOpen');
assert(src.includes("buildBazaar(){ this.chestSfxLoad?.(); if(!this._chestOpen)this._gachaBusy=false;"), 'buildBazaar must ensure _gachaBusy is cleared when no chest is open');
assert(src.includes("if(this._chestOpen){ this._chestOpen=false;"), 'handleBackKey must safely close _chestOpen instead of stranding it');

// 5. Bazaar Shop tab removed cleanly.
assert(!src.includes("['shop','Shop']"), 'Shop tab must be removed from Bazaar bTabs');
assert(src.includes("bTabs=[['chests','Chests'],['trade','Trade'],noIap?['wardrobe','Wardrobe']:['thread','🍭 Shop']]"), 'Bazaar tabs must be Chests, Trade, Wardrobe (no Shop)');

console.log('Owner feedback v8.3.69: main hero lock, distinct scalable hero attack range, C1-3 Patrol removed, Bazaar chest multi-open fix, and Bazaar Shop removed passed');
