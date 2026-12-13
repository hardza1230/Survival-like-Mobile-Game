// v8.3.149 owner bugs: (1) Escort the Wisp (C2-1) left the field empty once the wave Reserves ran out, and raiders could not spawn either.
// (2) The landing Support character had no foot shadow.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(require('path').join(__dirname,'..','game.js'),'utf8');
function method(n){const at=src.indexOf('  '+n+'('),tail=src.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,n);return src.slice(at,at+1+next.index);}
const C=vm.runInNewContext('class C{'+['usesStoryBudget','storyTimedSwarm','storyLiveCap','storyCanSpawn','drawShadows'].map(method).join('\n')+'}C',{Math,STORY_WAVE_PLAN:[{live:14},{live:16},{live:18},{live:20},{live:22}]});
function scene(type,live){const s=new C();Object.assign(s,{stageIndex:5,mode:'wave',waveIndex:1,maxLive:20,waveTimer:30,_storyBudget:{spawned:50,quota:50,done:false},waveObjective:{type,done:false},enemies:{countActive:()=>live,children:{iterate(){}}}});return s;}
// Reserves spent: Escort still refills to 8 foes, other missions keep the old rule
assert.equal(scene('purge',0).storyCanSpawn(false,'fast'),true);
assert.equal(scene('purge',7).storyCanSpawn(false,'fast'),true);
assert.equal(scene('purge',8).storyCanSpawn(false,'fast'),false);
assert.equal(scene('capture',0).storyCanSpawn(false,'fast'),false);
{const s=scene('purge',0);s.waveObjective.done=true;assert.equal(s.storyCanSpawn(false,'fast'),false);}
{const s=scene('purge',0);s.mode='boss';assert.equal(s.storyCanSpawn(false,'fast'),false);}
// Support shadow: drawn at the ground line, smaller while in the air, gone without a support sprite
function shadowScene(sup){const calls=[];const g={clear(){},fillStyle(c,a){calls.push(['style',a]);},fillEllipse(x,y,w,h){calls.push(['ell',x,y,w,h]);}};
 const s=new C();Object.assign(s,{shadowG:g,player:{x:0,y:0},crates:{children:{iterate(){}}},heals:{children:{iterate(){}}},_supSp:sup});s.drawShadows();return calls.filter(c=>c[0]==='ell');}
assert.equal(shadowScene(null).length,1);
{const e=shadowScene({active:true,visible:true,alpha:1,x:70,y:200});assert.equal(e.length,2);assert.equal(e[1][1],70);assert.equal(e[1][2],197);assert(e[1][3]>40);}
{const e=shadowScene({active:true,visible:true,alpha:1,x:70,y:110,_gy:200,_air:1});assert.equal(e[1][2],197);assert(e[1][3]<30);}
assert.equal(shadowScene({active:false,x:0,y:0}).length,1);
// hooks stay wired
assert(/this\._supSp=sp;/.test(src)&&/done=\(fail\)=>\{ this\._supBusy=false; this\._supSp=null;/.test(src));
console.log('escort-spawn-support-shadow-83149 ok');
// v8.3.150 owner: wave quota removed — Story keeps refilling to the live cap until the wave settles; boss adds keep their quota
{const Q=vm.runInNewContext('class C{'+['usesStoryBudget','storyTimedSwarm','storyLiveCap','storyCanSpawn'].map(method).join('\n')+'}C',{Math,STORY_WAVE_QUOTA_OFF:true,STORY_WAVE_PLAN:[{live:14},{live:16},{live:18},{live:20},{live:22}]});
 const mk=(type,live,extra={})=>Object.assign(new Q(),{stageIndex:5,mode:'wave',waveIndex:1,maxLive:30,waveTimer:30,_storyBudget:{spawned:999,quota:50,done:false},waveObjective:{type,done:false},enemies:{countActive:()=>live,children:{iterate(){}}}},extra);
 assert.equal(mk('capture',3).storyCanSpawn(false,'fast'),true);
 assert.equal(mk('hunt',3).storyCanSpawn(false,'fast'),true);
 assert.equal(mk('capture',40).storyCanSpawn(false,'fast'),false);   // live cap still applies
 {const s=mk('capture',3);s._storyBudget.done=true;assert.equal(s.storyCanSpawn(false,'fast'),false);}   // settled wave stays quiet
 {const s=mk('capture',3,{mode:'boss'});s._storyBudget.bossAdds=true;assert.equal(s.storyCanSpawn(false,'fast'),false);}   // boss adds keep their own quota
 assert(/const STORY_WAVE_QUOTA_OFF=true;/.test(src));}
console.log('wave-quota-off-83150 ok');
