// v8.3.284: menus by keyboard
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const a=src.indexOf('const KEY_DIRS={'),b=src.indexOf('\n});',a)+4;assert(a>0&&b>a);
const taps=[],gfx=()=>{const g={active:true,visible:false,setScrollFactor:()=>g,setDepth:()=>g,clear:()=>g,setVisible:v=>{g.visible=v;return g;},lineStyle:()=>g,strokeRoundedRect:()=>g};return g;};
const ctx=vm.createContext({Game:function(){},RENDER_DPR:2,Sfx:{},Math,Object,document:{activeElement:null}});vm.runInContext(src.slice(a,b),ctx);
const mk=(o={})=>Object.assign(new ctx.Game(),{state:'menu',menuScreen:'hub',W:360,H:780,_mScroll:0,_mScrollMax:0,tapZones:[],add:{graphics:gfx},camUI:o=>o,setMenuScroll(v){this._mScroll=Math.max(0,Math.min(this._mScrollMax,v));},input:{on(){},emit:(t,p)=>{if(t==='pointerdown')taps.push([p.x/2,p.y/2]);}},handleBackKey(){this.back=1;}},o);
const z=(tag,x,y,w,h,o)=>({tag,x,y,w,h,fn(){},...o});
{ const g=mk({tapZones:[z('back',0,0,60,30,{back:true}),z('a',20,100,100,40),z('b',200,100,100,40),z('c',20,200,100,40),z('d',20,1500,100,40)],_mScrollMax:1000,menuScreen:'gear'}),at=()=>g._keyFocus?.z.tag;
  g.keyNav('ArrowDown');assert.equal(at(),'a','first key shows the frame, not on Back');g.keyNav('KeyD');assert.equal(at(),'b');g.keyNav('ArrowLeft');assert.equal(at(),'a');g.keyNav('ArrowDown');assert.equal(at(),'c');
  g.keyNav('KeyS');assert.equal(at(),'d');assert(g._mScroll>0,'scrolls to it');g.keyNav('Enter');assert.deepEqual(taps.pop(),[70,1520-g._mScroll]);
  g.keyNav('ArrowUp');g.keyNav('ArrowUp');g.keyNav('ArrowUp');assert.equal(at(),'back');
  g.tapZones=g.tapZones.map(q=>({...q}));g.keyRingTick();assert.equal(at(),'back','rebuilt screen keeps the frame');g.menuScreen='char';g.keyRingTick();assert.equal(at(),undefined);assert.equal(g._keyRing.visible,false);
  g.keyNav('Escape');assert.equal(g.back,1); }
{ const row=z('row',0,100,360,60),pill=z('pill',150,110,60,40),g=mk({tapZones:[row,pill]});g._keyFocus={z:row,x:180,y:130,st:'menu',scr:'hub'};g.keyNav('Enter');const [x,y]=taps.pop();assert(!(x>=150&&x<=210&&y>=110&&y<=150),'never presses the small button on top'); }
{ const g=mk({menuScreen:'title',tapZones:[z('',30,400,200,46),z('title_start',30,460,200,46)]});g.keyNav('Enter');assert.deepEqual(taps.pop(),[130,483],'Enter on the title starts the game');g.keyNav('Escape');assert(!g.back); }
{ const g=mk({state:'paused',_pauseBtns:[z('r',50,300,200,40),z('q',50,360,200,40)]});g.keyNav('ArrowDown');g.keyNav('ArrowDown');g.keyNav('Space');assert.deepEqual(taps.pop(),[150,380]); }
{ const n=taps.length,g=mk({tapZones:[z('a',0,0,50,50)],_adBusy:true});g.keyNav('Enter');g._adBusy=false;ctx.document.activeElement={tagName:'INPUT'};g.keyNav('Enter');g.keyNav('ArrowDown');assert.equal(taps.length,n,'ads and text boxes keep their keys');assert(!g._keyFocus); }
{ ctx.document.activeElement=null; const n=taps.length; for(const state of ['levelup','dead','rewardChoice']){ const b=[z('a',50,300,200,40)],g=mk({state,_overBtns:b,_rewardBtns:b,lvlCards:[{left:50,right:250,top:300,bottom:340}]}); for(let i=0;i<8;i++)g.keyNav('Space'); assert.equal(taps.length,n,'mashing Dash never picks on '+state); assert(!g._keyFocus); } const g=mk({state:'dead',_overBtns:[z('a',50,300,200,40)]}); g.keyNav('Enter'); g.keyNav('Enter'); assert.deepEqual(taps.pop(),[150,320],'Enter still picks'); }
console.log('key nav ok');
