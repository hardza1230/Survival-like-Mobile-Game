/* ---------- v8.3.257 GAME FEEL: มอนปลิวเด้งกำแพง · ระเบิดมีน้ำหนัก · ฉากสั้นบอส · คู่หูทิ้งตัว · ปิดเวฟ · สั่นเครื่อง (เจ้าของ 28 ธ.ค. "ทำครบ A ถึง E") ----------
   ภาพและเสียงล้วน: ไม่เพิ่ม/ลดดาเมจ EXP หรือของดรอป · ลดเองเมื่อเครื่องช้า (PERF.lvl) และปิดเมื่อ VFX Quality = Low */
const FEEL={
  fly:{min:140,max:260,bounce:2,cap:[12,6,0],ms:460,spin:13},
  boom:{shrink:60,push:40,pushSec:.12,chain:.45,step:.07,max:7,big:110},
  drop:{h:520,aim:150,fall:220,stop:70}, miniHold:250, bossHold:520,farewell:{min:2600,max:5500,tail:550,guard:900,pan:420,zoom:1.7,bar:.09}, wave:{ms:800,cap:[36,18,0]},
  buzz:{crit:15,mini:40,boss:[40,70,40,70,120]}, buzzGap:250
};
const LOCK_RUN_MS=3000,LOCK_HUB_MS=6000;   // v8.3.264 ตัวกันค้าง
const FEEL_KEEP=['isBoss','isMini','isElite','isDummy','_waveObjectiveTarget','_wispRaider','_mimic','_hcTag','_hcBrute','_huntFlee','_hunter','_huntCaptain','_fogShade','_fogWraith','_gpFoe','_golem','_c1Pinata','_c1Miner','_missionDeathArt','_fleeing'];
Object.assign(Game.prototype,{
  feelOn(){ return (Save.data?.settings?.vfx??1)!==0&&PERF.lvl<2&&!!this.tweens&&!!this.add?.image; },
  scenesOn(){ return Save.data?.settings?.scenes!==false&&!this._inTutorial; },
  /* E สั่นเครื่อง: แอป Android ต้องมีสิทธิ์ VIBRATE (scripts/set-android-landscape.mjs) · เครื่องไม่รองรับ = เงียบ */
  buzz(k){ if(Save.data?.settings?.haptic===false||typeof navigator==='undefined'||!navigator.vibrate)return false; const now=performance.now(); if(k==='crit'&&now-(this._buzzAt??-1e9)<FEEL.buzzGap)return false; this._buzzAt=now; try{ return navigator.vibrate(FEEL.buzz[k]); }catch(e){ return false; } },

  /* A มอนปลิว: kind 1 คริ · 2 ระเบิด · 3 Unique → คืน false = ตายแบบเดิม */
  koKind(e,crit){ if(this._boomAt)return 2; if(crit)return 1; const c=this._uqCrowd,T=this.elapsed||0; return this._uqHit||(c&&c.hit?.has(e)&&T>=c.t&&T-c.t<=UQ_CROWD_SEC)?3:0; },
  koFly(e){ const k=this._koNow; if(!k||!this.feelOn()||!e?.visible||!e.texture?.key)return false; const L=this._koL||(this._koL=[]),F=FEEL.fly; if(L.length>=F.cap[PERF.lvl])return false;
    const p=this.player,s=k===2&&this._boomAt?this._boomAt:p,a=(Math.hypot(e.x-s.x,e.y-s.y)<4?Math.random()*TAU:Math.atan2(e.y-s.y,e.x-s.x))+(Math.random()-.5)*.5;
    const o=this.trackArtVfx(this.camWorld(this.add.image(e.x,e.y,e.texture.key,e.frame?.name).setOrigin(.5,.5).setScale(e.scaleX,e.scaleY).setFlipX(!!e.flipX).setDepth((e.depth||e.y)+2))); if(e.tintColor)o.setTint(e.tintColor);
    o.y=e.y-(e.displayHeight||0)*((e.originY??.5)-.5);
    L.push({o,x:o.x,y:o.y,angle:a,D:F.min+Math.random()*(F.max-F.min),s:0,t:0,n:0,sx:o.scaleX,sy:o.scaleY,spin:(Math.cos(a)<0?-1:1)*F.spin,col:e.tintColor||(STAGE_MOOD[this.stageIndex]??0xffe3ef)});
    Sfx.a45?.('ko_launch',.5,.11,.94+Math.random()*.14); return true; },
  koWall(q){ const S=(typeof SMAP!=='undefined'&&SMAP)||this._dream?.S; if(S)return taroBounceShape(q,S,14); const [x,y]=inMapPt(q.x,q.y,14); if(x===q.x&&y===q.y)return false; const vx=Math.cos(q.angle)*(x!==q.x?-1:1),vy=Math.sin(q.angle)*(y!==q.y?-1:1); q.x=x; q.y=y; q.angle=Math.atan2(vy,vx); return true; },
  koTick(dt){ const L=this._koL; if(!L?.length)return; const F=FEEL.fly;
    for(let i=L.length-1;i>=0;i--){ const q=L[i]; if(!q.o.active){ L.splice(i,1); continue; } q.t=Math.min(1,q.t+dt*1000/F.ms); const s=q.D*(1-(1-q.t)*(1-q.t)),d=s-q.s; q.s=s; q.x+=Math.cos(q.angle)*d; q.y+=Math.sin(q.angle)*d;
      let end=q.t>=1; if(this.koWall(q)){ if(++q.n>F.bounce)end=true; else { q.spin=-q.spin*1.15; q.sq=.12; this.vfxHitRing?.(q.x,q.y,0xffffff,false); Sfx.a45?.('wall_bonk',.6,.09,1+.12*(q.n-1)+Math.random()*.08); } }
      q.sq=Math.max(0,(q.sq||0)-dt); const z=q.sq/.12; q.o.setPosition(q.x,q.y-Math.sin(q.t*Math.PI)*22).setScale(q.sx*(1+.35*z),q.sy*(1-.35*z)); q.o.rotation+=q.spin*dt;
      if(end){ L.splice(i,1); const {x,y,col}=q; q.o.destroy(); this.mochiChunks?.(x,y,col,false); this.vfxHitRing?.(x,y,col,true); Sfx.a45?.('ko_splat',.42,.1,.92+Math.random()*.2); } } },

  /* B ระเบิด: หดเข้า 60 ms → แสงขาว → คลื่นดันมอนเล็กออก 40 px · ระเบิดต่อกันเสียงไต่ขึ้น */
  boomFeel(x,y,r){ const B=FEEL.boom,t=this.elapsed||0; this._boomN=t-(this._boomT??-9)<=B.chain&&t>=this._boomT?Math.min(B.max,(this._boomN||0)+1):0; this._boomT=t;
    const v=B.push/B.pushSec,R=r+B.push; this.enemies.children.iterate(e=>{ if(!e?.active||e.isBoss||e.isMini||e.isElite||e.isDummy||e.body?.immovable||e.frozen>0||e._timeStop||e._fleeing||e._huntFlee||e._wispRaider)return; const d=Math.hypot(e.x-x,e.y-y); if(d>R||(e.knock||0)>B.pushSec)return; const a=d<4?Math.random()*TAU:Math.atan2(e.y-y,e.x-x); e.setVelocity(Math.cos(a)*v,Math.sin(a)*v); e.knock=B.pushSec; });
    if(this.feelOn()&&this.fxOk()&&this.add.circle){ const c=this.camWorld(this.add.circle(x,y,r*.8,0x3a1420,.28).setStrokeStyle(5,0xffd9a0,.9).setDepth(6)); this.tweens.add({targets:c,scale:.2,duration:B.shrink,ease:'Quad.in',onComplete:()=>{ c.destroy(); const w=this.camWorld(this.add.circle(x,y,r*.5,0xffffff,.9).setDepth(6)); this.tweens.add({targets:w,scale:1.7,alpha:0,duration:150,ease:'Quad.out',onComplete:()=>w.destroy()}); this.shockPop?.(x,y,r+B.push,0xfff0c8,5); }}); }
    if(r>=B.big&&!this._boomN)this.screenShake(110,.004);
    if(Sfx.a45?.(r>=B.big&&!this._boomN?'boom_big':'boom_chain',.55,.06,1+B.step*this._boomN)===false)Sfx.boom(); },

  /* C ฉากปิดมินิบอส / บอสนอก Story: ตัวค้าง ร้าว แล้วแตกเป็นน้ำพุขนม ระหว่างสโลว์โม · แตะ = จบสโลว์ทันที */
  killShow(e){ this._killShow=null; if(!this.scenesOn()||!this.feelOn()||!this.add.container||!e.texture?.key)return false; this._killShow=e; const boss=!!e.isBoss,x=e.x,y=e.y,hold=boss?FEEL.bossHold:FEEL.miniHold,H=e.displayHeight||120,col=boss?0xffd166:0xff9ec4;
    const c=this.trackArtVfx(this.camWorld(this.add.container(x,y).setDepth((e.depth||y)+6))),b=this.add.image(0,0,e.texture.key,e.frame?.name).setOrigin(e.originX,e.originY).setScale(e.scaleX,e.scaleY).setFlipX(!!e.flipX); c.add(b); const cy=H*(.5-(e.originY??.5));
    this.camPunch?.(boss?.2:.14,boss?900:560); this.buzz(boss?'boss':'mini'); Sfx.a45?.('boss_crack',.7,.2,boss?.85:1);
    const t0=performance.now(),iv=this.time.addEvent({delay:30,loop:true,callback:()=>{ if(!c.active){ iv.remove(false); return; } const u=Math.min(1,(performance.now()-t0)/hold); b.x=(Math.random()-.5)*(3+9*u); b.setScale(e2.sx*(1+.12*u),e2.sy*(1+.12*u)); }}),e2={sx:b.scaleX,sy:b.scaleY};
    const crack=(k)=>{ if(c.active)this.crackFx?.(c,0,cy,H*(.32+.16*k),0xfff3c4,900); }; crack(0); this.time.delayedCall(hold*.5,()=>crack(1));
    const go=()=>{ if(c._done)return; c._done=true; iv.remove(false); if(!c.active)return; c.destroy(); const Y=y+cy; this.shockPop?.(x,Y,boss?230:160,0xffffff,8); this.shockPop?.(x,Y,boss?150:110,col,9); this.burst?.(x,Y,col); this.mochiChunks?.(x,Y,0xffe3ef,true); this.lootFountain(null,x,Y,boss?18:11); this.screenShake(boss?320:200,boss?.012:.008); Sfx.a45?.(boss?'boss_burst':'mini_burst',.6,.2); Sfx.a45?.('loot_fountain',.38,.3); };
    this._killGo=go; this.time.delayedCall(hold,go); return true; },
  killShowSkip(){ if(!this._killShow||!this._slowmo)return false; this._killGo?.(); this._killShow=null; this._slowmoN=(this._slowmoN||0)+1; this._slowmo=false; this._isHitStop=false; this.setGameSpeed(this.gameSpeed||1); return true; },
  /* น้ำพุขนม (ภาพ) · root = ชั้น UI, null = สนาม */
  lootFountain(root,x,y,n){ if(PERF.lvl)n=Math.ceil(n/2); const K=['candy','ic_sugar'].filter(k=>this.textures.exists(k)); if(!K.length)return; const C=[0xffffff,0xffd166,0xff9dc4,0x9fe8ff,0xb6f0d6];
    for(let i=0;i<n;i++){ const o=this.add.image(x,y,K[i%K.length]),w=16+Math.random()*12; o.setDisplaySize(w,w*o.height/Math.max(1,o.width)).setTint(C[i%C.length]); if(root)root.add(o); else this.camWorld(o.setDepth(90020)); const dx=(Math.random()-.5)*240,up=70+Math.random()*110,dn=30+Math.random()*50,d=(i%6)*28;
      this.tweens.add({targets:o,x:x+dx,angle:360*(dx<0?-1:1),duration:680,delay:d}); this.tweens.add({targets:o,y:y-up,duration:290,delay:d,ease:'Quad.out',onComplete:()=>{ if(o.active)this.tweens.add({targets:o,y:y+dn,duration:380,ease:'Bounce.out',onComplete:()=>{ if(o.active)this.tweens.add({targets:o,alpha:0,duration:180,onComplete:()=>o.destroy()}); }}); }}); } },
  /* C ฉากจบบอส Story (ซ้อนใน renderBossVictory): ซูมเข้า สั่น ร้าว 3 จังหวะ → แตก */
  bossCrackShow(v,at,tw,x,y){ const b=v.boss,root=v.root; if(!b)return; const sx=b.scaleX,sy=b.scaleY,H=b.displayHeight||160; this.buzz('boss'); tw({targets:b,scaleX:sx*1.22,scaleY:sy*1.22,duration:FEEL.bossHold+60,ease:'Quad.in'}); tw({targets:b,x:x+5,duration:38,yoyo:true,repeat:6});
    [0,190,370].forEach((ms,i)=>at(ms,()=>{ if(root.active)this.crackFx(root,x,y,H*(.2+.1*i),0xfff3c4,FEEL.bossHold+150-ms); this.screenShake(70,.003+.002*i); Sfx.a45?.('boss_crack',.75,.05,.85+.12*i); }));
    at(FEEL.bossHold,()=>{ this.ringFx(root,x,y,H*1.1,0xffffff,420,12); this.ringFx(root,x,y,H*.8,0xffd166,560,8); if(Save.data.settings?.flash!==false){ const f=this.add.circle(x,y,H*.45,0xffffff,.85); root.add(f); tw({targets:f,scale:2.4,alpha:0,duration:260}); } this.lootFountain(root,x,y,18); this.screenShake(340,.014); Sfx.a45?.('boss_burst',.75,.2); Sfx.a45?.('loot_fountain',.4,.3); }); },
  /* v8.3.265 เจ้าของ: ตอนบอสตายมีคัตซีน + บทพูด · ทุกครั้งที่ชนะ · แตะ = ข้าม · ใช้ประโยคและเสียงเดิมของบอส */
  bossFarewell(){ if(!this.scenesOn()||typeof BOSS_STORIES==='undefined')return null; const i=this.stageIndex,text=BOSS_STORIES[i]?.release; if(!text)return null; const key=VoiceActing.lookup?.('boss'+(i+1),text),F=FEEL.farewell; return {text,key,name:STAGES[i]?.boss||'',ms:Math.max(F.min,Math.min(F.max,(A07_CATALOG[key]?.duration||F.min)+F.tail))}; },
  bossFarewellShow(v,say,add,tw,at,boss,red){ const W=this.W,H=this.H,x=W/2,y=H*.4,F=FEEL.farewell,T=say.ms,bar=Math.round(H*F.bar),Z=boss?Math.max(1,Math.min(F.zoom,W*.6/Math.max(1,boss.displayWidth),H*.36/Math.max(1,boss.displayHeight))):1;
    if(this._bossSayObj?.active)this._bossSayObj.destroy(); this._bossSayObj=null;
    const top=add(this.add.rectangle(0,red?0:-bar,W,bar,0x07040b,1).setOrigin(0)),bot=add(this.add.rectangle(0,red?H-bar:H,W,bar,0x07040b,1).setOrigin(0)); tw({targets:top,y:0,duration:F.pan,ease:'Cubic.out'}); tw({targets:bot,y:H-bar,duration:F.pan,ease:'Cubic.out'});
    if(boss){ if(red)boss.setPosition(x,y); else { tw({targets:boss,x,y,scaleX:boss.scaleX*Z,scaleY:boss.scaleY*Z,duration:F.pan,ease:'Cubic.out'}); at(F.pan+20,()=>tw({targets:boss,x:x+3,duration:70,yoyo:true,repeat:Math.max(0,Math.floor((T-F.pan-200)/140)-1)})); } }
    const ty=Math.min(H-bar-104,H*.66),st={fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',align:'center',stroke:'#160d18',strokeThickness:5},nm=add(this.add.text(x,ty,say.name,{...st,fontSize:'15px',color:'#ffd166'}).setOrigin(.5,0)),tx=add(this.add.text(x,ty+24,'“'+say.text+'”',{...st,fontSize:'19px',color:'#fff6ea',lineSpacing:3,wordWrap:{width:Math.min(W-48,440)}}).setOrigin(.5,0)),hint=add(this.add.text(x,H-bar/2,'Tap to skip',{...st,strokeThickness:0,fontSize:'12px',color:'#9d92a8'}).setOrigin(.5));
    if(!red)for(const o of [nm,tx,hint]){ o.setAlpha(0); tw({targets:o,alpha:1,duration:260,delay:F.pan*.6}); }
    VoiceActing.stop?.(); if(say.key)VoiceActing.play(this,say.key,()=>this._bossVictory===v,v);
    at(T-(red?0:140),()=>{ if(red)for(const o of [nm,tx,hint])o.setVisible(false); else tw({targets:[nm,tx,hint],alpha:0,duration:130}); }); return {x,y}; },
  bossVictorySkip(){ const v=this._bossVictory; if(!v?.started||this.state!=='cinematic')return false; if(Date.now()-(v.at0||0)>(v.say?FEEL.farewell.guard:300))this.finishBossVictory(v); return true; },

  /* v8.3.260 เจ้าของ: ฉากเต็มจอตอนใช้ Unique เอาออก · คู่หูทิ้งตัวจากฟ้า: ลำแสงชี้จุด → พุ่งลง → พื้นร้าว คลื่นแสง จอสั่น ชะงักแวบเดียว (ภาพอย่างเดียว ไม่มีดาเมจ) */
  supportDrop(sp,gx,gy,col,objs,cb){ const D=FEEL.drop,on=this.feelOn(),put=o=>{ if(o)objs.push(o); return o; }; sp.setPosition(gx,gy-D.h).setVisible(false); sp._gy=gy; sp._air=1;
    if(on){ const b=put(this.supGlow?.(gx,gy-D.h*.5,90,D.h*1.25,col,gy+1)); if(b){ b.setAlpha(0); this.tweens.add({targets:b,alpha:.85,duration:D.aim}); this.tweens.add({targets:b,alpha:0,scaleX:b.scaleX*.2,delay:D.aim+D.fall,duration:200,onComplete:()=>b.destroy()}); }
      const r=put(this.camWorld(this.add.ellipse(gx,gy-4,150,66,col,.18).setStrokeStyle(4,col,.95).setDepth(gy-1))); this.tweens.add({targets:r,scaleX:.35,scaleY:.35,duration:D.aim+D.fall,ease:'Quad.in',onComplete:()=>r.destroy()}); }
    const o={t:0}; let n=0; this.tweens.add({targets:o,t:1,delay:D.aim,duration:D.fall,ease:'Quad.in',onUpdate:()=>{ if(!sp.active)return; sp.setVisible(true); sp.y=gy-D.h*(1-o.t); sp._air=1-o.t; sp.setDepth(gy+2); if(sp._act)sp.setFrame?.(2);
        if(on&&sp.type==='Sprite'&&o.t>=n*.24&&n<4){ n++; const g=put(this.camWorld(this.add.image(sp.x,sp.y,sp.texture.key,sp.frame?.name).setOrigin(sp.originX,sp.originY).setScale(sp.scaleX*.92,sp.scaleY*1.2).setFlipX(!!sp.flipX).setTint(col).setAlpha(.5).setDepth(gy+1))); this.tweens.add({targets:g,alpha:0,duration:240,onComplete:()=>g.destroy()}); } },
      onComplete:()=>{ if(sp.active){ sp.setPosition(gx,gy).setVisible(true); } sp._gy=null; sp._air=0; if(on&&sp.active&&this.state==='play'){ this.shockPop?.(gx,gy,150,col,gy-1); this.mochiChunks?.(gx,gy-6,col,true); const c=put(this.camWorld(this.add.container(gx,gy-2).setScale(1,.55).setDepth(-99040))); this.crackFx?.(c,0,0,64,col,900); this.time.delayedCall(1000,()=>c.active&&c.destroy(true)); this.screenShake?.(180,.007); this.hitStop?.(D.stop); } cb(); }}); },
  /* v8.3.264 🐞 เจ้าของ: หลังสอน กดอะไรไม่ได้แต่ภาพยังขยับ → ตัวกันค้าง: ฉากหยุดเกมที่ไม่มีเจ้าของ หรือ Lobby ที่ไม่มีปุ่มเลย = คืนการควบคุมเอง + ส่งเหตุการณ์ soft_lock (รู้ต้นเหตุครั้งหน้า) */
  lockWatch(){ const now=Date.now(),n=this.input?.listenerCount?.('pointerdown')||0; if(this.state==='play'){ this._lkBase=n; this._lkAt=0; return; }
    const over=this._mc||this._rubyTalk?.active||this._rubyEntry?.active||this.storyLayer?.visible||this._adBusy;
    const run=this.state==='cinematic'&&!over&&!this._finishStoryCutscene&&!this._msnChoice&&!this._dealL?.active&&!this._jewelClose&&!['bossIntro','bossVictory'].includes(this.mode)&&!this.time?.paused&&n<=(this._lkBase??0);
    const hub=this.state==='menu'&&!over&&['hub','char'].includes(this.menuScreen||'hub')&&!!this.menu?.visible&&!(this.tapZones||[]).length&&!this._enteringStageArt&&!this._chestOpen&&!this._gachaBusy&&!this._craftRolling;
    if(!run&&!hub){ this._lkAt=0; return; } if(!this._lkAt||now-(this._lkSeen||now)>1500)this._lkAt=now; this._lkSeen=now; if(now-this._lkAt<(run?LOCK_RUN_MS:LOCK_HUB_MS))return; this._lkAt=0;
    try{ Tele.ev('soft_lock',{at:run?'run':'menu',scr:this.menuScreen||'',mode:this.mode||'',feat:!!this._featC?.active,fly:!!this._featFly,sup:this._supTeach|0}); }catch(e){}
    if(run){ this.state='play'; this.physics?.resume?.(); if(this.player?.active)this.cameras?.main?.startFollow?.(this.player,false,.2,.2); }
    else { this._featC?.destroy?.(); this._featC=null; this._featFly=false; this._featBusy=false; this._featQ=null; this.buildMenuScreen(); } },
  feelTap(){ if(this.bossVictorySkip())return true; this.killShowSkip(); return false; },

  /* D ปิดเวฟ: มอนธรรมดาที่เหลือกลายเป็นภาพแล้วแตกจากใกล้ไปไกลใน 0.8 วิ · ไม่นับเป็นฆ่า ไม่ให้ EXP/ของเพิ่ม · เม็ดบนพื้นกระเด้งออก (จำนวนเท่าเดิม) */
  wavePop(){ if(!this.enemies||this._inTutorial)return 0; const p=this.player,d=this._c1Combat,L=[]; this.enemies.children.iterate(e=>{ if(!e?.active||!e._waveFoe||e===this._thief||d?.event?.targets?.has?.(e)||d?.loot?.has?.(e)||FEEL_KEEP.some(k=>e[k]))return; L.push({e,d:Math.hypot(e.x-p.x,e.y-p.y)}); });
    L.sort((a,b)=>a.d-b.d); const show=this.feelOn(),cap=FEEL.wave.cap[PERF.lvl],n=Math.min(cap,L.length),far=Math.max(1,L[n-1]?.d||1);
    L.forEach((q,i)=>{ const e=q.e; let o=null; if(show&&i<cap&&e.visible){ o=this.trackArtVfx(this.camWorld(this.add.image(e.x,e.y,e.texture.key,e.frame?.name).setOrigin(e.originX,e.originY).setScale(e.scaleX,e.scaleY).setFlipX(!!e.flipX).setDepth(e.depth||e.y))); if(e.tintColor)o.setTint(e.tintColor); }
      if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation(e); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false;
      if(o){ const {x,y}=o,sx=o.scaleX,sy=o.scaleY; this.time.delayedCall(60+(FEEL.wave.ms-160)*q.d/far,()=>{ if(!o.active)return; this.tweens.add({targets:o,scaleX:sx*1.3,scaleY:sy*1.3,duration:70,onComplete:()=>{ if(!o.active)return; o.destroy(); this.mochiChunks?.(x,y,STAGE_MOOD[this.stageIndex]??0xffe3ef,false); if(i%2===0)this.glowPop?.(x,y,60,0xffe9b8,220,8); Sfx.a45?.('wave_pop',.34,.055,.9+.6*Math.min(1,i/Math.max(1,n))); }}); }); } });
    if(show){ this.shockPop?.(p.x,p.y,300,0xffe9b8,4); this.orbHop(); Sfx.a45?.('wave_end',.5,.5); } this._wavePopAt=this.time?.now||0; return L.length; },
  orbHop(){ const p=this.player; let n=0; this.orbs?.children?.iterate?.(o=>{ if(n>=30||!o?.active||o._vac||o._mag)return; const d=Math.hypot(o.x-p.x,o.y-p.y); if(d>420)return; n++; const s=o.scaleX; if(!s||this.tweens.isTweening?.(o))return; this.tweens.add({targets:o,scaleX:s*1.7,scaleY:s*1.7,duration:140,delay:d*.9,yoyo:true,ease:'Quad.out'}); }); return n; },
  /* ประตูห้องถัดไปแตก (รอให้มอนแตกหมดก่อน) */
  doorBurst(g,kind){ const wait=(this.time?.now||0)-(this._wavePopAt??-1e9)<100?FEEL.wave.ms-100:0,col={dirt:0xa9794a,pipe:0x8fc7dc,belt:0xe08a4e,ice:0xbfeaff,oven:0xff9a3c,c21:0x8fb856,c22:0xa99ae0,c23:0xffc24a,c24:0xcfe4ee,c25:0xa66ad0,c31:0xd0713a,c32:0xb5784a,c33:0xb8fff8,c34:0xe5bd55,c35:0xffd76a}[kind]||0xffe3ef; this.time?.delayedCall?.(wait,()=>{ if(!this._smap)return; for(let i=-1;i<=1;i++){ const x=g.x-Math.sin(g.a)*i*90,y=g.y+Math.cos(g.a)*i*90; this.mochiChunks?.(x,y,col,true); this.burst?.(x,y,col); } if(this.feelOn())this.shockPop?.(g.x,g.y,200,col,6); this.screenShake?.(220,.006); if(!Sfx.a46?.('door_'+kind,.7,.3)&&!Sfx.a45?.('door_break',.75,.3))this.a12?.('lg_siege_gate',.4,1); }); return wait; }
});
