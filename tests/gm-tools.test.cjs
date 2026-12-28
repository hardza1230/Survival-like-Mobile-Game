// v8.3.246 owner: GM mode is gone from the game · a device left in the GM test profile gets its real save back once.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const code=/function gmRetire\(L\)\{[\s\S]*?\n    for[^\n]+\n/.exec(src)[0],ctx={};vm.createContext(ctx);vm.runInContext(code+';this.f=gmRetire;',ctx);
const run=o=>{const s={...o};ctx.f({getItem:k=>k in s?s[k]:null,setItem:(k,v)=>{s[k]=String(v);},removeItem:k=>{delete s[k];}});return s;};
assert.deepStrictEqual(run({mochi_save:'A'}),{mochi_save:'A'},'a normal player is untouched');
assert.deepStrictEqual(run({mochi_save:'TEST',mochi_gm:'1',mochi_gm_test:'1',mochi_save_real:'REAL'}),{mochi_save:'REAL'},'test profile → real save');
assert.deepStrictEqual(run({mochi_save:'A',mochi_gm:'1'}),{mochi_save:'A'},'GM on without the test profile keeps the save');
assert.deepStrictEqual(run({mochi_save:'TEST',mochi_gm_test:'1',mochi_save_real:''}),{mochi_save:'TEST'},'no real save stored = never wipe');
ctx.f({getItem(){throw new Error('blocked');}});
assert.ok(src.indexOf('gmRetire(localStorage)')<src.indexOf('new Phaser.Game('),'runs before the save is read');
for(const t of ['GM_CODE','GM_ENABLED','buildGm','gmApply','GM.on','GM.opt','_gmTaps',"'1234'"])assert.ok(!src.includes(t),t+' is gone');
for(const f of ['qa-autoplay','qa-bots'])assert.ok(fs.readFileSync(__dirname+'/../scripts/'+f+'.cjs','utf8').includes("require('./qa-bot-cheat.cjs')"),f+' brings its own help');
console.log('GM mode removed: no code gate or tools, real save restored once, bots use their own helper passed');
