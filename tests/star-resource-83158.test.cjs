// v8.3.158 owner 14 Dec: stage stars = resource · 'Star Keeper' award every 5 total stars (9 tiers, Sugar/Thread/Gold chest, title at 45) · each star raises the Atlas cap +1 (max 90)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
const fn=n=>{const m=new RegExp('^function '+n+'\\(.*$','m').exec(s);assert(m,n);return m[0];},cst=n=>{const m=new RegExp('^const '+n+'=.*$','m').exec(s);assert(m,n);return m[0];};
const ctx={Save:{data:{}}};vm.createContext(ctx);
vm.runInContext([cst('STAR_MILESTONES'),cst('AW_REWARD'),'var MA_CAP0=15,MA_CAP_CH3=15,MA_CAP_DELVE=2,MA_CAP_MAX=90;var _cl=0;function maUnlocked(){return true;}function storyCleared(){return _cl;}',fn('starTotal'),fn('maStarCap'),fn('awStars'),fn('awReward'),fn('maCap')].join('\n'),ctx);
assert.deepEqual([...vm.runInContext('STAR_MILESTONES',ctx)],[5,10,15,20,25,30,35,40,45]);
const a={tiers:vm.runInContext('STAR_MILESTONES',ctx),rew:vm.runInContext('STAR_MILESTONE_REW',ctx)};
const R=[0,1,2,3,4,5,6,7,8].map(t=>ctx.awReward(a,t));
assert.equal(R[0].sugar,80);assert.equal(R[1].thread,20);assert.equal(R[2].chest,'gold');assert.equal(R[8].chest,'gold');assert(R[8].title,'title at 45');assert(!R[0].title);
assert.equal(ctx.awReward({tiers:[1,2,3,4,5]},0).sugar,80,'other awards keep AW_REWARD');
ctx.Save.data={stageStars:{0:7,1:3,2:1}};assert.equal(ctx.starTotal(),6);assert.equal(ctx.maCap(),15+6);
const all={};for(let i=0;i<15;i++)all[i]=7;ctx.Save.data={stageStars:all,delve:{best:100}};vm.runInContext('_cl=15',ctx);assert.equal(ctx.starTotal(),45);assert.equal(ctx.maCap(),90,'cap stays at 90');
assert(s.includes("id:'starsAll'")&&s.includes("title:'Star Keeper',rew:STAR_MILESTONE_REW"));
console.log('star-resource-83158 ok');
