const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = (name) => fs.readFileSync(path.join(__dirname, '..', 'src', name), 'utf8');
function extract(src, name) {
  const from = src.indexOf('\n  '+name+'(');
  assert.ok(from >= 0, name);
  const end = src.indexOf('\n  }', from);
  assert.ok(end > from, name);
  return src.slice(from, end+4);
}
const story = read('25-game-story-clear.js');
const hud = read('20-game-core-hud.js');
const cards = read('26-game-cards-attacks.js');
const boot = read('30-bootstrap.js');
const bootResize = boot.slice(boot.indexOf('let _rzT=null;'), boot.indexOf('function _scheduleResize'));
const mockUI = () => ({
  setOrigin(){return this;}, setText(val){this.text=val;return this;},
  add(){return this;}, removeAll(){return this;}, setVisible(){return this;},
});
function makeScene() {
  const ctx = {
    RENDER_DPR: 1.5, Stats:{card(){}}, performance:{now:()=>5000},
    Sfx:{eventLoopStop(){},ev(){},select(){},levelup(){},unlock(){}},
  };
  const shortReflow = story.slice(story.indexOf('  relayoutTutorialCards(){'),story.indexOf('  openLevelUp('));
  ctx.levelCardsDrop=(h,b,on)=>{assert.equal(on,false,'tutorial cards stay where they are');return 0;};
  const Scene = vm.runInNewContext('(class Game {'+shortReflow+extract(story,'openLevelUp')+
    extract(hud,'onResize')+extract(hud,'setupInput')+extract(cards,'pickCardAt')+'})',ctx);
  const game = new Scene(), handlers = {};
  const calls = {roll:0, applied:[], bubble:0, pause:0, rendered:[], faded:0};
  const opts = ['A','B','C'].map(title=>({title, apply(){calls.applied.push(title);}}));
  Object.assign(game,{
    W:97,H:172,_pad:14,state:'play',_inTutorial:true,_coach:{step:4},
    input:{on(name,fn){handlers[name]=fn;}},
    drawCoachBubble(s){assert.equal(s.id,'cards');calls.bubble++;},coachSteps(){return [{},{},{},{},{id:'cards'}];},
    lvlUp:mockUI(),add:{text(...args){const t=mockUI();t.text=args[2];return t;},rectangle:mockUI},
    physics:{pause(){calls.pause++;}},time:{now:10},drawHeldBar(){return 52;},computeViewZoom(){},
    rollUpgrades(){calls.roll++;return opts;},usesBasicAttackBuild(){return true;},newCardIntro(){return null;},
    drawReadableChoiceCard(_,o,x,y,w,h){calls.rendered.push([o.title,x,y,w,h]);},
    highlightCard(c){this.highlighted=c;},
    closeLevelUp(){this.state='play';},tweens:{killTweensOf(){},add(){calls.faded++;}},
  });
  game.lvlUp.setAlpha = ()=>game.lvlUp;
  game.setupInput();
  return {game,calls,opts,tap(card){ handlers.pointerdown({x:(card.left+card.right)*.75,y:(card.top+card.bottom)*.75,id:1,wasTouch:true}); }};
}
function assertPortraitCards(game,w,h){
  assert.equal(game.lvlCards.length,3);
  let last=0;
  for(const card of game.lvlCards){
    assert.ok(card.left >= 0 && card.right <= w);
    assert.ok(card.bottom-card.top >= 70);
    assert.ok(card.top >= last && card.bottom <= h);
    last=card.bottom;
  }
}
test('tutorial first draft recovers from a transient sliver; both visual and touch bounds use the settled viewport',()=>{
  const {game,calls,opts,tap}=makeScene();
  game.openLevelUp();
  assert.ok(game.lvlCards[0].right-game.lvlCards[0].left<100);
  game.onResize({width:750,height:1326});
  assertPortraitCards(game,500,884);
  assert.deepEqual(calls.rendered.slice(-3).map(r=>r[0]),['A','B','C']);
  for(let i=0;i<3;i++){
    const c=game.lvlCards[i], [,x,y,w,h]=calls.rendered.slice(-3)[i];
    assert.equal(c.left,x);assert.equal(c.top,y);assert.equal(c.right,x+w);assert.equal(c.bottom,y+h);
    assert.equal(c.opt,opts[i]);
  }
  assert.equal(calls.roll,1);assert.equal(calls.pause,1);assert.equal(calls.bubble,1);assert.equal(calls.faded,1);
  assert.equal(game.levelCardReadyAt,310);
  game.time.now=500;
  let c=game.lvlCards[1];
  tap(c);
  assert.deepEqual(calls.applied,[]);
  game.onResize({width:540,height:960});
  assertPortraitCards(game,360,640);
  c=game.lvlCards[1];
  assert.equal(game._pendingCardConfirm,c);assert.equal(game.highlighted,c);
  assert.equal(calls.roll,1);assert.equal(calls.pause,1);assert.deepEqual(calls.applied,[]);
  tap(c);
  assert.deepEqual(calls.applied,['B']);assert.equal(game.state,'play');
});
test('bootstrap defers the transient unplayable viewport without touching the canvas, then applies a valid resize',()=>{
  let size={w:97,h:172}, reapplied=0;const facts=[];
  const ctx={
    window:{__g:{scale:{resize:(...size)=>facts.push(size),refresh:()=>facts.push('refresh')}}},
    SAFE_INSETS:{},viewSize:()=>size,applyCanvasFit:()=>reapplied++, RENDER_BASE_DPR:1.5,
  };
  const apply=vm.runInNewContext(bootResize+'; _applyResize',ctx);
  apply();assert.deepEqual(facts,[]);assert.equal(reapplied,0);
  size={w:500,h:884};apply();assert.deepEqual(facts,[[750,1326],'refresh']);assert.equal(reapplied,1);
});
