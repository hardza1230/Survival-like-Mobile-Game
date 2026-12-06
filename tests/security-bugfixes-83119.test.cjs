'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const s = fs.readFileSync(path.join(ROOT, 'game.js'), 'utf8');

function method(name) {
  const at = s.indexOf('  ' + name + '(');
  assert(at >= 0, name);
  const tail = s.slice(at + 1);
  const next = /\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);
  assert(next, name);
  return s.slice(at, at + 1 + next.index);
}

// 1. _threadMul exploit closed in menu & reset on showMenu/startStage/delveNodeRewards
assert(s.includes("if(n>0&&this._threadMul>1&&(!g||(g.recipeMode&&g.state!=='menu')))"), 'addThreads blocks _threadMul inflation in menu');
assert(method('showMenu').includes('Save._threadMul=1') && method('delveNodeRewards').includes('Save._threadMul=1'), '_threadMul reset on menu and Delve finish');
{
  const ctx = { window: { __g: { recipeMode: false, state: 'menu' } } };
  const SaveMock = vm.runInNewContext(
    `({ data:{threads:10}, _threadMul:1.35, threads(){return this.data.threads;}, save(){}, ${s.match(/addThreads\(n\)\{[^\n]+\}/)[0]} })`,
    ctx
  );
  SaveMock.addThreads(100);
  assert.equal(SaveMock.data.threads, 110, 'menu award/salvage never multiplied by leaked _threadMul');
  ctx.window.__g = { recipeMode: true, state: 'play' };
  SaveMock.addThreads(100);
  assert.equal(SaveMock.data.threads, 245, 'active Delve Glass Cannon still grants +35% Thread');
}

// 2. Dango %HP item skips ATK/crit multipliers & dpsNote overkill cap
assert(s.includes('this._rawPctHit=true;') && s.includes('const _rawAmt=this._rawPctHit?amount:null;'), 'Dango flagged as raw %HP hit');
{
  const K = vm.runInNewContext(`const SUPPORT_DPS_TAU=8; class K{ ${method('dpsNote')} ${method('mainDps')} }; K`, { Math });
  const k = new K();
  k.elapsed = 1;
  k._rawPctHit = true;
  k.dpsNote(99999);
  assert.equal(k.mainDps(), 0, 'Dango raw %HP burst does not feed Support DPS');
  k._rawPctHit = false;
  k._dpsCap = 25;
  k.dpsNote(50000);
  assert(Math.abs(k.mainDps() - 25 / 8) < 1e-9, 'Overkill crit capped to enemy remaining HP in dpsNote');
}

// 3. Temporary Support/Wheel crit & dmg buffs survive clampPlayerStats without permanent stat loss
{
  const clampSrc = s.match(/function clampPlayerStats\(p\)\{[^\n]+\}/)[0];
  const fn = vm.runInNewContext(
    `const STAT_CAPS={dmgMul:Infinity,critChance:1,cdMulMin:0,dmgTakenMin:0,speedMul:Infinity},BALANCE={moveSpeed:200}; ${clampSrc}; clampPlayerStats`,
    { Math, Infinity }
  );
  const p = { dmgMul: 1, critChance: 0.9, cdMul: 1, dmgTakenMul: 1, baseSpeed: 200, _tmpCrit: 0, _tmpDmg: 0 };
  // Apply +0.15 temporary Support crit buff -> 1.05
  p.critChance += 0.15;
  p._tmpCrit += 0.15;
  // Player picks +0.10 permanent crit card mid-buff -> base should cap at 1.0, not eat the 0.15 buff
  p.critChance += 0.10;
  fn(p);
  // Buff expires
  p.critChance -= 0.15;
  p._tmpCrit -= 0.15;
  assert(Math.abs(p.critChance - 1.0) < 1e-9, 'Capped crit preserved at 1.0 after temporary buff expires');
}

// 4. Grandma's Table replaces retired Recipe Ink with Crystal Glaze
assert(method('gpMenu').includes("ink:{em:'💎',name:'Crystal Glaze',cost:12,cur:'glaze',n:1}"), 'Grandma Table offers Crystal Glaze instead of dead Recipe Ink');

// 5. stageDiff reset on showMenu & botwRecord guards t<=0
assert(method('showMenu').includes('if(window.__pendingRun==null)this.stageDiff=1;'), 'showMenu resets stageDiff');
assert(s.includes('botwRecord(t){ if(!(t>0))return {ck:0,tier:0};'), 'botwRecord rejects non-positive times');

// 6. Yuzu _yzForceCrit does not trigger on Support / raw %HP hits
assert(s.includes("if(this._supHitAmt==null&&_rawAmt==null&&this.character==='yuzu'&&this._yzForceCrit===e&&!crit)"), 'Yuzu forced crit ignores Support and raw %HP hits');

// 7. gpPopup registers shutdown & sigClear cleanup
assert(method('gpPopup').includes("this.events?.once?.('shutdown',cleanup)"), 'gpPopup cleans up listener and physics pause on shutdown');

console.log('security-bugfixes-83119.test.cjs OK');
