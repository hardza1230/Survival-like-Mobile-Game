/* v8.3.264: no soft locks after teaching · baked room doors · locked pages are not recommended · right outfit · popup card ends */
const fs=require('fs'),assert=require('assert'),vm=require('vm'),R=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const feel=R('29-game-feel.js'),map=R('29-game-story-map.js'),hub=R('21-game-menu-hub.js'),menu=R('22-game-menu-heroes-expedition-forge.js'),mis=R('24-game-missions.js'),clear=R('25-game-story-clear.js');
const cut=(s,a,b)=>{ const i=s.indexOf(a); assert(i>=0,a); return s.slice(i,s.indexOf(b,i)); };
/* lock watch */
let now=1e6; const ev=[],ctx=vm.createContext({Date:{now:()=>now},Tele:{ev:(...a)=>ev.push(a)},LOCK_RUN_MS:3000,LOCK_HUB_MS:6000});
const lockWatch=vm.runInContext('({'+cut(feel,'  lockWatch(){','  feelTap(){')+'})',ctx).lockWatch;
const mk=o=>({n:1,input:{listenerCount(){ return g.n; }},physics:{resume(){ g.res=1; }},player:{active:true},mode:'wave',...o}); let g;
const run=(ms,o)=>{ g=Object.assign(mk(o),{lockWatch}); const st=g.state; g.state='play'; g.n=1; g.lockWatch(); g.state=st; Object.assign(g,o); for(let t=0;t<ms;t+=100){ now+=100; g.lockWatch(); if(g.state!==st)break; } return g.state; };
assert.equal(run(6000,{state:'cinematic'}),'play','orphan cinematic recovers'); assert.equal(ev[0][0],'soft_lock');
assert.equal(run(2500,{state:'cinematic'}),'cinematic','short scenes are left alone');
for(const own of [{_finishStoryCutscene(){}},{_msnChoice:{}},{_dealL:{active:true}},{_mc:{}},{mode:'bossIntro'},{mode:'bossVictory'},{n:2},{storyLayer:{visible:true}}])assert.equal(run(9000,{state:'cinematic',...own}),'cinematic','owned scene kept '+Object.keys(own));
let built=0; run(9000,{state:'menu',menuScreen:'hub',menu:{visible:true},tapZones:[],_featFly:true,buildMenuScreen(){ built++; g.tapZones=[{}]; }}); assert.equal(built,1); assert.equal(g._featFly,false);
built=0; run(9000,{state:'menu',menuScreen:'hub',menu:{visible:true},tapZones:[{}],buildMenuScreen(){ built++; }}); assert.equal(built,0);
assert(R('29-game-bosses-vfx-update.js').includes('this.lockWatch?.();'));
/* no overlay may hand back "cinematic" */
assert(!R('28-game-combat-enemies.js').includes("this.state=this._prevRollState==='rolling'?'play'")); assert(!/\{this\.state=prev;this\.physics/.test(mis));
assert(/setTimeout\(\(\)=>\{ if\(!back/.test(mis),'focus returns without the camera'); assert(/c\.once\?\.\('destroy',\(\)=>\{if\(!ended&&this\.state==='loading'/.test(clear));
/* doors are one image, not re-tessellated Graphics */
assert(map.includes("this.smapBake(G,'smdoor_'+g.ph")); assert(/generateTexture\(key/.test(map));
/* recommendations, outfit, popup cards */
assert(hub.includes("talentsOpen()?cp.tp||0:0")); assert((hub.match(/lobbyHeroKey\(/g)||[]).length>=3); assert(clear.includes('this.lobbyPreload?.()'));
assert(/tuPanel\(key,cell,x,y,w,h,cap,wide\)/.test(menu)); assert(/0,1\.55\)/.test(mis));
console.log('owner feedback v8.3.264 ok');
