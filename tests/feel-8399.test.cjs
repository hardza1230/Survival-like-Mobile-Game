// v8.3.99 owner (game feel): Unique ready nudge · Unique cast punch · Story boss telegraphs +0.2 s and stronger
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
const consts=src.match(/const STORY_TELE_ADD_MS=[^\n]+\n[^\n]*\nconst UQ_NUDGE_IDLE_MS=[^\n]+/)[0];
const ctx={Math,Infinity,Sfx:{cues:0,orderCue(){this.cues++;}},Save:{data:{settings:{vfx:1}}}};
const K=vm.runInNewContext(consts+';class K{'+['teleMs','uniqueNudge','uniquePunch','uniqueReadyGlow','applyMainZoom'].map(method).join('\n}K'.slice(0,0)+'\n')+'\n}K',{...ctx,RENDER_DPR:2});
// telegraph timing: Story +200 ms, endgame unchanged
const k=new K();assert.equal(k.teleMs(760),960,'Story hazard waits 0.96 s');
for(const f of ['recipeMode','riftMode','bossRush','_pinnacleRun']){const e=new K();e[f]=true;assert.equal(e.teleMs(760),760,f+' keeps 760 ms');}
const sh=method('spawnHazard');assert(sh.includes('tms=this.teleMs?.(760)??760')&&sh.includes('codeTelegraph?.(x,y,r,tms,color)')&&sh.includes('makeHazardReadability?.(x,y,r,tms)')&&sh.includes('delayedCall(tms,'),'hazard warning and hit share one delay');
assert(!/delayedCall\(760,/.test(sh),'no fixed 760 left in spawnHazard');
const ct=method('chargeTelegraph');assert(ct.includes('windMs=this.teleMs?.(windMs)??windMs;')&&ct.includes('setAlpha(0.38)'),'charge lane waits longer and starts brighter');
const tg=method('codeTelegraph');assert(tg.includes('fillStyle(color,.16)')&&tg.includes('lineStyle(4,WARN_RED,blink)'),'code telegraph is stronger');
// punch: hit-stop + shake + zoom, at most once per 3 s, zoom returns to 1
const p=new K();let now=0,stops=0,shakes=0,zooms=[];p.time={get now(){return now;}};p.hitStop=()=>stops++;p.screenShake=()=>shakes++;
p.cameras={main:{setZoom(z){zooms.push(z);}}};p.viewZoom=1;p._bossZoom=1;
p.tweens={add(c){c.targets.v=c.v;c.onUpdate?.();c.onComplete?.();}};
p.uniquePunch();assert.equal(stops,1);assert.equal(shakes,1);assert(Math.max(...zooms)>2*1.05,'zooms in');assert.equal(p._uqZoom,1,'zoom restored');
now=2000;p.uniquePunch();assert.equal(stops,1,'second cast inside 3 s: no punch');now=3100;p.uniquePunch();assert.equal(stops,2,'after 3 s punches again');
p._inTutorial=true;now=9000;p.uniquePunch();assert.equal(stops,2,'tutorial: no punch');
ctx.Save.data.settings.vfx=0;const q=new K();q.time={now:0};q.hitStop=()=>{};q.screenShake=()=>{};let tw=0;q.tweens={add(){tw++;}};q.uniquePunch();assert.equal(tw,0,'low VFX: no zoom');ctx.Save.data.settings.vfx=1;
// nudge: ready 10 s idle -> one nudge, then not again within 20 s
const g={lineStyle(){return g;},strokeCircle(){return g;},fillStyle(){return g;},fillCircle(){return g;}};
const n=new K();let t=0,nudges=0;n.time={get now(){return t;}};n.state='play';n.uniqueNudge=()=>{nudges++;n._uqNudgeAt=t;};const b={x:0,y:0,radius:30};
for(t=0;t<=9000;t+=500)n.uniqueReadyGlow(g,b,0xffffff);assert.equal(nudges,0,'no nudge before 10 s');
for(;t<=12000;t+=500)n.uniqueReadyGlow(g,b,0xffffff);assert.equal(nudges,1,'nudge after 10 s idle');
for(;t<=30000;t+=500)n.uniqueReadyGlow(g,b,0xffffff);assert.equal(nudges,1,'no repeat within 20 s');
for(;t<=33000;t+=500)n.uniqueReadyGlow(g,b,0xffffff);assert.equal(nudges,2,'repeats after 20 s');
n.state='paused';n._uqNudgeAt=-1e9;n.uniqueReadyGlow(g,b,0xffffff);assert.equal(nudges,2,'no nudge while paused');
assert(method('uniqueCastFx').includes('this.uniquePunch?.();'),'every Unique cast punches');
assert(src.includes('this._bossZoom=1;this._uqZoom=1;this._uqNudgeAt=null;this._uqPunchAt=null;'),'run start resets feel state');
console.log('Game feel 8.3.99: Story telegraph +0.2 s, stronger rings/lanes, Unique nudge (10 s idle, 20 s gap), punch (3 s cap, low-VFX safe) passed');
