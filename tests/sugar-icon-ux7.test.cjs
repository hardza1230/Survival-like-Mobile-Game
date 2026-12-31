// UX fix 9: one Sugar icon (red candy, gold stripes) for menus, pause and HUD
const assert=require('node:assert/strict'),fs=require('node:fs'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
assert(src.includes("sugarIcon(){ return ['hr_ic_candy','hud_ic_sugar','ic_sugar'].find("));
assert(src.includes('const ik=this.sugarIcon();')&&src.includes('chip?null:this.sugarIcon()')&&src.includes('sIc=this.sugarIcon?.(),lootTotals='));
assert(!/exists\('ic_sugar'\)\?'ic_sugar':this\.textures\.exists\('hr_ic_candy'\)/.test(src),'no page prefers the old gold candy');
const b=fs.readFileSync(__dirname+'/../assets/art/hud/hud_ic_sugar.webp');assert.equal(b.toString('ascii',0,4),'RIFF');assert(fs.existsSync(__dirname+'/../scripts/pack-sugar-icon.py'));
console.log('One Sugar icon passed');
