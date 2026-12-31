// v8.3.284: Relic names on the pedestals have a dark outline
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
assert(m('drawRelicVault').includes("fontSize:'12px',color:'#ffffff',stroke:'#1a1224',strokeThickness:4"));
console.log('relic-name-83284 ok');
