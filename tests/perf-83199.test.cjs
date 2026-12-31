// v8.3.199 owner (perf + bug hunt): A same-value text style calls skip the redraw · B one reduced-motion query · C off-screen EXP orbs are not drawn · D bots can answer the Jewel and curse popups
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync('game.js','utf8');
const body=(head)=>{const at=src.indexOf(head);assert(at>=0,head);let i=src.indexOf('{',at),d=0,j=i;for(;j<src.length;j++){if(src[j]==='{')d++;else if(src[j]==='}'&&!--d)break;}return src.slice(at,j+1);};
// A
{ const skip=vm.runInNewContext('('+body('function textStyleSkipSame(P)')+')'); let n=0;
  class St{constructor(){this.parent={id:1};this.color='#fff';this.maxLines=0;this.wordWrapWidth=null;this.wordWrapUseAdvanced=false;this.resolution=1;this.align='left';this.backgroundColor=null;}
    up(){n++;return this.parent;} setColor(c){this.color=c;return this.up();} setFill(c){this.color=c;return this.up();} setBackgroundColor(c){this.backgroundColor=c;return this.up();} setResolution(r){this.resolution=r;return this.up();}
    setAlign(a='left'){this.align=a;return this.up();} setMaxLines(m=0){this.maxLines=m;return this.up();} setWordWrapWidth(w,a=false){this.wordWrapWidth=w;this.wordWrapUseAdvanced=a;return this.up();}}
  skip(St.prototype); const s=new St();
  assert.equal(s.setColor('#fff'),s.parent,'still chainable'); s.setMaxLines(0); s.setResolution(1); s.setAlign('left'); assert.equal(n,0,'same value = no redraw');
  s.setColor('#f00'); assert.equal(s.color,'#f00'); s.setWordWrapWidth(100,true); s.setWordWrapWidth(100,true); s.setWordWrapWidth(100); s.setMaxLines(2); s.setResolution(3); assert.equal(n,5,'new value still redraws');
  assert(src.includes('textStyleSkipSame(Phaser.GameObjects?.TextStyle?.prototype);')); }
// B
{ let calls=0; const q={matches:false},ctx={window:{matchMedia(){calls++;return q;}}}; const K=vm.runInNewContext('(class{'+body('hubMotionAllowed(){')+'})',ctx),k=new K();
  for(let i=0;i<50;i++)assert.equal(k.hubMotionAllowed(),true); assert.equal(calls,1,'query made once'); q.matches=true; assert.equal(k.hubMotionAllowed(),false,'live setting still followed'); }
// C
{ const K=vm.runInNewContext('(class{'+body('orbCull(o,off){')+'})'),k=new K(); const sp=()=>({visible:true,scene:{},setVisible(v){this.visible=v;return this;},setPosition(x,y){this.x=x;this.y=y;return this;}});
  const log=[],o=Object.assign(sp(),{x:5,y:6,_shDy:2,_sh:sp(),anims:{currentAnim:{},pause(){log.push('p');},resume(){log.push('r');}}});
  k.orbCull(o,true); assert(!o.visible&&!o._sh.visible&&o._cull); k.orbCull(o,true); k.orbCull(o,false); assert(o.visible&&o._sh.visible&&!o._cull,'orb and shadow come back'); assert.equal(o._sh.y,8); assert.equal(log.join(''),'ppr');
  assert(src.includes('if(off&&!o._vac&&this.dist(o.x,o.y,this.player.x,this.player.y)>=pickR)')&&src.includes('const pickR=this.wardPick?.(dt)??this.player.pickup;'),'magnet and wide pickup still pull off-screen orbs'); }
// D
{ const b=fs.readFileSync('scripts/qa-bots.cjs','utf8'); assert(b.includes("act='jewel'")&&b.includes('s.H*.73*k')&&!b.includes('s.H*.64*k')); }
// E: Frozen Pantry as a side mission: the timer runs inside the side-mission context, so time really stops
{ const at=src.indexOf('  fpOpen(o,S){'),b=src.slice(at,at+4200); assert(b.includes('this._stack?.o===o)this.stackRun(burst)')&&b.includes("if(S.phase!=='paint'||this._sig!==S)return;"),'dome timer keeps its mission'); }
// F: floor decor outside the camera is hidden, and comes back
{ const K=vm.runInNewContext('(class{'+body('tickDecor(dt){')+'})',{DECOR_CHUNK:400,WORLD:4000,Math,Set,mulberry32:()=>()=>.5}),k=new K(); const mk=x=>({x,y:0,visible:true,setVisible(v){this.visible=v;}}),near=mk(100),far=mk(900);
  Object.assign(k,{W:360,H:780,viewZoom:1,player:{x:0,y:0},cameras:{main:{worldView:{x:-180,y:-390,width:360,height:780,right:180,bottom:390}}}}); const chunks=new Map(); for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)chunks.set(a+','+b,[]); chunks.set('0,0',[near,far]); k._decor={acc:0,chunks,pool:[],cfg:{}};
  k.tickDecor(.3); assert(near.visible&&!far.visible); k.cameras.main.worldView={x:700,y:-390,width:360,height:780,right:1060,bottom:390}; k.tickDecor(.3); assert(far.visible&&!near.visible); }
console.log('Perf 8.3.199: text redraw skip, motion query, off-screen EXP, bot popups passed');
