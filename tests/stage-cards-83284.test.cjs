// Stage list: cards keep a readable height on short phones, the page scrolls instead
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('src/22-game-menu-heroes-expedition-forge.js','utf8'),m=s.match(/rowH=(Math\.max\(portrait\?98:0,[^;]+);/);assert(m);
const rowH=(H,y0,portrait=true)=>new Function('portrait','y0','gapY','rows','return '+m[1].replace(/this\.H/g,H))(portrait,y0,10,5);
assert.equal(rowH(568,206),98);assert.equal(rowH(640,206),98);assert.equal(rowH(915,206),112);console.log('stage cards ok');
