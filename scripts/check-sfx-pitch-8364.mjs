// v8.3.64: bells/jingles/stingers keep their pitch; combat hits stay randomised.
import fs from 'node:fs'; import assert from 'node:assert';
const src=fs.readFileSync(new URL('../src/02-audio.js',import.meta.url),'utf8');
const re=eval(src.match(/NO_PITCH_RE:(\/.*\/),\n/)[1]);
for(const k of ['sfx_levelup','sfx_legend','sfx_stage_victory','sfx_a27_cine_end','sfx_a27_pick_reveal','sfx_a25_sup_call','sfx_wheel_win','sfx_chest','sfx_ui_click','sfx_a27_garden_ready','vo_a25_sup_momo'])assert(re.test(k),'should keep pitch: '+k);
for(const k of ['sfx_hit','sfx_shoot','sfx_punch','sfx_crit','sfx_a26_taro_zap_1','sfx_a25_card_flip_1','sfx_dash','sfx_hurt'])assert(!re.test(k),'should stay random: '+k);
assert(/rate\|\|\(this\.noPitch\(key\)\?1:/.test(src),'playFile uses noPitch');
console.log('sfx-pitch-8364 OK');
