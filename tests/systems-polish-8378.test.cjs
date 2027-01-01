'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const cfg = read('src/00-config.js');
const heroes = read('src/07-heroes-cards-talents.js');
const obj = read('src/11-wave-objectives.js');
const hub = read('src/21-game-menu-hub.js');
const menu = read('src/22-game-menu-heroes-expedition-forge.js');
const missions = read('src/24-game-missions.js');
const story = read('src/25-game-story-clear.js');

// #10 Support Hero EXP shown on victory summary
assert.ok(menu.includes('this._supExpGain={id:sp,'), 'gainCharExp records _supExpGain');
assert.ok(story.includes('this._supExpGain&&this._supExpGain.gain>0'), 'buildSummaryExpBar renders Support EXP gain');

// #9 Seal the Seed Rift tuned
assert.ok(obj.includes('seedRift:75,'), 'Seal the Seed Rift duration tuned to 75s');
assert.ok(missions.includes('o.target=6;'), 'Seal the Seed Rift target tuned to 6');
assert.ok(missions.includes('S.spawn=1.4;') && missions.includes('Math.cos(a)*420'), 'Seal the Seed Rift carriers spawn faster and closer');

// #7 Sesame custom PATH_TALENTS
assert.ok(heroes.includes("prism:{\n    root:{emoji:'🌈',name:'Prism Resonance'"), 'Sesame prism custom PATH_TALENTS defined');
assert.ok(heroes.includes("lens:{\n    root:{emoji:'🔍',name:'Focal Mastery'"), 'Sesame lens custom PATH_TALENTS defined');
assert.ok(heroes.includes("sentinel:{\n    root:{emoji:'👁️',name:'Watchful Eye'"), 'Sesame sentinel custom PATH_TALENTS defined');

// #6 Endgame Delve Floor Milestones
assert.ok(cfg.includes('DELVE_MILESTONES='), 'DELVE_MILESTONES defined in config');
assert.ok(hub.includes("delve_milestone_'"), 'Claimable Delve Milestones wired in buildAtlasTree');

// #5 Wardrobe Thread earning guidance
assert.ok(menu.includes('Earn 🧶 from Awards, Garden & Root Hollow'), 'Wardrobe clarifies Thread sources for skins');

// #4 Mochi Garden Bloom Level & Lucky Harvest
assert.ok(cfg.includes('GARDEN_MAX_LV=5') && cfg.includes('GARDEN_LUCKY_P=.20'), 'Garden Bloom & Lucky Harvest constants defined');
// v8.3.294 the farm replaced Bloom: its cost is refunded, and guests can still give Thread
const town=fs.readFileSync(path.join(__dirname,'../src/29-game-town.js'),'utf8');
assert.ok(town.includes('GARDEN_LV_COST.slice(1,') && town.includes("['thread',5]"), 'Bloom refunded, Garden still gives Thread');

console.log('systems-polish-8378.test.cjs OK');
