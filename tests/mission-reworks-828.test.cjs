// v8.2.8 owner: duplicate missions reworked — Lure the Crown Root (lure a burrowing root into 3 anchor stones), Seed Rift (pull + catch seed carriers), Clear the Fog (poison fog, fresh-air bubble)
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const grab=n=>{ const i=src.indexOf('\n  '+n+'('); assert(i>0,n); let k=src.indexOf('\n',i+1); while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1); return src.slice(i+3,k); };
// Crown Root became a random event in v8.3.200 → crown-root-8281.test.cjs
// Seed Rift: pull + carriers; only carriers count
assert(/o\.target=6; o\.desc='The rift pulls you in/.test(src));
assert(/e\._seedCarrier=S\.tag; e\._goTo=\{x:S\.x,y:S\.y\}/.test(src),'carriers walk to the rift');
assert(/S\.seeds\+\+; S\.pull=Math\.min\(170,S\.pull\+20\)/.test(src),'fed seeds pull harder');
assert(/if\(e\._seedCarrier!==S\.tag\)return;[^}]*o\.progress=Math\.min\(o\.target,o\.progress\+w\)/.test(src),'only carriers count (armored = 2, v8.2.18)');
assert(/for\(const e of S\.carriers\|\|\[\]\)if\(e&&e\._seedCarrier===S\.tag\)\{ e\._seedCarrier=null; e\._goTo=null;/.test(src),'carriers released on clear');
// Clear the Fog
assert(/cleanAir:\{emoji:'🫧',name:'Flavourless'/.test(src)&&/rt\.fill\(c\?\.v3\?FOG_COL:0x1b2410/.test(src)&&/'msn71_bubble',0\)/.test(src));
console.log('Mission reworks 8.2.8 passed');
