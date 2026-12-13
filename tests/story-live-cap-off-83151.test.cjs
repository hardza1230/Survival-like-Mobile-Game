// v8.3.151 owner: remove the Story on-screen caps (wave live cap, shooter cap, hunt -1, mini/boss caps + boss-add quota),
// run Swarm in every Story wave, and stop Overtime / Herald gates from cutting EXP. Only the anti-lag maxLive ceiling stays.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
function method(n){const at=src.indexOf('  '+n+'('),tail=src.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,n);return src.slice(at,at+1+next.index);}
assert(/const STORY_LIVE_CAP_OFF=true;/.test(src),'flag on');
const C=vm.runInNewContext('class C{'+['usesStoryBudget','storyTimedSwarm','storyLiveCap','storyCanSpawn'].map(method).join('\n')+'}C',{Math,STORY_WAVE_QUOTA_OFF:true,STORY_LIVE_CAP_OFF:true,STORY_WAVE_PLAN:[{live:14},{live:16},{live:18},{live:20},{live:22}]});
const shooters=n=>({countActive:()=>40,children:{iterate(f){for(let i=0;i<n;i++)f({active:true,shooter:true});}}});
const mk=(type,live,extra={})=>Object.assign(new C(),{stageIndex:5,mode:'wave',waveIndex:0,maxLive:80,waveTimer:30,_storyBudget:{spawned:999,quota:50,done:false},waveObjective:{type,done:false},enemies:{countActive:()=>live,children:{iterate(){}}}},extra);
assert.equal(mk('capture',40).storyLiveCap(),80,'live cap = maxLive');
assert.equal(mk('capture',40).storyCanSpawn(false,'fast'),true,'old wave cap (14+4) gone');
assert.equal(mk('capture',80).storyCanSpawn(false,'fast'),false,'anti-lag maxLive still holds');
assert.equal(mk('capture',40,{enemies:shooters(9)}).storyCanSpawn(false,'shooter'),true,'no shooter cap');
assert.equal(mk('hunt',79).storyCanSpawn(false,'fast'),true,'no hunt -1');
{const s=mk('capture',30,{mode:'boss'});s._storyBudget.bossAdds=true;s._storyBudget.done=true;assert.equal(s.storyCanSpawn(false,'fast'),true,'boss adds not capped at 4/6/8 or quota');}
{const s=mk('capture',30,{mode:'mini'});s._storyBudget.done=true;assert.equal(s.storyCanSpawn(false,'fast'),true,'mini phase refills');}
{const s=mk('capture',3);s._storyBudget.done=true;assert.equal(s.storyCanSpawn(false,'fast'),false,'settled wave stays quiet');}
// spawn rate setup keeps the stage maxLive in Story
assert(method('setupSpawnRates').includes("if(!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF)){this.maxLive=STORY_WAVE_PLAN"),'Story maxLive override off');
// swarm in every Story wave
assert(method('spawnSwarm').includes("if(!this.storyTimedSwarm()&&!(typeof STORY_LIVE_CAP_OFF"),'swarm not limited to timed waves');
assert(src.includes("(!this.usesStoryBudget?.()||this.storyTimedSwarm()||(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))"),'swarm tick runs in Story');
// EXP: overtime gate and Herald 1/4 off
assert(src.includes("else if(this.usesStoryBudget?.()||(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF)||!(wo&&wo._overtime"),'overtime keeps EXP');
assert(src.includes("if(m&&!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))m._xpMul=.25;"),'Herald gate full EXP');
assert(src.includes("'Hunt targets stop fleeing — finish the objective!'"),'overtime banner text');
console.log('story-live-cap-off-83151 ok');
