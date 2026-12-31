// v8.3.194 owner: Yuzu stood on the C1-5 boss and never died. Situation hazards passed x,y as the i-frame seconds → over a thousand seconds of immunity, carried into the next stage.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'(')+1;assert(at>0,name);const tail=s.slice(at+1),next=/\n  (?:async )?[A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return s.slice(at,at+1+next.index);}
const ctx={Math,Number,HURT_IFRAME_MUL:.8,DMG_TAKEN_FLOOR:.3,armorDamageMultiplier:()=>1,CF:{hurt:0},Sfx:{hurt(){}}};vm.createContext(ctx);
vm.runInContext('class G{'+method('hurtPlayer')+'\n}\nthis.G=G;',ctx);
const mk=()=>{const g=new ctx.G(),n=()=>{};Object.assign(g,{state:'play',mode:'wave',character:'momo',player:{x:1500,y:900,hp:100,maxhp:100,iframe:0,active:true,setTintFill:n,clearTint:n},
  consumeShell:()=>false,cocoaGuard:()=>1,condTakenMul:()=>1,_noteHit:n,charPassiveOnHurt:n,screenShake:n,poseFlash:n,vfxHurtFlash:n,vfxHitRing:n,time:{delayedCall:n},die:n});return g;};
for(const bad of [1500,-900,Math.PI,-1.2,0,NaN,Infinity,undefined]){const g=mk();g.hurtPlayer(7,bad);assert.equal(g.player.hp,93,'hit lands '+bad);assert(Math.abs(g.player.iframe-.4)<1e-9,'normal i-frame for ix='+bad+' got '+g.player.iframe);}
for(const ok of [.15,.28,.6,.8]){const g=mk();g.hurtPlayer(7,ok);assert(Math.abs(g.player.iframe-ok*.8)<1e-9,'kept '+ok);}
// callers: second argument must be a plain number (seconds), never a position or an angle
const src=fs.readdirSync('src').filter(f=>/^\d\d-.*\.js$/.test(f)).map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n');let n=0;
for(const m of src.matchAll(/this\.(?:hurtPlayer|mobHurt)(?:\?\.)?\(/g)){let i=m.index+m[0].length,d=1,arg='',args=[];for(;d;i++){const c=src[i];if('([{'.includes(c))d++;if(')]}'.includes(c))d--;if(d===0)break;if(c===','&&d===1){args.push(arg);arg='';}else arg+=c;}args.push(arg);n++;
  assert(args.length<=2,'hurtPlayer takes (dmg, seconds): '+args);if(args[1]!==undefined&&args[1]!=='ix')assert(/^\s*0?\.\d+\s*$/.test(args[1]),'i-frame must be seconds: '+args);}
assert(n>25,'callers found '+n);
// a stage always starts without leftover immunity
const at=s.indexOf('this.passives={}; this.resetRelics(); this._clearT=0;');assert(at>0&&s.slice(at-260,at).includes('this.player.iframe=0'),'reset at stage start');
// placeholder art keeps its own hitbox (62px frame)
const boss=method('spawnFinalBoss'),mini=method('spawnMiniBoss');
assert(boss.includes('this.bossBodyFit(this.stageIndex,isArt,bkey)')&&method('bossBodyFit').includes('if(!isArt){ s=2.5; r=26; o=5; }'));assert(mini.includes('if(!mArt){b.baseScale=mScale=1.7;mRadius=26;mOff=5;}'));
assert(s.includes('const rr=!mArt?22:')&&s.includes('off=!mArt?5:')&&s.includes('const sc=!mArt?1.25:'));
console.log('stuck i-frame 8.3.194: PASS');
