'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const files = {
  lobby: '21-game-menu-hub.js',
  roster: '22-game-menu-heroes-expedition-forge.js',
  skills: '27-game-hero-skills.js'
};
function method(file, name) {
  const source = fs.readFileSync(path.join(__dirname, '../src', files[file]), 'utf8');
  const match = new RegExp('^  '+name+'\\([\\s\\S]*?(?=^  [a-zA-Z_$][\\w$]*\\(|^  /\\*|^  //)', 'm').exec(source);
  assert.ok(match, 'missing method '+name);
  return match[0];
}

function setup({bot = false} = {}) {
  const d = {tutorialDone:true, stageMastery:{0:1}, unlockedStage:1, character:'momo', settings:{}};
  const events = [], calls = [];
  let gear, open = false, equipped, ready = true, saved = 0;
  const context = vm.createContext({
    Save:{data:d, supportOpen:()=>open, supportHero:()=>equipped, equippedGearItem:()=>gear, save:()=>++saved},
    GEAR_SLOTS:[{slot:'weapon'}], SUPPORT_ON:true, isStageReady:()=>ready,
    window:{__qaBot:bot},
    Stats:{stageLab:i=>'C1-'+(i+1)}, Tele:{ev:(...e)=>events.push(JSON.parse(JSON.stringify(e)))}
  });
  const klass = vm.runInContext('(class {'
    + method('lobby','supportJourneyGoal')
    + method('roster','openSupportRosterGuide')
    + method('skills','supportFirstHintTick')
    + method('skills','recordFirstSupportCall')
    + '})',context);
  const g = new klass();
  const label = {
    active:true, width:106,
    setOrigin(){ return this; }, setScrollFactor(){ return this; }, setDepth(){ return this; },
    setPosition(x,y){ this.x=x; this.y=y; return this; }, setVisible(v){ this.visible=v; return this; }
  };
  Object.assign(g,{state:'menu', stageIndex:2, menuScreen:'hub', W:360, player:{active:true}, enemies:{}, time:{now:0}, add:{text(){calls.push('text');return label;}}, buildMenuScreen(){calls.push('rebuild');}});
  return {g,d,events,calls,label, open(v){open=v;}, equip(v){equipped=v;}, gear(v){gear=v;}, ready(v){ready=v;}, saved(){return saved;}};
}

test('C1-2 support goal appears after first real equipment and observes progression',()=>{
  const x=setup(), {g,d}=x;
  assert.equal(g.supportJourneyGoal(),null);
  x.gear({grade:'start'});
  assert.equal(g.supportJourneyGoal(),null);
  x.gear({grade:'common'});
  assert.equal(g.supportJourneyGoal(),'battle');
  x.ready(false);
  assert.equal(g.supportJourneyGoal(),null);
  x.ready(true);
  x.open(true);
  d.stageMastery[1]=1;
  assert.equal(g.supportJourneyGoal(),'setup');
  x.equip('mint');
  assert.equal(g.supportJourneyGoal(),null);
  x.equip(null);
  d.settings.noRuby=true;
  assert.equal(g.supportJourneyGoal(),null);
  delete d.settings.noRuby;
  d.supTaught=1;
  assert.equal(g.supportJourneyGoal(),null);
});

test('setup action routes to existing roster coach, without setting any hero',()=>{
  const x=setup(), {g,d,calls}=x;
  g._heroesTab='talents';
  assert.equal(g.openSupportRosterGuide(),false);
  x.open(true);
  assert.equal(g.openSupportRosterGuide(),true);
  assert.equal(g.menuScreen,'char');
  assert.equal(g._heroesTab,'roster');
  assert.equal(d.support,undefined);
  assert.deepEqual(calls,['rebuild']);
});

test('first-ready play hint is nonmodal, pauses with game, expires and does not repeat',()=>{
  const x=setup(), {g,d,label,calls}=x, b={x:22,y:300,radius:22};
  g.state='play';
  g.supportFirstHintTick(false,b);
  assert.deepEqual(calls,[]);
  d.settings.noRuby=true;
  g.supportFirstHintTick(true,b);
  assert.deepEqual(calls,[]);
  d.settings.noRuby=false;
  g.supportFirstHintTick(true,b);
  assert.equal(label.visible,true);
  assert.equal(label.x,58);
  assert.equal(label.y,260);
  g.state='paused';
  g.time.now=10000;
  g.supportFirstHintTick(true,b);
  assert.equal(label.visible,false);
  g.state='play';
  g.supportFirstHintTick(true,b);
  assert.equal(label.visible,true);
  for(let i=0;i<70;i++){g.time.now+=100;g.supportFirstHintTick(true,b);}
  assert.equal(label.visible,false);
  assert.equal(d.supFirstHintDone,true);
  assert.equal(x.saved(),1);
  g.supportFirstHintTick(true,b);
  assert.equal(label.visible,false);
});

test('first landed support emits the stage-tagged event once; no telemetry for training or QA bot',()=>{
  const x=setup(), {g,d,events}=x;
  g._inTutorial=true;
  g.recordFirstSupportCall('mint');
  assert.deepEqual(events,[]);
  g._inTutorial=false;
  d.settings.noRuby=true;
  g.recordFirstSupportCall('mint');
  g.recordFirstSupportCall('taro');
  assert.deepEqual(events,[['support_first_call',{support:'mint'},'C1-3']]);
  assert.equal(x.saved(),1);
  const y=setup({bot:true});
  y.g.recordFirstSupportCall('mint');
  assert.deepEqual(y.events,[]);
  assert.equal(y.d.supFirstCalled,undefined);

  const source=fs.readFileSync(path.join(__dirname,'../src',files.skills),'utf8');
  assert.match(source,/arc\(sp\.x,sp\.y,gx,gy,SUPPORT_JUMP_MS,90,\(\)=>\{ if\(!alive\(\)\)\{ done\(true\); return; \}\s+if\(typeof SUPPORT_MANUAL!=='undefined'&&SUPPORT_MANUAL\)this\.recordFirstSupportCall\(id\)/);
});
