// v8.3.195 owner: support hero left standing in the next stage · one stage stuck slow · graphics memory over budget every stage
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('game.js','utf8');
const method=n=>{ const i=src.search(new RegExp('^  '+n+'\\(','m')); assert(i>=0,n); let d=0,j=src.indexOf('{',src.indexOf(')',i)); for(let k=j;k<src.length;k++){ if(src[k]==='{')d++; else if(src[k]==='}'&&!--d)return src.slice(i,k+1).trim(); } };
const fn=n=>{ const i=src.indexOf('function '+n+'('); assert(i>=0,n); let d=0; for(let k=src.indexOf('{',i);k<src.length;k++){ if(src[k]==='{')d++; else if(src[k]==='}'&&!--d)return src.slice(i,k+1); } };
const obj=(names,ctx={})=>vm.runInNewContext('({'+names.map(method).join(',\n')+'})',ctx);
{ // slow motion: hit-stop started inside the kill slow-mo must not leave the world at 35% speed
  let now=0; const q=[],after=(f,ms)=>q.push({f,at:now+ms}); const run=ms=>{ const end=now+ms; for(;;){ q.sort((a,b)=>a.at-b.at); if(!q.length||q[0].at>end)break; const t=q.shift(); now=t.at; t.f(); } now=end; };
  const g=obj(['killSlowmo','hitStop','physSpeedReset','physSpeedClear','physSpeedTick','setGameSpeed'],{Sfx:{},setTimeout:after,PHYS_SLOW_MAX_MS:2500,Math,Number});
  for(const speed of [1,2]) for(let a=0;a<900;a+=30) for(const len of [60,120,400]){ q.length=0; Object.assign(g,{gameSpeed:speed,_isHitStop:false,_slowmo:false,_msnSlow:false,_cutSlow:false,physics:{world:{timeScale:1/speed}},tweens:{timeScale:speed},time:{delayedCall:(ms,f)=>after(f,ms)},sys:{isActive:()=>true}});
    g.hitStop(60); g.killSlowmo(1); run(a); g.hitStop(len); run(3000); assert.equal(g.physics.world.timeScale,1/speed,'stuck slow, hit-stop at '+a); assert(!g._isHitStop&&!g._slowmo); g.hitStop(50); assert.equal(g.physics.world.timeScale,12); run(100); assert.equal(g.physics.world.timeScale,1/speed); }
  g.physics.world.timeScale=2.86; g.physSpeedTick(16); assert.equal(g.physics.world.timeScale,1/g.gameSpeed,'watchdog');
  g._isHitStop=true; g.physics.world.timeScale=12; for(let i=0;i<200;i++)g.physSpeedTick(16); assert(!g._isHitStop); assert.equal(g.physics.world.timeScale,1/g.gameSpeed,'held flag is released');
  g.killSlowmo(1); g.physSpeedClear(); run(3000); assert.equal(g.physics.world.timeScale,1/g.gameSpeed); assert.equal(g.tweens.timeScale,g.gameSpeed,'old timers do not touch the next stage');
}
{ // support hero is removed on leaving / entering a stage
  const g=obj(['supportClear','supportBuffEnd']),o=()=>({scene:{},destroy(){ this.scene=null; this.dead=true; }}),sp=o(),au=o(),ring=o(); let undone=0;
  Object.assign(g,{tweens:{killTweensOf(){}},_supSp:sp,_supFight:{sp},_supAura:au,_supObjs:[sp,ring],_supBusy:true,_supBuff:{undo:[()=>undone++]}}); g.supportClear();
  assert(sp.dead&&au.dead&&ring.dead&&undone===1&&!g._supBusy&&!g._supFight&&!g._supSp&&g._supEpoch===1); g.supportClear();
  assert(/this\.supportClear\?\.\(\); this\._supBusy=false; const sp=Save\.supportHero/.test(src),'stage start'); assert(/this\.state='menu'; this\.supportClear\?\.\(\)/.test(src),'menu'); assert(/\(this\._supEpoch\|0\)===_ep&&\['play'/.test(src),'old casts stop');
}
{ // half-size GPU copies: only on small-budget devices, never heroes/bosses/menu, source size unchanged
  const mk=(on)=>{ class Img{}; const calls=[],C={Phaser:{Textures:{TextureSource:function(){}}},TEX_HALF_ON:on,TEX_HALF_MIN:180000,HTMLImageElement:Img,document:{createElement:()=>({getContext:()=>({drawImage(){}})})},bootKeep:()=>false,artClass:k=>k.startsWith('c25')||k.startsWith('boss')||k.startsWith('vfx')?'stage':null,ASSET_FX:{vfx_a:1},ASSET_SHEETS:{c25_x:1,boss10_x:1,char_momo:1}};
    C.Phaser.Textures.TextureSource.prototype.init=function(){ calls.push([this.image.width,this.image.height]); this.glTexture={pixels:this.image}; }; vm.runInNewContext(fn('texHalfKey')+fn('installTexHalf')+'installTexHalf();',C); return {TS:C.Phaser.Textures.TextureSource,Img,calls}; };
  const go=(on,k,w,h)=>{ const {TS,Img,calls}=mk(on),t=new TS(),im=new Img(); im.width=w; im.height=h; Object.assign(t,{image:im,width:w,height:h,texture:{key:k},renderer:{gl:{}}}); t.init({}); assert.equal(t.image,im); assert.equal(t.width,w); return [calls[0][0],t._gpuDiv||1]; };
  assert.deepEqual(go(true,'c25_x',1536,1024),[768,4]); assert.deepEqual(go(true,'vfx_a',2048,256),[1024,4]);
  for(const k of ['boss10_x','char_momo'])assert.deepEqual(go(true,k,1536,1024),[1536,1]); assert.deepEqual(go(true,'c25_x',256,256),[256,1]); assert.deepEqual(go(false,'c25_x',1536,1024),[1536,1]);
}
assert(/unitC\),damage:base\.unitD\*\.21,/.test(src),'owner: Sentry -30%');
console.log('support/slow/half-texture v8.3.195: PASS');
