'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const skills = read('src/27-game-hero-skills.js');
const missions = read('src/24-game-missions.js');

// Bug #1: Support skill expanded target range & fallback visible VFX
assert.ok(skills.includes('const maxR=Math.max(kit.r*2.2,560)'), 'supportRelease expands target search to at least 560px');
assert.ok(skills.includes('if(!tg.length){'), 'supportRelease fires fallback visible VFX when all enemies died mid-cast');

// Bug #2: Frozen Pantry side mission keeps position & Open button works on _stack
assert.ok(missions.includes('this._sideStartPos?{x:this._sideStartPos.x,y:this._sideStartPos.y}'), 'fpSetup preserves touched side-object position');
assert.ok(missions.includes("this._sideStartPos={x:o.x,y:o.y};"), 'chapterSideObjectStart passes _sideStartPos');
assert.ok(missions.includes("fpActive(){") && missions.includes("this._stack?.sig&&this._stack.sig.type==='frozenPantry'"), 'fpActive resolves both main _sig and side _stack');
assert.ok(missions.includes("if(a.stack){ const o0=this.waveObjective,s0=this._sig;"), 'fpBtnHit binds _sig/waveObjective when opening side mission Frozen Pantry');

console.log('bugfix-support-fp-8379.test.cjs OK');
