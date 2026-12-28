/* ---------- v8.3.257 GAME FEEL: มอนปลิวเด้งกำแพง · ระเบิดมีน้ำหนัก · ฉากสั้นบอส/Unique · ปิดเวฟ · สั่นเครื่อง (เจ้าของ 28 ธ.ค. "ทำครบ A ถึง E") ----------
   ภาพและเสียงล้วน: ไม่เพิ่ม/ลดดาเมจ EXP หรือของดรอป · ลดเองเมื่อเครื่องช้า (PERF.lvl) และปิดเมื่อ VFX Quality = Low */
const FEEL={
  fly:{min:140,max:260,bounce:2,cap:[12,6,0],ms:460,spin:13},
  boom:{shrink:60,push:40,pushSec:.12,chain:.45,step:.07,max:7,big:110},
  uqMs:900, miniHold:250, bossHold:520, wave:{ms:800,cap:[36,18,0]},
  buzz:{crit:15,mini:40,boss:[40,70,40,70,120]}, buzzGap:250
};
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
  koTick(dt){ this.uqShowPrep(); const L=this._koL; if(!L?.length)return; const F=FEEL.fly;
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
  bossVictorySkip(){ const v=this._bossVictory; if(!v?.started||this.state!=='cinematic')return false; if(Date.now()-(v.at0||0)>300)this.finishBossVictory(v); return true; },

  /* C Unique ครั้งแรกของด่าน: ฮีโร่เต็มจอ 0.9 วิ เกมหยุดรอ แตะ = ข้าม แล้วท่าออกตามปกติ */
  uqShowKey(){ const c=this.character,K=['card_'+c,'sup104_cutin_'+c]; return K.find(k=>this.realTex?.(k)); },
  uqShowPrep(){ if(this._uqPrep===this._feelRun||!this.scenesOn())return; this._uqPrep=this._feelRun; this.art96Need?.('card_'+this.character); },
  uqShow(go){ if(this._uqShown===this._feelRun||this.state!=='play'||!this.scenesOn()||!this.feelOn()||!this.add.container||this.hubMotionAllowed?.()===false)return false; const key=this.uqShowKey(); if(!key)return false; this._uqShown=this._feelRun;
    const W=this.W,H=this.H,p=this.player,ep=this._artEpoch||0,u=this.uniqueInfo?.()||{},col=u.color||CHARACTERS[this.character]?.color||0xff9ec4,root=this.camUI(this.add.container(0,0).setDepth(99980)),add=o=>{ root.add(o); return o; },tw=[],T=c=>tw.push(this.tweens.add(c));
    this.state='cinematic'; this.physics.pause(); p.setVelocity(0,0); if(this.joy){ this.joy.active=false; this.joy.dx=this.joy.dy=0; this.joyBase?.setVisible(false); this.joyKnob?.setVisible(false); }
    add(this.add.rectangle(0,0,W,H,0x0b0510,.78).setOrigin(0)); const g=add(this.add.graphics()); for(let i=0;i<22;i++){ const y=Math.random()*H,w=60+Math.random()*180; g.fillStyle(i%3?col:0xffffff,.35).fillRect(Math.random()*W*1.3-w*.3,y,w,2+Math.random()*3); } T({targets:g,x:-W*.5,duration:FEEL.uqMs});
    const card=add(this.add.image(W/2,H*.45,key)),ch=Math.min(H*.74,W*1.5),z=key.startsWith('card_')?Math.max(W/card.width,ch/card.height):W*1.25/card.width; card.setScale(z*1.25).setAlpha(0); card.x=W*.5-W*.35; T({targets:card,x:W/2,alpha:1,scale:z,duration:200,ease:'Cubic.out'}); T({targets:card,scale:z*1.05,delay:200,duration:FEEL.uqMs-200});
    const by=H*.76,band=add(this.add.graphics()); band.fillStyle(col,.95).fillPoints([{x:0,y:by-30},{x:W,y:by-52},{x:W,y:by+34},{x:0,y:by+56}],true); band.lineStyle(3,0xfff3c4,1).lineBetween(0,by-30,W,by-52).lineBetween(0,by+56,W,by+34); band.x=-W; T({targets:band,x:0,duration:180,delay:60,ease:'Cubic.out'});
    const name=(u.em||u.emoji||'')+' '+(u.name||'UNIQUE'),tx=add(this.add.text(W/2,by+2,name.trim(),{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:Math.round(Math.min(34,W*.08))+'px',color:'#ffffff',stroke:'#2a1020',strokeThickness:6,align:'center',wordWrap:{width:W*.9}}).setOrigin(.5).setAngle(-3)); this.slamFx?.(root,tx,W/2,by,col,{from:3,ms:170,delay:170,power:1.4,R:130});
    Sfx.duckBgm?.(FEEL.uqMs,.45); Sfx.a45?.('unique_show',.7,.3); let fin=false; const end=()=>{ if(fin)return; fin=true; clearTimeout(tm); if(this._uqShowEnd===end)this._uqShowEnd=null; tw.forEach(t=>t?.remove?.()); this.tweens.killTweensOf(tx); if(root.active)root.destroy(true); if(this.state!=='cinematic'||this.player!==p||(this._artEpoch||0)!==ep)return; this.state='play'; this.physics.resume(); go(); };
    const tm=setTimeout(()=>{ if(this.sys?.isActive?.()!==false)end(); },FEEL.uqMs); this._uqShowEnd=end; this._uqShowAt=performance.now(); return true; },
  feelTap(){ if(this._uqShowEnd){ if(performance.now()-this._uqShowAt>200)this._uqShowEnd(); return true; } if(this.bossVictorySkip())return true; this.killShowSkip(); return false; },

  /* D ปิดเวฟ: มอนธรรมดาที่เหลือกลายเป็นภาพแล้วแตกจากใกล้ไปไกลใน 0.8 วิ · ไม่นับเป็นฆ่า ไม่ให้ EXP/ของเพิ่ม · เม็ดบนพื้นกระเด้งออก (จำนวนเท่าเดิม) */
  wavePop(){ if(!this.enemies||this._inTutorial)return 0; const p=this.player,d=this._c1Combat,L=[]; this.enemies.children.iterate(e=>{ if(!e?.active||!e._waveFoe||e===this._thief||d?.event?.targets?.has?.(e)||d?.loot?.has?.(e)||FEEL_KEEP.some(k=>e[k]))return; L.push({e,d:Math.hypot(e.x-p.x,e.y-p.y)}); });
    L.sort((a,b)=>a.d-b.d); const show=this.feelOn(),cap=FEEL.wave.cap[PERF.lvl],n=Math.min(cap,L.length),far=Math.max(1,L[n-1]?.d||1);
    L.forEach((q,i)=>{ const e=q.e; let o=null; if(show&&i<cap&&e.visible){ o=this.trackArtVfx(this.camWorld(this.add.image(e.x,e.y,e.texture.key,e.frame?.name).setOrigin(e.originX,e.originY).setScale(e.scaleX,e.scaleY).setFlipX(!!e.flipX).setDepth(e.depth||e.y))); if(e.tintColor)o.setTint(e.tintColor); }
      if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation(e); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false;
      if(o){ const {x,y}=o,sx=o.scaleX,sy=o.scaleY; this.time.delayedCall(60+(FEEL.wave.ms-160)*q.d/far,()=>{ if(!o.active)return; this.tweens.add({targets:o,scaleX:sx*1.3,scaleY:sy*1.3,duration:70,onComplete:()=>{ if(!o.active)return; o.destroy(); this.mochiChunks?.(x,y,STAGE_MOOD[this.stageIndex]??0xffe3ef,false); if(i%2===0)this.glowPop?.(x,y,60,0xffe9b8,220,8); Sfx.a45?.('wave_pop',.34,.055,.9+.6*Math.min(1,i/Math.max(1,n))); }}); }); } });
    if(show){ this.shockPop?.(p.x,p.y,300,0xffe9b8,4); this.orbHop(); Sfx.a45?.('wave_end',.5,.5); } this._wavePopAt=this.time?.now||0; return L.length; },
  orbHop(){ const p=this.player; let n=0; this.orbs?.children?.iterate?.(o=>{ if(n>=30||!o?.active||o._vac||o._mag)return; const d=Math.hypot(o.x-p.x,o.y-p.y); if(d>420)return; n++; const s=o.scaleX; if(!s||this.tweens.isTweening?.(o))return; this.tweens.add({targets:o,scaleX:s*1.7,scaleY:s*1.7,duration:140,delay:d*.9,yoyo:true,ease:'Quad.out'}); }); return n; },
  /* ประตูห้องถัดไปแตก (รอให้มอนแตกหมดก่อน) */
  doorBurst(g,kind){ const wait=(this.time?.now||0)-(this._wavePopAt??-1e9)<100?FEEL.wave.ms-100:0,col={dirt:0xa9794a,pipe:0x8fc7dc,belt:0xe08a4e,ice:0xbfeaff,oven:0xff9a3c}[kind]||0xffe3ef; this.time?.delayedCall?.(wait,()=>{ if(!this._smap)return; for(let i=-1;i<=1;i++){ const x=g.x-Math.sin(g.a)*i*90,y=g.y+Math.cos(g.a)*i*90; this.mochiChunks?.(x,y,col,true); this.burst?.(x,y,col); } if(this.feelOn())this.shockPop?.(g.x,g.y,200,col,6); this.screenShake?.(220,.006); if(!Sfx.a46?.('door_'+kind,.7,.3)&&!Sfx.a45?.('door_break',.75,.3))this.a12?.('lg_siege_gate',.4,1); }); return wait; }
});
