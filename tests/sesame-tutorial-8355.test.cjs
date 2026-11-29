// v8.3.55 owner bug: picking Sesame for the tutorial gave the old Mirror Beam kit instead of the rune invoker
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes("this._sesRuneMode=this.character==='sesame';"),'rune mode on in tutorial too');
assert(!s.includes("this._sesRuneMode=this.character==='sesame'&&!this._forceCoachTutorial"),'old tutorial gate removed');
console.log('sesame tutorial ok');
