const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const t=src.split('\n  '+n+'(')[1];assert.ok(t,n);return n+'('+t.split(/\n  (?:[A-Za-z_$][\w$]*\(|\/\*)/)[0];};
const C=vm.runInNewContext('class K{'+['fpActive','fpBtnOver','fpBtnHit','stackRun','fpTick'].map(method).join('\n')+'};K');
function fixture(stack){
 const s=new C(),o={type:'frozenPantry',done:false},S={type:'frozenPantry',phase:'seek',x:100,y:200,btn:{x:195,y:612,visible:true,active:true,scaleX:1.06,scaleY:1.06,setPosition(x,y){this.x=x;this.y=y;},setVisible(v){this.visible=v;}},btnR:{w:210,h:54}};
 const mainO={type:'fill'},mainS={type:'fill'},mainG={},stackG={},p={x:195,y:612,id:9},calls=[];
 Object.assign(s,{state:'play',player:{x:100,y:200},W:390,H:844,fpOpen(a,b){
  calls.push([a,b,this.waveObjective,this._sig,this.objNodeG,!!this._stackSwap]);
  b.phase='paint';b.btn.setVisible(false);
 },sigNear:()=>true});
 if(stack){s.waveObjective=mainO;s._sig=mainS;s.objNodeG=mainG;s._stack={o,S,g:stackG};}
 else{s.waveObjective=o;s._sig=S;s.objNodeG=mainG;}
 return {s,o,S,p,calls,mainO,mainS,mainG,stackG};
}
test('C1-4 stacked button opens through the stack S state and restores all primary context',()=>{
 const {s,o,S,p,calls,mainO,mainS,mainG,stackG}=fixture(true);
 assert.equal(s.fpBtnOver(p),true);assert.equal(s.fpBtnHit(p),true);assert.deepEqual(calls,[[o,S,o,S,stackG,true]]);
 assert.equal(S.phase,'paint');assert.equal(s.waveObjective,mainO);assert.equal(s._sig,mainS);assert.equal(s.objNodeG,mainG);
 assert.equal(s._actionPointers.has(p.id),true);assert.equal(s.fpBtnHit(p),false);assert.equal(calls.length,1);
});
test('primary jar still opens; outside, hidden, paused, or expired input is ignored',()=>{
 const {s,o,S,p,calls}=fixture(false);
 assert.equal(s.fpBtnHit({x:0,y:0}),false);S.btn.visible=false;assert.equal(s.fpBtnHit(p),false);
 S.btn.visible=true;s.state='paused';assert.equal(s.fpBtnHit(p),false);
 s.state='play';o.done=true;assert.equal(s.fpBtnHit(p),false);
 o.done=false;assert.equal(s.fpBtnHit(p),true);assert.equal(calls.length,1);assert.equal(calls[0][5],false);
});
test('resized UI uses the same position and bounds for paint and touch',()=>{
 const {s,o,S}=fixture(true);s.W=320;s.H=590;s.fpTick(.01,o,S);
 assert.equal(S.btn.x,160);assert.equal(S.btn.y,358);assert.equal(s.fpBtnHit({x:160,y:358,id:4}),true);
});
