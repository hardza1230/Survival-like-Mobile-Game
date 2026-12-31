// v8.3.253 + v8.3.254 owner: boss moves are real damage that armor and HP reduce, with a 5% / 10% minimum · 0.2 s of safety after a hit · steady healing capped at 1.5% a second in boss fights
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'(')+1;assert(at>0,name);const tail=s.slice(at+1),next=/\n  (?:async )?[A-Za-z_]\w*\([^\n]*\)\s*\{|\n  \/\*/.exec(tail);return s.slice(at,at+1+next.index).replace(/,\s*$/,'');}
const line=n=>{const m=new RegExp('^const '+n+'\\b.*$','m').exec(s);assert(m,n);return m[0];};
const ctx={Math,Number,DMG_TAKEN_FLOOR:.3,armorDamageMultiplier:p=>100/(100+(p.armor||0)),CF:{hurt:0},Sfx:{hurt(){}}};vm.createContext(ctx);
vm.runInContext([line('HURT_SAFE'),line('HURT_IFRAME_MUL'),line('DREAM_HIT'),line('DREAM_HP'),line('BOSS_HEAL_CAP'),'class G{'+['hurtPlayer','mobHurt','bossBite','bossHit','healCap'].map(method).join('\n')+'\n}','this.G=G;this.DMG=DREAM_DMG;this.HP=DREAM_HP;'].join('\n'),ctx);
const n=()=>{},mk=(o={})=>{const g=new ctx.G();Object.assign(g,{state:'play',mode:'boss',character:'momo',stageIndex:7,_dream:{boss:true},boss:{active:true,dmg:138},arenaDmg:()=>58,player:{x:0,y:0,hp:1446,maxhp:1446,armor:97,dmgTakenMul:.9,iframe:0,active:true,setTintFill:n,clearTint:n},
  consumeShell:()=>false,cocoaGuard:()=>1,condTakenMul:()=>1,_noteHit:n,charPassiveOnHurt:n,screenShake:n,poseFlash:n,vfxHurtFlash:n,vfxHitRing:n,time:{delayedCall:n},die:n},o);return g;};
const near=(a,b,m)=>assert(Math.abs(a-b)<1e-6,m+': '+a+' vs '+b),lost=(g,f)=>{f(g);return (g.player.maxhp-g.player.hp)/g.player.maxhp;};
const pl=(hp,armor)=>Object.assign(mk().player,{hp,maxhp:hp,armor}),at=(lv,hp,armor,raw)=>lost(mk({boss:{active:true,dmg:138*1.15**(lv-1)},player:pl(hp,armor)}),g=>g.hurtPlayer(raw,.5));
assert(Math.abs(at(1,752,45,66)-.12)<.002,'Rank 6 normal move at Level 1');assert(Math.abs(at(1,752,45,124)-.25)<.003,'Rank 6 heavy move at Level 1');
assert(Math.abs(at(8,1433,97,66)-.123)<.002,'Rank 12 normal at Level 8');assert(Math.abs(at(8,1433,97,300)-.257)<.003,'Rank 12 heavy at Level 8');
assert(at(8,1433,39,300)>at(8,1433,97,300)*1.35,'Weave armor matters');assert(at(8,809,97,300)>at(8,1433,97,300)*1.7,'Weave HP matters');
near(at(1,5000,300,66),.05,'minimum normal');near(at(1,5000,300,124),.10,'minimum heavy');
assert(lost(mk(),g=>g.hurtPlayer(11,.28))<.01,'puddle tick keeps its small damage');
assert(lost(mk(),g=>g.mobHurt(66,.5))<.03,'foes are not boss moves');
{const g=mk();g.mobHurt(5,.5);assert.equal(g._mobHit,false);assert.equal(g._hitMin,0);}
const story={_dream:null,_v83Run:true};
near(lost(mk(story),g=>g.hurtPlayer(50,.5)),.05,'Story minimum normal');near(lost(mk(story),g=>g.hurtPlayer(124,.5)),.10,'Story minimum heavy');
assert(lost(mk({...story,stageIndex:0}),g=>g.hurtPlayer(50,.5))<.03,'C1-1 has no minimum');assert(lost(mk({...story,mode:'wave'}),g=>g.hurtPlayer(50,.5))<.03,'only in boss fights');
{const g=mk({...story,player:pl(200,0)});g.hurtPlayer(50,.5);near(200-g.player.hp,45,'Story raw damage unchanged');}
for(const o of [{},story]){const g=mk(o);g.player.hp=500;g.elapsed=10;let sum=0;for(let k=0;k<40;k++){const h=g.healCap(g.player.maxhp*.01);g.player.hp+=h;sum+=h;g.elapsed+=.02;}near(sum,1446*.015,'1.5% a second');g.elapsed=11.1;assert(g.healCap(5)===5,'next second');g.mode='wave';assert.equal(g.healCap(400),400,'waves have no cap');}
assert.equal(mk({_dream:null}).healCap(400),400,'other modes have no cap');
for(const [o,want] of [[{},.2],[{_dream:null,_v83Run:true},.2],[{_dream:null},.4]]){const g=mk(o);g.hurtPlayer(66,.5);near(g.player.iframe,want,'safe time');}
near(ctx.HP(8),1.12**7,'HP growth');near(ctx.DMG(8),1.15**7,'damage growth');
const touch=method('touchEnemy');assert(touch.includes('if((this._dream||this._v83Run)&&!bigTouch)this.player.iframe=this.hurtSafe?.()??HURT_SAFE;'));assert(touch.includes('this.player.maxhp*DREAM_HIT.heavy')&&touch.includes('_bt&&this._dream?DREAM_HIT.heavyRaw:1'));
assert((s.match(/this\.healCap\?\.\(/g)||[]).length>=12&&s.includes('if(s.healCap)amount=s.healCap(amount);'),'every steady heal goes through the cap');
assert(method('hitByFoe').includes('if(bs)this.hurtPlayer(b.dmg||10,0.5); else this.mobHurt(b.dmg||10,0.5);'));
assert(/amount\*=1-Math\.min\(FORGE_DR_CAP,reduction\);if\(s\._hitMin>0\)amount=Math\.max\(amount,s\._hitMin\);/.test(s),'minimum lands before barriers');
console.log('ok boss bite');
