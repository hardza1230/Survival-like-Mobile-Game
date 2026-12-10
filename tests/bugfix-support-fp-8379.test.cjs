'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const skills = read('src/27-game-hero-skills.js');
const missions = read('src/24-game-missions.js');

// Bug #1: Support skill expanded target range & fallback visible VFX
assert.ok(!skills.includes('  supportRelease('), 'v8.3.90 owner: Support buffs instead of releasing a Unique (no targets needed)');

// Bug #2: Frozen Pantry side mission keeps position & Open button works on _stack
assert.ok(missions.includes('this._sideStartPos?{x:this._sideStartPos.x,y:this._sideStartPos.y}'), 'fpSetup preserves touched side-object position');
assert.ok(missions.includes("this._sideStartPos={x:o.x,y:o.y};"), 'chapterSideObjectStart passes _sideStartPos');
assert.ok(missions.includes("fpActive(){") && missions.includes("K?.o&&!K.o.done&&K.S?.type==='frozenPantry'"), 'fpActive resolves both main _sig and side _stack');
assert.ok(missions.includes("if(a.stack)this.stackRun(()=>this.fpOpen(a.o,a.S));else this.fpOpen(a.o,a.S);"), 'fpBtnHit binds _sig/waveObjective (stackRun) when opening side mission Frozen Pantry');

console.log('bugfix-support-fp-8379.test.cjs OK');
