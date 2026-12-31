'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const econ = read('src/08-economy-gear-shop.js');
const hub = read('src/21-game-menu-hub.js');
const menu = read('src/22-game-menu-heroes-expedition-forge.js');
const waves = read('src/23-game-run-waves.js');
const missions = read('src/24-game-missions.js');

// E1 + S1 + S3: Clean currency & HUB_GROUPS copy
assert.ok(econ.includes("desc:'Upgrade gear level & mods'"), 'Twist Cream description simplified');
assert.ok(econ.includes("'Open chests & Wardrobe'"), 'Bazaar description updated');

// E2 + C2: Bazaar 2-tab + Trade-in moved into Equipment
assert.ok(menu.includes("bTabs=[['chests','Chests'],noIap?['wardrobe','Wardrobe']:['thread','🍭 Shop']]"), 'Bazaar has 2 tabs');
assert.ok(menu.includes("tz.tag='gear_tradein'"), 'Gear Trade-in button present in Equipment');
assert.ok(menu.includes("this._screenBg('Gear Trade-in','screen_gear_power_789',(typeof GEAR_TRADE_IN_BAZAAR==='undefined'||GEAR_TRADE_IN_BAZAAR)?'bazaar':'gear')"), 'Trade-in returns to Bazaar (v8.3.165) or gear');
assert.ok(menu.includes("bTabs.splice(1,0,['tradein','Trade-in'])")&&menu.includes("if(typeof GEAR_TRADE_IN_BAZAAR!=='undefined'&&!GEAR_TRADE_IN_BAZAAR){this.heroButton(ix0"), 'v8.3.165 owner: Trade-in is a Bazaar tab, Equipment button hidden');

// E3: Direct Upgrade->gear + shared Equipment / Weave & Rank tabs
assert.ok(hub.includes("drawUpgradeTabs(active){"), 'drawUpgradeTabs helper defined');
assert.ok(hub.includes("const dest=(t==='gLoadout'"), 'Upgrade nav routes directly to gear');
assert.ok(menu.includes("this.drawUpgradeTabs?.('gear')") && menu.includes("this.drawUpgradeTabs?.('upgrade')"), 'Upgrade tabs drawn on Gear and Weave');

// C3: Shared Codex tabs (Recipes | Bestiary | Story)
assert.ok(hub.includes("drawCodexTabs(active){"), 'drawCodexTabs helper defined');
assert.ok(hub.includes("this.drawCodexTabs?.('bestiary')") && hub.includes("this.drawCodexTabs?.('skills')") && waves.includes("this.drawCodexTabs?.('story')"), 'Codex tabs drawn across all 3 screens');
assert.ok(hub.includes("['📖','Codex','skills','ic_side_codex']"), 'Lobby Codex shortcut opens skills directly');

// R1 + R2: Heroes Main vs Support clarity + Lobby quick Support switcher
assert.ok(menu.includes("★ Set as Main · Lv "), 'v8.3.89 Heroes footer offers Set as Main with level');
assert.ok(menu.includes("Main: '+c.name+' · Talents ›"), 'Main Hero footer opens Talents directly');
assert.ok(hub.includes("tag='lobby_support'"), 'Lobby has quick Support Build switcher pill');

// R3 + S2: Ch1 Common-only Combat Situations & non-overlapping concise banner
assert.ok(missions.includes("hi=si<5?SIT_C1_HIGH_MUL:1"), 'Chapter 1 Combat Situations: Epic+ at reduced weight (v8.3.83 replaced Common-only)');
assert.ok(missions.includes("if(!S.carded&&(!this._bannerUntil||!this.time||this.time.now>=this._bannerUntil))this.showBanner?.("), 'Situation banner respects active banner window');

console.log('ecrs-round4-8377.test.cjs OK');
