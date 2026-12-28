'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const cfg = read('src/00-config.js');
const audio = read('src/05-assets-audio-loading.js');
const stages = read('src/10-stages-bosses-story.js');
const menu = read('src/22-game-menu-heroes-expedition-forge.js');
const waves = read('src/23-game-run-waves.js');
const missions = read('src/24-game-missions.js');
const skills = read('src/27-game-hero-skills.js');

// 1. Support Cut-in moved to slim non-blocking top ribbon
assert.ok(skills.includes('const bh=Math.min(H*.115,W*.25,110),by=H*.25'), 'Support Cut-in v8.3.260 owner: slanted strip above the hero, at most 11.5% of the screen');

// 2. C2 stages = 6 waves, C3 stages = 7 waves
assert.ok(cfg.includes('C1_WAVE_SEC=[48,60,0,60,60,60,60]'), 'C1_WAVE_SEC supports 7 waves');
assert.ok((stages.match(/waves:6,/g) || []).length === 5, 'All 5 Chapter 2 stages have 6 waves');
assert.ok((stages.match(/waves:7,/g) || []).length === 5, 'All 5 Chapter 3 stages have 7 waves');

// 3. Equipment cy0 includes _hdrShift() so Weave & Rank tab is never covered
assert.ok(menu.includes('cy0=Math.max(86,112*w/941)+(this._hdrShift?.()||0)'), 'buildGear offsets cy0 by _hdrShift()');

// 4. Clear the Fog: Miniboss persistence + wider lantern + Delirium monster VFX & tiered Jackpot rewards
assert.ok(missions.includes("if((this.mode==='miniWarning'||this.mode==='mini')&&(this._cleanAir?.v2||this._cleanAir?.v3)"), 'Clean Air keeps ticking during Miniboss');
assert.ok(audio.includes('const CA_LANTERN=[270,200]'), 'Clean Air lantern radius widened');
assert.ok(waves.includes('e._fogDelirium=true') && waves.includes('DELIRIUM CLEAR'), 'Delirium monster empowerment & jackpot rewards wired');
assert.ok(missions.includes('if(e&&e._fogDelirium)'), 'Delirium kills grant bonus EXP, Sugar, and Tier climb');

console.log('owner-polish-8380.test.cjs OK');
