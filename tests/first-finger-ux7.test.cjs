// UX fix 1: a first thumb on the right half walks too; only the area around the buttons is reserved. The tutorial hand shows the walking side.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(n){const a=src.indexOf('  '+n+'(',src.indexOf('class Game extends')),m=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(src.slice(a+1));assert(a>=0&&m,n);return src.slice(a,a+1+m.index);}
const ctx={RENDER_DPR:2,Date,Save:{data:{settings:{}}},Sfx:{unlock(){}}};vm.createContext(ctx);
const C=vm.runInContext('class S{'+['setupInput','joyStart','joyMove','joyEnd','joyBlocked','actionSide','nearControls','layoutControls','ctrlScale','coachSpotTarget'].map(method).join('\n')+'} S',ctx);
const node=()=>({visible:true,radius:36,setPosition(x,y){this.x=x;this.y=y;return this},setRadius(r){this.radius=r;return this},setVisible(){return this},setScale(){return this},setSize(){return this}});
let n=0;
for(const [W,H] of [[390,844],[360,640],[320,568]])for(const left of [false,true])for(const size of [0,1,2]){
  ctx.Save.data.settings={ctrlLeft:left,ctrlSize:size};
  const s=new C(),on={};let dashes=0,uniques=0;
  Object.assign(s,{W,H,state:'play',joy:{active:false,id:-1},joyBase:node(),joyKnob:node(),uniqueBtn:node(),uniqueTxt:node(),dashBtn:node(),dashTxt:node(),dist:(x,y,a,b)=>Math.hypot(x-a,y-b),input:{on:(k,f)=>on[k]=f},doDash(){dashes++},useCharacterSkill(){uniques++},isSniperUnique(){},isBlastUnique(){},mintChargeKind(){},uniqueCd:0});
  s.layoutControls();s.setupInput();
  const flip=x=>left?W-x:x,down=(id,x,y)=>on.pointerdown({id,x:x*2,y:y*2,isDown:true}),up=id=>on.pointerup({id});
  // first finger: both halves and the middle walk
  for(const [x,y] of [[flip(W*.25),H*.7],[W/2,H*.6],[flip(W*.75),H*.35]]){ down(1,x,y);assert(s.joy.active,`walk from ${x|0},${y|0} on ${W}x${H} left=${left} size=${size}`);on.pointermove({id:1,x:(x+30)*2,y:y*2,isDown:true});assert(s.joy.dx>.9);up(1);assert(!s.joy.active); }
  // on and just outside Dash and Unique: never a step
  for(const b of [s.dashBtn,s.uniqueBtn])for(const d of [0,b.radius+4,b.radius+20]){ down(2,b.x+(left?d:-d),b.y);on.pointermove({id:2,x:W/2*2,y:H*.4*2,isDown:true});assert(!s.joy.active,'near a button is not a step');up(2); }
  assert.equal(dashes,2);assert.equal(uniques,2);
  // while one finger walks, the button half is the action side and buttons still work
  down(3,flip(W*.25),H*.7);assert.equal(s.joy.id,3);down(4,flip(W*.75),H*.35);assert(s._actionPointers.has(4));assert.equal(s.joy.id,3);up(3);on.pointermove({id:4,x:flip(W*.2)*2,y:H*.5*2,isDown:true});assert(!s.joy.active,'an action finger never turns into the joystick');up(4);
  down(5,flip(W*.75),H*.35);down(6,s.dashBtn.x,s.dashBtn.y);assert.equal(dashes,3);assert.equal(s.joy.id,5,'Dash works while the button half walks');up(6);up(5);
  // tutorial hand: its whole swing stays on the walking half
  const c=s.coachSpotTarget('move'),lo=c.x-W*.14,hi=c.x+W*.14;assert(left?lo>W/2:hi<W/2,'hand side');assert(lo>0&&hi<W);n++;
}
assert(src.includes("this._coachSpotFinger.setPosition(p.x+k*this.W*0.14,this.H*0.62)"),'hand swings around its own spot');
console.log('First finger: walks from anywhere away from the buttons, near misses never step, Dash and Unique work beside it, tutorial hand on the walking side ('+n+' layouts) passed');
