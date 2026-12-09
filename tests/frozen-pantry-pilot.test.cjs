const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/../src/24-game-missions.js','utf8');
const method=name=>{
  const a=src.indexOf('\n  '+name+'(');
  assert.ok(a>=0,name);
  const tail=src.slice(a+1);
  return tail.slice(0,tail.slice(2).search(/\n  [\w$]+\(/)+2);
};
const K=vm.runInNewContext('class K{'+['fpPilotOn','fpRewardTier','fpPilotRole','fpPilotCue','fpPilotHUD','fpArmyBonus','fpResolve'].map(method).join('\n')+'};K');
const sc=new K();
for(let stage=0;stage<15;stage++){ sc.stageIndex=stage;sc._v83Run=true;assert.equal(sc.fpPilotOn(),stage===3); }
sc.stageIndex=3;sc._storyReplay=true;assert.equal(sc.fpPilotOn(),true);
for(const flag of ['recipeMode','riftMode','bossRush','_inTutorial']){ sc[flag]=true;assert.equal(sc.fpPilotOn(),false,flag);sc[flag]=false; }
sc._v83Run=false;assert.equal(sc.fpPilotOn(),false);
for(const total of [15,23,30,45]) {
  const min=Math.ceil(total*.5),max=Math.ceil(total*.8);
  assert.equal(sc.fpRewardTier(min-1,total),null);assert.equal(sc.fpRewardTier(min,total),'transmute');
  assert.equal(sc.fpRewardTier(max-1,total),'transmute');assert.equal(sc.fpRewardTier(max,total),'gear');
}
const makeText=(x,y,str,style)=>({x,y,str,style,active:true,visible:true,setOrigin(){return this},setDepth(){return this},setScrollFactor(){return this},setAlpha(a){this.alpha=a;return this},setText(str){this.str=str;this.textCalls=(this.textCalls||0)+1;return this},setPosition(x,y){this.x=x;this.y=y;return this},setWordWrapWidth(w){this.wrap=w;return this},setVisible(v){this.visible=v;return this}});
const calls=[];sc.W=320;sc.H=600;sc.add={text:makeText};sc.camUI=x=>{x.screen=true};sc.time={delayedCall(ms,fn){calls.push([ms,fn]);}};
const S={pilot:false,phase:'paint',full:true,T:7.1,st:Array.from({length:23},(_,i)=>({fill:i<18?1:0,state:'frozen'})),cr:[{fill:1},{fill:0}]};
sc.fpPilotHUD(S);assert.equal(S.pilotHud,undefined);
S.pilot=true;sc.sigAdd=x=>{(S.objs||(S.objs=[])).push(x);return x;};
const cues=['captain','tank','shooter','general'].map((role,i)=>sc.fpPilotCue(S,50,100,role,100+i));
assert.deepEqual(new Set(cues.map(c=>c.str.split(' ')[1])),new Set(['Captain','Tank','Shooter','General']));
assert.equal(sc.fpPilotCue(S,50,100,'fast',110),null);
assert.ok(cues.every(c=>c.alpha===0));
calls[0][1]();assert.equal(cues[0].alpha,1);
sc.fpPilotHUD(S);assert.match(S.pilotHud.str,/18\/23 statues · 1\/2 crates · 8s/);
assert.match(S.pilotHud.str,/12 defeats → Twist Cream\n19 defeats → Gear box/);
assert.match(S.pilotHud.str,/Route can earn Twist Cream/);
assert.equal(S.pilotHud.screen,true);assert.equal(S.pilotHud.x,160);assert.ok(S.pilotHud.wrap<=sc.W-44);
sc.fpPilotHUD(S);assert.equal(S.pilotHud.textCalls,1,'no repeated render for same state');
S.st[18].fill=1;sc.fpPilotHUD(S);assert.match(S.pilotHud.str,/Route can earn Gear box/);
S.phase='fight';S.fight=13.9;for(let k=0;k<12;k++)S.st[k].state='done';
calls[1][1]();assert.equal(cues[1].alpha,0,'role cues do not appear after thaw');
sc.W=390;sc.fpPilotHUD(S);assert.equal(S.pilotHud.x,195);
assert.match(S.pilotHud.str,/Defeated 12\/19 thawed · 23 total · 14s/);
assert.match(S.pilotHud.str,/Bonus reached: Twist Cream/);
sc.fpResolve({roleCue:cues[0],t:{setVisible(){}}},'lost');assert.equal(cues[0].visible,false);
assert.ok(S.objs.includes(S.pilotHud),'mission cleanup owns HUD');
const drops=[];sc.player={x:0,y:0};sc.spawnLoot=()=>drops.push('gear');sc.spawnCurrencyDrop=(x,y,key)=>drops.push(key);
for(const defeats of [11,12,18,19])sc.fpArmyBonus({st:S.st},defeats);
assert.deepEqual(drops,['transmute','transmute','gear']);
