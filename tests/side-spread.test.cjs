// v8.3.171 owner: side missions spread evenly over the stage's combat waves (not wave 1, not the miniboss wave)
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const cfg=fs.readFileSync('src/00-config.js','utf8'),g=fs.readFileSync('game.js','utf8');
const fn=cfg.match(/function sideSpreadWaves[^\n]*/)[0];const ctx={};vm.createContext(ctx);vm.runInContext(fn+';this.f=sideSpreadWaves;',ctx);
const w=(n,k)=>Array.from(ctx.f({waves:n,miniAt:2},k)).map(x=>x+1);
assert.deepStrictEqual(w(5,3),[2,4,5]);assert.deepStrictEqual(w(6,3),[2,4,6]);assert.deepStrictEqual(Array.from(ctx.f({waves:7,miniAt:3},3)).map(x=>x+1),[2,5,7]);assert.deepStrictEqual(w(5,2),[2,5]);
assert.strictEqual(ctx.f(null,3),null);assert.strictEqual(ctx.f({waves:5,miniAt:2},0),null);
assert.ok(/const SIDE_SPREAD=true/.test(g),'SIDE_SPREAD on');
assert.ok(/const pw=this\.sidePlanWave\?\.\(d\); if\(pw!=null&&this\.waveIndex<pw\)/.test(g),'auto-start waits for planned wave');
assert.ok(/sidePlanWave\(d\)\{[^\n]*filter\(m=>!m\.g2\)/.test(g),'plan counts non-golem missions');
console.log('side mission spread: 5/6/7-wave plans and auto-start gate passed');
