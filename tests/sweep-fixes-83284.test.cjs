// v8.3.284 bugs found by the 100-player sweep
const assert=require('node:assert/strict'),fs=require('node:fs'),R=f=>fs.readFileSync('src/'+f,'utf8');
// Story side mission: the clock stands still outside a wave and while walking to the next room
{const s=R('24-game-missions.js'),m=s.match(/  missionClock\(dt\)\{[^\n]+\}/)[0],g=new Function('return {'+m+'}')();Object.assign(g,{mode:'mini',_v83Mission:{until:80}});g.missionClock(1);assert.equal(g._v83Mission.until,81);g.mode='wave';g.missionClock(1);assert.equal(g._v83Mission.until,81);g.smapWalking=()=>true;g.missionClock(1);assert.equal(g._v83Mission.until,82);g._v83Mission={};g.missionClock(1);assert.equal(g._v83Mission.until,undefined);assert(/tickStage\(dt\)\{ this\.missionClock\?\.\(dt\);/.test(s));}
console.log('sweep fixes ok');
