// v8.3.73 Art Order 105 (cs105) WebP packing, stage-lazy registration, and animation wiring
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync('game.js', 'utf8');
const manifest = JSON.parse(fs.readFileSync('assets/incoming/cs105/MANIFEST.json', 'utf8'));
assert.equal(manifest.length, 9, 'Art Order 105 manifest has 9 assets');

for (const row of manifest) {
  const webp = path.join('assets/art/cs105', row.key + '.webp');
  assert(fs.existsSync(webp), 'Packed WebP exists: ' + webp);
  const size = fs.statSync(webp).size;
  assert(size > 500 && size <= 150 * 1024, 'WebP size valid (' + size + 'B): ' + webp);
  assert(src.includes(row.key + ':'), 'Registered in ASSET_IMAGES or ASSET_FX: ' + row.key);
  assert(src.includes("'" + row.key + "'"), 'Referenced in stageAssetKeys or gameplay: ' + row.key);
}

// Stage-lazy loading + animation & side-object wiring
assert(src.includes("keys.push('cs105_hot_potato','cs105_blessing_ring','cs105_secret_ing','cs105_rift_tear','cs105_syrup_puddle','cs105_rarity_frames')"), 'Stage-lazy registration for Combat Situation cs105 assets');
assert(src.includes("if(idx>=12)keys.push('cs105_mirror_obj','cs105_lantern_obj')"), 'Stage-lazy registration for C3 Mirror Path & Last Light objects');
assert(src.includes("g.play('cs105_hot_potato')"), 'Hot Potato loop animation plays');
assert(src.includes("spr.play('cs105_blessing_ring')"), 'Blessing Circle / Secret Feast loop animation plays');
assert(src.includes("spr.play('cs105_rift_tear')"), 'Rift Tear / Overdrive loop animation plays');
assert(src.includes("o._g2Fx.play('cs105_golem_ready')"), 'Grandma Golem oven ready VFX plays at >=3 parts');

console.log('Art Order 105 (v8.3.73): 9 packed WebP assets, stage-lazy registration, and animation wiring passed');
