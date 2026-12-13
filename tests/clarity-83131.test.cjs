// v8.3.131 Fun Audit clarity (owner notes 9 Dec): right-side Side Tag for Herald / Mouth / Vault / Hunt overtime
// · Crack final-wave counter · Domain stone warning · Ultimatum auto-Take label · Pantry role icons · Mirror fade flash
// · hive bees · Golem edge marks · Atlas badge on the intro card
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync(__dirname+'/../game.js','utf8');
function method(name){const at=s.indexOf('\n  '+name+'('),tail=s.slice(at+2),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at+1,at+2+next.index);}
assert(s.includes("const SIDE_TAG=true,FP_ROLE_ICON={tank:'🛡️',shooter:'🏹'};"),'config');
// Side Tag: shows, pops only on change for the same mission, hides when the mission ends or changes
const K=vm.runInNewContext('const SIDE_TAG=true,HUD_ROWS={objective:69};class K{'+method('sideTag')+'};K',{Math});
const k=new K(),tw=[];k.W=360;k._pad=8;k.tweens={add:a=>tw.push(a)};k.camUI=o=>o;
const mk=()=>{const T={text:'',visible:false,active:true,setText(t){this.text=t;},setOrigin(){},setScrollFactor(){},setDepth(){},setColor(c){this.c=c;},setPosition(x,y){this.x=x;this.y=y;},setVisible(v){this.visible=v;}};return T;};
k.add={text:()=>mk()};const o={type:'hungerHerald'};
k.sideTag(o,'💜 1/12');const T=k._sideTag;assert.equal(T.visible,true);assert.equal(T.x,350,'right edge');assert.equal(T.y,101,'under the mission row');assert.equal(tw.length,0,'no pop on first show');
k.sideTag(o,'💜 2/12');assert.equal(T.text,'💜 2/12');assert.equal(tw.length,1,'pop on change');k.sideTag(o,'💜 2/12');assert.equal(tw.length,1,'no pop when same');
k.sideTag(null);assert.equal(T.visible,false);assert.equal(T._o,null);
// callers
assert(method('hhTick').includes("this.hhUpdateTag?.(S,o.target-o.progress)")&&!method('hhTick').includes("this.sideTag?.(o,'💜"),'Herald uses one count and timer tag');
assert(method('hmTick').includes("this.sideTag?.(o,this.hmFragTag?.()||'🔮'"),'Mouth splinters tag (v8.3.132: coloured fragments)');
assert(method('ultTick').includes("this.sideTag?.(o,'⚖️ '"),'Vault tag');
const hud=method('renderWaveObjectiveHUD');assert(hud.includes("o._overtime&&!o.done&&!this.usesStoryBudget?.()&&!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))this.sideTag(o,'⏰ EXP ✕")&&hud.includes('if(!o||o.done){ this.sideTag(null);'),'overtime tag + hide');
// labels
assert(method('hungerCrackHud').includes("'Final wave '+Math.max(1,c.fwN||0)+'/'+HC_FINAL_WAVES"),'Crack final waves');
assert(s.includes("'Uses 1 🪨 · spent even if you fall'"),'Domain warning');
assert(method('ultTick').includes('S.dt-=dt;if(S.dt<=0)this.ultFinish(o,S,\'take\')'),'Ultimatum auto Take');
assert(s.includes("FP_ROLE_ICON[role])||null,mk=!cap&&k%5===2"),'Pantry role icons');
assert(s.includes("m.t?.setAngle?.(blk?Math.sin(S.t*38)*4:0)"),'Mirror fade shake');
assert(s.includes("kind==='hive'?[0,1].map(()=>this.sigText(q.x,q.y-40,'🐝',18))"),'hive bees');
assert(method('ggTick').includes('this.missionEdgeMarks?.(S.carriers.filter('),'Golem edge marks');
// edge marks: only off-screen points, max 4, the rest hidden
const E=vm.runInNewContext('class K{'+method('missionEdgeMarks')+'};K',{Math,Phaser:{Math:{Clamp:(v,a,b)=>Math.max(a,Math.min(b,v))}}});
const e=new E();e.W=360;e.H=780;e._pad=8;e.cameras={main:{worldView:{x:0,y:0,width:360,height:780}}};e.camUI=o=>o;e.add={text:()=>mk()};
e.missionEdgeMarks([{x:100,y:100,em:'🧪'},{x:-500,y:300,em:'🫀'},{x:900,y:2000,em:'🍰'}]);assert.equal(e._edgeMarks.length,2,'on-screen point skipped');
assert.equal(e._edgeMarks[0].x,34);assert.equal(e._edgeMarks[1].y,630);e.missionEdgeMarks(null);assert(e._edgeMarks.every(t=>!t.visible));
// Atlas badge
const A=vm.runInNewContext('const MA_TREE=[[{em:"⏳"},{em:"💠"}],[{em:"🔥"},{em:"🎁"}],[{em:"🎰"},{em:"👑"}]];function maData(){return {nodes:{hunt:[1,1,2]}}};class K{maActive(){return true;}'+method('maBadge')+'};K',{});
assert.equal(new A().maBadge('hunt'),'⏳🔥👑');assert.equal(new A().maBadge('fill'),'');
assert(method('missionIntro').includes("{t:'🌳 Atlas '+this.maBadge(o.type)"),'intro card badge');
console.log('clarity-83131 ok');
