// v8.3.96 owner (User Journey): ① spread feature unlocks after C1-1 · ② quit context in play stats · ③ new player in Lobby → tutorial
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
// ①
const F=vm.runInNewContext('('+/const FEATURE_OPEN=(\{[^}]*\})/.exec(src)[1]+')'),NAME=vm.runInNewContext('('+/const FEATURE_NAME=(\{[^}]*\})/.exec(src)[1]+')');
const revealAt=n=>Object.keys(NAME).filter(t=>F[t]===n&&t!=='daily'&&t!=='achievements');
assert.deepEqual(revealAt(1).sort(),['bazaar','gear','gearInbox','rewards'].sort(),'after C1-1: Gear lesson + Rewards (owner 5 Dec: Daily Quests and Achievements from C1-1)');
assert(F.craft===2&&F.merge===2&&F.rewards===1&&F.daily===1&&F.achievements===1,'C1-2: Forge lesson · Rewards/Daily/Achievements open at C1-1 (v8.3.100)');
assert(F.gActivity===3&&F.news===3&&F.gCodex===4&&F.skills===4&&F.bestiary===4&&F.dig===5&&F.event===5);
for(let n=1;n<=5;n++)assert(revealAt(n).filter(t=>t!=='gearInbox').length<=(n===1?3:2),'at most 2 reveals per clear: C1-'+n);
assert(method('loginPopup').includes("featureOpen('daily')"),'login calendar waits for Rewards');
// ②
const qc=/function quitContext\(g\)\{[\s\S]*?catch\(e\)\{ return null; \} \}/.exec(src)[0];const quitContext=vm.runInNewContext('('+qc+')');
const u=quitContext({elapsed:7.4,_firstMoveAt:null,_lastBanner:{t:'Stage 2',at:3},_rubyTalk:true,_dealL:null,waveObjective:{type:'hunt'},waveIndex:0,mode:'wave',player:{hp:50,maxhp:100},enemies:{countActive:()=>3},game:{loop:{actualFps:58.6}},gameSpeed:1});
assert.deepEqual({...u},{sec:7,move:null,banner:'Stage 2',ruby:true,deal:false,mission:'hunt',wave:0,mode:'wave',hp:50,foes:3,fps:59,speed:1});
assert.equal(quitContext({elapsed:20,_lastBanner:{t:'old',at:1}}).banner,null,'only a banner still on screen counts');
assert(src.includes("if(result==='quit')c.ui=quitContext(g);")&&src.includes('data:{ui:c.ui||undefined,'),'sent with the quit row');
assert(method('showBanner').includes('this._lastBanner={t:'));assert(src.includes("if(this._firstMoveAt==null&&this.state==='play'&&(this.moveDir?.lengthSq?.()||0)>.04)this._firstMoveAt=this.elapsed||0;"));
assert(method('startStage').includes('this._firstMoveAt=null;this._lastBanner=null;'),'reset per stage');
// ③
const K=vm.runInNewContext('class K{'+method('newPlayerAutoTutorial')+'}K',{Save:{data:{tutorialDone:false}}});
const mk=()=>{const s=new K(),q=[];Object.assign(s,{state:'menu',menuScreen:'hub',started:0,time:{delayedCall:(ms,f)=>q.push(f)},startChapterTutorial(){s.started++;}});s.run=()=>q.splice(0).forEach(f=>f());return s;};
{const s=mk();s.newPlayerAutoTutorial();s.run();assert.equal(s.started,1,'new player in Lobby goes to the tutorial');s.newPlayerAutoTutorial();s.run();assert.equal(s.started,1,'once per app open');}
{const s=mk();s.newPlayerAutoTutorial();s.menuScreen='settings';s.run();assert.equal(s.started,0,'player moved on: no forced jump');}
{const s=mk();s._titleGo=true;s.newPlayerAutoTutorial();s.run();assert.equal(s.started,0,'title already starting the tutorial');}
assert(src.includes('this.featureReveal?.(); this.newPlayerAutoTutorial?.();'));
console.log('journey 8396 ok');
