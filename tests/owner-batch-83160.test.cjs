// v8.3.160 owner batch (14 Dec 2026): Mouth milestones, legend cap, boss loot bomb, wheel prizes, XP curve,
// Sesame cooldown, Horde, Tidal Serpent, Frozen Pantry tag, side timer, Cocoa dash, crack edge, support walk, A39 voices.
const fs=require('fs'),assert=require('assert'),vm=require('vm'),crypto=require('crypto');
const s=fs.readFileSync('game.js','utf8');
const has=(t,m)=>assert(s.includes(t),m||t);
// config
has('HM_LORD_LIGHT=50,HM_LORD_FULL=80,HM_ELITE_LIGHT=25,HM_ELITE_FULL=40,','Mouth milestones');
has('const BOSS_BOMB=[null,{piles:12,gear:1,field:0,thread:2},{piles:20,gear:2,field:1,thread:4},{piles:30,gear:3,field:2,thread:10,up:1}],STORY_HARD_LEGEND=.01,STORY_LEGEND_CAP=1;','boss bomb + legend rules');
has('HORDE_N=200,','horde 200'); has('HORDE_BATCH=50,','horde batch 50');
has('XP_CARD_MUL=1.9','fewer level-up cards'); has('const SES_RUNE_CD_MUL=1.4;','Sesame +40% cooldown');
has('COCOA_DASH_IFRAME_GAP=1','Cocoa i-frame gap'); has('HC_SOFT_EDGE=true','crack soft edge'); has('FP_HUD_TAG=true','Frozen Pantry tag');
// Mouth counts only breach foes and never closes on kill count
has("const inside=!!e._breach; e._breach=false;",'breach-only kills');
has("o.progress=S.phase==='sealed'?o.target:Math.min(Math.max(0,o.target-1),S.kills);",'no early close');
has("if(S.elite>0&&S.kills>=S.elite){ S.elite=-1;",'elite milestone');
// side timer pauses for situation cards too
assert(!s.includes("this._c1Combat?.sit?.state==='active'); }")&&/SIDE_PAUSE_TIMER=false;/.test(s),'v8.3.161 owner: side missions never pause the stage timer');
// legend: story uses base difficulty, cap per stage
has("g.lootTier=rollFieldGearTier(this.stageIndex,sr?1:(this.stageDiff||1),",'story gear tier uses base difficulty');
has('this._runBoxes=[]; this._legendN=0;','legend count resets per run');
{ const m=s.match(/  storyLegendTake\(\)\{[^\n]*\n/)[0]; const K=vm.runInNewContext('const STORY_LEGEND_CAP=1;class K{'+m+'};K'); const k=new K(); assert.equal(k.storyLegendTake(),true); assert.equal(k.storyLegendTake(),false,'max 1 legend per stage'); }
// XP curve: story x1.9, recipe unchanged
{ const f=s.match(/function storyXpNext\(level,noMul\)\{[^\n]*\n/)[0]; const c=vm.createContext({Math}); vm.runInContext('const XP_LATE_GROW=.04,XP_LATE_FROM=5,XP_CARD_MUL=1.9;'+f,c); assert.equal(vm.runInContext('storyXpNext(2,true)',c),18); assert.equal(vm.runInContext('storyXpNext(2)',c),34); }
// wheel prizes + crew voices
for(const id of ['wGear','wField','wFrag','wExp'])has("{id:'"+id+"'",'wheel prize '+id);
const M=JSON.parse(fs.readFileSync('assets/incoming/audio_a39/MANIFEST.json','utf8')); assert.equal(M.length,16,'16 crew lines');
for(const r of M){ assert(r.model==='eleven_v4'&&r.sttWordMatch>=.9,r.key); assert(s.includes("url:'"+r.file+"'"),r.key+' literal url'); const b=fs.readFileSync(r.file); assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key+' sha'); }
has("CrewVoice.play(this,kind,'hi')"); has("CrewVoice.play(this,m.kind,'evo')"); has("CrewVoice.play(this,k,'sync')"); has("CrewVoice.play(this,m.kind,'cmd')");
// Tidal Serpent: no upside-down, separate targets
has("q.images[0]?.setFlipY?.(left)",'serpent flips instead of turning upside down');
has("q.target=this.sesRuneTarget(p.x,p.y,480,taken)||this.sesRuneTarget(p.x,p.y,480);",'serpents split targets');
console.log('owner-batch-83160 ok');
