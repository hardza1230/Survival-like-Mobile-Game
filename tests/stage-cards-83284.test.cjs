// v8.3.284: stage cards keep enough height for name, text, stars and Play on small phones
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8'),h=+/STAGE_CARD_MIN=(\d+)/.exec(src)[1];
assert(src.includes('rowH=Math.max(STAGE_CARD_MIN,Math.min('));assert(h-32>=39+8,'name above the text');assert(h*.36+18<=h-35,'stars above Play');
console.log('stage cards ok');
