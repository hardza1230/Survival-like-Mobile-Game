'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const cfg = read('src/00-config.js');
const save = read('src/09-save-stats-cloud-gm.js');
const hud = read('src/20-game-core-hud.js');
const menu = read('src/22-game-menu-heroes-expedition-forge.js');
const waves = read('src/23-game-run-waves.js');
const bosses = read('src/29-game-bosses-vfx-update.js');

// 1. buildTalents respects Main Hero Lock
assert.ok(
  /const mainLocked=typeof heroMainLocked==='function'&&heroMainLocked\(\);/.test(bosses) &&
  /canSwitch=!mainLocked&&own\.length>1/.test(bosses),
  'buildTalents must gate hero switching arrows with !mainLocked'
);

// 2. Support Hero earns 25% EXP share
assert.ok(
  /SUPPORT_EXP_SHARE=\.25/.test(cfg),
  'SUPPORT_EXP_SHARE must be defined as 0.25 in 00-config.js'
);
assert.ok(
  /const sp=Save\.supportHero\?\.\(this\.character\);[\s\S]*?SUPPORT_EXP_SHARE/.test(menu),
  'gainCharExp must share EXP with the equipped Support Hero'
);

// 3. _supBusy reset on create() and applyMetaUpgrades()
assert.ok(
  /this\._supBusy=false;this\._cleanAirPath=null;/.test(hud),
  'create() must reset _supBusy and _cleanAirPath across scene.restart()'
);
assert.ok(
  /this\._supBusy=false;\s*const sp=Save\.supportHero/.test(menu),
  'applyMetaUpgrades() must reset _supBusy at run start'
);

// 4. Support Hero selected build recorded in heroWins for 3-Build Award
assert.ok(
  /const suq=Save\.supportUq\?\.\(g\._supId\);\s*if\(suq&&suq\.id\)sr\.builds\[suq\.id\]=1;/.test(save),
  'Stage win must record Support Hero selected build in Save.data.heroWins'
);

// 5. Roster talent badge dot only on Main Hero when locked
assert.ok(
  /heroTalentSpendable==='function'&&\(!\(typeof heroMainLocked==='function'&&heroMainLocked\(\)\)\|\|chosen\)&&heroTalentSpendable\(key\)/.test(menu),
  'Roster talent badge dot must not appear on non-Main heroes when Main Hero is locked'
);

// 6. cleanAirPreview recreates _cleanAirPath if destroyed
assert.ok(
  /cleanAirPreview\(c,o\)\{\s*let g=this\._cleanAirPath;\s*if\(!g\|\|!g\.scene\|\|g\.active===false\)g=this\._cleanAirPath=/.test(waves),
  'cleanAirPreview must recreate _cleanAirPath if destroyed after restart'
);

// 7. Dead shop tab branch removed from buildBazaar()
const bazStart = menu.indexOf('buildBazaar(){');
const bazEnd = menu.indexOf('buildThreadShop', bazStart);
const bazBody = menu.slice(bazStart, bazEnd);
assert.ok(
  !/if\s*\(\s*tab\s*===\s*'shop'\s*\)/.test(bazBody),
  'Dead tab===shop branch must be removed from buildBazaar()'
);

console.log('audit-fixes-8376.test.cjs OK');
