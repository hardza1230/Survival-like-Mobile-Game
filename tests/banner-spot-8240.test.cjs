// v8.2.40 owner: mission spotlight (once per save since v8.3.243) + targets for Herald/Golem/Clean Air/Seed Rift · in-play banners: short title, one-line description under the mission bar
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const a=src.indexOf('const BANNER_LINE_MAX'),b=src.indexOf('const RUN_WAIT_MAX');const ctx={};vm.createContext(ctx);vm.runInContext(src.slice(a,b)+';this.f=bannerLine;this.M=BANNER_LINE_MAX;',ctx);
const f=ctx.f;
assert.strictEqual(f('Short one'),'Short one');
assert.strictEqual(f('It pulls you in and eats the plates — dash into a plate to make it choke!'),'Dash into a plate to make it choke!');
assert.strictEqual(f('Kill inside to keep it open · grab 🔮 splinters · open 🤲 chests'),'Kill inside to keep it open · grab 🔮 splinters');
const subs=[...src.matchAll(/showBanner\??\.?\('[^']*','([^']{59,})'/g)].map(m=>m[1]);assert(subs.length>20);
for(const t of subs){const l=f(t);assert(l.length>0&&l.length<=ctx.M,t);}
assert(src.includes("const run=this._qfRun||(this._qfRun={}); if(!force&&(run[type]||seen[type]))return;"),'once per save (v8.3.243, was once per stage)');
assert(src.includes("this.rubyHide?.(true);this._rubyQ=[];this._qfRun={};"),'reset each stage');
assert(src.includes("if(type!=='hunt')this.questFocusWhenReady(o,type);"),'waits for targets');
for(const k of ["type==='grandmasGolem'&&this._sig","type==='seedRift'&&this._sig?.type==='seedRift'","type==='cleanAir'&&this._cleanAir?.v2"])assert(src.includes(k),k);
assert(src.includes("const inPlay=this.state!=='menu'&&this.state!=='title',"),'banner play mode');
console.log('Banner + spotlight 8.2.40: one-line descriptions, once per save, late targets passed');
// v8.2.41 owner: after the mission deal, wait for the player (▶ Start or 🔄 Reroll) when a reroll is offered
assert(src.includes("if(!rb)T(base+n*DEAL_FLIP_MS+900+sideMs,finish);"),'auto-start only without reroll');
assert(src.includes("'▶  Start the stage'"),'start button');
assert(src.includes("if(on(go)){")&&src.includes("if(!rb&&this.time.now-t0>(deal.preview?dealAllShown:350))finish();")&&src.includes("const dealAllShown=1100+n*90+n*DEAL_FLIP_MS+400+sideMs;"),'tap outside does not skip the choice');
console.log('Mission deal 8.2.41: waits for Start or Reroll passed');
// v8.2.42 owner: Cocoa Titan lava pool drawn in code (no bpx_cocoa_lava art)
assert(!src.includes('bpx_cocoa_lava:{')&&!src.includes("'bpx_cocoa_lava'"),'lava art removed');
assert(src.includes('  lavaDraw(q){')&&src.includes('if(q.lava){q.age=(q.age||0)+dt;this.lavaDraw(q);}'),'lava drawn each tick');
console.log('Titan lava 8.2.42: code-drawn pool passed');
