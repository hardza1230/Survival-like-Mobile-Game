// v8.3.184: one font everywhere, no text under 10px, one page header style.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
const i=src.indexOf('const UI_FONT='),j=src.indexOf('const _textFactory=',i);assert(i>0&&j>i);
const f=vm.runInNewContext(src.slice(i,j)+';uiTextStyle');
assert.equal(f({fontFamily:'sans-serif',fontSize:'12px'}).fontFamily,'NunitoUI, sans-serif');
assert.equal(f({fontFamily:'sans-serif',fontSize:'8px'}).fontSize,'10px');
assert.equal(f({fontSize:9}).fontSize,'10px');
const mono={fontFamily:'monospace',fontSize:'12px'};assert.equal(f(mono),mono,'other fonts untouched');
const own={fontFamily:'sans-serif',fontSize:'7px'};f(own);assert.equal(own.fontSize,'7px','caller style object not changed');
assert.equal(f(undefined),undefined);
assert(src.includes('_textFactory.call(this,x,y,value,uiTextStyle(style))'),'text factory uses it');
assert(!/this\.drawRosterHeader\(/.test(src),'Heroes and Equipment use the shared header');
assert(/Math\.max\(78,110\*p\)/.test(src),'Heroes tabs sit below the shared header');
console.log('v8.3.184 one font, 10px minimum and one header passed');
