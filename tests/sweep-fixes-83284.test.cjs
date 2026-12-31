// v8.3.284 bugs found by the 100-player sweep
const assert=require('node:assert/strict'),fs=require('node:fs'),R=f=>fs.readFileSync('src/'+f,'utf8');
// Story side mission: the clock stands still outside a wave and while walking to the next room
{const s=R('24-game-missions.js'),m=s.match(/  missionClock\(dt\)\{[^\n]+\}/)[0],g=new Function('return {'+m+'}')();Object.assign(g,{mode:'mini',_v83Mission:{until:80}});g.missionClock(1);assert.equal(g._v83Mission.until,81);g.mode='wave';g.missionClock(1);assert.equal(g._v83Mission.until,81);g.smapWalking=()=>true;g.missionClock(1);assert.equal(g._v83Mission.until,82);g._v83Mission={};g.missionClock(1);assert.equal(g._v83Mission.until,undefined);assert(/tickStage\(dt\)\{ this\.missionClock\?\.\(dt\);/.test(s));}
// Root Hollow defeat: real floor number, Replay goes back to the same map node, no Replay where entry costs something
{const b=R('29-game-bosses-vfx-update.js'),f=R('22-game-menu-heroes-expedition-forge.js');assert(b.includes("amapNode(this._recipe.node)?.d")&&b.includes("hollow?'hollow':this.stageIndex")&&b.includes('again=!this.recipeMode||hollow'));
const m=f.match(/  hollowAgain\(\)\{[^\n]+\}/)[0],g=new Function('mapTableRecipe','amapRewardOf','return {'+m+'}')(()=>({node:'0,13',theme:4}),()=>({id:'sugar'}));g.startRun=t=>g.t=t;g.hollowAgain();assert.equal(g.t,4);assert.equal(g._recipeRequested.node,'0,13');assert.equal(g._farmFocusRequested,'all');}
assert(R('21-game-menu-hub.js').includes('d.starTaught||this._loginC||this._welcomeC?.active||'),'star guide waits for the Welcome Gift');
assert.equal(R('25-game-story-clear.js').split('if(hl&&(hl.prog||/→/.test(hl.t))){roleT.setWordWrapWidth(null)').length,3,'before → after headlines shrink to fit');
// Vault Altar as a side mission: a won round opens Take / Risk, its countdown really counts down
assert(R('23-game-run-waves.js').includes("(!['vaultAltar','ultimatum'].includes(K.o.type)||K.o._ultResult))this.stackComplete()")&&R('24-game-missions.js').includes("if(o.type!=='vaultAltar'&&o.type!=='ultimatum')S.t=(S.t||0)+dt;"));
{const s=R('25-game-story-clear.js');assert(s.includes("tag:'ruby_guide_any'")&&s.includes("tag:'ruby_guide_try',fn:()=>{if(next())target.fn();}"),'Ruby guide: tap anywhere, the lit button works on the last page');}
// The Last Bite: paying starts the run at once, a leftover request never turns another room into it
{const h=R('21-game-menu-hub.js'),i=h.indexOf('  startPinnacle(){'),b=h.slice(i,i+2600);assert.equal(b.split("this._farmFocusRequested='all'; this.startRun(14)").length,4);assert(R('22-game-menu-heroes-expedition-forge.js').includes('if(this._pinnacleRequested&&idx!==14)this._pinnacleRequested=false;'));}
// A room with no paths yet (first room of C1-2 to C3-5): walking beside the wall must not throw, repeated throws reload the game
{const d=R('12-dream.js'),f=d.slice(d.indexOf('function dreamSpot('),d.indexOf('/* ฝูงมอนต่อโซน')),route=new Function(f+';return dreamRoute;')();
const S={parts:[{pts:[[0,0]],r:200},{pts:[[600,0]],r:200}],L:{E:[],N:[{x:0,y:0}]}};assert.equal(route(S,0,0,600,0),null);}
// A boss healed right after its HP stopped at a phase line still changes phase (it used to stay invincible for good)
assert(R('29-game-gimmicks-boss.js').includes('if(on&&!cut&&!b._phaseGateLocked){ b.hp=Math.min('));
// Ruby scene of a cleared stage: the difficulty popup comes next, so the stage title waits until it is picked
assert(R('23-game-run-waves.js').includes('if(!this.storyDiffAsk?.(idx))this.rubyEntryCurtain?.(idx);if(done)done();'));
assert(R('24-game-missions.js').includes('(this._pinnacleRun?159:_bStoryC[this.stageIndex]??'),'The Last Bite keeps its own HP');
// Quit stage in a boss-only run (The Last Bite, Boss of the Week): it used to call a helper that only exists inside another method; its Sugar is paid once
{const f=R('22-game-menu-heroes-expedition-forge.js'),i=f.indexOf('  quitStage(){'),q=f.slice(i,f.indexOf('\n  exitStage(){',i));let n=0,layer=0,paid=0,done=0;assert(i>0);
const Save={data:{},power:()=>1,addSugar:v=>paid+=v},any=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='length'?0:any(),apply:()=>undefined,set:()=>true});
const g=new Function('Save','Stats','Sfx','Tele',"return {"+q+"}")(Save,{end(){}},any(),any());
for(const rush of [true,false]){paid=0;done=0;layer=0;const s=new Proxy(Object.assign(g,{bossRush:rush,_sugarDeposited:false,sugarStage:70,kills:0,_dream:null,_mouthRed:null,recipeMode:false,state:'paused',lowHpVig:null,_arenaFogCast:null,storyLayer:{setVisible(){},removeAll(){layer++;}},finishBossRush(w){assert.equal(w,false);done++;Save.addSugar(this.sugarStage);},showStageSummary(){done++;}}),{get:(t,k)=>k in t?t[k]:typeof k==='string'&&!k.startsWith('_')?any():undefined});
g.quitStage.call(s);assert.equal(done,1,'quit ends the run');assert.equal(paid,70,'Sugar is paid once');assert.equal(layer,rush?1:0);}}
// Boss of the Week starts at once, and a leftover request never turns another stage into it
assert(R('21-game-menu-hub.js').includes("this._botwRequested=true; this._farmFocusRequested='all'; this.startRun(i); }"));
{const f=R('22-game-menu-heroes-expedition-forge.js'),line=f.split('\n').find(l=>l.includes('if(this._botwRequested&&(idx!==')),run=new Function('Events','EVENT_BOTW_DIFF','return function(idx){'+line+'\n}')({botwBoss:()=>6},2);
for(const [idx,d,keep] of [[6,2,true],[0,1,false],[6,1,false],[0,2,false]]){const s={_botwRequested:true,_bossRushRequested:true,_farmFocusRequested:'all',stageDiff:d};run.call(s,idx);assert.equal(s._botwRequested&&s._bossRushRequested,keep);}}
// Ruby guide: a button below the screen is scrolled into view, box and light follow the scrolled page
{const s=R('25-game-story-clear.js');assert(s.includes('this.setMenuScroll(target.y+target.h/2-H*.6);}}')&&s.includes('const sc=this._mScroll||0;c.y=sc;')&&s.includes('y:Math.max(8,target.y-sc)')&&s.includes('{x:bx,y:by+sc,w:bw'));}
console.log('sweep fixes ok');
