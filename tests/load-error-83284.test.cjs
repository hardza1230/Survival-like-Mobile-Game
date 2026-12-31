// v8.3.284: the stage name does not sit on the retry text
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const h=fs.readFileSync('index.html','utf8');
assert(h.includes('#game-loader.stage-cover.load-error #load-cover-title{top:11%;}'));assert(h.includes('#game-loader.load-error .status,#game-loader.load-error .track,#game-loader.load-error .percent{display:none;}'));
assert(h.indexOf('.stage-cover.load-error #load-cover-title')>0);
console.log('load-error-83284 ok');
