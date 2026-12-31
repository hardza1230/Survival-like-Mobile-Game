// UX fix 11: on tall phones the level-up cards sit lower, near the thumb, and never leave the screen
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const drop=vm.runInNewContext('('+src.match(/function levelCardsDrop\([^\n]+/)[0]+')',{Math});
assert.equal(drop(640,590,true),0,'short phone: unchanged');assert.equal(drop(844,590,false),0,'Build pick stays');const d=drop(844,590,true);assert(d>120&&590+d<=844-60);assert(drop(1000,400,true)<=190);
const m=method('openLevelUp');assert(m.indexOf('levelCardsDrop(')<m.indexOf('shown.forEach(')&&m.includes("opts[0]?.kind!=='Build Path'"));console.log('Level-up cards near the thumb passed');
