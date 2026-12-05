// v8.3.89 owner bug batch: skill bar stays hidden, Support cast survives level-up, in-run hero art pinned, Main Hero changeable
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('game.js','utf8');
assert(s.includes("if(this.skillBar)this.skillBar.setVisible(false); /* v8.3.89"),'hudVisible never re-shows the bottom skill bar');
assert(!s.includes("if(this.skillBar)this.skillBar.setVisible(v);"),'old re-show removed');
assert(s.includes("alive=()=>_midRun()&&P.active&&this._supId===id")&&s.includes("if(!alive()){ done(true); return; }"),'support cast continues through level-up, refunds when aborted');
assert(s.includes("if(_runPin&&((c==='hero'&&artHero(k)===_runCh)||(c==='endgame'&&_runEg)))continue;"),'in-run hero/endgame art is not evicted');
assert(s.includes("' · freed '+(this._texEvicted||0)"),'memory diagnostics in Play Stats');
assert(s.includes("if(mainLocked){ const old=Save.data.character; Save.data.character=id;"),'Set as Main on Heroes');
console.log('owner batch 8389 ok');
