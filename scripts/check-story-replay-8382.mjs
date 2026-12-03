// v8.3.82 owner (3 Dec): replaying a cleared Story stage (C1–C3) plays like the first time — no meter/Bounty; full side missions, random events 60–90s, Run Trait kept, rewards = first play.
import fs from 'node:fs'; import assert from 'node:assert'; import vm from 'node:vm';
const R=f=>fs.readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
const s11=R('11-wave-objectives.js'),s23=R('23-game-run-waves.js'),s24=R('24-game-missions.js');
assert(s11.includes('REPLAY_EV_MIN=60, REPLAY_EV_MAX=90'),'event gap 60–90s');
assert(s23.includes('usesReplaySurvival(){return !!(Save.data.stageMastery||{})[this.stageIndex]&&!this.storyReplayContinuous?.(this.stageIndex)&&'),'cleared C1–C3 skip the old meter run');
assert(s23.includes('this._storyReplay=!!(Save.data.stageMastery||{})[i]; if(this._storyReplay){ this._finalStoryShown=true;'),'replay flag + skip pre-boss story');
assert(s23.includes('this._v83Run=false;this._storyReplay=false;'),'flag reset each stage');
assert(s24.includes('this.tickReplayProgress(dt);else this.tickStoryReplayEvent?.(dt);'),'random events tick');
assert(s24.includes('o.def.half&&!this._storyReplay?{half:true}:undefined'),'full side missions on replay');
assert(s24.includes('return !!(this._replayMeter||this._storyReplay||'),'full Frozen Pantry / Hunger’s Mouth on replay');
// scope: only Story stages 0–14
const fn=s23.slice(s23.indexOf('  storyReplayContinuous(i){'),s23.indexOf('  tickStoryReplayEvent('));
const c={}; vm.createContext(c); vm.runInContext('var K={'+fn+'};',c);
assert(c.K.storyReplayContinuous(0)&&c.K.storyReplayContinuous(14)&&!c.K.storyReplayContinuous(15)&&!c.K.storyReplayContinuous(-1),'C1–C3 only');
// event timer
const ev=s23.slice(s23.indexOf('  tickStoryReplayEvent('),s23.indexOf('  startReplayRun('));
const c2={REPLAY_EV_MIN:60,REPLAY_EV_MAX:90,Math}; vm.createContext(c2); vm.runInContext('var K={'+ev+'};',c2);
let n=0; const o={_storyReplay:true,mode:'wave',state:'play',_replayEvT:60,triggerRecipeEvent(){n++;}};
for(let t=0;t<600;t++)c2.K.tickStoryReplayEvent.call(o,1);
assert(n>=6&&n<=10,'events every 60–90s: '+n);
const off={_storyReplay:false,mode:'wave',state:'play',_replayEvT:0,triggerRecipeEvent(){n=-99;}}; c2.K.tickStoryReplayEvent.call(off,1); assert(n!==-99,'no events on first play');
console.log('story-replay-8382 OK');
