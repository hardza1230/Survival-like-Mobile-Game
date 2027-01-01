
  tickPurifyWisp(dt){
    const o=this.waveObjective,K=WISP_LAN,P=this.player;if(!o||o.done)return;if(!this._wisp||!o.lan)this.spawnPurifyWisp();
    const w=this._wisp;let L=o.lanAt;if(!w||!L)return;
    /* ผู้เล่นได้ไปห้องถัดไปแล้ว: ตะเกียงที่ยังไม่ติดย้ายตาม (แต้มที่ฆ่าไปแล้วคงอยู่) */
    if(this._smap&&this.smapRoomOut?.(L.x,L.y)){const left=o.lan.filter(q=>!q.lit),at=this.wispSpots(left.length);left.forEach((q,i)=>{if(!at[i])return;q.x=at[i].x;q.y=at[i].y;q.o?.destroy?.();q.o=null;q.k=null;q.txt?.setPosition?.(q.x,q.y-92);this.lanternArt(q);});L=this.wispNext(o);this.floatText?.(P.x,P.y-80,'The Wisp follows you!',0xffe08a);}
    for(const q of o.lan)if(q.k==null)this.lanternArt(q);
    const d=this.dist(w.x,w.y,L.x,L.y-46);if(d>4){const m=Math.min(1,K.fly*dt/d);w.x+=(L.x-w.x)*m;w.y+=(L.y-46-w.y)*m;}
    if(w._state==='fly'&&d<=8){w._state='feed';this.vfxHitRing?.(L.x,L.y,0xffe6a0,true);this.floatText?.(L.x,L.y-100,'Fight in the light!',0xffe08a);if(o.progress>=o.target-1)this.finaleHorde?.(o,o,0);}
    w.setDepth(L.y+4);w._glow.setPosition(w.x,w.y).setDepth(L.y+3);
    /* 🕯️ มอนแดง: ทุก 7 วิ 2 ตัวพุ่งเข้าหา Wisp · ถึงตัว = แสงลด 2 แล้วกลายเป็นมอนธรรมดา */
    if(w._state==='feed'&&!this.smapWalking?.()){this._raidT=(this._raidT??K.raid)-dt;if(this._raidT<=0){this._raidT=K.raid;if(this.enemies.countActive(true)<this.maxLive){let rn=0;for(let i=0;i<2;i++){const e=this.spawnEnemy('fast');if(e){e._wispRaider=true;this.foeTough?.(e);e.tintColor=0xff6a6a;e.setTint(0xff6a6a);this.specialFoeArt?.(e,'fo116_wisp_raider',75,()=>e._wispRaider);rn++;}}if(rn)this.floatText(w.x,w.y-60,'⚠ Raiders!',0xff6a6a);}}}
    this.enemies.children.iterate(e=>{if(!e?.active||!e._wispRaider||this.dist(e.x,e.y,w.x,w.y)>K.touch)return;e._wispRaider=false;e.tintColor=null;e.clearTint?.();if(L.n>0){L.n=Math.max(0,L.n-K.steal);this.floatText?.(L.x,L.y-100,'Light stolen! -'+K.steal,0xff6a6a);}this.vfxHitRing?.(w.x,w.y,0xff5a6a,false);if(Sfx._ok?.('a28_escort',1))Sfx.playFile?.('sfx_a28_escort_strike',.4,1);if(o.bonus?.kind==='wisp')this.objBonusFail?.();});
    /* v8.3.278 แสงต้องสว่างครบ hold วิ ก่อนตะเกียงติด (กันตัวแรงจบใน 3 วิต่อดวง) */
    if(w._state==='feed'&&!this.smapWalking?.()){L.t=(L.t||0)+dt;if(L.n>=K.kills&&L.t>=K.hold)this.lanternLight(o,L);}
    this.renderWispHUD();
  }
  /* v8.2.45 เจ้าของ (ใบ 92 ชุด C + ไอเดียโดม): เลิกเส้นวงกลมแข็ง → โดมแสงบาง ๆ รอบ Wisp · ขอบไหวนิด ๆ (ไร้รูปร่าง) · ในเขต = ทองอุ่น · นอกเขต = หรี่ลงเป็นแดงม่วง (เลือดไหลเหมือนเดิม) · ขอบจริงยังอยู่ที่ escortR */
  wispDome(g,w,R,near){ const T=(this.time?.now||0)/1000,N=36,col=near?0xffe6a0:0xffc27a,pts=k=>{const a=[];for(let i=0;i<N;i++){const q=i/N*Math.PI*2,r=R*k*(1+.022*Math.sin(i*2.1+T*1.3)+.014*Math.sin(i*3.7-T*2.1));a.push({x:w.x+Math.cos(q)*r,y:w.y+Math.sin(q)*r});}return a;};
    g.fillStyle(col,near?.07:.04).fillCircle(w.x,w.y,R); g.fillStyle(col,near?.06:.03).fillCircle(w.x,w.y,R*.62);
    const edge=pts(1); if(g.strokePoints){ g.lineStyle(7,col,near?.07:.05).strokePoints(edge,true,true); g.lineStyle(3,col,near?.16:.12).strokePoints(edge,true,true); g.lineStyle(1.2,0xffffff,near?.38:.22).strokePoints(edge,true,true); } else { g.lineStyle(2,col,near?.3:.45); g.strokeCircle(w.x,w.y,R); }
    if(g.beginPath&&g.arc){ g.lineStyle(3,0xffffff,near?.22:.1); g.beginPath(); g.arc(w.x,w.y,R*.84,Math.PI*1.08,Math.PI*1.42,false); g.strokePath?.(); g.lineStyle(2,0xffffff,near?.12:.06); g.beginPath(); g.arc(w.x,w.y,R*.72,Math.PI*1.12,Math.PI*1.3,false); g.strokePath?.(); } }
  wispFeedback(w,r,near){
    const p=this.player;
    let art=w._feedbackArt;
    if(!art){
      art=w._feedbackArt={};
      w.once?.('destroy',()=>{for(const sprite of Object.values(art))if(sprite?.active)sprite.destroy();});
    }
    const show=(slot,key,x,y,width,height,depth,visible)=>{
      let sprite=art[slot];
      if(visible&&(!sprite||!sprite.active))sprite=art[slot]=this.feedbackSprite?.(key,x,y,width,height,depth,true);
      if(!sprite?.active)return null;
      sprite.setVisible(visible);
      if(visible)sprite.setPosition(x,y).setDepth(depth).setDisplaySize(width,height);
      return sprite;
    };
    const dome=show('dome','ws92_light_pool',w.x,w.y,r*2/.8,r*2/.8,-99300,true);
    if(dome)dome.setTint(near?0xffffff:0xffd9a0).setAlpha(near?.94:.62);
    const dx=w.x-p.x,dy=w.y-p.y,len=Math.hypot(dx,dy);
    const tether=show('tether','ws92_tether',(p.x+w.x)/2,(p.y+w.y)/2,len,10,-99299,near&&len>8);
    if(tether?.visible)tether.setRotation(Math.atan2(dy,dx)).setAlpha(.7);
    return !!dome;
  }
  renderWispHUD(){
    if(!this.objNodeG)return;const g=this.objNodeG,K=WISP_LAN;g.clear();const o=this.waveObjective,w=this._wisp,L=o?.lanAt;if(!o||o.type!=='purge'||o.done||!w||!L)return;
    for(const q of o.lan)if(q!==L)q.txt?.setText?.('');
    for(const q of Object.values(w._lt?._feedbackArt||{}))q?.setVisible?.(w._state==='feed');if(w._state!=='feed'){L.txt?.setText?.('');g.lineStyle(2,0xffe8ab,0.32);g.lineBetween(w.x,w.y,L.x,L.y);return;}
    const c=w._lt||(w._lt={once:(...a)=>w.once(...a)});c.x=L.x;c.y=L.y;const near=this.dist(this.player.x,this.player.y,L.x,L.y)<=K.r;if(!this.wispFeedback?.(c,K.r,near))this.wispDome(g,c,K.r,near);
    const sec=Math.max(0,K.hold-(L.t||0)),q=Math.min(1,(L.t||0)/K.hold);L.txt?.setText?.(L.n>=K.kills&&sec>0?'Guard '+Math.ceil(sec)+'s':L.n+'/'+K.kills);const bw=64,bx=L.x-bw/2,by=L.y-78;g.fillStyle(0xffe6a0,near?.09:.04);g.fillCircle(L.x,L.y,K.r);g.lineStyle(3,0xffe6a0,near?.6:.35);g.strokeCircle(L.x,L.y,K.r);if(q>0){g.lineStyle(6,0xffd86a,.9);g.beginPath();g.arc(L.x,L.y,K.r,-Math.PI/2,-Math.PI/2+Math.PI*2*q,false);g.strokePath();}g.fillStyle(0x000000,.55);g.fillRoundedRect(bx-2,by-2,bw+4,10,5);g.fillStyle(0xffd86a,1);if(L.n>0)g.fillRoundedRect(bx,by,Math.max(6,bw*L.n/K.kills),6,3);
  }
  /* v8.2.27 เจ้าของ (SCAMPER): ข้อความลอยพร้อมกันไม่เกิน FLOAT_MAX · ข้อความเดียวกันใกล้กันภายใน 0.6 วิ = รวมเป็นอันเดียว (เด้งเตือน) · เกินแล้วอันเก่าสุดหายก่อน */
  floatText(x,y,msg,color){ const L=this._floatList||(this._floatList=[]),now=this.time?.now||0; for(let i=L.length-1;i>=0;i--)if(!L[i].active)L.splice(i,1);
    const dup=L.find(q=>q._msg===msg&&now-q._at<600&&Math.abs(q._x-x)<90&&Math.abs(q._y-y)<90); if(dup){ dup._n=(dup._n||1)+1; if(dup._n<=9)this.tweens.add({targets:dup,scale:{from:1.25,to:1},duration:160}); return dup; }
    while(L.length>=(typeof FLOAT_MAX!=='undefined'?FLOAT_MAX:5)){ const o=L.shift(); this.tweens.killTweensOf?.(o); o.destroy?.(); }
    const t=this.camWorld(this.add.text(x,y,msg,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#'+(color||0xffffff).toString(16).padStart(6,'0'),stroke:'#000',strokeThickness:4}).setOrigin(.5).setDepth(95000)); t._msg=msg; t._at=now; t._x=x; t._y=y; L.push(t); this.tweens.add({targets:t,y:y-28,alpha:{from:1,to:0},duration:1100,ease:'Cubic.out',onComplete:()=>t.destroy()}); return t; }
  startStoryHuntRound(o){ Sfx.ev?.('hunt_threat_start',.55,2);
    o._huntPhase='clear';o._huntKills=0;o._huntKillGoal=6+2*Math.floor((this.stageIndex||0)/5);o._huntSpawnAt=0;
  }
  /* v7.9.81 เจ้าของ: แนะนำเควส = หยุดเกม แพนกล้องไปที่เป้าหมาย + สปอตไลต์ + ชื่อ แล้วกลับมาที่ผู้เล่น · ครั้งเดียวต่อชนิด (v8.3.243) · แตะ = ข้าม */
  questFocusTargets(type){ const o=this.waveObjective,out=[],pt=(q,r,l)=>{ if(q&&(q.active!==false))out.push({x:q.x,y:q.y,r,l}); };
    if(type==='hunt'){ this.enemies.children.iterate(e=>{ if(e?.active&&e._waveObjectiveTarget)pt(e,95,'🎯 Marked Elite'); }); }
    else if(type==='purge'){ const L=this.waveObjective?.lanAt; if(L)pt(L,120,'🏮 Fight in this light'); else pt(this._wisp,80,'🕯️ The Wisp'); }
    else if(type==='capture'&&this._crack)pt(this.hungerCrackTarget(this._crack),60,this._crack.st==='final'?'🕳️ Clear the last hole':'🕳️ Follow the crack');
    else if(type==='capture')pt(this._captureZone,(this._captureZone?.radius||130)+20,'🔷 Stand in the ring');
    else if(type==='cleanAir'&&this._cleanAir?.v3)(this._cleanAir.wraiths||[]).filter(e=>e?.active&&e._fogWraith).slice(0,1).concat((this._cleanAir.shards||[]).slice(0,1)).slice(0,1).forEach(e=>pt(e,60,e._fogWraith?'👻 Hunt the Fog Wraith':'🪞 Step on the mirror shards'));
    else if(type==='cleanAir')pt(this._cleanAirZone,(this._cleanAirZone?.radius||145)+20,'🫧 Clean-air ring');
    else if(type==='defendNectar')(this._nectarFlowers||[]).slice(0,1).forEach(f=>pt(f,90,'🌺 Protect the flower'));
    else if((typeof SIG_MISSIONS!=='undefined'&&SIG_MISSIONS.includes(type))&&this._sig){ const S=this._sig; if(type==='seedRift')(S.carriers||[]).filter(e=>e&&e.active).slice(0,3).forEach(e=>pt(e,60,'🌰 Catch the carrier')); else if(type==='shakeTrees')(S.trees||[]).filter(t=>!t.done).forEach(t=>pt(t,100,'🌳 Stand under the tree'))   /* v8.2.14 ไม่ชี้ต้นที่เขย่าแล้ว */; else if(type==='mirrorPath'){ if(S.phase==='wait')pt({x:S.x,y:S.y},70,'🪞 Step into the mirror'); } else if(type==='vaultAltar'||type==='ultimatum'){ if(S.phase==='fight'&&S.goal==='collect'&&S.seed)pt(S.seed,40,'✨ Grab the seed'); else if(S.phase==='fight')pt({x:S.x,y:S.y},200,'🗝️ Stay near the altar'); }   /* v8.2.14 รอบเก็บเมล็ดชี้ที่เมล็ด */ else if(type==='hungerHerald'){ let t=null,bd=1e9; this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&(e._hhPow||e._hhMin)){ const d=this.player?Math.hypot(e.x-this.player.x,e.y-this.player.y):0; if(d<bd){ bd=d; t=e; } } }); if(t)pt(t,60,t._hhMin?'💥 Stop the '+(HH_MIN_LOOK[t._hhMin]?.name||'minion'):'💜 Beat the empowered one'); }   /* v8.2.20 Herald ตีไม่ได้ → ชี้ตัวที่ถูกบัฟ/ลูกน้องพิเศษที่ใกล้สุด */ else if(S.kitchen||type==='grandmasGolem'){ if(S.golem&&S.golem.active)pt(S.golem,110,'🧟 Beat the monster'); else { const d=(S.drops||[])[0],c=(S.carriers||[]).find(c=>c.e&&c.e.active); if(d)pt(d,50,'Grab the monster part'); else if(c)pt(c.e,90,c.p.em+' Part carrier'); } } else if(type==='grandmasPot'){ /* v8.3.187 หม้อตามผู้เล่น ไม่ต้องชี้ */ } else if(type==='hungerDomain'){ if(S.lord&&S.lord.active)pt(S.lord,130,'🖐️ The Grabber'); } else if(type==='hungerSiege')pt({x:S.x,y:S.y},S.R+10,'🏰 Hold the circle'); else if(type==='hungersMouth'){ if(S.phase==='seek')pt({x:S.x,y:S.y},85,'✋ Touch the Hunger’s hand'); else { const c=(S.chests||[]).find(c=>c.t&&!c.open),sh=(S.shards||[])[0]; if(c)pt(c,70,'🤲 Mouth chest'); else if(sh)pt(sh,50,'🔮 Mouth Crumb'); } } else if(type==='creepingRoots'){ pt({x:S.x,y:S.y},90,'🌺 The nectar flower'); (S.lanes||[]).filter(L=>L.open).slice(0,1).forEach(L=>pt(L.pts[0],80,'🌱 Stand on the root mother')); } else if(type==='frozenPantry'){ if(S.phase==='seek')pt({x:S.x,y:S.y},95,'🫙 Open the sugar jar'); else (S.st||[]).filter(q=>q.state==='frozen').slice(0,1).forEach(q=>pt(q,70,'🧊 Walk close to paint it')); } else if(type==='lastLight')(S.lamps||[]).filter(L=>L.alive).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp).slice(0,1).forEach(L=>pt(L,120,'🏮 Keep the lanterns lit'))   /* v8.2.14 ชี้โคมที่ใกล้ดับที่สุด */; }
    if(!out.length&&type==='grandmasGolem'&&this._sig){ const S=this._sig; if(S.golem&&S.golem.active)pt(S.golem,90,'🧟 Beat the Patchwork Monster'); else if(S.x!=null)pt({x:S.x,y:S.y},90,'🧟 Patchwork Monster'); }
    if(!out.length&&type==='seedRift'&&this._sig?.type==='seedRift'&&this._sig.x!=null){ const S=this._sig; pt({x:S.x,y:S.y},S.curR||S.R||110,'🌀 The Seed Rift'); }
    if(!out.length&&type==='cleanAir'&&this._cleanAir?.v2){ const c=this._cleanAir; pt({x:c.x,y:c.y-20},60,c.phase==='lure'?'🫧 Grab the fresh air':'🫧 Fresh air'); }
    return out; }
  /* v8.2.40 เป้าหมายบางภารกิจโผล่ทีหลัง (Herald/Seed Rift/Golem/Clean Air) → ลองทุก 1 วิ นานสุด 20 วิ แล้วส่องตอนเจอ */
  questFocusWhenReady(o,type,n=0){ this.time?.delayedCall?.(n?1000:350,()=>{ if(this.waveObjective!==o||o.done||(this._qfRun||{})[type])return; let tg=[]; try{ tg=this.questFocusTargets(type)||[]; }catch(e){}
    if(tg.length&&this.state==='play'){ this.questFocus(type); return; } if(n<20)this.questFocusWhenReady(o,type,n+1); }); }
  counterTeach(x,y){ const d=typeof Save!=='undefined'&&Save.data; if(!d||this._inTutorial||(d.counterTaught||0)>=1||this._counterTaughtRun)return; this._counterTaughtRun=true; d.counterTaught=(d.counterTaught||0)+1; Save.save?.();
    this.rubyTip?.('counter',0); this.time?.delayedCall(150,()=>{ if(this.state==='play')this.questFocus('counter',true,[{x,y,r:52,l:'🦶 Dash into it!'}]); }); }
  questFocus(type,force,tgs){ if(this.state!=='play'||this._inTutorial||this.recipeMode&&!this._recipeMission||!this.time||!this.cameras)return; const d=Save.data,seen=d.questFocusSeen||(d.questFocusSeen={});
    const run=this._qfRun||(this._qfRun={}); if(!force&&(run[type]||seen[type]))return; const tg=tgs||this.questFocusTargets(type); if(!tg.length)return; run[type]=1; seen[type]=(seen[type]||0)+1; Save.save?.();   /* v8.3.243 เจ้าของ: สอนแล้วครั้งหนึ่งไม่สอนซ้ำ = ส่องครั้งเดียวต่อภารกิจตลอดเซฟ (v8.2.40 เคยส่องทุกด่าน) */Sfx.orderCue?.('quest_focus',.3,.7);
    const cam=this.cameras.main,vz=this.viewZoom||cam.zoom||1; this.state='cinematic'; this.physics.pause(); this.player.setVelocity?.(0,0); cam.stopFollow();
    const g=this.camWorld(this.add.graphics().setDepth(95000)),lab=this.camUI(this.add.text(this.W/2,this.H*.24,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'22px',color:'#fff1a8',stroke:'#1a0f1e',strokeThickness:6,align:'center'}).setOrigin(.5).setDepth(130).setAlpha(0));
    const hint=this.camUI(this.add.text(this.W/2,this.H*.24+30,'',{fontFamily:'sans-serif',fontSize:'11px',color:'#d9cce6'}).setOrigin(.5).setDepth(130).setAlpha(0));   /* v8.0.70 เจ้าของ: สอนในด่านแตะข้ามไม่ได้ (นิ้วแตะเดินบ่อย ข้ามก่อนได้อ่าน) */
    const ruby=this.camUI(this.add.container(this.W-86,this.H*.24+60).setDepth(131)); let pointTick=null;
    ruby.once('destroy',()=>pointTick?.remove());
    if(this.tuHas('ruby_point')){ const im=this.tuImg('ruby_point',0,0,0,84,84); ruby.add(im); let frame=0; const rn=this.textures.get('ruby_point')?.has?.('cell7')?8:4; pointTick=this.time.addEvent({delay:rn>=8?90:180,loop:true,callback:()=>{ if(im.active)im.setFrame('cell'+(++frame%rn)); }}); }   /* v8.2.84 เฟส 6: Ruby ชี้ 8 เฟรม × 90ms (รอบ 720ms เท่าเดิม) */
    else ruby.add(this.rubyAvatar(-40,40,76,'cheer')); this.rubySparkle(ruby,0,0);
    let done=false,cur=null; const spot={r:600,a:0},timers=[];
    const draw=()=>{ const fc=this._cleanAir; if(fc?.v3&&fc._fogA>0)try{ this.cleanAirV2Fog?.(fc,[],fc._fogA); }catch(e){}   /* v8.3.164 เจ้าของ: สอนภารกิจหมอกแล้วกล้องเลื่อนไปมอนไกล เห็นขอบหมอก (หมอกวาดตามกล้องเฉพาะตอน play) → วาดตามกล้องระหว่างส่องด้วย */
      g.clear(); if(!cur)return; const R=spot.r; g.lineStyle(3000,0x080410,.62*spot.a).strokeCircle(cur.x,cur.y,R+1500); g.lineStyle(4,0xfff1a8,.9*spot.a).strokeCircle(cur.x,cur.y,R); };
    const tw=this.tweens.addCounter({from:0,to:1,duration:1e9,onUpdate:draw});
    const finish=()=>{ if(done)return; done=true; timers.forEach(t=>t.remove?.()); pointTick?.remove(); ruby.destroy(); tw.remove(); g.destroy(); lab.destroy(); hint.destroy(); this._finishStoryCutscene=null;
      let back=false; const home=()=>{ if(back)return; back=true; cam.startFollow(this.player,false,.2,.2); if(this.state==='cinematic'&&!this._finishStoryCutscene&&!this._msnChoice&&!this._mc){ this.state='play'; this.physics.resume(); } }; cam.pan(this.player.x,this.player.y,380,'Sine.easeInOut',true,(c,k)=>{ if(k>=1)home(); }); if(typeof setTimeout==='function')setTimeout(()=>{ if(!back&&this.player?.active&&this.state==='cinematic')home(); },1600); };   /* v8.3.264 🐞 เจ้าของ (C1-3 กดอะไรไม่ได้): กลับสู่เกมไม่พึ่งกล้องอย่างเดียว */
    this._finishStoryCutscene=()=>{}; let t=0;
    tg.forEach((q,i)=>{ timers.push(this.time.delayedCall(t,()=>{ if(done)return; cur=q; cam.pan(q.x,q.y,i?420:520,'Sine.easeInOut',true); spot.r=Math.max(420,q.r*4); spot.a=0;
      this.tweens.add({targets:spot,r:q.r,a:1,duration:520,delay:i?260:360,ease:'Cubic.out'}); lab.setText(q.l).setAlpha(0); this.tweens.add({targets:lab,alpha:1,duration:220,delay:i?300:420}); Sfx.ui?.(); })); t+=i?1350:1550; });
    timers.push(this.time.delayedCall(t+150,finish)); }
  huntTargetActive(){
    let found=false;this.enemies.children.iterate(e=>{if(e?.active&&e._waveObjectiveTarget)found=true;});return found;
  }
  ensureHuntTarget(){
    const o=this.waveObjective;if(!o||o.type!=='hunt'||o.done||this.state!=='play'||this.mode!=='wave'||o._huntPhase==='clear'||this.huntTargetActive())return;
    if(this.time.now<(o._huntSpawnAt||0))return;this.spawnObjectiveElite();
  }
  hunterAssign(o,e){
    if(this._inTutorial)return;
    // A shuffled bag avoids repeat targets within a hunt.
    if(!o.hunters?.length)o.hunters=Phaser.Utils.Array.Shuffle(RIFT_HUNTERS.slice());
    const h=e._hunter=o.hunters.pop();e._hunterOwner=o;
    e._hnPh='approach';e._hnT=this.huntCd?.()??HUNT_THROW_CD;
    e.tintColor=h.tint;e.setTint?.(h.tint); e._objectiveAura?.setTint?.(h.tint);
    e.roleName=h.name;
    this.sideActorArt?.(e,'side_b_hunter_'+h.k,e._huntCaptain?130:96,()=>e._waveObjectiveTarget&&e._hunter===h&&e._hunterOwner===o&&!o.done);
    this.sideTag?.(o,h.em+' '+h.name+' · '+(h.tip||h.skill),'#'+h.tint.toString(16).padStart(6,'0'));
  }
  hunterReward(o,e){
    if(this._inTutorial||!e?._hunter||e._hunterOwner!==o)return;
    const h=e._hunter;e._hunter=null;e._hunterOwner=null;
    const w=sideWallet();w.marks[h.k]++;Save.save?.();
    this.floatText?.(e.x,e.y-95,h.em+' '+h.name+' mark +1',h.tint);
    this.sideTag?.(null);
  }
  hunterAttack(e,h,dmg){
    const p=this.player,angle=Math.atan2(p.y-e.y,p.x-e.x);
    const shot=(a,v)=>this.foeShot?.(e.x,e.y,a,v,dmg,h.tint,1);
    switch(h.k){
      case 'r': {
        const d=Math.min(220,Math.hypot(p.x-e.x,p.y-e.y));
        this.tweens.add({targets:e,x:e.x+d*Math.cos(angle),y:e.y+d*Math.sin(angle),duration:340,ease:'Sine.in'});
        break;
      }
      case 'o':for(const i of [-1,0,1])this.spawnHazard?.(p.x+85*i,p.y,42,dmg,h.tint);break;
      case 'y':for(const i of [-1,0,1])shot(angle+i*.24,255);break;
      case 'g':this.huntLob(e.x,e.y,p.x,p.y,dmg);break;
      case 'b':for(const i of [-1,1]){const b=shot(angle+i*.15,170);if(b)b.frost=true;}break;
      case 'p':for(let i=0;i<7;i++)shot(angle+i*2*Math.PI/7,155);break;
      case 'k':{
        this.burst?.(e.x,e.y,h.tint);e.setPosition(...inMapPt(p.x+210*Math.cos(angle),p.y+210*Math.sin(angle),120));
        this.burst?.(e.x,e.y,h.tint);break;
      }
    }
  }
  /* ===== ท่าเฉพาะตัวของนักล่า (Hunt) · e._hnTk = ท่าที่กำลังใช้ · จบด้วย hunterBreak (แก้ถูกวิธี) หรือ hunterTrickEnd ===== */
  hunterTrick(e,h,dmg){ if(this._inTutorial||typeof HN_TRICK==='undefined'||!this.hunterTrickStart)return false; return this.hunterTrickStart(e,h,dmg); }
  hunterTrickStart(e,h,dmg){ const N=HN_TRICK,p=this.player,T=e._hnTk={k:h.k,h,dmg,t:0,n:0,cd:0,foes:[]}; e._hnBrk=0; e._hnHold=true;
    const foe=(type,a,r,set)=>{ const f=this.spawnEnemy?.(type,a,r); if(!f)return null; f.setPosition?.(...inMapPt(f.x,f.y,120)); set(f); T.foes.push(f); return f; };
    if(h.k==='p'){ for(const f of this.enemies.getChildren()){ if(T.foes.length>=N.linkN)break; if(f.active&&f!==e&&!f.isBoss&&!f.isMini&&!f.isElite&&!f.isDummy&&!f._hnPlant&&!f._waveObjectiveTarget&&!f._wispRaider&&this.dist(f.x,f.y,e.x,e.y)<420){ f._hnLink=T; T.foes.push(f); } }
      while(T.foes.length<N.linkN&&foe('basic',Math.random()*TAU,190,f=>{ f._hnLink=T; }));
      if(!T.foes.length)return this.hunterNoTrick(e); }
    else if(h.k==='g'){ const f=foe('basic',Math.random()*TAU,170,q=>{ q.setPosition(...inMapPt(e.x+(p.x>e.x?-70:70),e.y+20,120)); q._hnPlant=T; q._hnHold=true; q._hideOk=true; q.setAlpha?.(.01); }); if(!f)return this.hunterNoTrick(e); T.plant=f; this.huntLob(e.x,e.y,p.x,p.y,dmg);
      this.art96Need?.('mo96_roots_flower',()=>{ if(e._hnTk===T&&f.active&&f._hnPlant===T)T.art=this.camWorld(this.add.image(f.x,f.y+26,'mo96_roots_flower').setOrigin(.5,1).setDisplaySize(84,84).setDepth(f.y)); }); }
    else if(h.k==='k'){ const a0=Math.random()*TAU; for(let i=1;i<3;i++)foe('basic',a0+i*TAU/3,200,f=>{ f._hnFake=T; f._hnHold=true; this.sideActorArt?.(f,'side_b_hunter_k',e._huntCaptain?130:96,()=>f._hnFake===T); });
      if(!T.foes.length)return this.hunterNoTrick(e); this.burst?.(e.x,e.y,h.tint); e.setPosition(...inMapPt(p.x+200*Math.cos(a0),p.y+200*Math.sin(a0),120)); for(const f of [e,...T.foes])this.vfxSpawnPoof?.(f.x,f.y); e._objectiveMark?.setVisible?.(false); e._objectiveAura?.setVisible?.(false); }
    else if(h.k==='b'){ T.arm=T.armMax=Math.max(1,e.maxhp*N.armor); }
    this.floatText?.(e.x,e.y-84,h.em+' '+h.tip+'!',h.tint); return true; }
  hunterNoTrick(e){ e._hnTk=null; e._hnHold=false; return false; }
  hunterTrickEnd(e){ const T=e&&e._hnTk; if(e){ e._hnHold=false; e._hnTk=null; e._hnBrk=0; } this._hnG?.clear?.(); if(!T)return; T.art?.destroy?.();
    if(T.tw){ T.tw.stop?.(); T.tw=null; } e._objectiveMark?.setVisible?.(true); e._objectiveAura?.setVisible?.(true);
    for(const f of T.foes){ if(f._hnLink===T)f._hnLink=null; if(f._hnPlant===T||f._hnFake===T)this.hunterFoeOut(f); } }
  hunterFoeOut(f){ f._hnPlant=f._hnFake=null; f._hnHold=false; f._hideOk=false; if(!f.active)return; this.vfxSpawnPoof?.(f.x,f.y); this.stopEnemyPresentation?.(f); f.setAlpha?.(1); f.setActive(false).setVisible(false); if(f.body)f.body.enable=false; }
  /* แก้ท่าถูกวิธี → นิ่ง 2 วิ รับดาเมจ ×2 */
  hunterBreak(e,txt){ this.hunterTrickEnd(e); if(!e.active)return; e._hnBrk=HN_TRICK.brk; e._hnHold=true; e._hnPh='broken'; e.setVelocity?.(0,0);
    this.floatText?.(e.x,e.y-96,'💫 '+txt+' DMG ×'+HN_TRICK.mul,0xffe08a); this.vfxHitRing?.(e.x,e.y,0xffe08a,true); this.hitStop?.(70); this.screenShake?.(160,.006); if(typeof Sfx!=='undefined')this.a12?.('a16_bottle_shatter',.5,.2) ; }
  /* เรียกจาก damage(): true = ดาเมจนี้ไม่เข้า */
  hunterGuard(e,x,y){ if(e._hnFake){ const T=e._hnFake,d=T.dmg; this.hunterFoeOut(e); this.floatText?.(x??e.x,(y??e.y)-40,'Fake!',0xff8bc6); for(let i=0;i<4;i++)this.foeShot?.(e.x,e.y,i*TAU/4+.4,165,d,T.h.tint,1); return true; }
    const T=e._hnTk; if(!T)return false; if(T.k==='p'){ const now=this.elapsed||0; if(now>=(T.popAt||0)){ T.popAt=now+.6; this.floatText?.(e.x,e.y-70,'Chained!',T.h.tint); } return true; }
    if(T.k==='k'){ this.hunterBreak(e,'Found it!'); } return false; }
  hunterArmor(e,a){ const T=e._hnTk; T.arm-=a; if(T.arm<=0)this.hunterBreak(e,'Shattered!'); }
  hunterTrickTick(e,dt){ const N=HN_TRICK,p=this.player,T=e._hnTk; let G=this._hnG; if(!G||!G.active)G=this._hnG=this.camWorld(this.add.graphics().setDepth(89980)); G.clear();
    if(e._hnBrk>0){ e._hnBrk-=dt; e.setVelocity?.(0,0); const a=(this.elapsed||0)*5; for(let i=0;i<3;i++)G.fillStyle(0xffe08a,1).fillCircle(e.x+Math.cos(a+i*TAU/3)*26,e.y-58+Math.sin(a+i*TAU/3)*8,4); G.lineStyle(3,0xffe08a,.8).strokeEllipse(e.x,e.y+22,74,30); if(e._hnBrk<=0){ this.hunterTrickEnd(e); e._hnPh='approach'; e._hnT=this.huntCd?.()??HUNT_THROW_CD; } return; }
    if(!T)return; T.t+=dt; T.cd-=dt; e.setVelocity?.(0,0); const col=T.h.tint,end=()=>{ this.hunterTrickEnd(e); e._hnPh='flee'; e._hnT=HUNT_FLEE; };
    if(T.k==='r'){ if(!T.d){ if(T.n>=N.dashN){ end(); return; } const a=Math.atan2(p.y-e.y,p.x-e.x),D=T.d={w:.5,wall:false,hit:false,x0:e.x,y0:e.y}; let L=N.dash; for(let r=20;r<=N.dash;r+=20){ const x=e.x+Math.cos(a)*r,y=e.y+Math.sin(a)*r,[qx,qy]=inMapPt(x,y,118); if(Math.hypot(qx-x,qy-y)>5||this.hunterWallAt(x,y)){ L=r; D.wall=r>40; break; } } D.x=e.x+Math.cos(a)*L; D.y=e.y+Math.sin(a)*L; T.n++; }
      const D=T.d; D.w-=dt; if(D.w>0){ G.lineStyle(26,col,.16+.2*(1-D.w/.5)).lineBetween(e.x,e.y,D.x,D.y); G.lineStyle(3,col,.9).lineBetween(e.x,e.y,D.x,D.y); }
      else if(!T.tw&&!D.go){ D.go=true; this.sideActorStrike?.(e); if(typeof Sfx!=='undefined')Sfx.dash?.(); T.tw=this.tweens.add({targets:e,x:D.x,y:D.y,duration:260,ease:'Quad.in',onComplete:()=>{ if(e._hnTk!==T||!e.active)return; T.tw=null; if(D.wall)this.hunterBreak(e,'Crashed!'); else D.rest=.25; }}); }
      else if(T.tw){ D.tt=(D.tt||0)+dt; if(D.tt>.9){ T.tw=null; D.rest=.1; } if(!D.hit&&this.dist(e.x,e.y,p.x,p.y)<46){ D.hit=true; this.hurtPlayer?.(T.dmg,.5); } } else if((D.rest-=dt)<=0)T.d=null; return; }
    if(T.k==='o'){ e._hnHold=false; if(!T.ring){ T.ring=true; const back=Math.atan2(e.y-p.y,e.x-p.x);   /* ช่องว่างอยู่ฝั่งมัน = วิ่งเข้าหา แล้วระเบิดลูกถัดไปตกใส่มัน */ for(let i=1;i<6;i++)this.hunterBomb(e,T,p.x+Math.cos(back+i*TAU/6)*112,p.y+Math.sin(back+i*TAU/6)*112); T.cd=.7; } else if(T.cd<=0&&T.n<3){ T.n++; T.cd=.6; this.hunterBomb(e,T,p.x,p.y); } if(T.t>3.6)end(); return; }
    if(T.k==='y'){ const near=this.dist(e.x,e.y,p.x,p.y)<N.aimR; if(near&&T.t>.25&&!T.shot){ this.hunterBreak(e,'Aim broken!'); return; } const k=Math.min(1,T.t/N.aimT); if(k<.8)T.a=Math.atan2(p.y-e.y,p.x-e.x);
      if(!T.shot){ G.lineStyle(2+4*k,k<.8?col:0xffffff,.45+.5*k).lineBetween(e.x,e.y,e.x+Math.cos(T.a)*620,e.y+Math.sin(T.a)*620); G.lineStyle(2,col,.5).strokeCircle(e.x,e.y,N.aimR); if(k>=1){ T.shot=true; this.sideActorStrike?.(e); for(let i=0;i<3;i++)this.time.delayedCall(i*90,()=>{ if(e.active&&this.state==='play')this.foeShot?.(e.x,e.y,T.a,430,Math.round(T.dmg*1.5),col,1.6); }); } } else if(T.t>N.aimT+.5)end(); return; }
    if(T.k==='g'){ const f=T.plant; if(!f.active||f._hnPlant!==T){ this.hunterBreak(e,'Uprooted!'); return; } f.setVelocity?.(0,0); G.lineStyle(4,col,.55+.3*Math.sin(T.t*9)).lineBetween(e.x,e.y,f.x,f.y); G.lineStyle(3,col,.8).strokeEllipse(f.x,f.y+22,78,32); if(T.cd<=0){ T.cd=.5; if(e.hp<e.maxhp){ const a=Math.min(e.maxhp-e.hp,e.maxhp*N.plantHeal*.5); e.hp+=a; this.floatText?.(e.x,e.y-60,'+'+Math.max(1,Math.round(a)),0x8affb8); } } if(T.t>N.plantT)end(); return; }
    if(T.k==='b'){ const q=Math.max(0,T.arm/T.armMax); G.fillStyle(col,.2).fillCircle(e.x,e.y,46); G.lineStyle(5,0xe6f8ff,.95).beginPath().arc(e.x,e.y,46,-Math.PI/2,-Math.PI/2+TAU*q).strokePath(); if(T.cd<=0){ T.cd=1.1; const a=Math.atan2(p.y-e.y,p.x-e.x); for(const i of [-1,1]){ const b=this.foeShot?.(e.x,e.y,a+i*.15,170,T.dmg,col,1); if(b)b.frost=true; } }
      if(T.t>N.armT){ for(let i=0;i<8;i++){ const b=this.foeShot?.(e.x,e.y,i*TAU/8,190,T.dmg,col,1.2); if(b)b.frost=true; } end(); } return; }
    if(T.k==='p'){ const L=T.foes.filter(f=>f.active&&f._hnLink===T); if(!L.length){ this.hunterBreak(e,'Unchained!'); return; } for(const f of L){ G.lineStyle(5,0x2a0f45,.7).lineBetween(e.x,e.y,f.x,f.y); G.lineStyle(2,col,.95).lineBetween(e.x,e.y,f.x,f.y); G.lineStyle(3,col,.9).strokeCircle(f.x,f.y,26); } G.lineStyle(3,col,.8).strokeCircle(e.x,e.y,44);
      if(T.cd<=0){ T.cd=1.8; if(T.t>.4)for(let i=0;i<7;i++)this.foeShot?.(e.x,e.y,T.t+i*TAU/7,155,T.dmg,col,1); } if(T.t>N.linkT)end(); return; }
    if(T.k==='k'){ G.fillStyle(0x12061c,.55+.15*Math.sin(T.t*6)).fillEllipse(e.x,e.y+34,66,24); if(T.cd<=0){ T.cd=1.5; if(T.t>.5)for(const f of [e,...T.foes])if(f.active&&(f===e||f._hnFake===T))this.foeShot?.(f.x,f.y,Math.atan2(p.y-f.y,p.x-f.x),190,T.dmg,col,1); } if(T.t>N.fakeT)end(); return; }
    end(); }
  hunterWallAt(x,y){ let hit=false; this.solidProps?.children?.iterate?.(s=>{ const b=s?.body; if(s?.active&&b&&Math.abs(x-b.center.x)<b.width/2+18&&Math.abs(y-b.center.y)<b.height/2+18)hit=true; }); return hit; }
  hunterBomb(e,T,x,y){ [x,y]=inMapPt(x,y,60); this.spawnHazard?.(x,y,48,T.dmg,T.h.tint); this.time?.delayedCall?.(this.teleMs?.(760)??760,()=>{ if(e.active&&e._hnTk===T&&this.state==='play'&&this.dist(e.x,e.y,x,y)<66)this.hunterBreak(e,'Own bomb!'); }); }
  spawnObjectiveElite(){
    const o=this.waveObjective;if(!o||o.type!=='hunt'||o.done||o._huntPhase==='clear'||this.huntTargetActive())return;const e=this.spawnElite(false,true);if(!e){
      // Keep the retry on the objective; level-up pauses cannot consume it.
      o._huntSpawnAt=this.time.now+1000;return;
    }
    o._huntSpawnAt=0;this.tweens.killTweensOf(e);e._fleeing=false;e._huntFlee=false;e._blinkCd=2.5;e.setAlpha(1);
    e.setPosition(...inMapPt(e.x,e.y,120));
    const cap=o.target>=2&&o.progress>=o.target-1; const up=!!this.eliteUpOn?.(); if(up)this.eliteUp(e); e.hp*=up?(cap?HUNT_UP.cap:HUNT_UP.hp):(cap?3.2:1.6);e.maxhp=e.hp;e._waveObjectiveTarget=true;e._huntCaptain=cap;if(cap)this.artFollow?.(e,'msn71_stalker_captain',130);   /* v8.1.77 เจ้าของ: ตัวสุดท้ายเป็นหัวหน้า (ถึก ×2 ตัวใหญ่) ล้มแล้วได้กล่อง */   // เป้าหมายล่า = ถึกกว่าNormal (เดิม ×0.68 อ่อนไป)
    // Dedicated Hunt creature across every stage; stop any stage elite walk cycle before replacing its texture.
    e.anims.stop();e.setTexture('objective_sugar_stalker');e.setCircle(48,80,80);
    e.baseScale=cap?0.64:0.47;e.setScale(e.baseScale);e.roleName=cap?'Stalker Captain':'Sugar Stalker';e.tintColor=null;e.clearTint();this.resetEnemyPresentation(e); if(cap){ e.setTint?.(0xffe08a); this.showBanner?.('👑 The Stalker Captain','Defeat it to finish the Hunt — it drops a gear box',1800); if(typeof Sfx!=='undefined')Sfx.bossWarn?.(); }
    // ออร่าเรืองWaitบตัว (วงแหวนหมุน + เต้น) ให้เห็นชัดว่าตัวไหนเป็นเป้าหมาย
    e._objectiveAura=this.camWorld(this.add.image(e.x,e.y,'vfx_ring').setTint(0xff5a8a).setDepth(e.y-1).setScale(0.42).setAlpha(0.85).setBlendMode(Phaser.BlendModes.ADD));
    this.tweens.add({targets:e._objectiveAura,scale:{from:0.42,to:0.58},alpha:{from:0.9,to:0.45},rotation:TAU,duration:620,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    e._objectiveMark=this.camWorld((this.textures.exists('objective_hunt_mark')?this.add.image(e.x,e.y-72,'objective_hunt_mark').setScale(.8):this.add.text(e.x,e.y-72,'🎯',{fontSize:'27px',stroke:'#2a102f',strokeThickness:5}).setOrigin(.5)).setDepth(e.y+8));
    this.tweens.add({targets:e._objectiveMark,y:e.y-80,duration:520,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    this.hunterAssign?.(o,e);
    if(!o._focused){ o._focused=true; try{ this.questFocus?.('hunt'); }catch(err){} }
  }
  clearObjectiveTargetFx(e){ if(e._hnTk||e._hnBrk>0)this.hunterTrickEnd?.(e); if(e._objectiveAura){this.tweens.killTweensOf(e._objectiveAura);if(e._objectiveAura.active)e._objectiveAura.destroy();e._objectiveAura=null;} if(e._objectiveMark){this.tweens.killTweensOf(e._objectiveMark);if(e._objectiveMark.active)e._objectiveMark.destroy();e._objectiveMark=null;} }
  onWaveObjectiveTargetDown(e){
    const o=this.waveObjective;if(!o||o.type!=='hunt'||o.done||o._huntPhase==='clear')return;if(e)o._finAt={x:e.x,y:e.y};this.hunterReward?.(o,e);o.progress++;
    if(e&&e._huntCaptain&&!this._inTutorial&&this.spawnLoot){ const g=this.spawnLoot(e.x,e.y,Math.min(2,Math.floor((this.stageIndex||0)/5)+1)); if(g){ g._up=1; this.lootHold?.(g,1500); } }
    if(o.progress>=o.target){this.completeWaveObjective();return;}
    if(o._huntPhase){this.startStoryHuntRound(o);this.renderWaveObjectiveHUD();this.showBanner('Next Hunt round','Clear foes to reveal the next Elite',1400);return;}
    this.renderWaveObjectiveHUD();o._huntSpawnAt=this.time.now+700;
  }
  /* ===== v8.1.79 เจ้าของ: เลือกจังหวะเริ่มเอง (แท่น ✨) + Overcharge (เสี่ยงต่อ 12 วิ ได้ของ ×2) — แรงบันดาลใจ Ritual / Delirium ===== */
  missionArmable(o,planned,p){ return !!o&&!planned&&!(p&&p.forceType)&&!this._inTutorial&&!this.recipeMode&&!this.riftMode&&!this.bossRush&&!['survive','fill','hunt','vaultAltar','ultimatum'].includes(o.type)&&!(o.type==='cleanAir'&&typeof CLEANAIR_V2!=='undefined'&&CLEANAIR_V2)&&this.usesStoryBudget?.(); }
  /* v8.1.142 owner 🐞: the ✨ start ring → a "Start mission" button like Frozen Pantry's jar (tap anywhere in the stage · still starts by itself after 10 s) */
  missionArm(o,planned,p){ if(!this.missionArmable(o,planned,p)||!this.player)return; const q=this.objectivePosition(0,1,120,170),R=o._rw||(o._rw=this.missionReward?.(o)),objs=[];
    if(o.type==='cleanAir'&&this._cleanAir){ const c=this._cleanAir,l=this.camWorld(this.add.text(c.x,c.y+c.r+18,'⬇ Step in',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#e8fbff',stroke:'#0d0a14',strokeThickness:4}).setOrigin(.5).setDepth(95000)); this.tweens.add({targets:l,alpha:{from:1,to:.45},duration:600,yoyo:true,repeat:-1}); objs.push(l); o._armPad={x:c.x,y:c.y,objs,t:Infinity,ring:true,btn:null,btnR:{w:0,h:0}}; return; }   /* v8.1.159 เจ้าของ: Clean Air เริ่มได้เฉพาะตอนยืนในวง (ไม่มีปุ่ม/ไม่เริ่มเอง) */
    const W=this.W||390,H=this.H||844,bw=240,bh=58; let btn=null;
    if(typeof MISSION_AUTO_START!=='undefined'&&MISSION_AUTO_START){ o._armPad={x:q.x,y:q.y,objs,t:1.2,btn:null,btnR:{w:bw,h:bh}}; return; }   /* v8.2.70 เจ้าของ: ไม่ต้องกด Start mission · เริ่มเองหลัง 1.2 วิ */
    if(this.add.container&&this.camUI){ btn=this.add.container(W/2,H-232).setDepth(9500); const g=this.add.graphics(); g.fillStyle(0x2a1a0e,.94).fillRoundedRect(-bw/2,-bh/2,bw,bh,bh/2); g.lineStyle(3,0xffe08a,1).strokeRoundedRect(-bw/2,-bh/2,bw,bh,bh/2);
      const t=this.add.text(0,R?-9:0,'▶ Start mission',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'19px',color:'#fff3cf',stroke:'#2a1a0e',strokeThickness:4}).setOrigin(.5),c=this.add.text(0,R?13:20,R?'🎁 '+R.txt:'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'11px',color:'#9fe8ff',stroke:'#2a1a0e',strokeThickness:3}).setOrigin(.5);
      btn.add([g,t,c]); this.camUI(btn); btn.setScrollFactor?.(1); objs.push(btn); this.tweens.add({targets:btn,scale:{from:1,to:1.06},duration:520,yoyo:true,repeat:-1}); btn._cd=c; btn._R=R; }
    o._armPad={x:q.x,y:q.y,objs,t:10,btn,btnR:{w:bw,h:bh}}; }
  missionBtnOver(p){ const A=this.waveObjective&&this.waveObjective._armPad; if(!A||!A.btn||!A.btn.visible||this.state!=='play')return false; const b=A.btn,r=A.btnR; return Math.abs(p.x-b.x)<=r.w/2+10&&Math.abs(p.y-b.y)<=r.h/2+10; }
  missionBtnHit(p){ if(!this.missionBtnOver(p))return false; const A=this.waveObjective._armPad; A.t=0; A.tap=true; return true; }
  missionArmClear(o){ const A=o&&o._armPad; if(!A)return; for(const q of A.objs){ this.tweens.killTweensOf(q); q.destroy(); } o._armPad=null; }
  /* ===== v8.1.116 เจ้าของ (รีวิวภารกิจ ข้อ 4): แม่แบบการนำเสนอร่วมทุกภารกิจ · เปิด = การ์ดภารกิจ (ชื่อ/สิ่งที่ต้องทำ/รางวัล) + คลื่นกระแทก · ระหว่าง = แถบเดียว · จบ = ตราประทับ MISSION COMPLETE + ของรางวัล ===== */
  missionReward(o){ if(!o||this._inTutorial||(this.recipeMode&&!this._recipeMission)||typeof MISSION_REWARDS==='undefined')return null; const r=MISSION_REWARDS[o.type]; if(!r)return null; const si=this.stageIndex||0,k=r[0];
    if(k==='gear'){ const ep=si>=10||!!this.endgameDropActive?.(); return {k,n:1,tier:ep?2:1,txt:'🎁 Gear box ('+(ep?'Epic+':'Rare+')+')'}; }
    const n=r[1]+(si>=5?1:0)+(si>=10?1:0),d=typeof currencyDef==='function'?currencyDef(k):null; return {k,n,txt:(d&&d.emoji||'💠')+' '+(d&&d.name||k)+' ×'+n}; }
  missionRewardGive(o){ const R=o&&(o._rw||this.missionReward(o)); if(!R||o._rwGiven||!this.player)return null; o._rwGiven=true; const P=this.missionPoint?.(o)||this.player,rep=o._gold?(typeof GOLD_WAVE_MUL!=='undefined'?GOLD_WAVE_MUL:2):1;   /* v8.2.28 เวฟทอง = รางวัล ×2 */
    if(R.k==='gear'){ this._lootMinRare=true; try{ for(let j=0;j<rep;j++){ const g=this.spawnLoot?.(P.x+50-j*90,P.y-36,R.tier); if(g)this.lootHold?.(g,1900); } }finally{ this._lootMinRare=false; } return R; }
    const _n=Math.ceil(R.n*rep*(this.rpMsnRw?.(o.type)||1)*(o._maRw||1)*(o._fogMul||1))+(this.rpCurPlus?.(o.type)||0)+(o._maCur||0);   /* v8.2.29 Pact Relics · v8.2.30 Atlas */
    for(let i=0;i<_n;i++){ const a=i*2.4+.6,g=this.spawnCurrencyDrop?.(P.x+Math.cos(a)*64,P.y+Math.sin(a)*48,R.k); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1900); } } return R; }
  missionCardClear(){ const c=this._msnCard; this._msnCard=null; if(c){ this.tweens?.killTweensOf?.(c); if(c.active!==false)c.destroy?.(); } }
  missionPanel(lines,col,minW){ const W=this.W,pw=Math.min(Math.max(minW||0,300),W-28),items=[]; let y=0;
    for(const L of lines){ if(!L||!L.t)continue; const t=this.add.text(0,y,L.t,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:(L.sz||13)+'px',color:L.c||'#ffffff',align:'center',stroke:'#1a1224',strokeThickness:L.st||3,wordWrap:{width:pw-28}}).setOrigin(.5,0); items.push(t); y+=(t.height||L.sz||13)+(L.gap??4); }
    const h=y+20,g=this.add.graphics(); g.fillStyle?.(0x1a1224,.86); g.fillRoundedRect?.(-pw/2,-12,pw,h,16); g.lineStyle?.(3,col,.95); g.strokeRoundedRect?.(-pw/2,-12,pw,h,16); g.fillStyle?.(col,.9); g.fillRoundedRect?.(-pw/2+18,-12,pw-36,4,2);
    const c=this.add.container(0,0,[g,...items]); c._h=h; return c; }
  missionIntro(o,armed){ if(!o||this._inTutorial||!this.add?.container||!this.W)return false; this.missionCardClear(); const W=this.W,H=this.H,col=o.color||0xffd166,R=o._rw=this.missionReward(o),hx='#'+col.toString(16).padStart(6,'0');
    /* v8.1.121 เจ้าของ: อ่านไม่ทัน ข้อความเยอะ เร็ว รก → 3 บรรทัด (ชื่อ · สิ่งที่ต้องทำสั้น ๆ · รางวัล) ค้าง 5.5 วิ */ const tip=typeof RUBY_TIPS!=='undefined'&&RUBY_TIPS[o.type]&&RUBY_TIPS[o.type].short,line=armed?(o.type==='cleanAir'?'Step into the ring to begin':'Step on ✨ to begin'):((o.desc||'').length<=48?o.desc:(tip?tip.replace(/[\[\]]/g,''):o.desc));
    const c=this.missionPanel([{t:o.emoji+' '+o.name,sz:22,c:hx,st:5,gap:6},{t:line,sz:15,c:'#ffffff',gap:6},{t:this.missionRewardLine(o),sz:14,c:'#ffe08a',gap:2}].concat(this.maBadge?.(o.type)?[{t:'🌳 Cookbook '+this.maBadge(o.type),sz:12,c:'#b8f0c0',gap:2}]:[]),col);   /* v8.3.131 Fun Audit: บอกโหนด Atlas ที่ทำงานอยู่ */
    const y=Math.max(H*.2,this._ruby?this._ruby.bottom+28:0); c.setPosition(W/2,y-24).setDepth(61).setAlpha(0).setScale(.86); c.setScrollFactor?.(1); this.camUI(c); this._msnCard=c;
    this.tweens.add({targets:c,y,alpha:1,scale:1,duration:320,ease:'Back.out'});
    const T=this.waveObjTxt; this.time?.delayedCall?.(5500,()=>{ if(this._msnCard!==c)return; this.tweens.add({targets:c,x:T?T.x:W/2,y:T?T.y:30,scale:.25,alpha:0,duration:420,ease:'Cubic.easeIn',onComplete:()=>{ if(this._msnCard===c)this.missionCardClear(); if(T?.active!==false&&T?.visible)this.tweens.add({targets:T,scale:{from:1.35,to:1},duration:380,ease:'Back.out'}); }}); });
    return true; }
  missionGo(o,x,y,loud){ if(!o||this._inTutorial||!this.add)return; x=x??this.player?.x; y=y??this.player?.y; if(x==null)return; const col=o.color||0xffd166; if(loud&&typeof Sfx!=='undefined')Sfx.orderCue?.('wave_start',.4,.3);
    for(let w=0;w<2;w++){ const r=this.camWorld(this.add.circle(x,y,30,col,0).setStrokeStyle(w?4:9,w?0xffffff:col,.95).setDepth(90005)); this.tweens.add({targets:r,scale:9+w*3,alpha:{from:1,to:0},duration:620+w*200,delay:w*90,ease:'Cubic.easeOut',onComplete:()=>r.destroy()}); }
    if(loud){ this.screenFlash?.(col,.12,260); this.floatText?.(x,y-70,'▶ GO!',col); } }
  missionStamp(o,title,sub,reward){ if(!o||!this.add?.container||!this.W)return false; this.missionCardClear(); const W=this.W,H=this.H,col=o.color||0xffd166;
    const c=this.missionPanel(reward?[{t:title,sz:24,c:'#ffe08a',st:6,gap:6},{t:'🎁 '+reward,sz:19,c:'#9fe8ff',st:5,gap:6},{t:sub,sz:11,c:'#e8e0f0'}]:[{t:title,sz:24,c:'#ffe08a',st:6,gap:6},{t:sub,sz:13,c:'#ffffff'}],col);   /* v8.3.130 Fun Audit (เจ้าของ): กล่อง/สกุลเงินขึ้นก่อนตัวใหญ่ · Sugar ไปท้ายตัวเล็ก (ตัวเลขเท่าเดิม) */
    const y=Math.max(H*.28,this._ruby?this._ruby.bottom+30:0); c.setPosition(W/2,y).setDepth(61).setAlpha(0).setScale(2.1).setRotation(-.12); c.setScrollFactor?.(1); this.camUI(c); this._msnCard=c;
    this.tweens.add({targets:c,alpha:1,scale:1,rotation:-.03,duration:300,ease:'Back.out',onComplete:()=>{ this.screenShake?.(140,.006); for(let i=0;i<12;i++){ const a=i/12*Math.PI*2,sp=this.camUI(this.add.text(W/2,y+(c._h||60)/2-12,i%2?'✦':'✧',{fontSize:(14+(i%3)*5)+'px',color:i%3?'#ffe08a':'#ffffff'}).setOrigin(.5).setDepth(62)); this.tweens.add({targets:sp,x:W/2+Math.cos(a)*(150+Math.random()*50),y:y+(c._h||60)/2+Math.sin(a)*(80+Math.random()*30),alpha:0,angle:180,duration:700,ease:'Cubic.easeOut',onComplete:()=>sp.destroy()}); } }});
    const P=this.missionPoint?.(o); if(P)this.missionGo(o,P.x,P.y,false);
    this.time?.delayedCall?.(2300,()=>{ if(this._msnCard!==c)return; this.tweens.add({targets:c,y:y-40,alpha:0,duration:380,onComplete:()=>{ if(this._msnCard===c)this.missionCardClear(); }}); });
    return true; }
  missionArmTick(o,dt){ const A=o._armPad; if(A.ring){ const c=this._cleanAir,P=this.player; if(c&&P&&Math.hypot(P.x-c.x,P.y-c.y)<=c.r){ A.t=0; this.floatText?.(P.x,P.y-70,'🌬️ Follow the Wisp',0xe8fbff); }   /* v8.1.161 เจ้าของ: ป้ายเยอะรก → ไม่มีแบนเนอร์ · ยังสว่างจนกว่าจะเข้าวง */ else { this.renderWaveObjectiveHUD?.(); return true; } } A.t-=dt; if(A.btn?._cd?.active&&!A.btn._R)A.btn._cd.setText('Starts by itself in '+Math.ceil(Math.max(0,A.t))+'s');
    if(A.t<=0){ this.missionArmClear(o); this.vfxHitRing?.(A.x,A.y,0xffe08a,true); if(this.missionGo)this.missionGo(o,A.x,A.y,true); else { Sfx.orderCue?.('wave_start',.4,.3); this.floatText?.(this.player.x,this.player.y-70,'▶ Mission start!',0xffe08a); } return false; } this.renderWaveObjectiveHUD?.(); return true; }
  /* ===== v8.1.78 ภารกิจประจำด่าน Chapter 3 (ภาพชั่วคราว: วงกราฟิก + อีโมจิ · ใบสั่งอาร์ตรอบ 4) ===== */
  sigAdd(o){ if(o){ this.camWorld(o); (this._sig.objs||(this._sig.objs=[])).push(o); } return o; }
  sigText(x,y,t,fs=26){ return this.sigAdd(this.add.text(x,y,t,{fontSize:fs+'px',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5).setDepth(y+5)); }
  sigClear(){ const S=this._sig; this._sig=null; this._holdFire=false; if(!S)return; { const e=S.great?.e; if(e&&e._stGreat===S){ e._stGreat=null; e._stMimic=false; e._hnHold=false; e._hideOk=false; if(e.active)e.setAlpha?.(1); } } if(S.type==='mirrorPath')this.mwOff?.(S); S.flavorArt?.destroy();if(S.golem?._kitchenOwner===S){S.golem._kitchenOwner=null;S.golem._hhShell=0;} if(S.h)this.hhPresentationClear?.(S);else if(S.red)S.tagHud?.destroy?.(); S.cancelCurse?.(); S.curseEdge?.destroy?.(); this.ultDecisionClose?.(S); for(const e of S.carriers||[])if(e&&e._seedCarrier===S.tag){ e._seedCarrier=null; e._goTo=null; e.tintColor=null; e.clearTint?.(); } for(const e of S.foes||[])if(e)e._gpFoe=false; for(const e of S.stopped||[])if(e){ e._timeStop=false; if(e.active){ if(e.tintColor)e.setTint?.(e.tintColor); else e.clearTint?.(); } } if(S.lanes||S.herald||S.guards||S.minions||S.carriers||S.chests||S.domain||S.shades||S.moths||S.saps)this.enemies?.children?.iterate?.(e=>{ if(e&&(e._lanePath||e._herald||e._hhGuard||e._hhMin||e._mpShade||e._llMoth||e._hsSapper||e._ggPart||e._golem||e._breach||e._hdLord)){ e._lanePath=null; e._herald=false; e._hhGuard=false; e._hhMin=null; e._hhTo=null; e._mpShade=false; e._llMoth=null; e._hsSapper=false; e._goTo=null; e._ggPart=null; e._golem=false; e._breach=false; e._hmLord=false; e._hdLord=false; e._brSp=null; } }); for(const q of S.objs||[]){ if(q){ this.tweens?.killTweensOf?.(q); if(q.active)q.destroy(); } } }
  sigSpawnAt(x,y,elite,type){ const S0=this._sig; this._sigForce=!!(S0&&(typeof LEAGUE_MISSIONS!=='undefined'&&LEAGUE_MISSIONS.includes(S0.type))); let e; try{ e=elite?this.spawnElite?.(false,true):this.spawnEnemy?.(type||'basic'); }finally{ this._sigForce=false; } if(e){ e.setPosition(...inMapPt(x,y,120)); if(this.emergeFoe)this.emergeFoe(e,this._emergeKind||'ground'); else this.vfxSpawnPoof?.(e.x,e.y); } return e; }
  llExtrasTick(dt,o,S){ const full=this.fpFull?.(),p=this.player,live=S.lamps.filter(L=>L.alive); S.moths=(S.moths||[]).filter(e=>e&&e.active&&e._llMoth);
    S.mothCd-=dt; if(S.mothCd<=0&&live.length&&S.moths.length<6){ S.mothCd=LL_MOTH_CD[full?1:0]/(this.rpMul?.('shade')||1); const L=live[Math.floor(Math.random()*live.length)]; for(let k=0;k<(full?3:2);k++){ const a=Math.random()*TAU,e=this.sigSpawnAt(L.x+Math.cos(a)*420,L.y+Math.sin(a)*420,false,'fast'); if(e){ e._llMoth=L; e._goTo={x:L.x,y:L.y}; e.setTint?.(0xd9c8ff); e.tintColor=0xd9c8ff; this.artFollow?.(e,'ll85_moth',56); S.moths.push(e); } } this.floatText?.(L.x,L.y-90,'🦋 Moths fly at a lantern!',0xd9c8ff); }
    for(const e of S.moths){ const L=e._llMoth; if(!L||!L.alive){ e._llMoth=null; e._goTo=null; continue; } if(this.dist(e.x,e.y,L.x,L.y)<55){ L.hp=Math.max(1,L.hp-LL_MOTH_STEAL); e._llMoth=null; e._goTo=null; if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation?.(e); e.setActive?.(false); e.setVisible?.(false); if(e.body)e.body.enable=false; this.vfxSpawnPoof?.(e.x,e.y); this.floatText?.(L.x,L.y-60,'🦋 A moth stole some light!',0xd9c8ff); this.a12?.('a16_moth_steal',.4,.4); } }
    if(!S.wisp){ S.wispCd-=dt; if(S.wispCd<=0&&live.length){ S.wispCd=LL_WISP_CD; const q=this.objectivePosition?.(0,1,150,300)||{x:p.x+200,y:p.y}; S.wisp={x:q.x,y:q.y,t:this.sigArt('ll85_light_wisp',0,q.x,q.y,60,'✨',34),life:12}; if(this.artIsSpr(S.wisp.t)){ S.wisp.t.setBlendMode?.(Phaser.BlendModes.ADD); this.tweens?.add?.({targets:S.wisp.t,alpha:{from:.75,to:1},duration:500,yoyo:true,repeat:-1}); } else this.tweens?.add?.({targets:S.wisp.t,scale:{from:.8,to:1.25},duration:500,yoyo:true,repeat:-1});   /* v8.2.23 ใบ 85 */ } }
    else { const w=S.wisp; w.life-=dt; if(p&&this.dist(p.x,p.y,w.x,w.y)<60){ const L=live.sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0]; if(L){ L.hp=L.maxhp; this.vfxHitRing?.(L.x,L.y,0xffd166,true); this.floatText?.(L.x,L.y-60,'✨ Lantern rekindled!',0xffd166); } w.t?.setVisible?.(false); S.wisp=null; } else if(w.life<=0){ w.t?.setVisible?.(false); S.wisp=null; } } }   // v8.2.19
  segD(px,py,ax,ay,bx,by){ const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/L)); return Math.hypot(px-(ax+dx*t),py-(ay+dy*t)); }
  /* ===== v8.3.231 เจ้าของ: โลกในกระจก (คีย์ภารกิจเดิม mirrorPath) · ค่าอยู่ที่ MW / MW_SHADOW (src/00) ===== */
  mwSetup(o,S){ const q=this.objectivePosition(0,1,140,220); S.x=q.x; S.y=q.y; S.phase='wait'; S.on=0; S.deal=0; S.brk=[]; S.shades=[]; S.nShade=0; S.sk=0; o.target=MW.sec;
    S.glow=this.sigAdd(this.add.ellipse(q.x,q.y+34,150,54,MW.col,.28).setStrokeStyle(3,0xffffff,.7).setDepth(q.y-4)); this.tweens.add({targets:S.glow,scale:{from:.86,to:1.14},alpha:{from:.95,to:.5},duration:700,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    S.glass=this.sigArt('msn71_mirror',1,q.x,q.y+44,150,'🪞',64,q.y); S.lab=this.sigText(q.x,q.y-92,'⬇ Step in',17); S.lab?.setFontFamily?.('sans-serif'); S.lab?.setFontStyle?.('bold'); if(S.lab)this.tweens.add({targets:S.lab,y:q.y-82,duration:480,yoyo:true,repeat:-1,ease:'Sine.inOut'}); }
  mwTick(dt,o,S){ const P=this.player; if(!P||S.phase==='end')return; if(S.phase==='wait'){ if(!this.artIsSpr(S.glass)&&this.realTex?.('msn71_mirror')){ S.glass?.setVisible?.(false); S.glass=this.sigArt('msn71_mirror',1,S.x,S.y+44,150,'🪞',64,S.y); }   /* อาร์ตโหลดทีหลัง → สลับจากอีโมจิ */ if(this.sigNear(S.x,S.y,MW.near))this.mwEnter(o,S); return; }
    S.on+=dt; o.progress=Math.min(o.target,Math.floor(S.on)); const k=o.target/MW.sec;   /* ช่วงครึ่งเวลา (Chapter 1) = ย่อจังหวะตาม */
    this.mwGlass(S,dt); this.mwShatter(S); this.mwAlly(S,dt); this.mwVeil(S);
    const nS=Math.round(MW.shades*(this.rpMul?.('shade')||1)); while(S.nShade<nS&&S.on>=(MW.shadeAt[S.nShade]??(MW.shadeAt[MW.shadeAt.length-1]+(S.nShade-MW.shadeAt.length+1)*1.5))*k){ S.nShade++; this.mwShade(S); }
    if(!S.shadowDone&&S.on>=MW.shadowAt*k){ S.shadowDone=true; this.mwShadowSpawn(S.x,S.y); }
    this.finaleHorde?.(o,S,o.target-S.on); if(S.on>=o.target){ o.progress=o.target; this.mwBreak(o,S); } }
  mwEnter(o,S){ const P=this.player; S.phase='on'; this._mw=S; S.lab?.setVisible?.(false); S.glow?.setVisible?.(false); this.tweens?.killTweensOf?.(S.glass); this.tweens?.add?.({targets:S.glass,alpha:0,scaleX:(S.glass?.scaleX||1)*1.6,scaleY:(S.glass?.scaleY||1)*1.6,duration:420,ease:'Quad.out'});
    this.screenFlash?.(0xdff4ff,.5,320); this.screenShake?.(220,.009); this.finRing?.(S.x,S.y,MW.col,760,620,18); this.mwShards(S.x,S.y-20,12,1.2); this.artFx?.('vfx_mirror_path_lock',S.x,S.y-38,230); this.a12?.('lg_breach_open',.5,.2);
    const b=this.bgTile; if(b?.setTint){ S.bg=b; S.bgTint=b.isTinted?b.tintTopLeft:null; b.setTint(MW.floor); }
    S.veil=this.sigAdd(this.add.graphics().setDepth(94480));
    S.ally=this.sigAdd(this.add.sprite(S.x,S.y,P.texture?.key,P.frame?.name).setAlpha(.95).setTint(0xbfeaff)); S.allyT=.6; S.allyName=this.sigText(S.x,S.y-60,'Reflection',12); S.allyName?.setColor?.('#cfeeff'); S.allyName?.setFontFamily?.('sans-serif'); S.allyName?.setFontStyle?.('bold'); S.ally.setBlendMode?.('ADD');
    this.showBanner?.('🪞 Mirror World!','Foes shatter like glass',1500); if(!o._stack)this.renderWaveObjectiveHUD?.(); }
  /* ม่านแก้ว: สีฟ้าจาง ๆ + แถบแสงเฉียงเลื่อนช้า ๆ */
  mwVeil(S){ const g=S.veil,v=this.cameras?.main?.worldView; if(!g||!v)return; g.clear(); g.fillStyle(0x6f96f0,.13).fillRect(v.x-20,v.y-20,v.width+40,v.height+40); const L=v.height*.55;
    for(let i=0;i<3;i++){ const w=[60,22,40][i],u=((S.on*.07+i*.37)%1)*(v.width+L+w)-L,x=v.x+u; g.fillStyle(0xffffff,.055); g.fillPoints([{x:x+L,y:v.y-20},{x:x+L+w,y:v.y-20},{x:x+w,y:v.y+v.height+20},{x,y:v.y+v.height+20}],true); } }
  mwGlass(S,dt){ S.gT=(S.gT||0)-dt; if(S.gT>0)return; S.gT=.25; this.enemies?.children?.iterate?.(e=>{ if(!e||!e.active||e.isBoss||e.isDummy||e._shadow||e._mpShade||e._artOv?.active||e.tintColor===MW.col)return; e._mwTint=e.tintColor??null; e.tintColor=MW.col; e.setTint?.(MW.col); e.setBlendMode?.('ADD'); }); }
  mwKill(e){ if(e._shadow)this.mwShadowDown(e); const S=this._mw; if(!S)return; if(e.tintColor===MW.col){ e.tintColor=null; e.setBlendMode?.('NORMAL'); }
    if(S.shades.includes(e)&&e._mpShade){ e._mpShade=false; S.sk++; const su=Math.round(4+(this.stageIndex||0)*1.2); this.mwSugar(e.x,e.y,su); this.floatText?.(e.x,e.y-50,'🌑 Mirror Shade · 🍬 +'+su,0xcfe8ff); }
    if(!e.isBoss&&S.brk.length<24)S.brk.push({x:e.x,y:e.y}); }
  /* มอนแก้วแตกใส่ตัวข้าง ๆ · คิวละไม่กี่ตัวต่อเฟรม + ตัวเดิมโดนได้ทุก .25 วิ (กันลูกโซ่ล้างจอและเฟรมตก) */
  mwShatter(S){ const now=this.elapsed||0; for(let n=0;n<MW.perTick&&S.brk.length;n++){ const q=S.brk.shift(); if(n<2){ this.vfxHitRing?.(q.x,q.y,MW.col,false); this.mwShards(q.x,q.y,4,.6); } if(n===0&&(S.sndAt||0)<=now){ S.sndAt=now+.12; Sfx.a21?.('hit_crystal',.26,.1); }
      for(const e of (this.enemies?.getChildren?.()||[]).slice()){ if(!e||!e.active||e.isBoss||e.isDummy||(e._mwHit||0)>now||now+1<(e._mwHit||0)||this.dist(e.x,e.y,q.x,q.y)>MW.r)continue; e._mwHit=now+MW.again; this.mwPct(e,e.isElite||e.isMini?MW.elite:MW.mob); } } }
  mwPct(e,p){ const was=this._rawPctHit; this._rawPctHit=true; try{ this.damage(e,Math.max(1,Math.round((e.maxhp||e.hp||1)*p)),e.x,e.y); }finally{ this._rawPctHit=was; } }
  mwShards(x,y,n,k=1){ const lv=(typeof PERF!=='undefined'&&PERF.lvl)||0; if(lv>=2||!this.add?.triangle)return; n=lv?Math.ceil(n/2):n; for(let i=0;i<n;i++){ const a=Math.random()*TAU,d=(40+Math.random()*70)*k,s=(9+Math.random()*9)*Math.sqrt(k),t=this.camWorld(this.add.triangle(x,y,0,s,s*.5,-s*.6,s*.9,s*.7,i%3?0xd6f1ff:0xffffff,.95).setRotation(a).setDepth(90012)); this.tweens.add({targets:t,x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.75,rotation:a+2.6,alpha:0,duration:300+Math.random()*160,ease:'Quad.out',onComplete:()=>t.destroy()}); } }
  /* ร่างสะท้อน: ก๊อปท่าของเรากลับด้าน ยืนอีกฝั่ง · ตี 50% ของดาเมจที่เราทำได้จริงในช่วงนั้น (ทุกบิลด์ได้เท่ากัน) */
  mwAlly(S,dt){ const A=S.ally,P=this.player; if(!A?.active||!P)return; const side=P.flipX?-1:1,tx=P.x+side*66,ty=P.y-8,m=Math.min(1,dt*7); A.x+=(tx-A.x)*m; A.y+=(ty-A.y)*m;
    if(P.texture&&this.textures.exists(P.texture.key))A.setTexture(P.texture.key,P.frame?.name); A.setOrigin(P.originX,P.originY).setScale(P.scaleX,P.scaleY).setFlipX(!P.flipX).setDepth(A.y+1); S.allyName?.setPosition?.(A.x,A.y-(P.displayHeight||60)*.55-4);
    S.allyT-=dt; if(S.allyT>0)return; S.allyT=MW.allyCd; const pot=S.deal*MW.ally; if(!(pot>=1))return; const T=[]; this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&!e.isBoss&&!e.isDummy){ const d=this.dist(e.x,e.y,A.x,A.y); if(d<MW.allyR)T.push({e,d}); } }); if(!T.length)return; S.deal=0; T.sort((a,b)=>a.d-b.d); const L=T.slice(0,3),was=this._supHitAmt;
    for(const {e} of L){ this.finLine?.({x:A.x,y:A.y-14},{x:e.x,y:e.y},0xd6f3ff,6,170); this._supHitAmt=pot/L.length; try{ this.damage(e,pot/L.length,e.x,e.y); }finally{ this._supHitAmt=was; } } }
  mwShade(S){ const a=Math.random()*TAU,e=this.sigSpawnAt(S.x+Math.cos(a)*40,S.y+Math.sin(a)*40,false,'fast'); if(!e)return null; e._mpShade=true; e.setTint?.(0x3a2a5a); e.tintColor=0x3a2a5a; this.artFollow?.(e,'mp85_shade',86); S.shades.push(e); this.floatText?.(e.x,e.y-50,'🌑 Mirror Shade',0xb8a8ff); return e; }
  mwSugar(x,y,v){ let g=this.loots?.getFirstDead?.(false); const tex=this.textures?.exists?.('ic_sugar')?'ic_sugar':'gift'; if(!g)g=this.loots?.create?.(x,y,tex); else { g.setActive(true).setVisible(true); if(g.body)g.body.enable=true; g.setPosition(x,y); } if(!g){ this.sugarStage+=v; this.sugarRun+=v; return null; }
    g.setTexture(tex).clearTint().setAlpha(1).setScale(26/Math.max(1,g.width||36)); g.dropType='sugar'; g.sugarVal=v; g.curKey=null; g.lootTier=null; g.forgeExtra=false; g._mag=false; g._holdUntil=0; g._vac=false; g.body?.setAllowGravity?.(false); this.camWorld(g); this.lootPopIn?.(g,y); return g; }
  /* ปิดโลกกระจก (จบ · หมดเวลา · ถูกตัด) = คืนสีพื้นและสีมอน */
  mwOff(S){ if(this._mw===S)this._mw=null; const b=S.bg; S.bg=null; if(b?.setTint){ if(S.bgTint!=null)b.setTint(S.bgTint); else b.clearTint(); } this.enemies?.children?.iterate?.(e=>{ if(!e)return; e.setBlendMode?.('NORMAL'); if(e.active&&e.tintColor===MW.col){ e.tintColor=e._mwTint??null; if(e.tintColor!=null)e.setTint?.(e.tintColor); else e.clearTint?.(); } }); S.veil?.setVisible?.(false); S.ally?.setVisible?.(false); S.allyName?.setVisible?.(false); }
  mwBreak(o,S){ if(S.phase==='end')return; S.phase='end'; const P=this.player,A=S.ally?{x:S.ally.x,y:S.ally.y}:{x:P.x,y:P.y},si=this.stageIndex||0; this.mwOff(S); this.mwShards(A.x,A.y-20,10); this.mwShards(P.x,P.y,18,2.6); this.a12?.('a16_bottle_shatter',.5,.2); this.screenFlash?.(0xdff4ff,.4,260); this.screenShake?.(280,.012);
    o._finAt={x:P.x,y:P.y}; if(this.finSide?.(o))o._finPts=[0,1,2].map(i=>({x:P.x+Math.cos(i/3*TAU-1.57)*230,y:P.y+Math.sin(i/3*TAU-1.57)*230}));
    else { const dmg=60+si*18; this.vfxHitRing?.(P.x,P.y,MW.col,true); this.artFx?.('msn71_crystal_blast',P.x,P.y,1040); (this.enemies?.getChildren?.()||[]).slice().forEach(e=>{ if(e&&e.active&&!e.isBoss&&this.dist(e.x,e.y,P.x,P.y)<520)this.damage(e,e.isMini||e.isElite?dmg*1.5:dmg*3,e.x,e.y); }); }
    this.completeWaveObjective(); }
  /* ---- เงาดำของฮีโร่ (แบบ Rogue Exile): สุ่มดาว 1–5 → เลือด ดาเมจ ความเร็ว ท่า ม็อด และจำนวนของ · อยู่ต่อหลังโลกกระจกแตกจนกว่าจะถูกฆ่า ---- */
  mwShadowRoll(){ const T=MW_SHADOW.reduce((a,q)=>a+q.w,0); let r=Math.random()*T,i=0; while(i<MW_SHADOW.length-1&&(r-=MW_SHADOW[i].w)>=0)i++; const Q=MW_SHADOW[i],j=()=>1-MW_SHADOW_RND+Math.random()*MW_SHADOW_RND*2,pool=[0,1,2],sk=[]; while(sk.length<Q.sk)sk.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    return {star:i+1,hp:Q.hp*j(),dmg:Q.dmg*j(),spd:MW_SHADOW_SPD[0]+Math.random()*(MW_SHADOW_SPD[1]-MW_SHADOW_SPD[0]),n:Q.n,sk,afx:Q.afx}; }
  mwShadowSpawn(x,y){ this.mwShadowClear(); const e=this.sigSpawnAt(x,y,true); if(!e)return null; const R=this.mwShadowRoll(),C=CHARACTERS[this.character]||{},base='char_'+this.character,P=this.player,col=MW_STAR_COL[R.star-1]; this.eliteUp?.(e);
    e.maxhp=e.hp=Math.max(1,Math.round(e.hp*R.hp)); e.dmg=Math.max(1,Math.round((e.dmg||10)*R.dmg)); e.spd=R.spd; e._shadow=R; e.tintColor=0x2a1446; if(e._eliteGlow){ e._eliteGlow.destroy?.(); e._eliteGlow=null; } e._afx=null; if(R.afx)this.eliteAffixRoll?.(e,R.afx);
    e._hideOk=true; e.setAlpha?.(.01); const run=this.textures.exists(base+'_run')?base+'_run':base,L=MW_LOOK[R.star-1],sc=1.1+R.star*.08,mk=()=>this.camWorld(this.add.sprite(e.x,e.y,run,0).setScale((P.scaleX||1)*sc)),
      rim=[[-1,0],[1,0],[0,-1],[0,1]].map(([dx,dy])=>{ const q=mk().setTintFill(col); q._ox=dx*(1.6+R.star*.35); q._oy=dy*(1.6+R.star*.35); return q; }),ov=mk().setTintFill(0x07040d),au=this.camWorld(this.add.ellipse(e.x,e.y+22,86+R.star*8,32+R.star*3,0x07040d,.6).setStrokeStyle(3,col,.9)),
      ak='mw_aura'+L.aura,fl=[]; if(L.aura&&this.bpAnim?.(ak))for(const k of R.star>=4?[0,1]:[0]){ const q=this.camWorld(this.add.sprite(e.x,e.y,ak,0).setTint(col).setAlpha(L.a*(k?.1:1)).setScale(L.w/160).setBlendMode('ADD')); q._front=k; q.play?.(ak); fl.push(q); }   /* ออร่าเปลวตามดาว · 4★+ มีชั้นหน้าโปร่ง */
    const tag=this.camWorld(this.add.text(e.x,e.y,'Shadow '+(C.name||'Hero')+' '+'★'.repeat(R.star),{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#'+col.toString(16).padStart(6,'0'),stroke:'#12061f',strokeThickness:4}).setOrigin(.5,1).setDepth(94010)),bar=this.camWorld(this.add.graphics().setDepth(94009));
    this._mwSh={e,R,ov,au,tag,bar,run,base,rim,fl,gh:[],L,spd:e.spd,t:0,cd:1.6,k:0,cast:0,ghT:0,puT:0,col}; this.showBanner?.('🖤 Shadow '+(C.name||'Hero')+' '+'★'.repeat(R.star),['A weak echo','A steady copy','A strong copy — good loot','A deadly double — rich loot','Your darkest self — huge loot'][R.star-1],1800); Sfx.a40?.('twin_rise',.5,1); this.screenShake?.(120+R.star*40,.004+R.star*.0015); return e; }
  mwShadowTick(dt){ const Q=this._mwSh; if(!Q)return; const e=Q.e,P=this.player; if(!e||!e.active||e._shadow!==Q.R){ this.mwShadowClear(); return; } if(this.state!=='play')return; Q.t+=dt; e.setAlpha?.(.01); const stop=e.frozen>0||e._timeStop,L=Q.L;
    if(Q.run!==Q.base&&!stop&&!(Q.cast>0))Q.ov.setFrame(Math.floor(Q.t*14)%12); const d=e.depth||e.y,h=Q.ov.displayHeight||70,fx=P.x<e.x,fr=Q.ov.frame?.name??0; Q.ov.setPosition(e.x,e.y).setFlipX(fx).setDepth(d+1).setTintFill(e.hp<Q.hp0?0x6b35b0:0x07040d); Q.hp0=e.hp;
    for(const q of Q.rim)q.setFrame(fr).setPosition(e.x+q._ox,e.y+q._oy).setFlipX(fx).setDepth(d+.5); for(const q of Q.fl)q.setPosition(e.x,e.y+h*.5-L.w*.4).setDepth(q._front?d+2:d-.5); for(const q of Q.gh)q.setDepth(d-.7); Q.au.setPosition(e.x,e.y+h*.36).setDepth(d-1).setScale(1+.07*Math.sin(Q.t*5));
    if(L.ghost&&!stop&&(Q.ghT-=dt)<=0){ Q.ghT=.16; let q=Q.gh.length<4?null:Q.gh.shift(); if(!q)q=this.camWorld(this.add.sprite(e.x,e.y,Q.run,0)); Q.gh.push(q); this.tweens.killTweensOf?.(q); q.setFrame(fr).setPosition(e.x,e.y).setFlipX(fx).setScale(Q.ov.scaleX,Q.ov.scaleY).setTintFill(Q.col).setAlpha(.34).setDepth(d-.7); this.tweens.add({targets:q,alpha:0,duration:560}); }
    if(L.pulse&&(Q.puT-=dt)<=0){ Q.puT=L.pulse; const q=this.camWorld(this.add.ellipse(e.x,e.y+h*.36,90,34).setStrokeStyle(3,Q.col,.9).setDepth(d-1)); this.tweens.add({targets:q,scale:2.1,alpha:0,duration:800,onComplete:()=>q.destroy()}); }
    const ty=e.y-h*.55-(e._afx?.length?20:4); Q.tag.setPosition(e.x,ty-8); const w=74,k=Math.max(0,Math.min(1,e.hp/(e.maxhp||1))); Q.bar.clear().fillStyle(0x12061f,.85).fillRect(e.x-w/2-2,ty-6,w+4,8).fillStyle(Q.col,1).fillRect(e.x-w/2,ty-4,w*k,4);
    if(Q.cast>-1){ Q.cast-=dt; e.spd=Q.cast>0?0:Q.spd; }
    if(stop||e._emergeUntil||Q.cast>0)return; if((Q.cd-=dt)<=0&&this.dist(e.x,e.y,P.x,P.y)<460){ Q.cd=MW_CAST.cd[Q.R.star-1]; const K=MW_KIT[this.character]||MW_KIT.momo; this.mwSkill(Q,K[Q.R.sk[Q.k++%Q.R.sk.length]]); } }
  /* เงาใช้สกิลฮีโร่ใส่เรา: เตือนก่อนทุกท่า (teleMs เดียวกับบอส) · หยุดถ้าเงาตาย/ถูกแช่แข็งตอนยิง */
  mwSkill(Q,S){ if(!S)return; const e=Q.e,P=this.player,i=Q.R.star-1,C=MW_CAST,dmg=m=>Math.max(1,Math.round(e.dmg*m)),a=Math.atan2(P.y-e.y,P.x-e.x),tms=S.t==='fan'?380:this.teleMs?.(C.tele)??C.tele,live=()=>this._mwSh===Q&&e.active&&this.state==='play'&&!(e.frozen>0),later=(ms,f)=>this.time.delayedCall(ms,()=>{ if(live())f(); });
    Q.cast=tms/1000; this.floatText?.(e.x,e.y-(Q.ov.displayHeight||70)*.55-44,S.n+'!',Q.col); this.finRing?.(e.x,e.y,Q.col,70,tms,4);
    if(S.t==='fan')later(tms,()=>{ const n=C.shots[i],b0=Math.atan2(P.y-e.y,P.x-e.x); for(let j=0;j<n;j++)this.mwShot(this.foeShot(e.x,e.y,b0+(j-(n-1)/2)*.2,225,dmg(C.fan),0xb46cff,1.1),S,b0+(j-(n-1)/2)*.2); Sfx.zap?.(); });
    else if(S.t==='line'){ const x=e.x,y=e.y,H=C.lineH,W=C.lineL,g=this.camWorld(this.add.graphics().setPosition(x,y).setRotation(a).setDepth(3)); g.fillStyle(C.warn,.24).fillRect(0,-H/2,W,H).lineStyle(3,C.warn,.95).strokeRect(0,-H/2,W,H); g.setAlpha(.35); this.tweens.add({targets:g,alpha:1,duration:tms*.9});
      this.time.delayedCall(tms,()=>{ g.destroy(); if(!live())return; for(let j=0;j<3;j++)this.mwFx(S.fx,x+Math.cos(a)*W*(.2+j*.3),y+Math.sin(a)*W*(.2+j*.3),W*.42,{rot:a}); const dx=P.x-x,dy=P.y-y,u=dx*Math.cos(a)+dy*Math.sin(a),v=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a)); if(u>-10&&u<W+10&&v<H/2+10){ this.mwFx(S.hit,P.x,P.y,110); this.hurtPlayer(dmg(C.line),.5); } this.screenShake?.(110,.004); Sfx.boom?.(); }); }
    else if(S.t==='dash'){ const D=Math.min(300,this.dist(e.x,e.y,P.x,P.y)),x=e.x+Math.cos(a)*D,y=e.y+Math.sin(a)*D; this.mwZone(Q,x,y,C.big*.85,S,dmg(C.line),tms,live); later(Math.max(0,tms-190),()=>this.tweens.add({targets:e,x,y,duration:180,ease:'Quad.in'})); Q.ghT=0; }
    else { const n=S.big?1:C.zones[i],r=S.big?C.big:C.r; for(let j=0;j<n;j++){ const t=Math.random()*TAU,q=j?70+Math.random()*70:0; later(j*150,()=>this.mwZone(Q,P.x+Math.cos(t)*q,P.y+Math.sin(t)*q,r,S,dmg(C.zone),tms,live)); } } }
  mwZone(Q,x,y,r,S,dmg,tms,live){ const T=this.codeTelegraph?.(x,y,r,tms,MW_CAST.warn); this.time.delayedCall(tms,()=>{ T?.rim?.destroy?.(); T?.fill?.destroy?.(); if(!live())return; if(!this.mwFx(S.fx,x,y+(/strike/.test(S.fx)?r*.3:/hail/.test(S.fx)?-r*.35:0),r*2.5))this.finRing?.(x,y,Q.col,r,360,8); if(this.dist(this.player.x,this.player.y,x,y)<r+8)this.hurtPlayer(dmg,.5); Sfx.boom?.(); }); }
  mwFx(k,x,y,w,o={}){ return k&&this.realTex?.(k)?this.heroFx?.(k,x,y,w,Object.assign({must:true,depth:89000,tint:MW_CAST.tint,ts:.7},o))||null:null; }
  mwShot(b,S,a){ if(!b||!this.realTex?.(S.fx))return b; b.beh=null; this.dropBossShotLoop?.(b); b.spin=0; b._bst=null; b.setTexture(S.fx,0).setScale(S.s/(ASSET_FX[S.fx]?.fw||256)).setRotation(a).setTint(MW_CAST.tint); return b; }
  mwShadowClear(){ const Q=this._mwSh; if(!Q)return; this._mwSh=null; const e=Q.e; if(e&&e._shadow===Q.R){ e._shadow=null; e._hideOk=false; e.setAlpha?.(1); } for(const q of [Q.ov,Q.au,Q.tag,Q.bar,...Q.rim,...Q.fl,...Q.gh]){ this.tweens.killTweensOf?.(q); q?.destroy?.(); } }
  mwShadowDown(e){ const R=e._shadow,x=e.x,y=e.y,C=CHARACTERS[this.character]||{}; this.mwShards(x,y,12,1.4); this.vfxHitRing?.(x,y,MW_STAR_COL[R.star-1],true); Sfx.a40?.('twin_die',.5,.2); this.floatText?.(x,y-70,'🖤 Shadow '+(C.name||'Hero')+' '+'★'.repeat(R.star)+' down!',MW_STAR_COL[R.star-1]); this.mwShadowClear(); return this.mwShadowDrops(x,y,R); }
  /* ของสุ่มทุกชิ้น · 3★ ขึ้นไปมีกล่อง Gear แน่นอน 1 · 4★+ อย่างน้อย Rare */
  mwShadowDrops(x,y,R){ const out=[],si=this.stageIndex||0; for(let i=0;i<R.n;i++){ let r=Math.random(),k='sugar'; for(const [q,w] of MW_DROP){ if((r-=w)<0){ k=q; break; } } if(i===0&&R.star>=3)k='gear'; const a=i/R.n*TAU,d=R.n>1?52:0,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.75;
      if(k==='gear'){ this._lootMinRare=R.star>=4; this._lootUp=1; try{ this.spawnLoot?.(px,py,R.star>=5?2:R.star>=3?1:0); }finally{ this._lootMinRare=false; this._lootUp=0; } } else if(k==='cur'){ const ck=forgeCurrency(this.currencyTierFor?.(),this._forgeLoot); if(ck)this.spawnCurrencyDrop?.(px,py,ck); else { k='sugar'; this.mwSugar(px,py,Math.round(4+si*1.2)); } } else this.mwSugar(px,py,Math.round(4+si*1.2)); out.push(k); } return out; }
  srPick(){ let r=Math.random(); for(const [k,w] of SR_KINDS){ if((r-=w)<0)return k; } return 'basic'; }   // v8.2.18 ตัวขนเมล็ดหลายแบบ: ธรรมดา · เร็ว · มีเกราะ (นับ 2) · แตกตัว (ตายแล้วแตกเป็นตัวเล็ก 2 ตัวที่ยังวิ่งไปหารอยแยก)
  srCarrier(S,x,y,kind,small){ const L=SR_LOOK[kind]||SR_LOOK.basic,e=this.sigSpawnAt(x,y,false,small?'fast':L.type); if(!e)return null; e._seedCarrier=S.tag; e._goTo={x:S.x,y:S.y}; e._srC=L.c; this.artFollow?.(e,'sr87_carrier_'+(kind==='armored'?'armored':kind==='split'?'split':'fast'),small?48:(kind==='armored'?72:64));   /* v8.2.24 ใบ 87 */ e._srWorth=small?1:(L.worth||1); if(L.split&&!small)e._srSplit=true; e.setTint?.(L.c); e.tintColor=L.c; if(small){ e.setScale?.((e.scaleX||1)*.7); if(e.maxhp){ e.maxhp*=.4; e.hp=e.maxhp; } } S.carriers.push(e); return e; }
  /* v8.2.83 เจ้าของ: Seed Rift = แค่เหตุการณ์สุ่ม ไม่ใช่ภารกิจ เหมือนภัยธรรมชาติ · Ch2 ขึ้นไป สุ่ม 15%/เวฟ (C3-1 บ้านเกิด 35%) · รอยแยกเปิด 20 วิ ดูดเบา ๆ · ตัวขนเมล็ดวิ่งเข้า (ป้อนแล้วรอยแยกโตขึ้น + มอนทะลักออก) · ฆ่าตัวขน = 🍬 · ไม่ยืด/ไม่บังคับเวฟ */
  seedRiftEventTick(dt){ const R=this._srEv; if(R){ this.seedRiftEventRun(R,dt); return; } if(!SR_EVENT_ON||this.state!=='play'||this.mode!=='wave'||this.recipeMode||this.riftMode||this.bossRush||this._replayMeter||this._inTutorial||(this.stageIndex||0)<SR_EVENT_FROM)return;
    if(this._srWave!==this.waveIndex){ this._srWave=this.waveIndex; this._srClock=0; const ch=(this.stageIndex===SR_EVENT_HOME?SR_EVENT_CHANCE[1]:SR_EVENT_CHANCE[0]); this._srAt=Math.random()<ch?SR_EVENT_AT[0]+Math.random()*(SR_EVENT_AT[1]-SR_EVENT_AT[0]):null; }
    if(this._srAt==null)return; const o=this.waveObjective; if(this._lure||this._sticky||o&&(o.type==='cleanAir'||o.type==='seedRift'))return; this._srClock=(this._srClock||0)+dt; if(this._srClock<this._srAt)return; this._srAt=null; this.seedRiftEventStart(); }
  seedRiftEventStart(){ const q=this.objectivePosition?.(0,1,260,360)||{x:(this.player?.x||0)+300,y:this.player?.y||0},R=this._srEv={x:q.x,y:q.y,R:90,pull:SR_EVENT_PULL,t:SR_EVENT_DUR,spawn:.8,fed:0,hurtT:0,tag:'srev'+Math.random(),carriers:[],objs:[],kills:0};
    const ring=this.camWorld?.(this.add.circle(q.x,q.y,R.R,0x6a2bd8,.18).setStrokeStyle(5,0xb88cff,.9).setDepth(q.y-3)); if(ring){ R.ring=ring; R.objs.push(ring); }
    if(this.realTex?.('msn71_rift')){ const c=this.camWorld?.(this.add.image(q.x,q.y,'msn71_rift',0).setDisplaySize(R.R*2.1,R.R*2.1).setDepth(q.y-3)); if(c){ R.core=c; R.objs.push(c); this.tweens?.add?.({targets:c,rotation:TAU,duration:1600,repeat:-1}); } }
    R.warnT=SR_EVENT_WARN; for(const o of R.objs)o.setVisible?.(false); R.warn=this.a94Loop?.('sr94_rift_warn',q.x,q.y,200,{depth:q.y-2}); if(R.warn)R.objs.push(R.warn); else if(R.ring){ R.ring.setVisible(true); this.tweens?.add?.({targets:R.ring,alpha:{from:.2,to:1},duration:250,yoyo:true,repeat:2}); }   /* v8.2.86 ใบ 94: เตือน 1.5 วิก่อนเปิด */
    this.a12?.('a22_rift_warn',.34,.4); this.floatText?.(q.x,q.y-60,'⚠️ The ground trembles…',0xb88cff); return R; }
  seedRiftEventRun(R,dt){ if(this.mode!=='wave'||this.state==='menu'){ this.seedRiftEventEnd(false); return; } if(this.state!=='play')return;
    if(R.warnT>0){ R.warnT-=dt; if(R.warnT>0)return; R.warn?.destroy?.(); R.ring?.setVisible?.(true)?.setAlpha?.(1); R.core?.setVisible?.(true); this.showBanner?.('🌀 Seed Rift!','A rift tears open — catch the seed carriers for Sugar',1800); this.screenShake?.(240,.008); this.a12?.('a22_rift_open',.42,.4)||Sfx.orderCue?.('wave_start',.35,.6); this.a22Voice?.('vo_ruby_rift_event',()=>this._srEv===R,R); } const P=this.player,si=this.stageIndex||0; R.t-=dt; const rad=R.R+R.fed*10; R.ring?.setRadius?.(rad); R.core?.setDisplaySize?.(rad*2.1,rad*2.1);
    if(P){ const d=this.dist(P.x,P.y,R.x,R.y); if(d>30&&d<900){ const k=Math.min(d-20,R.pull*dt); P.x-=(P.x-R.x)/d*k; P.y-=(P.y-R.y)/d*k; } R.hurtT-=dt; if(d<rad*.55&&R.hurtT<=0){ R.hurtT=.7; this.hurtPlayer?.(Math.round(5+si*.7)); } }
    for(const e of R.carriers){ if(!e||e._srevDone)continue; if(!e.active||e._seedCarrier!==R.tag){ e._srevDone=true; if(!e._srevFed){ R.kills++; const v=Math.round((2+si*.3)*(e._srWorth||1)); this.sugarStage=(this.sugarStage||0)+v; this.sugarRun=(this.sugarRun||0)+v; this.floatText?.(e.x,e.y-50,'🌰 🍬+'+v,0x9cff6b); } continue; }
      if(this.dist(e.x,e.y,R.x,R.y)<rad*.5){ e._srevFed=true; e._srevDone=true; e._seedCarrier=null; e._goTo=null; this.stopEnemyPresentation?.(e); e.setActive?.(false); e.setVisible?.(false); if(e.body)e.body.enable=false; R.fed++; this.a12?.('a22_rift_feed',.28,.18); R.pull=Math.min(140,R.pull+15); this.floatText?.(R.x,R.y-rad-20,'🌰 The rift feeds — monsters pour out!',0x9cff6b); this.screenShake?.(140,.006);
        for(let k=0;k<SR_EVENT_SPILL;k++){ const a=Math.random()*TAU,x=R.x+Math.cos(a)*rad,y=R.y+Math.sin(a)*rad,m=this.sigSpawnAt?.(x,y,false,'fast'); if(m)this.emergeFoe?.(m,'ground'); } } }
    R.carriers=R.carriers.filter(e=>e&&!e._srevDone);
    R.spawn-=dt; if(R.t>3&&R.spawn<=0&&R.carriers.length<4){ R.spawn=SR_EVENT_GAP; const a=Math.random()*TAU; this.srCarrier?.(R,R.x+Math.cos(a)*520,R.y+Math.sin(a)*520,this.srPick?.()||'basic'); }
    if(R.t<=0)this.seedRiftEventEnd(true); }
  seedRiftEventEnd(ok){ const R=this._srEv; if(!R)return; if(typeof VoiceActing!=='undefined')VoiceActing.stop(R); this._srEv=null; for(const e of R.carriers)if(e&&e._seedCarrier===R.tag){ e._seedCarrier=null; e._goTo=null; }
    for(const o of R.objs){ try{ this.tweens?.killTweensOf?.(o); if(o?.active){ if(ok&&this.tweens?.add)this.tweens.add({targets:o,scale:0,alpha:0,duration:420,onComplete:()=>o.destroy()}); else o.destroy(); } }catch(e){} }
    if(ok){ this.a12?.('a22_rift_close',.38,.4); this.burst?.(R.x,R.y,0xb88cff); this.floatText?.(R.x,R.y-60,'🌀 The rift closes'+(R.kills?' · '+R.kills+' caught':''),0xd7b8ff); } }
  srSplit(e,S){ for(let k=0;k<2;k++)this.srCarrier(S,e.x+(k?26:-26),e.y,'split',true); this.floatText?.(e.x,e.y-70,'🌿 It splits!',0x6bffd0); }
  sigSetup(o,type,p){ const si=this.stageIndex||0,c=o.color; this._sig={type,objs:[]}; const S=this._sig; if(!this.objNodeG){ this.objNodeG=this.add.graphics().setScrollFactor(1).setDepth(90040); this.camWorld(this.objNodeG); }
    if(type==='seedRift'){ const q=this.objectivePosition(0,1,260,360); Object.assign(S,{x:q.x,y:q.y,R:110,pull:55,seeds:0,spawn:.6,hurtT:0,tag:'sr'+Math.random(),carriers:[]}); o.target=6; o.desc='The rift pulls you in — catch '+o.target+' green seed carriers before they feed it';   /* v8.2.8 เจ้าของ: ไม่ซ้ำ Hunger's Mouth → แรงดูด + ไล่จับตัวขนเมล็ด */
      S.ring=this.sigAdd(this.add.circle(q.x,q.y,S.R,0x6a2bd8,.18).setStrokeStyle(5,0xb88cff,.9).setDepth(q.y-3)); S.core=this.sigArt('msn71_rift',0,q.x,q.y,S.R*2.1,'🌀',40); if(this.artIsSpr(S.core))S.core.setDepth(q.y-3); this.tweens.add({targets:S.core,rotation:TAU,duration:1600,repeat:-1}); }
    else if(type==='shakeTrees'){ const n=this.fpFull?.()?ST_TREES[1]:ST_TREES[0],rest=ST_KINDS.slice(1).sort(()=>Math.random()-.5),kinds=[ST_KINDS[0],...rest.slice(0,n-1)],sp=this._smap?this.wispSpots?.(n):null; for(let i=kinds.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [kinds[i],kinds[j]]=[kinds[j],kinds[i]]; } o.target=n+1; S.trees=[];   /* v8.2.17 เจ้าของ: ต้นไม้หลายแบบ — ผลไม้ · รังผึ้ง · ต้นทอง (มีประกายให้เห็น) · ต้นไม้ปลอม (กลายเป็นมอน) */ for(let i=0;i<n;i++){ const q=sp?.[i]||this.objectivePosition(i,n,200,380),tk87={hive:'st87_tree_hive',golden:'st87_tree_golden',mimic:'st87_tree_mimic',bomb:'st137_tree_bomb',candy:'st137_tree_candy'}[kinds[i]],use87=tk87&&this.realTex?.(tk87),t=this.sigArt(use87?tk87:'msn71_tree',0,q.x,q.y+50,130,'🌳',54,q.y-20),ring=this.sigAdd(this.add.circle(q.x,q.y+10,92,c,.08).setStrokeStyle(3,c,.6).setDepth(q.y-2)); const kind=kinds[i],shine=kind==='golden'?this.sigText(q.x,q.y-70,'✨',26):null; if(ST_TINT[kind]&&!use87)t.setTint?.(ST_TINT[kind]);   /* v8.3.273 ใบ 137 ภาพจริง · ไม่มีภาพ = ย้อมสี */ if(kind==='golden'){ if(!use87)t.setTint?.(0xfff2a8); if(shine)this.tweens.add({targets:shine,alpha:{from:.35,to:1},scale:{from:.85,to:1.2},duration:620,yoyo:true,repeat:-1}); } ring.setVisible(false);   /* v8.3.24 เจ้าของ: เอาวงออก · เดินชนต้นไม้ = สั่น */ const bees=['hive','bomb','candy'].includes(kind)?[0,1].map(()=>this.sigText(q.x,q.y-40,{hive:'🐝',bomb:'🍒',candy:'🍬'}[kind],18)):null;   /* v8.3.131 Fun Audit: รังผึ้งมีผึ้งบินวนให้เห็นก่อนเขย่า */ S.trees.push({x:q.x,y:q.y,t,ring,n:0,hold:0,shakeT:0,done:false,kind,shine,bees}); } }
    else if(type==='mirrorPath')this.mwSetup(o,S);
    else if(type==='vaultAltar'||type==='ultimatum'){ this.ultSetup(o,S,type==='ultimatum'?4:2); }
    else if(type==='frozenPantry'||type==='hungersMouth'){ if(!this._sideStartPos&&this.player&&!this._inTutorial)this._sideStartPos={x:this.player.x,y:this.player.y}; if(type==='frozenPantry')this.fpSetup(o,S); else this.hmSetup(o,S); }   /* v8.3.187 เจ้าของ: เริ่มตรงตัวผู้เล่น ไม่ต้องเดินไปแตะโหล/มือ */
    else if(type==='creepingRoots'){ this.crSetup(o,S); }
    else if(type==='hungerHerald'){ this.hhSetup(o,S); }
    else if(type==='grandmasPot'){
      this.gpSetup(o,S);
    }
    else if(type==='grandmasGolem'){ this.kitchenStart(o,S); }
    else if(type==='hungerSiege'){ this.hsSetup(o,S); }
    else if(type==='hungerDomain'){ this.hdSetup(o,S); }   /* v8.1.80 เจ้าของ: Ultimatum แบบ PoE · Vault Altar = ฉบับย่อ 2 รอบ */
    else if(type==='lastLight'){ o.target=Math.max(36,Math.round((p.dur||50)*.8)); o.desc='Keep a lantern burning for '+o.target+'s · stand close to rekindle'; S.lamps=[]; for(let i=0;i<3;i++){ const q=this.objectivePosition(i,3,170,280); S.lamps.push({x:q.x,y:q.y,hp:220,maxhp:220,alive:true,t:this.sigArt('msn71_lantern',0,q.x,q.y+40,110,'🏮',40,q.y-16),ring:this.sigAdd(this.add.circle(q.x,q.y+8,120,0xffb347,.08).setStrokeStyle(3,0xffb347,.6).setDepth(q.y-2))}); } S.mothCd=5; S.wispCd=LL_WISP_CD*.6; S.wisp=null; S.moths=[]; } }   /* v8.2.19 ผีเสื้อกลางคืน 🦋 บินมาขโมยแสง (ฆ่าก่อนถึงโคม) · วิญญาณแสง ✨ เดินเก็บ = เติมโคมที่ใกล้ดับที่สุดเต็ม */
  /* ===== v8.1.81 Frozen Pantry (League → Legion ปรับเข้า lore) — The Hunger แช่แข็งโมจิไว้เป็นเชื้อเพลิง (คุกน้ำตาล C1-4)
     เดินไปเปิดโหลน้ำตาล → รูปปั้นโมจิแช่แข็งรอบโหล · ระบบยิงอัตโนมัติไม่เล็งรูปปั้น · ผู้เล่นเดินเข้าใกล้ = วงเติมสีรอบตัว → สีเต็ม = ตื่นมาสู้
     🎁 = ตัวที่ถือรางวัล · แบบเต็ม (เล่นซ้ำ/Delve/หลังจบ Chapter 2): ตื่นแล้วต้องฆ่าใน 14s ไม่งั้นแช่แข็งกลับแล้วหายไปพร้อมรางวัล · ตัวที่ไม่ทาสีแตกใน 34s · มีนายพลน้ำแข็งสุ่ม
     แบบเบา (เล่นครั้งแรกใน Chapter 1–2): ไม่มีเวลาจำกัด ไม่มีนายพล ===== */
  /* v8.1.114 เจ้าของ (วิจารณ์ภารกิจข้อ 2): Chapter 1 เล่นครั้งแรกหนักเกิน (League ทุกด่าน) → ครั้งแรกเหลือแค่ Herald (C1-1) + Frozen Pantry (C1-4)
     Hunger's Mouth / Grandma's Pot / Grandma's Golem โผล่เมื่อเล่นด่านนั้นซ้ำ (ผ่านแล้ว) หรือหลังจบ Chapter 1 · โหมดอื่น (Delve/Replay bounty) ไม่ถูกกรอง */
  missionRoamPool(){ const d=(typeof Save!=='undefined'&&Save.data)||{},sn=d.seenMissions||{},ss=d.stageStars||{},sm=d.stageMastery||{},st=STAGES[this.stageIndex]||{},own=new Set(Array.isArray(st.objectives)?st.objectives:[]);
    return Object.keys(MISSION_HOME).filter(t=>WAVE_OBJECTIVES[t]&&!own.has(t)&&MISSION_HOME[t]!==this.stageIndex&&(sn[t]||ss[MISSION_HOME[t]]>0||sm[MISSION_HOME[t]])&&(t!=='grandmasPot'||sm[3])); }
  missionRoamBag(bag){ if(this.recipeMode||this.riftMode||this.bossRush||this._inTutorial||this._replayMeter||!Array.isArray(bag))return bag; const d=(typeof Save!=='undefined'&&Save.data)||{};
    if((this.stageIndex||0)<=4&&!(d.stageMastery||{})[this.stageIndex||0]&&!(typeof storyCleared==='function'&&storyCleared()>=5))return bag;   // Chapter 1 รอบแรกยังเป็นแผนสอนเดิม
    const pool=Phaser.Utils.Array.Shuffle(this.missionRoamPool()),got=[];
    for(let i=0;i<bag.length&&pool.length;i++){ if(!['capture','purge','survive'].includes(bag[i])||Math.random()>=MISSION_ROAM_CHANCE)continue; const t=pool.pop(); bag[i]=t; got.push(t); }
    if(got.length){ this._roamMissions=got; this.missionRoamArt(got); }
    return bag; }
  missionRoamArt(types){ const ks=new Set(); for(const t of types)for(const k of (this.missionArtKeys?.(MISSION_HOME[t])||[]))ks.add(k);
    if(ks.size)try{ this.ensureGroup(k=>ks.has(k),()=>{ try{ this.buildDeferredAnims?.(); }catch(e){} },{all:true,fx:true,quiet:true}); }catch(e){} }
  /* v8.2.6 สำรับภารกิจ: ใบที่จั่วได้ = ภารกิจทั่วไป 5 + ภารกิจประจำด่านอื่นที่ปลดแล้ว (เคยเจอ / ผ่านด่านบ้านแล้ว) · ไม่ซ้ำจนกว่าใช้ครบรอบ · ใบที่ยังไม่เคยเจอมาก่อน */
  missionDeckPool(){ const d=(typeof Save!=='undefined'&&Save.data)||{},sn=d.seenMissions||{},ss=d.stageStars||{},sm=d.stageMastery||{},idx=this.stageIndex||0,lead=(STAGES[idx]||{}).lead,ch1First=idx<=4&&!sm[idx]&&!(typeof storyCleared==='function'&&storyCleared()>=5);
    const sig=Object.keys(MISSION_HOME).filter(t=>WAVE_OBJECTIVES[t]&&!MISSION_DECK_SKIP.includes(t)&&MISSION_HOME[t]!==idx&&(sn[t]||ss[MISSION_HOME[t]]>0||sm[MISSION_HOME[t]])&&(t!=='grandmasPot'||sm[3])&&!(ch1First&&C1_LATER_LEAGUE.includes(t)));
    return MISSION_DECK_BASE.concat(sig).filter(t=>t!==lead); }
  missionDeckDraw(n,exclude){ const d=(typeof Save!=='undefined'&&Save.data)||{},D=d.missionDeck=d.missionDeck&&Array.isArray(d.missionDeck.used)?d.missionDeck:{used:[],recent:[]},log=Object.assign({},d.seenMissions||{},d.missionLog||{}),ex=new Set(exclude||[]),out=[],elig=this.missionDeckPool();
    for(let i=0;i<n;i++){ let cand=elig.filter(t=>!ex.has(t)&&!D.used.includes(t));
      if(!cand.length){ D.used=[]; cand=elig.filter(t=>!ex.has(t)); const fresh=cand.filter(t=>!(D.recent||[]).includes(t)); if(fresh.length)cand=fresh; }
      if(!cand.length)break; const un=cand.filter(t=>!log[t]),base=un.length?un:cand,fo=(typeof maData==='function'&&typeof maUnlocked==='function'&&maUnlocked())?maData().focus:[],bag=base.concat(base.filter(t=>fo.includes(t))),pick=bag[Math.floor(Math.random()*bag.length)];   /* v8.2.30 Atlas Focus ×2 */
      out.push(pick); ex.add(pick); D.used.push(pick); D.recent=(D.recent||[]).concat(pick).slice(-4); }
    return out; }
  missionDeckDeal(){ if(this.recipeMode||this.riftMode||this.bossRush||this._replayMeter||this._inTutorial)return null; const idx=this.stageIndex||0,st=STAGES[idx]; if(!st)return null; const d=(typeof Save!=='undefined'&&Save.data)||{},sm=d.stageMastery||{};
    const slots=[]; for(let w=0;w<(st.waves||5);w++)if(w!==st.miniAt)slots.push(w); const waves={};
    if(idx===0&&!sm[0]&&CH1_EARLY_WAVE_PLAN[0]){ for(const w of slots){ const pl=earlyWaveMission(0,w); waves[w]=pl?pl.type:'survive'; } return {waves,slots,lead:st.lead,plan:true}; }   // C1-1 รอบแรก: แผนสอนเดิม (เจ้าของ 18 พ.ย.)
    const lead=st.lead&&WAVE_OBJECTIVES[st.lead]&&this.c1FirstPool([st.lead,'survive']).includes(st.lead)?st.lead:null,rest=slots.slice();
    const leadSlot=lead?rest.shift():null; if(lead)waves[leadSlot]=lead; const got=this.missionDeckSort(this.missionDeckDraw(rest.length,lead?[lead]:[])); rest.forEach((w,i)=>{ waves[w]=got[i]||'survive'; });
    const roam=Object.values(waves).filter(t=>MISSION_HOME[t]!=null&&MISSION_HOME[t]!==idx); if(roam.length){ this._roamMissions=roam; this.missionRoamArt?.(roam); }
    return {waves,slots,lead,leadSlot,plan:false}; }
  /* v8.2.27 เจ้าของ (SCAMPER): การ์ดยังสุ่มเหมือนเดิม แต่เรียงง่าย→ยากตามเวฟ (ภารกิจทั่วไป → ภารกิจประจำด่าน → ภารกิจใหญ่) */
  missionDeckSort(arr){ const tier=t=>typeof MISSION_TIER!=='undefined'&&MISSION_TIER[t]!=null?MISSION_TIER[t]:2; return (arr||[]).map((t,i)=>({t,i})).sort((a,b)=>tier(a.t)-tier(b.t)||a.i-b.i).map(q=>q.t); }
  /* v8.2.27 เจ้าของ: Reroll ได้ 1 ครั้งต่อการแจก · สุ่มชุดใหม่ทั้งชุด (ยกเว้นใบประจำด่าน) · ผู้เล่นเลือกเองไม่ได้ */
  missionDealReroll(deal,ad){ if(!deal||deal.plan||(ad?deal.adRerolled:deal.rerolled)||!Array.isArray(deal.slots))return false; const idx=this.stageIndex||0,rest=deal.slots.filter(w=>w!==deal.leadSlot),old=rest.map(w=>deal.waves[w]);
    const got=this.missionDeckSort(this.missionDeckDraw(rest.length,(deal.lead?[deal.lead]:[]).concat(old))); rest.forEach((w,i)=>{ deal.waves[w]=got[i]||old[i]||'survive'; }); deal.rerolled=true; if(ad)deal.adRerolled=true;
    const roam=Object.values(deal.waves).filter(t=>MISSION_HOME[t]!=null&&MISSION_HOME[t]!==idx); this._roamMissions=roam; if(roam.length)this.missionRoamArt?.(roam); this.missionTexNeed?.(Object.values(deal.waves)); try{ Save.save?.(); }catch(e){} return true; }
  /* v8.2.6 แจกไพ่ก่อนเริ่มด่าน: สับ → แจก 1 ใบต่อเวฟ (มินิบอส = 💀) → พลิกเปิด · ใบประจำด่านขอบทอง · NEW = ยังไม่เคยเจอ · แตะเพื่อข้าม */
  /* v8.3.169 ใบ 117: โหลดแผ่นภาพการ์ดที่แจกจริงก่อนโชว์ (รอสูงสุด SIT_CARD_WAIT_MS · ช้า = อีโมจิ) · คืนหน่วยความจำหลังแจกเสร็จ */
  sitCardKeys(deal){ const L=deal&&deal.labels||{},ks=new Set(); for(const w in L){ const a=L[w]&&L[w].art; if(a&&(typeof ASSET_FX!=='undefined'&&ASSET_FX[a[0]]||/^delve_(?:bossfloor|node)_/.test(a[0])))ks.add(a[0]); } return [...ks]; }
  sitCardPrep(deal,go){ const all=this.sitCardKeys(deal); for(const k of all)this._stagePinned?.add?.(k); const ks=all.filter(k=>!this.realTex?.(k)); if(!ks.length||!this.ensureGroup)return false; let ok=false; const fire=()=>{ if(ok)return; ok=true; go(); };
    try{ this.ensureGroup(k=>ks.includes(k),fire,{all:true,fx:true,quiet:true}); }catch(e){ return false; } this.time?.delayedCall?.(typeof SIT_CARD_WAIT_MS==='number'?SIT_CARD_WAIT_MS:1500,fire); return true; }
  sitCardFree(deal){ for(const k of this.sitCardKeys(deal)){ this._stagePinned?.delete?.(k); this.texSafeRemove?.(k); } }
  /* v8.3.200 เจ้าของ (24 ธ.ค.): การ์ดแจกเป็นตารางแถวละ 3 ใบ (เดิม 6 ใบแถวเดียว 49×69 ที่จอ 360 ชื่อล้นขอบ) · จอเตี้ย = ย่อทั้งชุดให้พอดี */
  missionDealLayout(W,H,n,n2,btn){ const col=3,gap=8,rg=12,rows=Math.ceil(n/col),rows2=Math.ceil((n2||0)/col),capH=30,cap2H=rows2?28:0,btnH=btn?112:0,top=34,bot=16,all=rows+rows2;
    let cw=Math.min(typeof DEAL_CARD_W==='number'?DEAL_CARD_W:76,(W-32-gap*(col-1))/col); const fit=(H-top-bot-capH-cap2H-btnH-rg*(rows-1)-(rows2>1?rg*(rows2-1):0))/all; cw=Math.floor(Math.max(48,Math.min(cw,fit/1.23)));
    const chh=Math.round(cw*1.23),gridH=rows*chh+(rows-1)*rg,side=rows2?cap2H+rows2*chh+(rows2-1)*rg:0,used=capH+gridH+side+btnH,y0=Math.max(top,Math.round((H-used)/2)),g0=y0+capH,s0=g0+gridH+cap2H;
    const X=(i,m)=>{ const r=Math.floor(i/col),k=Math.min(col,m-r*col); return W/2-((cw+gap)*k-gap)/2+cw/2+(i%col)*(cw+gap); };
    return {gap,cw,chh,cy:Math.round(g0+gridH/2),capY:y0+10,P:i=>X(i,n),PY:i=>g0+chh/2+Math.floor(i/col)*(chh+rg),cy2:s0+chh/2,cap2Y:g0+gridH+cap2H/2,P2:i=>X(i,n2),btnY:g0+gridH+side+32}; }
  /* ชื่อยาว: ลดตัวหนังสือทีละ 1 px จนอยู่ในการ์ด (ต่ำสุด 9) */
  dealNameFit(t,w,h){ let px=typeof DEAL_NAME_PX==='number'?DEAL_NAME_PX:13; while(t&&t.setFontSize&&px>9&&(t.width>w||t.height>h))t.setFontSize(--px); return px; }
  missionDealShow(deal,done){ const st=STAGES[this.stageIndex]||{},W=this.W,H=this.H,n=(st.waves||5)+1;   /* v8.2.7 เจ้าของ: 6 ใบ = เวฟ 1–5 + บอสใบสุดท้าย (จั่วจริงแค่ 4) */ if(!deal||!this.add?.container||!W){ done(); return; }
    const tight=()=>cw<84,iy=()=>-chh*(tight()?.2:.14),ny=()=>chh*(tight()?.1:.19),nh=()=>chh*(tight()?.39:.31)-(tight()?2:4),is=k=>cw*(tight()?k*.8:k);   /* v8.3.220 การ์ดเล็ก: ย่อภาพนิด ยกขึ้น ให้ชื่อยาว 3 บรรทัดอยู่ในกรอบ */
    const d=(typeof Save!=='undefined'&&Save.data)||{},log=Object.assign({},d.seenMissions||{},d.missionLog||{});
    const L=this.camUI(this.add.container(0,0).setDepth(119)); L.setScrollFactor?.(1); this._dealL=L; this.physics.pause(); const prevState=this.state; this.state='cinematic';
    const dim=this.add.rectangle(0,0,W,H,0x0b0612,.55).setOrigin(0); L.add(dim);
    const sd=deal.preview&&Array.isArray(deal.sideDefs)?deal.sideDefs:[],n2=sd.length,{gap,cw,chh,cy,capY,P,PY,cy2,cap2Y,P2,btnY}=this.missionDealLayout(W,H,n,n2,!deal.plan&&!deal.adRerolled&&Array.isArray(deal.slots)&&deal.slots.some(w=>w!==deal.leadSlot));
    const cap=this.add.text(W/2,capY,deal.preview?'In this stage':'Missions in this stage',{align:'center',fontFamily:'sans-serif',fontStyle:'bold',fontSize:'15px',color:'#ffe08a',stroke:'#24172c',strokeThickness:4}).setOrigin(.5).setAlpha(0); L.add(cap);
    const mk=(i)=>{ const c=this.add.container(W/2,cy);
      if(this.realTex?.('cb93_back')&&this.add.image){
        const back=this.add.image(0,0,'cb93_back').setDisplaySize(cw,chh);
        c._back=[back]; c.add(back); L.add(c); return c;
      }
      const g=this.add.graphics(); g.fillStyle(0x2b1d3d,1).fillRoundedRect(-cw/2,-chh/2,cw,chh,8); g.lineStyle(2,0xc9a3ff,.9).strokeRoundedRect(-cw/2,-chh/2,cw,chh,8); g.lineStyle(1,0xc9a3ff,.35).strokeRoundedRect(-cw/2+5,-chh/2+5,cw-10,chh-10,5);
      const bk=this.add.text(0,0,'🍡',{fontSize:Math.round(cw*.42)+'px'}).setOrigin(.5); c.add([g,bk]); c._back=[g,bk]; L.add(c); return c; };
    const face=(c,i)=>{ const w=i,isBoss=w===n-1,isMini=w===st.miniAt||isBoss,t=isBoss?null:deal.waves[w],lab=!isMini&&deal.labels?.[w],o=lab||t&&WAVE_OBJECTIVES[t]||{},sig=!isMini&&(lab?!!lab.event:t&&t===deal.lead),col=isBoss?0xff3b3b:isMini?0xff5c8a:sig?0xffd166:0x8fd9ff,g=this.add.graphics();
      g.fillStyle(isBoss?0x420d12:isMini?0x3a1424:0x241a33,1).fillRoundedRect(-cw/2,-chh/2,cw,chh,8); g.fillStyle(col,.16).fillRoundedRect(-cw/2+3,-chh/2+3,cw-6,chh-6,6); g.lineStyle(sig?3:2,col,1).strokeRoundedRect(-cw/2,-chh/2,cw,chh,8);
      const num=this.add.text(-cw/2+5,-chh/2+3,String(w+1),{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#d8cce0'}).setOrigin(0,0);
      const fi=MC86_ORDER.indexOf(isBoss?'boss':isMini?'miniboss':t),sa=lab&&lab.art&&this.realTex?.(lab.art[0])&&this.add.image?lab.art:null,em=sa?this.add.image(0,iy(),sa[0],sa[1]).setDisplaySize(is(.76),is(.76)):fi>=0&&this.realTex?.('mc86_faces')&&this.add.image?this.add.image(0,iy(),'mc86_faces',fi).setDisplaySize(is(.76),is(.76)):this.add.text(0,iy(),isBoss?'👑':isMini?'💀':(o.emoji||'✨'),{fontSize:Math.round(cw*.42)+'px'}).setOrigin(.5);   /* v8.2.24 ใบ 86 ภาพหน้าการ์ด (ไม่มีภาพ = อีโมจิเดิม) */
      const nm=this.add.text(0,ny(),isBoss?'Boss':isMini?'Miniboss':(o.name||''),{fontFamily:'sans-serif',fontStyle:'bold',fontSize:(typeof DEAL_NAME_PX==='number'?DEAL_NAME_PX:13)+'px',color:'#ffffff',align:'center',stroke:'#1a1224',strokeThickness:2,wordWrap:{width:cw-10},lineSpacing:-3}).setOrigin(.5,0); this.dealNameFit(nm,cw-8,nh());   /* v8.3.130 Fun Audit (เจ้าของ): ชื่อการ์ด 11 px (เดิม 7–8 px อ่านไม่ออก) · ภาพหน้าการ์ดเล็กลงนิดให้ชื่อมีที่ */
      const parts=[g,num,em,nm]; const rar=lab&&lab.rarity,rm=rar&&rar!=='common'&&typeof SIT_RARITY_META!=='undefined'&&SIT_RARITY_META[rar],rfIdx=rar==='epic'?0:(rar==='legend'||rar==='mythic')?2:-1; if(rm){ if(rfIdx>=0&&this.realTex?.('cs105_rarity_frames')&&this.add.image)parts.push(this.add.image(0,0,'cs105_rarity_frames',rfIdx).setDisplaySize(cw*160/132,chh*208/188)); if(rfIdx<0||rar==='mythic'||!this.realTex?.('cs105_rarity_frames')){ const rg=this.add.graphics(); rg.lineStyle(rar==='mythic'?4:3,rm.bar,1).strokeRoundedRect(-cw/2-1,-chh/2-1,cw+2,chh+2,9); parts.push(rg); } }   /* v8.3.83 กรอบเทียร์: อาร์ต cs105 ม่วง=Epic ทอง=Legend/Mythic (Mythic เพิ่มเส้นชมพู) · Rare วาดเส้นเหลือง */ if(sig){ const r=this.add.text(0,-chh/2-1,'STAGE',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'9px',color:'#24172c',backgroundColor:'#ffd166',padding:{x:3,y:1}}).setOrigin(.5); parts.push(r); }
      if(!isMini&&t&&!lab&&!log[t]){ const nw=this.add.text(cw/2-2,-chh/2+2,'NEW',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'9px',color:'#ffffff',backgroundColor:'#ff4d8f',padding:{x:2,y:1}}).setOrigin(1,0); parts.push(nw); }
      parts.forEach(q=>q.setVisible(false)); c.add(parts); c._face=parts; c._sig=sig; };
    const cards=[]; for(let i=0;i<n;i++){ const c=mk(i); c.x=W/2+(i-n/2)*1.5; c.y=cy-i*1.5; face(c,i); cards.push(c); }
    /* v8.3.156 เจ้าของ: แจกการ์ดภารกิจรองเป็นแถวที่ 2 (3 ใบ · ซ้ำได้) ใต้แถวเวฟ */
    const cap2=n2?this.add.text(W/2,cap2Y,'Side missions',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#9dffcf',stroke:'#24172c',strokeThickness:4}).setOrigin(.5).setAlpha(0):null; if(cap2)L.add(cap2);
    const sideCards=sd.map((m,i)=>{ const c=mk(n+i); c.x=W/2; c.y=cy2; c.setAlpha(0); const g=this.add.graphics(); g.fillStyle(0x16281f,1).fillRoundedRect(-cw/2,-chh/2,cw,chh,8); g.fillStyle(0x8ee04b,.14).fillRoundedRect(-cw/2+3,-chh/2+3,cw-6,chh-6,6); g.lineStyle(2,0x8ee04b,1).strokeRoundedRect(-cw/2,-chh/2,cw,chh,8);
      const ic=m.key&&this.realTex?.(m.key)&&this.add.image?this.add.image(0,iy(),m.key).setDisplaySize(is(.7),is(.7)):this.add.text(0,iy(),m.icon||'✨',{fontSize:Math.round(cw*.4)+'px'}).setOrigin(.5);
      const nm=this.add.text(0,ny(),m.name||'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:(typeof DEAL_NAME_PX==='number'?DEAL_NAME_PX:13)+'px',color:'#ffffff',align:'center',stroke:'#1a1224',strokeThickness:2,wordWrap:{width:cw-10},lineSpacing:-3}).setOrigin(.5,0); this.dealNameFit(nm,cw-8,nh());
      const parts=[g,ic,nm]; parts.forEach(q=>q.setVisible(false)); c.add(parts); c._face=parts; return c; });
    const sideMs=n2?300+n2*(90+DEAL_FLIP_MS):0;
    let fin=false; const tw=(o)=>this.tweens.add(o),T=(ms,f)=>this.time.delayedCall(ms,()=>{ if(!fin&&!hold)f(); });
    const finish=()=>{ if(fin)return; fin=true; this._finishDeal=null; this.input?.off?.('pointerdown',onTap); const tx=this.waveObjTxt?this.waveObjTxt.x:W/2,ty=this.waveObjTxt?this.waveObjTxt.y:40;
      tw({targets:cards.concat(sideCards),x:tx,y:ty,scale:.2,alpha:0,duration:320,ease:'Cubic.easeIn',delay:(t,k,v,i)=>i*30}); tw({targets:[dim,cap].concat(cap2?[cap2]:[],rb?[rb]:[],ri?[ri]:[],go?[go]:[]),alpha:0,duration:300,onComplete:()=>{ L.destroy(); if(this._dealL===L)this._dealL=null; }});
      const proceed=()=>{if(this.state==='cinematic')this.state=prevState==='cinematic'?'play':prevState; this.physics.resume(); done();};if(this.prepareStageEncounter)this.prepareStageEncounter(proceed);else proceed(); };
    const canRe=!deal.plan&&!deal.adRerolled&&Array.isArray(deal.slots)&&deal.slots.some(w=>w!==deal.leadSlot),isAd=!!deal.rerolled; let rb=null,hold=false;   /* v8.2.27 เจ้าของ: ฟรี 1 ครั้ง · ครั้งที่ 2 ดูโฆษณา */
    const reArt=this.realTex?.('ev90_reroll'); let ri=null;
    let go=null;   /* v8.2.41 เจ้าของ: จั่วเสร็จแล้วหยุดรอผู้เล่นเลือก ▶ ไปต่อ หรือ 🔄 Reroll (มีปุ่ม Reroll = ไม่เข้าด่านเอง) */
    if(canRe){ rb=this.add.text(W/2,btnY,(reArt?'      ':'')+(isAd?(reArt?'':this.adLabel?.('📺 ')||'📺 ')+(this.adLabel?.('Reroll again (watch ad)')||'Reroll again (watch ad)'):(reArt?'':'🔄 ')+'Reroll missions (free)'),{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#ffffff',backgroundColor:'#5a3d86',padding:{x:14,y:8},stroke:'#24172c',strokeThickness:3}).setOrigin(.5).setAlpha(0); L.add(rb); if(reArt){ ri=this.add.image(rb.x-(rb.width||200)/2+24,rb.y,'ev90_reroll',isAd?1:0).setDisplaySize(24,24).setAlpha(0); L.add(ri); } }   /* v8.2.31 ใบ 90 ไอคอน */
    const reroll=()=>{ if(fin)return; hold=false; fin=true; this._finishDeal=null; this.input?.off?.('pointerdown',onTap); try{ this.tweens.killTweensOf?.(cards); }catch(e){} L.destroy(); if(this._dealL===L)this._dealL=null; (this.a12?.('a18_reroll',.5,.2))||snd(); this.rubyVoiceReact?.('reroll',200); this.missionDealReroll(deal,isAd); this.missionDealShow(deal,done); };
    const tapRe=()=>{ if(!isAd){ reroll(); return; } if(hold||!this.showRewardedAd)return; hold=true; rb.setAlpha(.45); let got=false; this.showRewardedAd('Watch an ad to reroll the stage missions',()=>{ got=true; reroll(); }); this.time.delayedCall(400,()=>{ if(!got&&!this._adBusy&&hold&&!fin){ hold=false; finish(); } });
      const chk=this.time.addEvent({delay:300,loop:true,callback:()=>{ if(fin||got){ chk.remove(); return; } if(!this._adBusy&&hold){ chk.remove(); hold=false; finish(); } }}); };
    const dealAllShown=1100+n*90+n*DEAL_FLIP_MS+400+sideMs;
    this._finishDeal=finish; const t0=this.time.now,onTap=(p0)=>{ if(hold||!p0)return; const k=(typeof RENDER_DPR!=='undefined'&&RENDER_DPR)||1,pt={x:p0.x/k,y:p0.y/k},on=b=>b&&b.alpha>.5&&Math.abs(pt.x-b.x)<=(b.width||200)/2+14&&Math.abs(pt.y-b.y)<=(b.height||34)/2+14;   /* v8.2.46 เจ้าของ: กด Start/Reroll ไม่ติด — pointer ตอนเล่นเป็นพิกเซลจอ (×RENDER_DPR) ต้องหารก่อนเทียบกับพิกัด UI */ if(on(rb)){ tapRe(); return; } if(on(go)){ (Sfx.playFile?.('sfx_a25_card_start',.45,1))||(this.a12?.('a18_reroll',.3,.2))||snd(); finish(); return; } if(!rb&&this.time.now-t0>(deal.preview?dealAllShown:350))finish(); };   /* v8.3.16 เจ้าของ: แตะรัวตอนการ์ดก่อนด่าน C1 = ข้ามการ์ดทั้งชุด → ต้องพลิกครบทุกใบก่อนถึงแตะข้ามได้ */ this.input?.on?.('pointerdown',onTap);
    const snd=k=>{ try{ if(k&&Sfx.playFile?.(k,.62,1))return; Sfx.card&&Sfx.card(); }catch(e){} };   /* v8.3.57 A25 เสียงการ์ด (ไม่มีไฟล์ = เสียงเดิม) */
    // สับ 2 ครั้ง
    for(let k=0;k<2;k++)T(k*260,()=>{ if(k===0)snd('sfx_a25_card_shuffle'); cards.forEach((c,i)=>tw({targets:c,x:W/2+(i%2?1:-1)*cw*.7,angle:(i%2?8:-8),duration:110,yoyo:true,ease:'Sine.easeInOut'})); });
    // แจก
    cards.forEach((c,i)=>T(560+i*90,()=>{ snd('sfx_a25_card_deal_'+(i%2+1)); tw({targets:c,x:P(i),y:PY(i),angle:0,duration:240,ease:'Cubic.easeOut'}); }));
    T(560,()=>tw({targets:cap,alpha:1,duration:250})); if(rb)T(560+n*90,()=>tw({targets:[rb].concat(ri?[ri]:[]),alpha:1,duration:220}));
    // พลิก · v8.2.22 เจ้าของ: ช้าลง + ยกทีละใบขึ้นมาโชว์กลางจอให้เห็นชัด แล้วค่อยกลับเข้าแถว
    /* v8.2.46 เจ้าของ: เอาข้อความคำอธิบายใต้การ์ดที่ยกขึ้นออก (อ่านไม่ออก/ยาวไป) · ยกการ์ดโชว์อย่างเดียว */
    const base=1100+n*90,big=DEAL_BIG,cyBig=Math.round(H*.36);
    const shine=c=>{
      if(c._back.length!==1||!this.realTex?.('cb93_back_shine'))return;
      const foil=this.add.image(0,0,'cb93_back_shine').setOrigin(0,.5).setDisplaySize(cw,chh).setBlendMode(Phaser.BlendModes.ADD);
      c.add(foil); c._back.push(foil);
      tw({targets:{progress:0},progress:1,duration:350,ease:'Sine.easeInOut',onUpdate:(_,q)=>{
        if(!foil.active)return;
        const shift=(q.progress-.5)*cw*.9, frame=foil.frame;
        const left=Math.max(0,-shift/cw*frame.width),right=Math.min(frame.width,(1-shift/cw)*frame.width);
        // Taper the sweep inside the card edge. Its authored glow has clear corners.
        foil.setPosition(-cw/2+shift,0).setCrop(left,0,right-left,frame.height).setAlpha(.68*Math.sin(Math.PI*q.progress));
      },onComplete:()=>{if(foil.active)foil.setVisible(false);}});
    };
    const flipFlash=(fx=W/2,fy=cyBig,fs=220)=>{
      if(!this.realTex?.('cb93_flip')||!this.bpAnim?.('cb93_flip'))return;
      const flash=this.add.sprite(fx,fy,'cb93_flip',0).setDisplaySize(fs,fs).setAlpha(.82);
      L.add(flash); flash.once('animationcomplete',()=>flash.destroy()); flash.play('cb93_flip');
    };
    /* v8.3.56 เจ้าของ: ไม่ยกการ์ดขึ้นโชว์แล้ว · แจกแล้วหงายในแถวต่อ ๆ กัน (เร็วขึ้น) · ใบยาก/อันตราย (บอส/มินิบอส) มีกรอบแดงเรืองเต้น */
    const danger=i=>i===n-1||i===st.miniAt,redFrame=c=>{ if(this.realTex?.('cb100_danger_frame')&&this.bpAnim?.('cb100_danger_frame')){ const fr=this.add.sprite(0,0,'cb100_danger_frame',0).setDisplaySize(cw*160/132,chh*208/188); c.add(fr); fr.play('cb100_danger_frame'); tw({targets:c,scaleX:{from:1.12,to:1},scaleY:{from:1.12,to:1},duration:260,ease:'Back.out'}); this.cameras?.main?.shake?.(90,.004); return; }   /* v8.3.57 ใบ 100 กรอบไฟแดง (ไม่มีภาพ = เส้นเดิม) */ const g=this.add.graphics(); g.lineStyle(7,0xff2a2a,.35).strokeRoundedRect(-cw/2-4,-chh/2-4,cw+8,chh+8,11); g.lineStyle(3,0xff3b3b,1).strokeRoundedRect(-cw/2-1,-chh/2-1,cw+2,chh+2,9); c.add(g); tw({targets:g,alpha:{from:1,to:.35},duration:420,yoyo:true,repeat:-1,ease:'Sine.inOut'}); tw({targets:c,scaleX:{from:1.12,to:1},scaleY:{from:1.12,to:1},duration:260,ease:'Back.out'}); this.cameras?.main?.shake?.(90,.004); };
    cards.forEach((c,i)=>T(base+i*DEAL_FLIP_MS,()=>{ snd(danger(i)?'sfx_a25_card_danger':'sfx_a25_card_flip_'+(i%3+1)); shine(c); tw({targets:c,scaleX:0,duration:90,ease:'Sine.easeIn',onComplete:()=>{ if(fin)return; c._back.forEach(q=>q.setVisible(false)); c._face.forEach(q=>q.setVisible(true)); if(danger(i)&&this.realTex?.('cb100_danger_flip')&&this.bpAnim?.('cb100_danger_flip')){ const fl=this.add.sprite(c.x,c.y,'cb100_danger_flip',0).setDisplaySize(cw*2.4,cw*2.4); L.add(fl); fl.once('animationcomplete',()=>fl.destroy()); fl.play('cb100_danger_flip'); } else flipFlash(c.x,c.y,cw*2.4); tw({targets:c,scaleX:1,duration:120,ease:'Back.out',onComplete:()=>{ if(!fin&&danger(i))redFrame(c); }}); if(c._sig)tw({targets:c,angle:{from:-4,to:0},duration:300,ease:'Back.out'}); }}); }));
    const b2=base+n*DEAL_FLIP_MS; if(n2){ T(b2,()=>tw({targets:cap2,alpha:1,duration:220})); sideCards.forEach((c,i)=>{ T(b2+i*90,()=>{ snd('sfx_a25_card_deal_'+(i%2+1)); tw({targets:c,x:P2(i),alpha:1,duration:240,ease:'Cubic.easeOut'}); });
      T(b2+n2*90+120+i*DEAL_FLIP_MS,()=>{ snd('sfx_a25_card_flip_'+(i%3+1)); shine(c); tw({targets:c,scaleX:0,duration:90,ease:'Sine.easeIn',onComplete:()=>{ if(fin)return; c._back.forEach(q=>q.setVisible(false)); c._face.forEach(q=>q.setVisible(true)); flipFlash(c.x,c.y,cw*2.4); tw({targets:c,scaleX:1,duration:120,ease:'Back.out'}); }}); }); }); }
    if(!rb)T(base+n*DEAL_FLIP_MS+900+sideMs,finish);
    else T(base+n*DEAL_FLIP_MS+400,()=>{ go=this.add.text(W/2,rb.y+(rb.height||34)/2+28,'▶  Start the stage',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'16px',color:'#2a1a10',backgroundColor:'#ffd166',padding:{x:22,y:10},stroke:'#fff4d6',strokeThickness:1}).setOrigin(.5).setAlpha(0); L.add(go); tw({targets:go,alpha:1,duration:220}); tw({targets:go,scale:{from:1,to:1.05},duration:600,yoyo:true,repeat:-1,ease:'Sine.inOut',delay:300}); });
  }
  c1FirstPool(pool){ const idx=this.stageIndex||0,d=(typeof Save!=='undefined'&&Save.data)||{}; if(!(d.stageMastery||{})[3]&&pool.includes('grandmasPot')){ const p2=pool.filter(t=>t!=='grandmasPot'); if(p2.length)pool=p2; }   /* v8.1.115 Pot ปลดหลังเจอคุณยาย (ผ่าน C1-4) แม้เล่นซ้ำ */ if(idx>4||this.recipeMode||this.riftMode||this.bossRush||this._replayMeter||(d.stageMastery||{})[idx]||(typeof storyCleared==='function'&&storyCleared()>=5))return pool;
    const out=pool.filter(t=>!C1_LATER_LEAGUE.includes(t)); return out.length?out:pool; }
  fpFull(){ if(this._sigForceFull)return true;   /* v8.3.30 C1 ฉบับเต็มหาร 2 */ return !!(this._replayMeter||this._storyReplay||this.riftMode||(typeof storyCleared==='function'&&storyCleared()>=10)); }
  /* v8.1.111 เจ้าของ: Frozen Pantry ยังจืด → ทำแบบเสา Legion ของ PoE ทั้งหมด (ปรับอาร์ตเข้าธีม)
     เดินไปโหล = ปุ่ม "Open the Jar" ขึ้นบนจอ · กด → กองทัพโมจิแช่แข็งเยอะ ๆ ผุดจากพื้นเป็นกลุ่มพร้อมเอฟเฟกต์น้ำแข็ง · นับถอยหลัง
     เดินแล้วพื้นเป็นสีระบาย (ไม่มีวง) · ตัวที่โดนสีระบาย = ตื่นมาสู้ได้ · หมดเวลา/ทาครบ = ทุกตัวแตกน้ำแข็งพร้อมกัน (ตัวที่ไม่โดนสี = แตกหายไปพร้อมรางวัล)
     แบบเบา 14 ตัว 22 วิ · แบบเต็ม 24 ตัว + นายพลน้ำแข็ง 16 วิ และหลังตื่นต้องล้มใน 25 วิ
     v8.2.16 เจ้าของ: กว้างขึ้น (โดม FP_DOME) มอนเยอะ/หลายแบบเป็นหมู่ (FP_ROLES) มี Captain 👑 ต่อหมู่ (ล้ม Captain = ลูกหมู่อ่อนลง) + Frost General ทุกครั้ง
     ลังแช่แข็ง (FP_CRATES) เดินไปทาสีเหมือนรูปปั้น → ตอนเวลาเดินแตกเป็นของ · ไม่ทาสี = แตกหาย · แค่เดินปลดล็อก ไม่ตี มอนตื่นมาเลือดเต็ม
     ล้มกองทัพได้มาก = รางวัลท้ายภารกิจดีขึ้น (≥50% Honey Drop · ≥80% กล่อง Gear) */
  fpPilotOn(){ return this.stageIndex===3&&this._v83Run&&!this.recipeMode&&!this.riftMode&&!this.bossRush&&!this._inTutorial; }
  fpRewardTier(done,total){ const r=done/(total||1); return r>=.8?'gear':r>=.5?'transmute':null; }
  fpPilotRole(role){ return ({captain:'♛ Captain',tank:'◆ Tank',shooter:'➶ Shooter',general:'❄ General'})[role]||null; }
  fpPilotCue(S,x,y,role,d){
    if(!S.pilot||!this.add?.text)return null;
    const label=this.fpPilotRole(role); if(!label)return null;
    const c=this.sigAdd(this.add.text(x,y,label,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:role==='captain'||role==='general'?'#ffe099':'#f2faff',backgroundColor:'#173144',padding:{left:4,right:4,top:1,bottom:1},stroke:'#152335',strokeThickness:2}).setOrigin(.5).setDepth(90011).setAlpha(0));
    this.time?.delayedCall?.(d,()=>{ if(c.active&&S.phase==='paint')c.setAlpha(1); });
    return c;
  }
  fpPilotHUD(S){
    if(!S.pilot||!this.add?.text||!this.camUI||S.phase!=='paint'&&S.phase!=='fight')return;
    const total=S.st.length;
    const painted=S.st.filter(q=>q.fill>=1).length;
    const crates=S.cr.filter(q=>q.fill>=1).length;
    const defeated=S.st.filter(q=>q.state==='done').length;
    const t1=Math.ceil(total*.5),t2=Math.ceil(total*.8);
    const tier=this.fpRewardTier(S.phase==='paint'?painted:defeated,total);
    const progress=S.phase==='paint'?'Paint '+painted+'/'+total+' statues · '+crates+'/'+S.cr.length+' crates · '+Math.max(0,Math.ceil(S.T))+'s':'Defeated '+defeated+'/'+painted+' thawed · '+total+' total'+(S.full?' · '+Math.max(0,Math.ceil(S.fight))+'s':'');
    const rewards='Army bonus: '+t1+' defeats → Twist Cream\n'+t2+' defeats → Gear box (highest only)';
    const note=S.phase==='paint'?(tier?'Route can earn '+(tier==='gear'?'Gear box':'Twist Cream'):'Paint more statues to reach a bonus'):(tier?'Bonus reached: '+(tier==='gear'?'Gear box':'Twist Cream'):'Bonus counts the original army');
    const line=progress+'\n'+rewards+'\n'+note;
    if(typeof FP_HUD_TAG!=='undefined'&&FP_HUD_TAG&&this.sideTag){ const A=this.fpActive?.(); if(A?.o){ S.pilotHud?.setVisible?.(false); this.sideTag(A.o,S.phase==='paint'?'🎨 '+painted+'/'+total+' · 📦 '+crates+'/'+S.cr.length+' · ⏳'+Math.max(0,Math.ceil(S.T))+'s':'⚔️ '+defeated+'/'+total+' · 🟢'+t1+' 🎁'+t2+(S.full?' · ⏳'+Math.max(0,Math.ceil(S.fight))+'s':''),'#bfe8ff'); return; } }   /* v8.3.160 เจ้าของ: คำอธิบายบังจอ → ป้ายเล็กชิดขวาแบบ Herald */
    const W=this.W||390,H=this.H||844;
    if(!S.pilotHud){ const h=this.add.text(W/2,H*.69,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',align:'center',lineSpacing:2,color:'#f0faff',backgroundColor:'#142a39',padding:{left:8,right:8,top:5,bottom:5}}).setOrigin(.5,0).setDepth(56).setScrollFactor(1); this.camUI(h); (S.objs||(S.objs=[])).push(h); S.pilotHud=h; }
    S.pilotHud.setPosition(W/2,Math.max((this.waveObjBg?.y||132)+56,H*.66));
    if(S.pilotHud._fpWidth!==W){ S.pilotHud.setWordWrapWidth(Math.min(270,W-44),true); S.pilotHud._fpWidth=W; }
    if(S.pilotHud._fpLine!==line){ S.pilotHud.setText(line); S.pilotHud._fpLine=line; }
  }
  fpSetup(o,S){ const full=this.fpFull(),auto=!!this._sideStartPos,q=this._sideStartPos?{x:this._sideStartPos.x,y:this._sideStartPos.y}:this.objectivePosition(0,1,220,320); this._sideStartPos=null; Object.assign(S,{x:q.x,y:q.y,auto,phase:'seek',full,st:[],cr:[],sq:[],PR:95,T:full?10:12,blobs:0,lx:null,ly:null,fight:0}); S.T0=S.T; S.pilot=this.fpPilotOn?.();
    o.target=full?FP_ARMY[1]:FP_ARMY[0];   /* v8.2.16 เจ้าของ: กองทัพใหญ่ขึ้น หลายแบบ มีหัวหน้า + ลังแช่แข็ง (แบบ Legion) */ o.progress=0; o.desc='Open Grandma’s sugar jar · walk through the frozen army and crates before time runs out · painted ones break free · beat the 👑 Captains first';
    S.jar=this.sigArt('fp_jar',0,q.x,q.y+30,90,'🫙',46,q.y-10); S.glow=this.sigAdd(this.add.circle(q.x,q.y+10,70,0x9fe0ff,.12).setDepth(q.y-3)); this.tweens.add({targets:S.glow,alpha:{from:.5,to:1},scale:{from:.9,to:1.1},duration:800,yoyo:true,repeat:-1});
    S.paint=this.sigAdd(this.add.graphics().setDepth(-98000));   /* เหนือพื้น ใต้ทุกอย่างที่เรียงตาม y */ S.fx=this.sigAdd(this.add.graphics().setDepth(90010));
    if(this.add.container&&this.camUI){ const W=this.W||390,H=this.H||844,bw=210,bh=54,c=this.add.container(W/2,H-232).setDepth(9500); const g=this.add.graphics(); g.fillStyle(0x0d2a3a,.92).fillRoundedRect(-bw/2,-bh/2,bw,bh,bh/2); g.lineStyle(3,0x9fe0ff,1).strokeRoundedRect(-bw/2,-bh/2,bw,bh,bh/2);
      const t=this.add.text(0,0,'🧊 Open the Jar',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'19px',color:'#e8faff',stroke:'#0d2a3a',strokeThickness:4}).setOrigin(.5); c.add([g,t]); this.camUI(c); c.setScrollFactor?.(1); c.setVisible(false); S.btn=c; S.btnR={w:bw,h:bh}; S.objs.push(c); this.tweens.add({targets:c,scale:{from:1,to:1.06},duration:520,yoyo:true,repeat:-1}); } }
  fpActive(){
    const main=this.waveObjective,S=this._sig,K=this._stack;
    if(main&&!main.done&&S?.type==='frozenPantry')return {o:main,S,stack:false};
    if(K?.o&&!K.o.done&&K.S?.type==='frozenPantry')return {o:K.o,S:K.S,stack:true};
    return null;
  }
  fpBtnOver(p,a=this.fpActive()){
    const S=a?.S,b=S?.btn,r=S?.btnR;
    if(!p||!S||S.phase!=='seek'||!b?.visible||b.active===false||!r)return false;
    return Math.abs(p.x-b.x)<=r.w*(b.scaleX||1)/2+16&&Math.abs(p.y-b.y)<=r.h*(b.scaleY||1)/2+16;
  }
  fpBtnHit(p){
    const a=this.fpActive();
    if(this.state!=='play'||!a||!this.fpBtnOver(p,a))return false;
    if(a.stack)this.stackRun(()=>this.fpOpen(a.o,a.S));else this.fpOpen(a.o,a.S);
    if(p.id!=null)(this._actionPointers||(this._actionPointers=new Set())).add(p.id);
    return true;
  }
  fpStatueArt(role,x,y,px){
    const key='fp_new_'+role;
    if(!this.realTex?.(key))return null;
    const statue=this.artSpr(key,x,y+px*.42,px,0,{anim:false,depth:y+2});
    statue?.setTint?.(0x96b9e8);
    return statue;
  }
  pantryShard(S){
    if(S.shardPaid||this._inTutorial)return;
    S.shardPaid=true;
    const w=sideWallet(),before=w.keys;w.shards+=5;sideWallet();Save.save?.();
    this.floatText?.(S.x,S.y-105,w.keys>before?'❄ Frozen Key +1 · Events':'❄ Frost +5 · '+w.shards+'/50',0x9eeaff);
  }
  fpOpen(o,S){ if(S.phase!=='seek')return; this.pantryShard?.(S); this.missionMusic?.('bgm_m_frozen_still'); this.a12?.('lg_jar_open',.45,.3); const si=this.stageIndex||0,n=o.target; S.phase='paint'; S.btn?.setVisible(false); S.glow?.setVisible(false);
    /* v8.1.112 เจ้าของ: ช่วงกดปุ่มต้องอลังแบบ Legion ของ PoE → โหลสั่นแล้วแตกเป็นคลื่นน้ำแข็งแผ่ออก · พื้นที่ในคลื่นกลายเป็นโซนเวลาหยุด (โดมน้ำแข็ง) · รูปปั้นผุดตามคลื่นที่ผ่านไป */
    const BR=S.BR=FP_DOME,jx=S.x,jy=S.y; this.tweens.add({targets:S.jar,x:{from:(S.jar.x||jx)-4,to:(S.jar.x||jx)+4},duration:50,yoyo:true,repeat:5,onComplete:()=>{ S.jar.setAlpha?.(.45); }});
    const inStack=this._stack?.o===o,burst=()=>{ if(S.phase!=='paint'||this._sig!==S)return; this.screenFlash?.(0xdff6ff,.35,320); this.screenShake?.(320,.012); if(typeof Sfx!=='undefined')Sfx.bossWarn?.(); this.artFx?.('fp_shatter',jx,jy,200);
      S.bubble=this.sigAdd(this.add.circle(jx,jy,BR,0xe9e9ef,.82).setStrokeStyle(6,0xffffff,.9).setDepth(-98500).setAlpha(0)); this.tweens.add({targets:S.bubble,alpha:1,duration:700});   // v8.1.113 เจ้าของ: ในโดม = โลกขาวเทา (เวลาหยุด) แล้วผู้เล่นระบายสีรุ้งพาสเทลลงไป
      S.stopOn=true; S.global=true; this._holdFire=true; this.fpTimeStop(S,true);   /* v8.1.125 เจ้าของ: ช่วงระบายสี = มอนทั้งแผนที่หยุด + ตัวละครไม่โจมตี · ช่วงสั้น ๆ */
      for(let w=0;w<2;w++){ const wave=this.sigAdd(this.add.circle(jx,jy,40,0xdff6ff,0).setStrokeStyle(w?4:10,w?0x9fe0ff:0xffffff,.95).setDepth(90005)); this.tweens.add({targets:wave,scale:BR/40,alpha:{from:1,to:0},duration:760+w*220,delay:w*90,ease:'Cubic.easeOut',onComplete:()=>wave.destroy?.()}); }
      this.showBanner?.('⏳ TIME STANDS STILL','Paint the frozen army — '+Math.round(S.T)+'s',1100); };
    this.time?.delayedCall?.(320,()=>{ if(o.done)return; if(inStack){ if(this._stack?.o===o)this.stackRun(burst); } else burst(); });   /* v8.3.199 บั๊ก: เป็นภารกิจรองแล้ว _sig ว่างตอนตัวตั้งเวลาทำงาน → เฟรมพัง ไม่มีโดมและมอนไม่หยุด */
    const groups=S.full?6:5,gen=n-1; let k=0;   // v8.2.16 หมู่ละ: Captain 1 · Tank 1 · Shooter 2 · ที่เหลือ basic/fast/dasher · Frost General ทุกครั้ง (ยืนใกล้โหล)
    const rise=(t,x,y,d,big)=>this.time?.delayedCall?.(d,()=>{ if(!t.active&&t.active!==undefined)return; t.setAlpha(.85); const sx=t.scaleX||1,sy=t.scaleY||1,ty=t.y; t.setScale?.(sx*.2,sy*.2); t.y=ty+18; this.tweens.add({targets:t,scaleX:sx,scaleY:sy,y:ty,duration:340,ease:'Back.easeOut'}); this.artFx?.('fp_shatter',x,y,big?110:70); if(big||Math.random()<.34)this.vfxHitRing?.(x,y,0xbfe8ff,false); });
    const at=(x,y)=>380+Math.hypot(x-jx,y-jy)/.68,per=Math.ceil((n-1)/groups);
    for(let gi=0;gi<groups;gi++){ const ga=gi/groups*TAU+Math.random()*.5,gr=270+Math.random()*(BR-380),cx=S.x+Math.cos(ga)*gr,cy=S.y+Math.sin(ga)*gr; S.sq.push({cap:null,leaderless:false});   // กองทัพเป็นหมู่ ๆ กระจายทั่วโดม
      for(let j=0;j<per&&k<n-1;j++,k++){ const a=Math.random()*TAU,r=j?40+Math.sqrt(Math.random())*90:0,[x,y]=inMapPt(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.8,130),role=FP_ROLES[j]||(j===5?'fast':j%3?'basic':(si>=2?'dasher':'fast')),R=FP_ROLE_LOOK[role]||FP_ROLE_LOOK.basic,cap=role==='captain';
        const c85=cap&&this.realTex?.('fp85_captain_statue'),art=this.fpStatueArt?.(role,x,y,R.px);
        const t=art||this.sigArt(c85?'fp85_captain_statue':'fp_statues',c85?0:cap?1:0,x,y+R.px*.42,R.px,cap?'🗿':'🍡',R.fs,y-8);
        if(!art)t.setTint?.(R.tint); t.setAlpha(0);
        const ri=cap?'👑':(typeof FP_ROLE_ICON!=='undefined'&&FP_ROLE_ICON[role])||null,mk=!cap&&k%5===2,crown=ri?this.sigText(mk?x-14:x,y-R.px*.62,ri,cap?20:16):null; crown?.setAlpha?.(0); const mark=mk?this.sigText(x+20,y-36,'🎁',18):null;   /* v8.3.131 Fun Audit: ไอคอนบทบาท 🛡️/🏹 เหนือรูปปั้น */ mark?.setAlpha?.(0);
        const d=at(x,y); rise(t,x,y,d,cap); [crown,mark].forEach(m=>m&&this.time?.delayedCall?.(d+300,()=>m.setAlpha?.(1)));
        const roleCue=this.fpPilotCue?.(S,x,y-R.px*.62,role,d); if(roleCue&&crown)crown.setVisible(false);
        const q={x,y,t,mark,crown,roleCue,chest:!!mark||cap,cap,role,art:!!art,px:R.px,sq:gi,gen:false,fill:0,state:'frozen',e:null,tok:0}; if(cap)S.sq[gi].cap=q; S.st.push(q); } }
    { const a=Math.random()*TAU,[x,y]=inMapPt(jx+Math.cos(a)*170,jy+Math.sin(a)*130,130),g85=this.realTex?.('fp85_general_statue'),px=S.full?130:118,art=this.fpStatueArt?.('general',x,y,px);
      const t=art||this.sigArt(g85?'fp85_general_statue':'fp_statues',g85?0:1,x,y+50,px,'🗿',62,y-8);
      if(!art)t.setTint?.(0x9fc4e0); t.setAlpha(0);
      const crown=this.sigText(x,y-84,'❄️👑',24); crown.setAlpha?.(0); const d=at(x,y)+200; rise(t,x,y,d,true); this.time?.delayedCall?.(d+300,()=>crown.setAlpha?.(1));
      const roleCue=this.fpPilotCue?.(S,x,y-84,'general',d); if(roleCue)crown.setVisible(false);
      S.st.push({x,y,t,mark:null,crown,roleCue,chest:true,cap:false,role:'general',art:!!art,px,sq:-1,gen:true,fill:0,state:'frozen',e:null,tok:0}); k++;
      this.fpCrate(S,x+(x>jx?70:-70),y+40,S.full?'starsugar':'recipeink',true,d+260); }
    const tiers=S.full?FP_CRATES[1]:FP_CRATES[0]; tiers.forEach((tier,i)=>{ const a=(i+.5)/tiers.length*TAU+Math.random()*.4,r=200+Math.random()*(BR-300),[x,y]=inMapPt(jx+Math.cos(a)*r,jy+Math.sin(a)*r*.85,130); this.fpCrate(S,x,y,tier,false,at(x,y)); });   // ลังแช่แข็งระหว่างหมู่ · ต้องเดินไปทาสีก่อนเวลาเดิน
    S.T+=1.2; this.fpPilotHUD?.(S); }   // เผื่อเวลาช่วงคลื่นแผ่
  fpCrate(S,x,y,tier,big,d){ const L=FP_CRATE_LOOK[tier]||FP_CRATE_LOOK.sugar,w=big?78:60,h=big?62:48;   // v8.2.16 ลังน้ำแข็ง (ของปลอมก่อนสั่งอาร์ต: กล่องน้ำแข็ง + อีโมจิของข้างใน)
    const row=FP85_ROW[tier]??0,spr=this.realTex?.('fp85_crates')?this.artSpr('fp85_crates',x,y+h/2,big?80:60,row*3,{feet:true}):null;   /* v8.2.23 ใบ 85 ลังแช่แข็ง (ไม่มีภาพ = กล่องสี+อีโมจิแบบเดิม) */
    const box=!spr&&this.add.rectangle?this.sigAdd(this.add.rectangle(x,y,w,h,0xcfeeff,.62).setStrokeStyle(3,L.edge,.95).setDepth(y-6)):null; const ic=spr?null:this.sigText(x,y-2,L.em,big?30:24); const lb=this.sigText(x,y+h/2+12,S.pilot?'▣ '+L.name+' crate':L.name,S.pilot?14:13);
    [spr,box,ic,lb].forEach(o=>{ if(!o)return; o.setAlpha?.(0); this.time?.delayedCall?.(d||400,()=>{ o.setAlpha?.(o===box?.62:1); if(o===box||o===spr)this.artFx?.('fp_shatter',x,y,80); }); });
    S.cr.push({x,y,tier,big,box,ic,lb,spr,row,fill:0,state:'frozen'}); }
  fpCrateGone(c,open){ if(c.spr){ c.spr.setFrame?.(c.row*3+2); this.tweens?.add?.({targets:c.spr,alpha:0,delay:open?380:120,duration:420}); } [c.box,c.ic,c.lb].forEach(o=>o?.setVisible?.(false)); }
  fpCrateOpen(S,c){ c.state='open'; this.fpCrateGone(c,true); this.a12?.('a16_crate_shatter',.4,.15); this.artFx?.('fp_shatter',c.x,c.y,c.big?130:100); this.vfxHitRing?.(c.x,c.y,0xffd166,!!c.big); const si=this.stageIndex||0;
    if(c.tier==='sugar'){ const su=Math.round((5+si*1.2)*(c.big?2:1)); this.sugarStage+=su; this.sugarRun+=su; const L0=this._lootAt; this._lootAt={x:c.x,y:c.y}; try{ this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},su); }finally{ this._lootAt=L0; } }
    else if(c.tier==='gear'){ this._lootMinRare=true; try{ const g=this.spawnLoot?.(c.x,c.y-20,(si>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1900); }finally{ this._lootMinRare=false; } }
    else for(let i=0;i<(c.big?2:1);i++){ const g=this.spawnCurrencyDrop?.(c.x+i*34-(c.big?17:0),c.y-16,c.tier); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1900); } }
    this.floatText?.(c.x,c.y-40,(FP_CRATE_LOOK[c.tier]||FP_CRATE_LOOK.sugar).em+' Frozen crate!',0xbfe8ff); }
  fpBlob(S,x,y){ const g=S.paint; if(!g||S.blobs>520)return; S.blobs++; const R=[0xffb3c7,0xffd1a3,0xfff2a8,0xb8f2c4,0xa8dcff,0xc9b8ff,0xffc4f0];   // v8.1.113 สีรุ้งพาสเทลไล่ตามทางเดิน + ประกาย
    S.hue=((S.hue||0)+1)%(R.length*3); const c=R[Math.floor(S.hue/3)];
    /* v8.1.123 เจ้าของ: พาสเทลใต้เท้าเล็กลง + เหมือนน้ำไร้รูปร่าง กระจายออก มีขยับเบา ๆ → แอ่งสีจากภาพนุ่ม (canvas ครั้งเดียว) ย้อมสี ยืด/หมุนสุ่ม ขยายออกตอนเกิด · วนใช้ซ้ำสูงสุด 320 แอ่ง · ไม่มี add.image (เทส) = วงกลมแบบเดิม */
    if(this.add?.image&&typeof document!=='undefined'){ const K='mm_puddle'; if(!this.textures.exists(K)){ const cv=document.createElement('canvas'); cv.width=cv.height=96; const x2=cv.getContext('2d'); for(const [ox,oy,rr] of [[48,48,40],[36,42,26],[60,40,24],[44,60,24],[62,58,20]]){ const gr=x2.createRadialGradient(ox,oy,0,ox,oy,rr); gr.addColorStop(0,'rgba(255,255,255,0.75)'); gr.addColorStop(.6,'rgba(255,255,255,0.4)'); gr.addColorStop(1,'rgba(255,255,255,0)'); x2.fillStyle=gr; x2.fillRect(0,0,96,96); } this.textures.addCanvas(K,cv); }
      const P=S.pud||(S.pud=[]); for(let i=0;i<2;i++){ const a=Math.random()*TAU,r=Math.random()*14,sz=22+Math.random()*20,tint=i?R[(Math.floor(S.hue/3)+2)%R.length]:c; let q; if(P.length<320){ q=this.sigAdd(this.add.image(0,0,K).setDepth(-98000)); P.push(q); } else { S.pi=((S.pi||0)+1)%P.length; q=P[S.pi]; this.tweens?.killTweensOf?.(q); }
        q.setPosition(x+Math.cos(a)*r,y+Math.sin(a)*r*.7).setTint?.(tint); q.setRotation?.(Math.random()*TAU); q.bx=sz/96*(.75+Math.random()*.5); q.by=sz/96*(.6+Math.random()*.4); q.ph=Math.random()*TAU; q._ready=false; q.setAlpha?.(.55+Math.random()*.2); q.setScale?.(q.bx*.25,q.by*.25);
        this.tweens?.add?.({targets:q,scaleX:q.bx,scaleY:q.by,duration:650+Math.random()*300,ease:'Cubic.easeOut',onComplete:()=>{ q._ready=true; }}); } }
    else for(let i=0;i<3;i++){ const a=Math.random()*TAU,r=Math.random()*20,rad=14+Math.random()*16; g.fillStyle?.(i?R[(Math.floor(S.hue/3)+i)%R.length]:c,.42+Math.random()*.18); g.fillCircle?.(x+Math.cos(a)*r,y+Math.sin(a)*r*.75,rad); }
    if(S.blobs%2===0&&this.add?.text&&(S.spk=(S.spk||0))<40){ S.spk++; const sx=x+(Math.random()-.5)*70,sy=y+(Math.random()-.5)*50,sp=this.add.text(sx,sy,Math.random()<.5?'✦':'✧',{fontSize:(12+Math.random()*10|0)+'px',color:'#ffffff'}).setOrigin(.5).setDepth(-97900).setAlpha(0); this.camWorld?.(sp);
      this.tweens.add({targets:sp,alpha:{from:0,to:1},scale:{from:.5,to:1.2},y:sy-10,duration:420,yoyo:true,hold:300,onComplete:()=>{ S.spk--; sp.destroy(); }}); } }
  fpTimeStop(S,on){ const R=(S.BR||520)+30,R2=R*R; this.enemies?.children?.iterate?.(e=>{ if(!e||!e.active)return; if(on){ if(e._timeStop||e.isBoss||e._fpTok)return; const dx=e.x-S.x,dy=e.y-S.y; if(!S.global&&dx*dx+dy*dy>R2)return; e._timeStop=true; e.setVelocity?.(0,0); e.setTint?.(0xc9c9d2); (S.stopped||(S.stopped=[])).push(e); } });
    if(!on){ for(const e of S.stopped||[]){ if(!e)continue; e._timeStop=false; if(e.active){ if(e.tintColor)e.setTint?.(e.tintColor); else e.clearTint?.(); } } S.stopped=[]; S.stopOn=false; } }
  fpThaw(o,S){ S.phase='fight'; this.missionMusic?.('bgm_m_frozen_fight','thaw'); this._holdFire=false; S.global=false; this.fpTimeStop(S,false); S.fx?.clear?.(); if(S.pfx?.active)S.pfx.destroy(); S.pfx=null; this.screenFlash?.(0xdff6ff,.42,360); this.screenShake?.(380,.014); this.vfxHitRing?.(S.x,S.y,0xbfe8ff,true); this.a12?.('lg_statue_wake',.5,.3);
    if(S.bubble){ const b=S.bubble; b.setStrokeStyle?.(10,0xffffff,1); this.tweens.add({targets:b,scale:1.12,alpha:0,duration:420,ease:'Cubic.easeIn'}); }   // โดมเวลาหยุดแตก
    const wv=this.add.circle?.(S.x,S.y,40,0xffffff,0); if(wv){ this.sigAdd(wv.setStrokeStyle(12,0xdff6ff,1).setDepth(90005)); this.tweens.add({targets:wv,scale:(S.BR||520)/40,alpha:{from:1,to:0},duration:520,ease:'Cubic.easeOut'}); }
    this.showBanner?.('⏳ TIME RESUMES','',900);
    let woke=0,lost=0; for(const q of S.st){ if(q.state!=='frozen')continue; if(q.fill>=1){ this.fpWake(o,S,q); woke++; } else { this.artFx?.('fp_shatter',q.x,q.y,90); this.fpResolve(q,'lost'); lost++; } }   // ทุกตัวแตกพร้อมกัน
    let cOpen=0; for(const c of S.cr||[]){ if(c.state!=='frozen')continue; if(c.fill>=1){ cOpen++; c.state='opening'; this.time?.delayedCall?.(120+cOpen*140,()=>{ if(c.state==='opening')this.fpCrateOpen(S,c); }); } else { c.state='lost'; this.fpCrateGone(c,false); this.artFx?.('fp_shatter',c.x,c.y,80); } }
    S.army=woke;
    if(lost)this.objBonusFail?.(); o.target=woke+S.st.filter(q=>q.state==='pending').length; o.progress=0; S.fight=S.full?25:0; this.fpPilotHUD?.(S);
    this.time?.delayedCall?.(700,()=>this.showBanner?.(woke?'❄️ They break free!':'🧊 Nothing was painted',woke?(woke+' awake'+(cOpen?' · '+cOpen+' crates':'')+(lost?' · '+lost+' shattered':'')):'The frozen army crumbles',1500)); if(!o.target){ if(cOpen)this.completeWaveObjective(); else this.finishTrialFailure(o,0,0); } }   /* v8.3.284 ไม่ระบายอะไรเลย = พลาดภารกิจ (เดิมขึ้นว่าสำเร็จและจ่ายรางวัล) */
  fpWake(o,S,q){ q.roleCue?.setVisible?.(false); const e=this.sigSpawnAt(q.x,q.y,q.gen,q.cap?'tank':q.role&&q.role!=='captain'&&q.role!=='general'?q.role:'basic'); if(!e){ q.state='pending'; return; } this._fpSeq=(this._fpSeq||0)+1; q.tok=this._fpSeq; e._fpTok=q.tok; q.e=e; q.state='awake'; this.tweens?.killTweensOf?.(q.t); q.t.setVisible(false); if(q.gen&&e.setScale)e.setScale((e.baseScale||e.scaleX||1)*1.25); q.crown?.setVisible?.(false); if(q.cap){ e.hp=(e.hp||1)*FP_CAPTAIN_HP; e.maxhp=e.hp; e.setScale?.((e.scaleX||1)*1.3); e.tintColor=0xffe39a; e.setTint?.(0xffe39a); }   /* Captain = Tank ตัวใหญ่สีทอง */
    const key='fp_new_'+q.role;
    if(this.realTex?.(key))this.artFollow?.(e,key,q.px);
    this.artFx?.('fp_shatter',q.x,q.y,110); if(q.gen)this.floatText?.(q.x,q.y-50,'🗿 The Frost General wakes!',0xffd0ea); }
  fpResolve(q,how){ q.roleCue?.setVisible?.(false); q.state=how; q.e=null; this.tweens?.killTweensOf?.(q.t); q.t.setVisible(false); if(q.mark){ q.mark.setVisible(false); } q.crown?.setVisible?.(false); }
  fpVanish(q){ const e=q.e; if(e&&e.active&&e._fpTok===q.tok){ this.a12?.('lg_statue_refreeze',.35,.25); if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation?.(e); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false; this.vfxSpawnPoof?.(e.x,e.y); }
    if(e)e._fpTok=0; this.artFx?.('fp_shatter',q.x,q.y,110); this.fpResolve(q,'lost'); }
  fpTick(dt,o,S){ const p=this.player; if(!p)return;
    if(S.phase==='seek'&&S.auto){ if((S.t||0)>=.5)this.fpOpen(o,S); return; }
    if(S.phase==='seek'){ const near=this.sigNear(S.x,S.y,120); S.btn?.setPosition?.((this.W||390)/2,(this.H||844)-232); S.btn?.setVisible(near); if(!S.btn&&near)this.fpOpen(o,S); return; }
    if(S.phase==='paint'){ S.T-=dt; if(S.lx==null||Math.hypot(p.x-S.lx,p.y-S.ly)>16){ S.lx=p.x; S.ly=p.y; this.fpBlob(S,p.x,p.y); }
      if(S.pud&&(S.wob=((S.wob||0)+1)%2)===0){ const t=(this.time?.now||0)/1000; for(const q of S.pud)if(q._ready&&q.active)q.setScale(q.bx*(1+.06*Math.sin(t*1.7+q.ph)),q.by*(1+.06*Math.cos(t*1.3+q.ph))); }   /* แอ่งสีกระเพื่อมเบา ๆ */
      if(S.stopOn&&((S.stopT=(S.stopT||0)-dt)<=0)){ S.stopT=.3; this.fpTimeStop(S,true); }
      if(!S.pfx&&this.textures?.exists?.('vfx78_statue_paint'))S.pfx=this.artSpr('vfx78_statue_paint',p.x,p.y,110); S.pfx?.setPosition?.(p.x,p.y);   // ละอองสีหมุนรอบตัวตอนระบาย (ใบ 78)
      let painted=0,all=0; for(const q of S.st){ if(q.state!=='frozen')continue; all++; if(q.fill<1&&this.sigNear(q.x,q.y,S.PR)){ q.fill=Math.min(1,q.fill+dt/(q.gen?1.1:q.cap?.6:.35)); if(q.fill>=1){ q.t.clearTint?.(); if(!q.art)q.t.setTint?.(0xffd6ec); this.vfxHitRing?.(q.x,q.y,q.cap?0xffd166:0xffb3d9,!!q.cap); if(q.cap){ this.pathHasteT=Math.max(this.pathHasteT||0,3); this.floatText?.(q.x,q.y-54,'👑 Speed burst!',0xffd166); } } } if(q.fill>=1)painted++; }
      for(const c of S.cr||[]){ if(c.state!=='frozen'||c.fill>=1)continue; all++; if(this.sigNear(c.x,c.y,S.PR)){ c.fill=Math.min(1,c.fill+dt/.5); if(c.fill>=1){ c.spr?.setFrame?.(c.row*3+1); c.box?.setStrokeStyle?.(4,0xffb3d9,1); c.box?.setFillStyle?.(0xffd6ec,.7); this.vfxHitRing?.(c.x,c.y,0xffb3d9,false); } } }
      o.progress=painted; const g=S.fx; if(g){ g.clear?.(); const f=Math.min(1,Math.max(0,S.T)/(S.T0||14)); g.fillStyle?.(0x190b24,.8); g.fillRoundedRect?.(p.x-60,p.y-96,120,10,5); g.fillStyle?.(f<.3?0xff5f7a:0x9fe0ff,.95); g.fillRoundedRect?.(p.x-58,p.y-94,116*f,6,3);
        const bcPts=[]; for(const q of S.st)if(q.state==='frozen'&&q.gen&&q.fill<1)bcPts.push({x:q.x,y:q.y,col:0xffd166}); for(const c of S.cr||[])if(c.state==='frozen'&&c.fill<1)bcPts.push({x:c.x,y:c.y,col:0x9fe0ff});
        for(const b of bcPts){ const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy); if(d<90)continue; const a=Math.atan2(dy,dx),bx=p.x+Math.cos(a)*78,by=p.y+Math.sin(a)*78; g.fillStyle?.(b.col,.9); g.fillCircle?.(bx,by,5); g.lineStyle?.(2,b.col,.55); g.lineBetween?.(p.x+Math.cos(a)*58,p.y+Math.sin(a)*58,bx,by); } }
      this.fpPilotHUD?.(S); if(S.T<=0||painted>=all)this.fpThaw(o,S); return; }
    if(S.phase!=='fight')return; let left=0,done=0; if(S.full&&S.fight>0)S.fight-=dt;
    for(const q of S.st){ if(q.state==='pending'){ left++; this.fpWake(o,S,q); continue; }
      if(q.state==='awake'){ const e=q.e; if(!e||!e.active||e._fpTok!==q.tok){ this.fpResolve(q,'lost'); continue; } left++; if(q.mark)q.mark.setPosition(e.x+20,e.y-44); if(S.full&&S.fight<=0)this.fpVanish(q); continue; }
      if(q.state==='done')done++; }
    o.progress=done; if(left>0&&(done>=Math.ceil(o.target/2)||(S.full&&S.fight>0&&S.fight<=8)))this.finaleHorde?.(o,S,0); this.fpPilotHUD?.(S); if(S.full&&S.fight>0&&S.fx){ const g=S.fx,f=S.fight/25; g.clear?.(); g.fillStyle?.(0x190b24,.8); g.fillRoundedRect?.(p.x-60,p.y-96,120,10,5); g.fillStyle?.(f<.3?0xff5f7a:0xffb3d9,.95); g.fillRoundedRect?.(p.x-58,p.y-94,116*f,6,3); }
    if(!(S.full&&S.fight>0)&&S.fx){ S.fx.clear?.(); }
    for(const sq of S.sq||[]){ const c=sq.cap; if(!c||c.state!=='awake'||!c.e?.active)continue; S.fx?.lineStyle?.(3,0xffd166,.55); S.fx?.strokeCircle?.(c.e.x,c.e.y,120); }   // ออร่า Captain (ล้มก่อน = ลูกหมู่อ่อนลง)
    if(left<=0){ S.fx?.clear?.(); this.fpArmyBonus(S,done); this.completeWaveObjective(); } }
  fpArmyBonus(S,done){ const tier=this.fpRewardTier(done,(S.st||[]).length); if(S._bonusGiven||!tier)return; S._bonusGiven=true; const p=this.player; if(!p)return;   // v8.2.16 ล้มได้มาก = รางวัลดีขึ้น
    if(tier==='gear'){ this._lootMinRare=true; try{ const g=this.spawnLoot?.(p.x+40,p.y-40,(this.stageIndex>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1900); }finally{ this._lootMinRare=false; } this.floatText?.(p.x,p.y-70,'🏆 Army defeated! Gear box',0xffd166); }
    else { const g=this.spawnCurrencyDrop?.(p.x+40,p.y-30,'transmute'); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1900); } this.floatText?.(p.x,p.y-70,'🟢 Most of the army defeated!',0xffd166); } }
  fpOnKill(e,o,S){ const tok=e._fpTok; e._fpTok=0; if(!o||o.done||!S||S.type!=='frozenPantry')return false; const q=(S.st||[]).find(x=>x.tok===tok&&x.state==='awake'); if(!q)return false; this.fpResolve(q,'done');
    if(q.cap&&S.sq?.[q.sq]&&!S.sq[q.sq].leaderless){ S.sq[q.sq].leaderless=true; let n=0; for(const m of S.st){ if(m.sq!==q.sq||m.state!=='awake'||!m.e?.active)continue; const me=m.e; me.spd=(me.spd||60)*FP_LEADERLESS; me.dmg=(me.dmg||10)*FP_LEADERLESS; me.setTint?.(0xb8b8c8); me.tintColor=0xb8b8c8; n++; } this.floatText?.(e.x,e.y-56,n?'👑 Captain down! Squad weakened':'👑 Captain down!',0xffd166); this.rubyVoiceReact?.('captain',200); this.vfxHitRing?.(e.x,e.y,0xffd166,true); }   // v8.2.16 ล้ม Captain = ลูกหมู่ช้าลง/ตีเบาลง
    if(q.chest){ const si=this.stageIndex||0,su=Math.round((4+si*1.1)*(q.gen?2.5:1)); this.sugarStage+=su; this.sugarRun+=su; const L0=this._lootAt; this._lootAt={x:e.x,y:e.y}; try{ this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},su); }finally{ this._lootAt=L0; } } return true; }
  /* ===== v8.1.91 Hunger's Mouth แบบ PoE Breach (เจ้าของ: อยากให้เหมือน PoE เลย · C1-2 + เล่นซ้ำ/Delve)
     มือของ The Hunger โผล่จากพื้น → เดินไปแตะ = รอยแยกเปิด · วงขยายออกเรื่อย ๆ จนใหญ่กว่าจอ (โลกของความหิว) · มอนรอยแยก (ม่วง) เกิดทั่ววง
     ตัวจับเวลาเดินลง · ฆ่ามอนในวง = เวลาเพิ่ม · หมดเวลา = วงหดกลับเข้ามือ มอนรอยแยกที่เหลือถูกดูดหายไป
     มอนรอยแยกดรอป 🔮 Hunger Splinter (เดินเก็บ) · ครบ 100 = Hunger Stone · หีบมือประสาน 🤲 เกิดในวง เดินไปเปิดได้ตอนวงยังเปิด
     แบบเต็ม: วงใหญ่กว่า เวลาน้อยกว่า มอนถี่กว่า + Hand of the Hunger (บอสรอยแยก) เมื่อฆ่าครบ 40 ===== */
  /* Hunger Mouth red Event pilot: isolated from Story, Delve progression and the weekly Event. */
  hmRedWallet(d=Save.data){
    const w=d.hungerMouthRed&&typeof d.hungerMouthRed==='object'&&!Array.isArray(d.hungerMouthRed)?d.hungerMouthRed:(d.hungerMouthRed={});
    for(const k of ['fragments','stones','retry','wins','seen'])w[k]=Number.isFinite(Number(w[k]))?Math.max(0,Math.floor(Number(w[k]))):0;
    return w;
  }
  hmRedAward(n){
    if(!Number.isInteger(n)||n<1)return;
    const w=this.hmRedWallet(),first=!w.seen;
    const tot=w.fragments+n,made=Math.floor(tot/100);w.fragments=tot%100;w.stones+=made;w.seen=1;
    Save.save();
    if(made)this.showBanner?.('Red Hunger Stone!', 'Open Cinder Maw from Events · +'+made+' stone',1600);
    else if(first)this.showBanner?.('Red Hunger Fragment','Collect 100 to open Cinder Maw in Events',1500);
    if(first)this.a22Voice?.('vo_ruby_hm_red_fragment',()=>this.state==='play',null,'mouth_red_fragment');
  }
  hmRedAdmission(w,kind){
    if(kind==='delve')return 'practice';
    if(kind!=='event')return null;
    return w.retry>0?'retry':w.stones>0?'stone':null;
  }
  hmRedEnter(kind){
    if(this.state!=='menu'||this._enteringStageArt||this._gateRequested||this._recipeRequested||this._mouthRedRequest||!Save.data.tutorialDone)return false;
    if(kind==='delve'&&!Save.endgameUnlocked?.())return false;
    if(!this.hmRedAdmission(this.hmRedWallet(),kind)){this.menuToast?.('Collect Red Hunger Fragments from Hunger’s Mouth first','#ffb8a1');return false;}
    this._mouthRedRequest=kind;this.stageDiff=1;this.startRun(1);return true;
  }
  hmRedStart(){
    const kind=this._mouthRedRequest;this._mouthRedRequest=null;
    const w=this.hmRedWallet(),entry=this.hmRedAdmission(w,kind),p=this.player;
    if(!entry||!p){this.hmRedSetupFailed(kind);return;}
    this.clearStageProps?.();this._powerGuide=this.getPowerGuide(this.stageIndex);this._finalStoryShown=true;
    this.gridBg.fillColor=0x20131e;this.bgTile?.setVisible?.(false);
    p.setPosition(-180,0).setVelocity(0,0);p.body?.reset?.(-180,0);
    const e=this.spawnEnemy('tank',0,360);
    if(!e){this.hmRedSetupFailed(kind);return;}
    e.body?.reset?.(180,0);e.setPosition(180,0);
    e.maxhp=e.hp=Math.max(240,Math.round(e.hp*4))*HM_RED_HP;   /* v8.3.288 เจ้าของ: เดิมตายใน 1 วิ */
    e.spd=Math.max(e.spd,74);
    const r={kind,entry,boss:e,left:180,next:3.2,phase:'quiet',side:-1,volley:2.8,finished:false};
    this._mouthRed=r;r.floor=this.camWorld(this.add.graphics().setDepth(-99000));r.fx=this.camWorld(this.add.graphics().setDepth(8));
    this.hmRedFloor(r);
    r.hasAnim=!!this.realTex?.('mouth_red_boss_anim');
    r.animT=0;r.animFire=0;r.hurtAt=-10;
    r.visual=this.artSpr?.(r.hasAnim?'mouth_red_boss_anim':'mouth_red_boss',e.x,e.y,204,0,{sig:false,anim:false});
    if(r.visual){r.visual.setOrigin(.5,.70);e._hideOk=true;e.setAlpha?.(.01);}
    else {e.setTint?.(0xdb5554);e.tintColor=0xdb5554;e.setScale?.((e.scaleX||1)*1.35);}
    if(entry==='retry')w.retry=0;else if(entry==='stone')w.stones--;
    if(entry!=='practice')Save.save(true);
    try{Tele.ev('mouth_red_start',{entry},'ember_chambers');}catch(_){} // Commit only after a real arena and target exist.
    this.mode='mouthRed';this.stageTxt.setText('Cinder Maw · Ember Chambers');this.pipG?.setVisible(false);
    this.a12?.('lg_domain_open',.45,.5);Sfx.playStageBgm(3);this.missionMusic?.('bgm_m_domain',false);
    this.showBanner?.('Cinder Maw','Move through the middle when the vents warn',1800);
    this.a22Voice?.('vo_ruby_hm_vent_warning',()=>this.state==='play'&&this._mouthRed===r&&!r.finished,r,'mouth_red_vents');
    this.hmRedHud(r);
  }
  hmRedSetupFailed(kind){
    window.__pendingMenu='mouthEvent';window.GameLoader?.hide?.();
    this.scene.restart();
  }
  hmRedFloor(r){
    const g=r.floor;g.fillStyle(0x321f2b,1).fillRoundedRect(-408,-306,384,612,28).fillRoundedRect(24,-306,384,612,28);
    g.fillStyle(0x63454b,1).fillRect(-46,-102,92,204);
    g.lineStyle(5,0xba6953,1).strokeRoundedRect(-408,-306,384,612,28).strokeRoundedRect(24,-306,384,612,28);
    g.fillStyle(0x1f1620,1).fillRect(-34,-305,68,198).fillRect(-34,107,68,198);
    g.lineStyle(2,0x9e5c58,.7);for(const side of [-1,1])for(const y of [-195,195]){
      if(this.realTex?.('mouth_red_vent'))this.artSpr?.('mouth_red_vent',side*205,y,92,0,{depth:-98999});
      else for(let i=-2;i<=2;i++)g.lineBetween(side*205-37,y+i*6,side*205+37,y+i*6);
    }
  }
  hmRedBound(x,y,previousX){
    x=Math.max(-376,Math.min(376,x));y=Math.max(-274,Math.min(274,y));
    if(Math.abs(y)>90){ if(previousX<0)x=Math.min(-48,x);else x=Math.max(48,x); }
    return [x,y];
  }
  hmRedHud(r){
    const cue=r.phase==='warn'?(r.side<0?'Left vents warming! →':'← Right vents warming!'):(r.phase==='hot'?'Vents active':'Cinder Maw');
    const p=Math.max(0,Math.ceil((r.boss.hp/r.boss.maxhp)*100));
    const label=cue+' · '+p+'% · '+Math.ceil(r.left)+'s';if(this.timeTxt&&this.timeTxt.text!==label)this.timeTxt.setText(label);
  }
  hmRedAnimFrame(a){
    const t=a.t||0;
    if(a.fire>0)return a.fire>.13?10:11;
    if(a.wind)return a.wind>.12?8:9;
    if(a.hurt>=0&&a.hurt<.20)return a.hurt<.10?12:13;
    if(a.moving)return 4+(Math.floor(t*9)%4);
    return Math.floor(t*5)%4;
  }
  hmRedAnimTick(r,dt){
    const s=r.visual,e=r.boss;if(!e?.active)return;
    if(!s?.active){if(e._hideOk){e._hideOk=false;e.setAlpha?.(1);}return;}
    r.animT=(r.animT||0)+dt;r.animFire=Math.max(0,(r.animFire||0)-dt);
    const {x:vx=0,y:vy=0}=e.body?.velocity||{};
    s.setPosition(e.x,e.y).setDepth((e.depth||e.y)+1);if(e.alpha>.02)e.setAlpha(.01);
    if(Math.abs(vx)>7)s.setFlipX(vx>0);
    if(!r.hasAnim)return;
    const moving=Math.hypot(vx,vy)>9,wind=r.phase==='quiet'&&r.volley>0&&r.volley<=.26?r.volley:0;
    const frame=this.hmRedAnimFrame({t:r.animT,fire:r.animFire,wind,hurt:r.animT-r.hurtAt,moving});
    if(frame!==r.lastFrame){s.setFrame(frame);r.lastFrame=frame;}
  }
  hmRedHit(e){
    const r=this._mouthRed;if(!r||r.boss!==e||r.finished||!r.hasAnim)return;
    const now=r.animT||0;if(now-r.hurtAt>=.32)r.hurtAt=now;
  }
  hmRedTick(dt){
    const r=this._mouthRed,p=this.player;if(!r||r.finished||!p)return;
    const [px,py]=this.hmRedBound(p.x,p.y,r.px??-180);r.px=px;
    if(px!==p.x||py!==p.y){p.body?.reset?.(px,py);p.setPosition(px,py);}
    const e=r.boss,[bx,by]=this.hmRedBound(e.x,e.y,r.bx??180);r.bx=bx;
    if(bx!==e.x||by!==e.y){e.body?.reset?.(bx,by);e.setPosition(bx,by);}
    r.left=Math.max(0,r.left-dt);if(r.left<=0){this.hmRedFinish(false,'timeout');return;}
    r.next-=dt;
    if(r.next<=0){
      if(r.phase==='quiet'){r.phase='warn';r.next=1.65;this.a12?.('lg_breach_open',.32,.35);}
      else if(r.phase==='warn'){r.phase='hot';r.next=1.35;r.hit=false;this.a12?.('lg_breach_collapse',.32,.35);}
      else{r.phase='quiet';r.side*=-1;r.next=e.hp>e.maxhp/2?3.1:2.3;}
    }
    if(r.phase==='hot'&&!r.hit&&(p.x<0?-1:1)===r.side){r.hit=true;this.hurtPlayer?.(Math.max(1,Math.round(p.maxhp*.15)),.5);}
    const g=r.fx;g.clear();
    if(r.phase!=='quiet'){
      const x=r.side<0?-408:0,col=r.phase==='hot'?0xff6a4b:0xffdd8d;
      g.fillStyle(col,r.phase==='hot'?.25:.12).fillRect(x,-306,408,612);
      g.lineStyle(4,col,.92).strokeRect(x+2,-304,404,608);
      for(let yy=-260;yy<=260;yy+=46){g.lineBetween(x+16,yy,x+42,yy-14);g.lineBetween(x+366,yy,x+392,yy-14);}
    }
    r.volley-=dt;
    if(r.volley<=0&&r.phase==='quiet'&&e?.active){
      r.volley=e.hp>e.maxhp/2?3.4:2.6;r.animFire=.27;const a=Math.atan2(p.y-e.y,p.x-e.x);
      for(const off of [-.32,0,.32])this.foeShot?.(e.x,e.y,a+off,165,Math.max(1,Math.round(e.dmg*.7)),0xff9058,1);
    }
    this.hmRedAnimTick(r,dt);this.hmRedHud(r);
  }
  hmRedFinish(win,why='defeat'){
    const r=this._mouthRed;if(!r||r.finished)return;
    r.finished=true;if(typeof VoiceActing!=='undefined')VoiceActing.stop(r);const w=this.hmRedWallet(),practice=r.entry==='practice';
    let reward=null;
    if(win&&!practice){w.wins++;reward=this.grantGear?.('rare');Save.save(true);}
    else if(!win&&r.entry==='stone'&&why!=='quit'){w.retry=1;Save.save(true);}
    Stats.end(this,win?'clear':why==='quit'?'quit':'dead');
    try{Tele.ev('mouth_red_end',{entry:r.entry,outcome:win?'win':why},'ember_chambers');}catch(_){}
    this.state='rushDone';this.mode='mouthResult';this.time.paused=false;this.physics.pause();
    this.player.setVelocity(0,0);this.hudVisible(false);this.pauseUI?.setVisible(false);
    r.fx?.clear();this.missionMusicEnd?.(win);if(win)Sfx.clear();else Sfx.dead();
    const sub=win?(practice?'Practice complete · no Event loot':reward?'Reward: Rare gear':'Event clear recorded'):(w.retry&&!practice?'A free retry is ready in Events':why==='timeout'?'The chamber closed before the boss fell':'You left the chamber');
    r.result={win,sub};
    const show=()=>{if(this._mouthRed!==r||r.resultReady)return;r.resultReady=true;this.endLock?.(700);this.hmRedDrawResult(r);};
    if(win&&r.hasAnim&&r.visual?.active&&this.time?.delayedCall){
      r.visual.setFrame(14);
      this.time.delayedCall(150,()=>{if(this._mouthRed===r&&r.visual.active)r.visual.setFrame(15);});
      this.time.delayedCall(470,show);
    }else show();
  }
  hmRedDrawResult(r){
    const w=this.W,h=this.H,out=this.over;
    out.removeAll(true);this._overBtns=[];
    const {win,sub}=r.result,items=[this.add.rectangle(w/2,h/2,w,h,0x180f1f,.94)];
    items.push(this.add.text(w/2,h/2-87,win?'Cinder Maw defeated':'Cinder Maw', {fontFamily:'sans-serif',fontStyle:'bold',fontSize:'25px',color:'#ffd99a',align:'center',wordWrap:{width:w-36}}).setOrigin(.5));
    items.push(this.add.text(w/2,h/2-25,sub,{fontFamily:'sans-serif',fontSize:'15px',color:'#fff0e5',align:'center',wordWrap:{width:w-40}}).setOrigin(.5));
    const z=this._endBtn(items,w/2,h/2+64,Math.min(290,w-40),48,0x834758,'Back to Hunger’s Mouth',{primary:true});
    this._overBtns.push({...z,fn:()=>{window.__pendingMenu='mouthEvent';this.scene.restart();}});
    out.add(items).setVisible(true);
  }
  hmUpdateRedTag(S){
    if(!S.red||this.barG?.visible===false||!this.add?.text||!this.camUI||this.W<170){S.tagHud?.setVisible?.(false);return;}
    if(!S.tagHud?.active){S.tagHud=this.camUI(this.add.text(0,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#fff0d4',backgroundColor:'#492735',padding:{left:7,right:7,top:3,bottom:3}}).setOrigin(1,0).setDepth(56).setScrollFactor(1));}
    const w=this.hmRedWallet(),t=S.tagHud;
    const rift=typeof GATE_ON!=='undefined'&&GATE_ON?this.hmFragTag?.():null;
    const v='🔺 Ember '+w.fragments+'/100'+(w.stones?' · 🪨 '+w.stones:'')+(rift?'\nRift '+rift:'');
    if(t.text!==v)t.setText(v);
    t.setPosition(this.W-16,Math.max(114,(this._hudBottom||68)+41)).setVisible(true);
    S.tagIcon?.setPosition(t.x-t.width-12,t.y+10).setVisible(t.x-t.width>23);
  }
  hmSetup(o,S){ const full=this.fpFull(),auto=!!this._sideStartPos,q=this._sideStartPos||this.objectivePosition(0,1,220,320); this._sideStartPos=null; Object.assign(S,{x:q.x,y:q.y,auto,full,phase:'seek',R:0,Rmax:full?1150:820,grow:full?150:115,life:full?HM_LIFE_FULL:HM_LIFE_LIGHT,lifeMax:HM_LIFE_MAX,kills:0,spawn:.6,chests:[],shards:[],gotSp:0,red:!this.recipeMode&&!this.riftMode&&!this._inTutorial,lord:full?HM_LORD_FULL:HM_LORD_LIGHT,elite:full?HM_ELITE_FULL:HM_ELITE_LIGHT,pk:0});   /* v8.3.160 เจ้าของ: ฆ่าครบ = Elite ออก · ครบอีกขั้น = มือบอสออก · จบเมื่อหมดเวลาเท่านั้น */   /* v8.2.17 Hand of the Hunger มาทั้งแบบเบาและเต็ม · มือโตตามจำนวนที่ฆ่า · มอนรอยแยกหลายแบบ */
    o.target=S.lord; o.desc='Touch the Hunger’s hand to open the mouth · kills inside keep it open · grab 🔮 crumbs and open 🤲 chests before it closes';
    if(S.red)o.desc='Open the mouth · collect Ember and Rift fragments';
    S.hand=this.sigArt('hm_hand',0,q.x,q.y+40,100,'✋',48,q.y-10); S.handS=S.hand.scaleX||1; S.ring=this.sigAdd(this.add.circle(q.x,q.y,1,0x2a0a3d,.18).setStrokeStyle(8,0xb36bff,.95).setDepth(q.y-60)); S.ring.setVisible(false);
    S.cue=this.sigAdd(this.add.circle(q.x,q.y,80,0xb36bff,.12).setStrokeStyle(3,0xd9a6ff,.8).setDepth(q.y-3)); this.tweens.add({targets:S.cue,scale:{from:.9,to:1.1},duration:650,yoyo:true,repeat:-1}); }
  hmOpen(o,S){ this.missionMusic?.('bgm_m_breach'); this.a12?.('lg_breach_open',.5,.5); S.phase='open'; S.openLeft=S.lifeMax; S.R=60; S.ring.setRadius(S.R).setVisible(true); S.cue.setVisible(false);
    if(this.artIsSpr(S.hand))S.hand.setFrame(1); else S.hand.setText?.('🖐️');
    this.hmRiftFx?.(S); this.artFx?.('vfx78_breach_open',S.x,S.y,135);
    const n=S.full?3:2,a0=Math.random()*TAU; for(let i=0;i<n;i++){ const a=a0+i*TAU/n,r=S.Rmax*(.35+.4*Math.random()),[cx,cy]=inMapPt(S.x+Math.cos(a)*r,S.y+Math.sin(a)*r,140); S.chests.push({x:cx,y:cy,t:null,open:false}); }
    S.hud=this.sigAdd(this.add.text(0,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'16px',color:'#f1dcff',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5).setDepth(99990));
    this.showBanner?.('🖐️ The mouth opens!',S.red?'Defeat foes inside · collect both fragments · open chests':'Kill inside to keep it open · grab 🔮 crumbs · open 🤲 chests',1600); }
  hmRiftFx(S){
    if(!S.riftG){
      const graphics=this.add.graphics();
      if(!graphics.fillPoints||!graphics.strokePoints){ graphics.destroy?.(); return; }
      S.riftG=this.sigAdd(graphics.setPosition(S.x,S.y).setDepth(-98010));
      S.riftPoints=Array.from({length:64},(_,i)=>{
        const a=TAU*i/64;
        return {a,ux:Math.cos(a),uy:Math.sin(a),ridge:.55*Math.sin(13*a)+.30*Math.cos(23*a)+.15*Math.sin(29*a),x:0,y:0};
      });
      S.ring.setVisible(false);
    }
    const g=S.riftG,points=S.riftPoints,r=S.R;
    g.clear();
    if(r<=0)return;
    const reduced=!!Save.data?.settings?.reducedMotion,closing=S.phase==='close';
    const t=reduced?0:(S.t||0),low=closing?1:Math.max(0,1-S.life/2.5);
    const strength=Math.min(1,r/150),roughness=Math.min(28,r*.17);
    for(const p of points){
      const edge=r+roughness*(p.ridge+.14*Math.sin(p.a*7+t*2.3));
      p.x=p.ux*edge; p.y=p.uy*edge;
    }
    g.fillStyle(0x381857,(closing?.29:.36)*strength).fillPoints(points,true);
    g.lineStyle(30,0x642b8d,.19*strength).strokePoints(points,true,true);
    g.lineStyle(11,0x190c30,.72*strength).strokePoints(points,true,true);
    for(let i=0;i<points.length;i+=4){
      const a=points[i],b=points[(i+1)%64],c=points[(i+2)%64];
      const inward=Math.min(r*.21,22+(i%3)*12);
      const offset=closing?-inward*.12:0;
      const veinAlpha=(.24+.16*Math.sin(a.a*11-t*2)+.20*low)*strength;
      g.lineStyle(2.4,closing?0xd18eec:0xa263d5,veinAlpha);
      g.lineBetween(a.x+a.ux*offset,a.y+a.uy*offset,b.x+b.ux*offset,b.y+b.uy*offset);
      g.lineBetween(b.x,b.y,c.x*(1-inward/r),c.y*(1-inward/r));
      if(i%8===0)g.lineBetween(c.x*(1-inward/r),c.y*(1-inward/r),c.x*(1-inward*1.8/r),c.y*(1-inward*1.8/r));
    }
  }
  hmTick(dt,o,S){ const p=this.player,g=this.objNodeG; if(!p)return; this.hmUpdateRedTag?.(S); S.t=(S.t||0)+dt;
    if(S.phase==='seek'){ if(S.auto?(S.t||0)>=.5:this.sigNear(S.x,S.y,85))this.hmOpen(o,S); return; }
    if(S.phase==='open'){
      S.openLeft=Math.max(0,(S.openLeft??S.lifeMax)-dt);
      S.life=Math.min(S.openLeft,S.life-dt); this.finaleHorde?.(o,S,S.openLeft,S.life<=4&&S.t>5);
      if(S.life<=1e-6){ S.life=0; S.phase='close'; this.a12?.('lg_breach_collapse',.5,.5); this.artFx?.('hm_collapse',S.x,S.y,420); this.showBanner?.('🌀 The mouth collapses','Everything inside is pulled back through',1200); return; }
      S.R=Math.min(S.Rmax,S.R+S.grow*dt);
      S.ring.setRadius(S.R); this.hmRiftFx?.(S);
      for(const c of S.chests){ if(c.open)continue; const inside=this.dist(c.x,c.y,S.x,S.y)<S.R-30; if(inside&&!c.t){ c.t=this.sigArt('hm_breach_chest',0,c.x,c.y+30,80,'🤲',40,c.y-8); this.vfxSpawnPoof?.(c.x,c.y); } if(c.t&&this.dist(p.x,p.y,c.x,c.y)<70){ c.open=true; if(this.artIsSpr(c.t))c.t.setFrame(1); else c.t.setText?.('✨'); this.hmChest(S,c); } }
      S.spawn-=dt; if(S.spawn<=0){ S.spawn=S.full?.7:.95; const n=Math.min(5,2+Math.floor(S.R/350)); let cx=S.x,cy=S.y; for(let t=0;t<4;t++){ const a=Math.random()*TAU,r=S.R*(.25+.7*Math.random()); cx=S.x+Math.cos(a)*r; cy=S.y+Math.sin(a)*r; if(this.dist(cx,cy,p.x,p.y)>180)break; }
        S.pk++; { for(let k=0;k<n;k++){ const el=k===0&&S.pk%6===0,si0=this.stageIndex||0; let ty=el?(si0>=2?undefined:'tank'):HM_MIX[Math.floor(Math.random()*HM_MIX.length)]; if(ty==='tank'&&!el&&S.R<500)ty='basic'; const e=this.sigSpawnAt(cx+(Math.random()-.5)*90,cy+(Math.random()-.5)*90,el&&si0>=2,ty); if(e){ e._breach=true; e.setTint?.(0xc59bff); e.tintColor=0xc59bff; this.breachFoeArt?.(e); } } } }
      if(S.elite>0&&S.kills>=S.elite){ S.elite=-1; const a=Math.random()*TAU,e=this.sigSpawnAt(p.x+Math.cos(a)*300,p.y+Math.sin(a)*300,true); if(e){ e._breach=true; e.setTint?.(0xc59bff); e.tintColor=0xc59bff; this.breachFoeArt?.(e); this.showBanner?.('👁️ Mouth Elite','A stronger foe crawls out of the mouth',1300); } }
      if(S.lord>0&&S.kills>=S.lord){ S.lord=-1; const a=Math.random()*TAU,e=this.sigSpawnAt(p.x+Math.cos(a)*320,p.y+Math.sin(a)*320,true); if(e){ this.a12?.('lg_hand_lord',.5,.5); e._breach=true; e._hmLord=true; if(e.setScale)e.setScale((e.baseScale||e.scaleX||1)*1.6); this.artFollow?.(e,'hm_hand_lord',160); if(e.maxhp){ if(this.eliteBig)this.eliteBig(e,S.full?4:2.5); else { e.maxhp*=S.full?4:2.5; e.hp=e.maxhp; } } e.setTint?.(0x9b6bff); this.showBanner?.('🖐️ Hand of the Hunger','The mouth’s master reaches through — beat it for a crumb hoard',1500); } }
    }
    if(S.phase==='close'){ S.R=Math.max(0,S.R-S.Rmax*dt/.85); S.ring.setRadius(Math.max(1,S.R)); this.hmRiftFx?.(S); this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&e._breach&&this.dist(e.x,e.y,S.x,S.y)>S.R){ e._breach=false; e._hmLord=false; e._brSp=null; if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation?.(e); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false; this.vfxSpawnPoof?.(e.x,e.y); } });
      for(const c of S.chests)if(c.t&&!c.open&&this.dist(c.x,c.y,S.x,S.y)>S.R){ c.open=true; c.t.setVisible?.(false); }
      if(S.R<=0){ S.phase='sealed'; S.ring.setVisible(false); this.hmBurst(o,S); return; } }
    for(const sh of S.shards){ if(sh.got)continue; sh.life-=dt; const d=this.dist(p.x,p.y,sh.x,sh.y); if(d<90){ sh.got=true; sh.t.setVisible?.(false); S.gotSp+=sh.n; this.a12?.('lg_splinter_pick',.26,.12); this.artFx?.('vfx78_splinter_pick',p.x,p.y,60); if(S.red)this.hmRedAward(sh.n); this.hmSplinters(sh.n); } else if(sh.life<=0){ sh.got=true; sh.t.setVisible?.(false); } }
    S.shards=S.shards.filter(x=>!x.got); o.progress=S.phase==='sealed'?o.target:Math.min(Math.max(0,o.target-1),S.kills); if(S.hand?.setScale&&S.handS){ const f=1+HM_HAND_GROW*Math.min(1,S.kills/(o.target||30)); if(Math.abs((S.hand._gf||1)-f)>.02){ S.hand._gf=f; S.hand.setScale(S.handS*f); } }   // มือโตขึ้นตามที่ฆ่า
    S.hud?.setText(S.phase==='open'?'⏳ '+Math.ceil(S.life)+'s   🔮 +'+S.gotSp:'').setPosition(p.x,p.y-84); if(!S.red)this.sideTag?.(o,this.hmFragTag?.()||'🔮','#d9c2ff');   /* v8.3.131 เจ้าของ (โน้ต 9 ธ.ค.): ยอดเศษเป็นป้ายเล็กชิดขวา แบบ Herald */
    g?.clear(); if(S.phase==='open'){ const f=Math.max(0,Math.min(1,S.life/S.lifeMax)); g?.fillStyle(0x190b24,.8).fillRoundedRect(p.x-40,p.y-70,80,7,3).fillStyle(0xb36bff,.95).fillRoundedRect(p.x-39,p.y-69,78*f,5,2); } }
  hmOnKill(e,o,S){ if(!e||e.isBoss||S.phase!=='open')return; const lord=e._hmLord; e._hmLord=false; const inside=!!e._breach; e._breach=false;   /* v8.3.160 เจ้าของ: นับเฉพาะมอนของรอยแยก */ if(!inside)return;
    S.kills++; if(lord)this.hmLordHoard(S,e); const before=S.life; S.life=Math.min(S.openLeft??S.lifeMax,S.life+(lord?5:e.isElite||e.isMini?1.5:.35)); const added=S.life-before,now=this.elapsed||0;if(added>=.1&&now>=(S._timeCueAt||0)){S._timeCueAt=now+.8;this.floatText?.(e.x,e.y-46,'+'+added.toFixed(1)+'s',0xd8bcff);} const n=lord?10:e.isElite||e.isMini?3:Math.random()<.3?1:0;
    if(n){ const t=this.sigArt(S.red?'mouth_red_fragment':'hm_splinter',0,e.x,e.y,lord?40:28,S.red?'🔺':'🔮',lord?32:22); S.shards.push({x:e.x,y:e.y,n,t,life:20}); } }
  hmLordHoard(S,e){ const si=this.stageIndex||0,su=Math.round((14+si*2)*(S.full?1.3:1)),L0=this._lootAt; this.sugarStage+=su; this.sugarRun+=su; this._lootAt={x:e.x,y:e.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; }   // v8.2.17 Hand of the Hunger ล้ม = กองสมบัติ (+ กล่อง Gear แบบเต็ม)
    if(S.full){ this._lootMinRare=true; try{ const g=this.spawnLoot?.(e.x+40,e.y-20,(si>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1900); }finally{ this._lootMinRare=false; } } this.floatText?.(e.x,e.y-70,'🖐️ The Hand falls!',0xe3c4ff); this.screenShake?.(260,.01); }
  hmChest(S,c){ const si=this.stageIndex||0,su=Math.round((8+si*1.6)*(S.full?1.3:1)),L0=this._lootAt; this.sugarStage+=su; this.sugarRun+=su; this.vfxHitRing?.(c.x,c.y,0xd9a6ff,true); this.a12?.('lg_breach_chest',.45,.2); this.artFx?.('vfx78_breach_chest',c.x,c.y,160); this.floatText?.(c.x,c.y-60,'🤲 Mouth chest!',0xe3c4ff);
    this._lootAt={x:c.x,y:c.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; } const n=S.full?6:3; S.gotSp+=n; if(S.red)this.hmRedAward(n); this.hmSplinters(n); }
  hmSplinters(n){ const d=Save.data; if(!d||!n)return; if(typeof GATE_ON!=='undefined'&&GATE_ON&&typeof hrData==='function'){ const h=hrData(),k=hrColorOf(this.stageIndex||0,!!this.recipeMode),C=hrDef(k); h.frag[k]+=n; let made=0; while(h.frag[k]>=HFRAG_PER_STONE){ h.frag[k]-=HFRAG_PER_STONE; h.stone[k]++; made++; } Save.save?.();   /* v8.3.132 เจ้าของ: เศษสีตามบท → หินสีใช้เปิด Hunger Rift ที่หน้า Event */
      if(made){ this.showBanner?.(C.em+' '+C.name+' Hunger Stone!',HFRAG_PER_STONE+' fragments fused · open the '+C.map+' from the Event page',2000); const p=this.player; if(p){ if(!(typeof Sfx!=='undefined'&&Sfx.a37?.('stone_form',.5,.5)))this.a12?.('lg_hunger_stone',.5,.5); this.artFx?.('vfx78_stone_fuse',p.x,p.y,150); } if(!this._gateRun)this.rubyVoiceReact?.('hr_stone',1200); } return; }   /* v8.3.133 A37 เสียงหินรวม + Ruby บอกที่เปิด */
    d.splinters=(d.splinters|0)+n; let made=0; while(d.splinters>=100){ d.splinters-=100; d.hungerStones=(d.hungerStones|0)+1; made++; } if(made){ this.showBanner?.('🪨 Hunger Stone!','100 crumbs fused into a stone',1500); const p=this.player; if(p)this.a12?.('lg_hunger_stone',.5,.5); this.artFx?.('vfx78_stone_fuse',p.x,p.y,150); } }
  hmFragTag(){ if(typeof GATE_ON==='undefined'||!GATE_ON||typeof hrData!=='function')return '🔮 '+(((typeof Save!=='undefined'&&Save.data?.splinters)|0)%100)+'/100 → 🪨'; const k=hrColorOf(this.stageIndex||0,!!this.recipeMode),C=hrDef(k); return C.em+'🔮 '+hrData().frag[k]+'/'+HFRAG_PER_STONE+' → '+C.em+'🪨'; }
  /* v8.3.284 เจ้าของ (31 ธ.ค.): Sugar จบภารกิจโตตามจำนวนที่ฆ่า · 0 ตัว ×0.5 · ถึงขั้น Elite (25 เบา / 40 เต็ม) ×1 = เท่าเดิม · ถึงขั้นมือบอส (50/80) ×1.5 สูงสุด · ไอเทมคงเดิม */
  hmKillMul(S){ return .5+.5*Math.min(2,Math.max(0,S.kills||0)/(S.full?HM_ELITE_FULL:HM_ELITE_LIGHT)); }
  hmBurst(o,S){ if(o.done)return; o._killMul=this.hmKillMul(S); o._finAt={x:S.x,y:S.y}; const si=this.stageIndex||0,su=Math.max(6,Math.round(S.kills*(.5+si*.15)*(S.full?1.3:1))); this.screenFlash?.(0xb36bff,.25,240); this.vfxHitRing?.(S.x,S.y,0xb36bff,true);
    this.floatText?.(S.x,S.y-60,'🖐️ The mouth seals · '+S.kills+' slain · Reward ×'+(Math.round(o._killMul*10)/10)+' · 🔮 '+S.gotSp,0xe3c4ff); this.floatText?.(S.x,S.y-96,(typeof GATE_ON!=='undefined'&&GATE_ON?HFRAG_PER_STONE+' 🔮 of one colour = 1 stone · opens a Hunger Rift':'100 🔮 = 1 🪨 Hunger Stone for the Root Hollow'),0xcdb6ff); this.sugarStage+=su; this.sugarRun+=su; const L0=this._lootAt; this._lootAt={x:S.x,y:S.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; } S.hud?.setText(''); this.completeWaveObjective(); }
  /* ===== v8.1.82 Creeping Roots (League → Blight · รากของ The Hunger เลื้อยมาดูดดอกความทรงจำ C2-3 · แทน Defend Nectar)
     รากเป็นเส้นทาง (เห็นล่วงหน้า) · มอนเดินตามเส้นเข้าหาดอก (ไม่ไล่ผู้เล่น) · ไม่มีป้อม · ยืนบนรากแม่ปลายเส้น 2.2s = ปิดเส้น · ดอกล้ม = เวลา −20% ไม่เสียเลือดผู้เล่น
     แบบเบา: 2 เส้น · แบบเต็ม: 3 เส้น + แตกกิ่งเส้นที่ 4 ที่ 18s · ปิดครบทุกเส้น = จบก่อนเวลา + รางวัลพิเศษ ===== */
  crLane(S,a,kind){ const K=CR_KINDS[kind]||CR_KINDS.fast,L0=560+Math.random()*60,pts=[]; for(let k=0;k<=4;k++){ const r=L0*(1-k/4),w=k>0&&k<4?(Math.random()-.5)*160:0,x=S.x+Math.cos(a)*r+Math.cos(a+Math.PI/2)*w,y=S.y+Math.sin(a)*r+Math.sin(a+Math.PI/2)*w; const q=inMapPt(x,y,120); pts.push({x:q[0],y:q[1]}); }
    pts[4]={x:S.x,y:S.y}; const m=pts[0],rk87='cr87_root_'+(kind||'fast'),r87=this.realTex?.(rk87),t=this.sigArt(r87?rk87:'cr_root_mother',0,m.x,m.y+40,100,'🌱',50,m.y-12),ring=this.sigAdd(this.add.circle(m.x,m.y+6,84,0xb36bff,.1).setStrokeStyle(4,K.c,.85).setDepth(m.y-2)),lb=this.sigText(m.x,m.y-78,K.em,26);
    t?.setAlpha?.(0); ring.setVisible(false); lb?.setAlpha?.(0); if(!r87)t?.setTint?.(K.c);   /* v8.2.24 ใบ 87 รากแม่ 3 แบบ */   /* v8.2.18 รากแม่ 3 แบบ: เร็ว (ปล่อยมอนเร็วถี่) · หนา (Tank ตัดนานกว่า) · แตกตัว (มอนตายแล้วแตกเป็น 2) */   // v8.1.136 เจ้าของ: รากงอกออกจากตรงกลางแบบ Blight จริง → รากแม่โผล่ตอนรากงอกถึงปลาย
    return {pts,open:true,pc:0,spawn:1+Math.random(),grow:0,t,ring,lb,kind:kind||'fast',K}; }
  /* v8.1.136 รากงอกจากดอกตรงกลางออกไปหารากแม่ (grow 0→1) · ระหว่างงอกยังไม่ปล่อยมอน/ตัดไม่ได้ */
  crGrowPts(L){ const P=L.pts,seg=P.length-1,g=Math.max(0,Math.min(1,L.grow==null?1:L.grow))*seg,out=[P[seg]]; for(let k=seg;k>0&&g>seg-k;k--){ const a=P[k],b=P[k-1],f=Math.min(1,g-(seg-k)); out.push({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}); } return out; }
  crDraw(S){ const G=S.laneG; if(!G)return; G.clear(); const vine=this.textures?.exists?.('cr_root_vine');
    for(const L of S.lanes){ const Q=this.crGrowPts(L);
      if(vine){ if(!L.vines){ L.vines=[]; for(let k=L.pts.length-1;k>0;k--){ const a=L.pts[k],b=L.pts[k-1],v=this.camWorld(this.add.tileSprite(a.x,a.y,1,28,'cr_root_vine').setOrigin(0,.5).setRotation(Math.atan2(b.y-a.y,b.x-a.x)).setDepth(S.y-42)); v.tileScaleX=v.tileScaleY=28/((ASSET_FX.cr_root_vine&&ASSET_FX.cr_root_vine.fh)||32); v._len=Math.hypot(b.x-a.x,b.y-a.y); this.sigAdd(v); L.vines.push(v); } }
        L.vines.forEach((v,i)=>{ const q0=Q[i],q1=Q[i+1],w=q1?Math.hypot(q1.x-q0.x,q1.y-q0.y):0; v.setVisible(w>1); if(w>1)v.setSize?.(w,28); v.width=w; v.setAlpha(L.open?1:.3); }); }
      else { G.lineStyle(L.open?14:8,L.open?0x7a3dbf:0x5a5560,L.open?.38:.18); G.beginPath(); G.moveTo(Q[0].x,Q[0].y); for(let k=1;k<Q.length;k++)G.lineTo(Q[k].x,Q[k].y); G.strokePath(); if(L.open&&L.grow>=1){ G.fillStyle(0xd9a6ff,.5); for(let k=1;k<4;k++)G.fillCircle(L.pts[k].x,L.pts[k].y,7); } }
      if(L.grow<1){ const tip=Q[Q.length-1]; G.fillStyle(0xd9a6ff,.85); G.fillCircle?.(tip.x,tip.y,9); G.lineStyle(3,0xb36bff,.6); G.strokeCircle?.(tip.x,tip.y,15); } } }
  crGrowTick(dt,S){ let any=false; for(const L of S.lanes){ if(L.grow>=1)continue; any=true; L.grow=Math.min(1,L.grow+dt/1.8);
      if(L.grow>=1){ const m=L.pts[0]; L.t?.setAlpha?.(1); L.ring?.setVisible(true); this.vfxHitRing?.(m.x,m.y,0xb36bff,false); this.screenShake?.(80,.003); } }
    if(any)this.crDraw(S); return any; }
  crSplit(e,L,i){ for(let k=0;k<2;k++){ const m=this.sigSpawnAt(e.x+(k?24:-24),e.y+(Math.random()-.5)*30,false,'fast'); if(!m)continue; m.setScale?.((m.scaleX||1)*.7); if(m.maxhp){ m.maxhp*=.4; m.hp=m.maxhp; } m.setTint?.(0xd9a6ff); m.tintColor=0xd9a6ff; if(L&&L.open){ m._lanePath=L; m._laneI=Math.min(4,i||1); m._goTo=L.pts[m._laneI]; } } }   // v8.2.18 รากแตกตัว: ตายแล้วแตกเป็น 2 ตัวเล็กเดินตามรากต่อ
  crSetup(o,S){ const full=this.fpFull(),q=this.objectivePosition(0,1,120,200); Object.assign(S,{x:q.x,y:q.y,full,hp:300,maxhp:300,lanes:[],branch:full?18:CR_BRANCH_LIGHT});
    o.target=full?48:38; o.desc='Roots crawl toward the nectar flower · stand on each 🌱 root mother to cut its path · hold until the timer ends';
    const tex=this.textures?.exists?.('objective_nectar_flower'); S.flower=tex?this.sigAdd(this.add.image(q.x,q.y,'objective_nectar_flower').setScale(.6).setDepth(q.y+2)):this.sigText(q.x,q.y-10,'🌺',48);
    S.laneG=this.sigAdd(this.add.graphics().setDepth(q.y-40)); const n=full?3:2,a0=Math.random()*TAU,ks=Object.keys(CR_KINDS); for(let i=ks.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [ks[i],ks[j]]=[ks[j],ks[i]]; } S.kq=ks; for(let i=0;i<n;i++)S.lanes.push(this.crLane(S,a0+i/n*TAU+(Math.random()-.5)*.5,ks[i%ks.length])); this.crDraw(S);
    this.showBanner?.('🌱 Creeping Roots','Roots burst from the flower — cut them at the root mother',1500); }
  crTick(dt,o,S){ const g=this.objNodeG; S.t=(S.t||0)+dt; this.crGrowTick(dt*(o._rpFast||1),S);
    if(S.branch>0&&S.t>=S.branch){ S.branch=-1; const a=Math.atan2(S.lanes[0].pts[0].y-S.y,S.lanes[0].pts[0].x-S.x)+Math.PI*(.8+Math.random()*.4); const kd=(S.kq||['split'])[S.lanes.length%(S.kq?.length||1)]; S.lanes.push(this.crLane(S,a,kd)); this.crDraw(S); this.showBanner?.('🌱 A new root splits off!',(CR_KINDS[kd]?.name||'Another root')+' is crawling in',1100); }
    g?.clear(); let open=0;
    for(const L of S.lanes){ if(!L.open)continue; open++; if(L.grow<1)continue; const m=L.pts[0],near=this.sigNear(m.x,m.y,90),CUT=L.K?.cut||2.2; if(L.lb&&!L.lbOn){ L.lbOn=true; L.lb.setAlpha?.(1); } L.pc=Math.max(0,Math.min(CUT,L.pc+(near?dt:-dt*.5))); L.ring.setFillStyle(0xb36bff,near?.24:.1);
      if(L.pc>0){ g?.lineStyle(7,0xffffff,.95); g?.beginPath(); g?.arc(m.x,m.y+6,78,-Math.PI/2,-Math.PI/2+TAU*L.pc/CUT,false); g?.strokePath(); }
      if(L.pc>=CUT){ L.open=false; open--; L.lb?.setVisible?.(false); if(this.artIsSpr(L.t))L.t.setFrame(1); else L.t.setAlpha(.35); L.ring.setVisible(false); this.crDraw(S); this.vfxHitRing?.(m.x,m.y,0xd9a6ff,true); this.a12?.('lg_root_cut',.4,.2); this.artFx?.('vfx78_root_cut',m.x,m.y,140); this.floatText?.(m.x,m.y-60,'✂️ Root cut!',0xd9a6ff); continue; }
      L.spawn-=dt; if(L.spawn<=0){ L.spawn=(S.full?2:2.6)*(L.K?.spawn||1); const e=this.sigSpawnAt(m.x+(Math.random()-.5)*40,m.y+(Math.random()-.5)*40,false,L.K?.type); if(e){ if(this._v83Run&&e.maxhp){ e.maxhp=Math.round(e.maxhp*1.6); e.hp=e.maxhp; e.setScale?.((e.scaleX||1)*1.12); }   /* v8.3.24 เจ้าของ: มอนจากรากถึกเป็นพิเศษ (C2–C3) */ e._lanePath=L; e._laneI=1; e._goTo=L.pts[1]; if(L.K?.split)e._crSplit=true; if(L.K){ e.setTint?.(L.K.c); e.tintColor=L.K.c; } } } }
    let att=0; this.enemies?.children?.iterate?.(e=>{ if(!e||!e.active)return; if(e._lanePath){ if(!S.lanes.includes(e._lanePath)){ e._lanePath=null; e._goTo=null; return; } if(this.dist(e.x,e.y,e._goTo.x,e._goTo.y)<40&&e._laneI<4){ e._laneI++; e._goTo=e._lanePath.pts[e._laneI]; } }
      if(!e.isBoss&&this.dist(e.x,e.y,S.x,S.y)<120)att++; });
    S.hp-=att*(S.full?3:2.4)*dt; if(this.sigNear(S.x,S.y,135))S.hp=Math.min(S.maxhp,S.hp+16*dt);
    if(S.hp<=0){ S.hp=S.maxhp*.6; o.progress=Math.max(0,o.progress-o.target*.2); this.objBonusFail?.(); this.screenShake?.(120,.006); this.showBanner?.('🥀 The flower wilted · timer -20%','It sprouts again — keep the roots away!',1400); }
    const f=S.hp/S.maxhp; g?.fillStyle(0x190b24,.78).fillRoundedRect(S.x-36,S.y-78,72,8,4).fillStyle(f<.35?0xff5f7a:0xffc95c,.95).fillRoundedRect(S.x-34,S.y-76,68*f,4,2); S.flower?.setTint?.(att?0xff8a9c:0xffffff);
    o.progress=Math.min(o.target,o.progress+dt);
    if(open<=0&&!S.allCut){ S.allCut=true; const si=this.stageIndex||0,su=Math.round(10+si*1.6); this.sugarStage+=su; this.sugarRun+=su; const L0=this._lootAt; this._lootAt={x:S.x,y:S.y}; try{ this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},su); }finally{ this._lootAt=L0; } this.floatText?.(S.x,S.y-96,'🌺 Every root cut!',0xffc95c); o.progress=o.target; }
    if(o.progress>=o.target)this.completeWaveObjective(); }
  /* ===== v8.1.83 Hunger Herald (League → Harbinger · ทูตของ The Hunger เปิดประตูให้ฝูงโมจิจืด C1-1 · เจอหลังจบบทสอน = Bounty แรกตอนเล่นซ้ำ)
     Herald ลอยไปมา (ไม่ไล่ผู้เล่น · e._goTo จุดสุ่มรอบสนาม) · ประตู 2/3 บานปล่อยฝูงพุ่งใส่ผู้เล่นเป็นระยะ · ฆ่า Herald = ปิดทุกประตู + รางวัลรวมเศษสกุลเงินตีบวก ===== */
  /* v8.2.20 เจ้าของ 19 พ.ย.: Herald ตีไม่ได้ · ลอยอยู่ในจอใกล้ผู้เล่น (เดิมเกิดมุมไกลหาไม่เจอ) · ยิงลำแสงฟ้าม่วงเส้นเดียวใส่มอนให้เก่งขึ้น (_hhPow)
     ประตูเปิดค้างจนจบภารกิจ (ปิดไม่ได้) · ปล่อยฝูง + ลูกน้องพิเศษ: 💚 ฮีล · 🎺 บัฟ (ปล่อยพลังให้ตัวข้าง ๆ) · 👻 สิง (วิ่งเข้าไปสิงมอนอื่น) · จบเมื่อหมดเวลา · ล้มตัวที่ถูกบัฟได้มาก = รางวัลมาก */
  hhSetup(o,S){this.a23Cue?.('event_hunger_herald_open',.3,1); this.missionMusic?.('bgm_m_herald'); const full=this.fpFull(),n=full?3:2,p=this.player||{x:0,y:0}; Object.assign(S,{full,gates:[],h:null,t:0,beamCd:2,beam:null,minions:[],powKills:0,mCd:6,chargeFoes:!this.recipeMode&&!this.riftMode&&this.stageIndex===0&&!this._inTutorial?new Set():null,ang:Math.random()*TAU}); o.target=HH_DUR; o.progress=0; o._timedGoal=true; const kinds=HH_GATES.slice(); for(let i=kinds.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [kinds[i],kinds[j]]=[kinds[j],kinds[i]]; }
    o.desc='The 📯 Herald can’t be hurt — it beams power into monsters while its '+n+' gates stay open · beat the empowered ones · last '+HH_DUR+'s';
    for(let i=0;i<n;i++){ const q=this.objectivePosition(i,n,280,420); const EL=(x,y,w,h,c,al)=>this.add.ellipse?this.add.ellipse(x,y,w,h,c,al):this.add.circle(x,y,w/2,c,al),sh=this.sigAdd(EL(q.x,q.y+44,190,58,0x12081c,.38).setDepth(q.y-12)),gl=this.sigAdd(EL(q.x,q.y+40,160,46,0xb36bff,.18).setDepth(q.y-11)); gl.setBlendMode?.(Phaser.BlendModes.ADD); this.tweens.add({targets:gl,alpha:{from:.1,to:.32},scaleX:{from:.92,to:1.08},duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'});
      const kind=kinds[i%kinds.length],GL=HH_GATE_LOOK[kind],lb=this.sigText(q.x,q.y-92,GL.em,28); S.gates.push({x:q.x,y:q.y,cd:1.5+i*.8,kind,lb,t:this.sigArt('hh_gate',0,q.x,q.y,140,'🌀',46,q.y-10),ring:this.sigAdd(EL(q.x,q.y+40,150,46,0x7a3dbf,.12).setStrokeStyle(4,GL.c,.85).setDepth(q.y-10)),sh,gl}); }
    const hx=p.x+Math.cos(S.ang)*HH_ORBIT,hy=p.y+Math.sin(S.ang)*HH_ORBIT*.7; S.h={x:hx,y:hy,t:this.sigArt('hh_herald',0,hx,hy,120,'📯',52,hy-10)}; S.h.t?.setDepth?.(90020); S.fx=this.sigAdd(this.add.graphics().setDepth(90025));
    this.showBanner?.('📯 Hunger Herald','It can’t be hurt — it empowers monsters while its gates stay open!',1600); }
  hhEmpower(S,e,by){ if(!e||!e.active||e._hhPow||e.isBoss||e._horde)return false; e._hhPow=true;e._hhOwner=S; if(e.maxhp){ e.maxhp=Math.round(e.maxhp*HH_POW.hp); e.hp=Math.min(e.maxhp,Math.round((e.hp||e.maxhp)*HH_POW.hp)); } else if(e.hp)e.hp=Math.round(e.hp*HH_POW.hp); if(e.spd)e.spd*=HH_POW.spd; if(e.dmg)e.dmg=Math.round(e.dmg*HH_POW.dmg); e.setScale?.((e.scaleX||1)*1.15); e.setTint?.(0x9a7bff); e.tintColor=0x9a7bff; this.vfxHitRing?.(e.x,e.y,0xb36bff,false); this.a12?.('a16_empower',.35,.3); if(S&&!S._saidPow){ S._saidPow=true; this.rubyVoiceReact?.('empowered',300); } this.hhMutate?.(e,S); return true; }   // v8.2.20 มอนที่ถูกบัฟ: เลือด/ความเร็ว/ดาเมจขึ้น + สีม่วง + วงออร่า
  hhChargeEligible(S,e){
    return !!(S?.chargeFoes&&e?._hhBasic&&!e.isBoss&&!e.isMini&&!e.isElite&&!e._goTo&&!e._hhKid);
  }
  hhMutate(e,S){ if(!e||e._hhMut||e._hhKid)return null; const pool=(this.stageIndex||0)<5?HH_MUT_CH1:HH_MUT_ALL,k=this.hhChargeEligible(S,e)?'charge':pool[Math.floor(Math.random()*pool.length)],M=HH_MUT[k]; e._hhMut=k;
    if(k==='charge'){ S.chargeFoes.add(e); e._hhCharge={S,phase:'ready',t:HH_CHARGE.initial}; } e._hhMT=.8+Math.random()*.8; e._hhPh='idle'; if(k==='shell')e._hhShell=HH_SHELL; this.floatText?.(e.x,e.y-66,M.em+' '+M.name,M.c); return k; }
  hhChargeRelease(e,forget=false){
    const q=e?._hhCharge;if(!q)return;
    if(q.S.chargeOwner===e){q.S.chargeOwner=null;q.S.chargeNext=(q.S.t||0)+HH_CHARGE.gap;}
    if(forget){q.S.chargeFoes.delete(e);e._hhCharge=null;if(e._hhMut==='charge')e._hhMut=null;}
    else {q.phase='ready';q.t=HH_CHARGE.cooldown;}
  }
  hhChargeMove(e,dt){
    const q=e._hhCharge,p=this.player;if(!q||!p)return false;
    const S=q.S,c=HH_CHARGE;
    if(!e._hhPow||S.fin||e._goTo||e._fleeing||e._huntFlee){if(q.phase==='dash')e.setVelocity(0,0);this.hhChargeRelease(e,true);return false;}
    if(q.phase==='ready'){
      q.t=Math.max(0,q.t-dt);
      const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy);
      if(q.t>0||S.chargeOwner||(S.t||0)<(S.chargeNext||0)||d<c.min||d>c.max)return false;
      q.ux=dx/d;q.uy=dy/d;
      const end=typeof inMapPt==='function'?inMapPt(e.x+q.ux*(d+24),e.y+q.uy*(d+24)):[e.x+q.ux*(d+24),e.y+q.uy*(d+24)];
      const ex=end[0]-e.x,ey=end[1]-e.y,len=Math.hypot(ex,ey);if(len<c.min*.65)return false;
      q.ux=ex/len;q.uy=ey/len;q.x=end[0];q.y=end[1];q.phase='wind';q.t=c.wind;S.chargeOwner=e;
      const sheet=ASSET_SHEETS[e._enemyArtKey||e.texture?.key];e.setFlipX?.(sheet?.facingLeft?q.ux>0:q.ux<0);
      this.enemyAction?.(e,'windup',c.wind*1000);e.setVelocity(0,0);
      if(!S.chargeHint){S.chargeHint=true;this.floatText?.(e.x,e.y-83,'Curse Rush: step sideways!',0xffe8a8);}
      return true;
    }
    q.t-=dt;
    if(q.phase==='wind'){
      if(q.t>0){e.setVelocity(0,0);return true;}
      q.phase='dash';q.t=c.dash;this.enemyAction?.(e,'dash',c.dash*1000);
    }
    if(q.phase==='dash'){
      const left=(q.x-e.x)*q.ux+(q.y-e.y)*q.uy;
      if(q.t>0&&left>3){const speed=Math.min(c.speed,left/Math.max(dt,1/120));e.setVelocity(q.ux*speed,q.uy*speed);return true;}
      q.phase='recover';q.t=c.recover;
    }
    e.setVelocity(0,0);
    if(q.t<=0)this.hhChargeRelease(e);
    return true;
  }
  hhChargeGuide(g,S){
    const e=S.chargeOwner,q=e?._hhCharge;if(!q||!e.active||!g?.lineBetween)return;
    if(q.phase==='recover'){g.lineStyle(2,0xffe4b6,.85);g.lineBetween(e.x-8,e.y+11,e.x+8,e.y+11);return;}
    if(q.phase!=='wind')return;
    const x=e.x,y=e.y,nx=-q.uy,ny=q.ux;
    for(const [width,color] of [[5,0x221626],[2,0xffecbb]]){
      g.lineStyle(width,color,.95);
      for(const side of [-1,1]){
        g.lineBetween(x+nx*9*side,y+ny*9*side,q.x+nx*9*side,q.y+ny*9*side);
        g.lineBetween(q.x-q.ux*16+nx*14*side,q.y-q.uy*16+ny*14*side,q.x,q.y);
      }
    }
  }
  hhUpdateTag(S,left){
    if(!S||S.fin||this.barG?.visible===false||this.state!=='play'||(this.W||390)<170||!this.add?.text||!this.camUI){S?.tagHud?.setVisible(false);S?.tagIcon?.setVisible(false);return;}
    if(!S.tagHud?.active){
      S.tagHud=this.camUI(this.add.text(0,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#fff0d4',backgroundColor:'#2c193c',padding:{left:7,right:7,top:3,bottom:3}}).setOrigin(1,0).setDepth(56).setScrollFactor(1));
    }
    if(!S.tagIcon&&this.realTex?.('side_a_icons'))S.tagIcon=this.camUI(this.add.image(0,0,'side_a_icons',34).setDisplaySize(20,20).setDepth(56));
    const t=S.tagHud,v=this.heraldHud(S,left);
    if(t.text!==v)t.setText(v);
    t.setPosition((this.W||390)-Math.max(16,this._safeR||0),Math.max(114,(this._hudBottom||68)+41)).setVisible(true);
  }
  hhPresentationClear(S){
    for(const e of S.chargeFoes||[]){const q=e._hhCharge;if(q?.S!==S)continue;if(e.active&&q.phase==='dash')e.setVelocity?.(0,0);this.hhChargeRelease(e,true);}
    this.enemies?.children?.iterate?.(e=>{if(e?._hhOwner===S){e._hhPow=false;e._hhOwner=null;e._hhMut=null;e._hhShell=0;}});
    S.tagHud?.destroy?.();S.tagHud=null;S.tagIcon?.destroy();S.tagIcon=null;
  }
  /* ทุกเฟรม: ไอคอน + พฤติกรรมของแต่ละ mutation · วาดลงกราฟิก S.fx (เคลียร์ทุกเฟรมอยู่แล้ว) */
  hhMutTick(dt,S,g){ const p=this.player; if(!p)return; const si=this.stageIndex||0; S.mi=(S.mi||[]).filter(q=>{ if(q.e&&q.e.active&&q.e._hhPow&&q.e._hhMut&&q.e._hhMi===q.t){ q.t.setPosition?.(q.e.x,q.e.y-50*(q.e.scaleY||1)); q.t.setDepth?.(q.e.y+30); return true; } if(q.t?.active)q.t.destroy(); if(q.e?._hhMi===q.t)q.e._hhMi=null; return false; });
    this.enemies?.children?.iterate?.(e=>{ if(!e||!e.active||!e._hhPow||!e._hhMut||e._hhOwner!==S)return; const k=e._hhMut,M=HH_MUT[k],sc=e.scaleX||1;
      if(!e._hhMi&&S.mi.length<HH_MUT_ICONS&&this.add?.text){ const t=this.sigAdd(this.add.text(e.x,e.y-50,M.em,{fontSize:'18px',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5)); e._hhMi=t; S.mi.push({e,t}); }
      e._hhMT-=dt; const d=this.dist(e.x,e.y,p.x,p.y);
      if(k==='shell'&&e._hhShell>0){ g?.lineStyle?.(3,M.c,.35+.18*e._hhShell); g?.strokeCircle?.(e.x,e.y,30*sc+e._hhShell*4); }
      else if(k==='frenzy'){ if(e._hhPh==='idle'&&e._hhMT<=0&&d<520){ e._hhPh='aim'; e._hhMT=.6; e._hhTo={x:p.x,y:p.y}; }
        else if(e._hhPh==='aim'){ const T=e._hhTo; g?.lineStyle?.(6,0xff5a3c,.25+.35*(1-e._hhMT/.6)); g?.lineBetween?.(e.x,e.y,T.x,T.y); if(e._hhMT<=0){ e._hhPh='dash'; e._hhMT=.35; } }
        else if(e._hhPh==='dash'){ const T=e._hhTo,dd=Math.hypot(T.x-e.x,T.y-e.y),st=Math.min(dd,560*dt); if(dd>1)e.setPosition?.(e.x+(T.x-e.x)/dd*st,e.y+(T.y-e.y)/dd*st); if(e._hhMT<=0||dd<4){ e._hhPh='idle'; e._hhMT=HH_FRENZY_CD; } } }
      else if(k==='orbs'){
        if(e._hhPh==='idle'&&e._hhMT<=0&&d<600){
          e._hhPh='warn'; e._hhMT=.4; e._hhOrbAngle=Math.atan2(p.y-e.y,p.x-e.x);
          this.a12?.('a16_empower',.3,.4);
        }
        if(e._hhPh!=='warn')return;
        const fire=e._hhMT<=0;
        g?.lineStyle?.(3,M.c,.9); g?.strokeCircle?.(e.x,e.y,24+20*Math.max(0,e._hhMT));
        for(let i=0;i<6;i++){
          const a=e._hhOrbAngle+i*Math.PI/3;
          if(fire)this.foeShot?.(e.x,e.y,a,170,Math.round(5+si*1.1),0xc28bff,1.2);
          else g?.lineBetween?.(e.x,e.y,e.x+Math.cos(a)*64,e.y+Math.sin(a)*64);
        }
        if(fire){e._hhPh='idle';e._hhMT=HH_ORB_CD;}
      }
      else if(k==='leech'){ if(e._hhMT<=0){ e._hhMT=1; let best=null,bd=1e9; this.enemies.children.iterate(q=>{ if(q&&q.active&&q!==e&&!q.isBoss&&q.maxhp&&q.hp<q.maxhp){ const dd=this.dist(q.x,q.y,e.x,e.y); if(dd<HH_LEECH_R&&dd<bd){ bd=dd; best=q; } } }); e._hhLeech=best; e._hhLT=.45; if(best)best.hp=Math.min(best.maxhp,best.hp+best.maxhp*HH_LEECH_HEAL); }
        e._hhLT=(e._hhLT||0)-dt; const L=e._hhLeech; if(L&&L.active&&e._hhLT>0){ g?.lineStyle?.(3,M.c,.75); g?.lineBetween?.(e.x,e.y,L.x,L.y); g?.fillStyle?.(M.c,.8); g?.fillCircle?.(L.x,L.y-30,5); } } }); }
  /* กระดองกันดาเมจ: ฮิตละชั้น · กันหนึ่งชุดกระสุนลบหลายชั้น (เว้น .12 วิ) */
  hhShellBlock(e){ if(!(e&&(e._hhPow||e._kitchenOwner||e._gateBoss==='seed')&&e._hhShell>0))return false; const now=this.elapsed||0; if(now-(e._hhShT??-9)<.12)return true; e._hhShT=now; e._hhShell--; this.vfxHitRing?.(e.x,e.y,0x9fe4ff,false); if(!e._hhShell){ this.floatText?.(e.x,e.y-50,'🛡️ Shell broken!',0x9fe4ff); this.a12?.('a16_bottle_shatter',.3,.3); } return true; }
  hhMutDeath(e,k,S){ const x=e.x,y=e.y,si=this.stageIndex||0;
    if(k==='bloat'){ const off=this.blastWarn?.(x,y,HH_BLOAT_R,HH_BLOAT_T,0xff4b4b),g=this.camWorld(this.add.graphics().setDepth(y+4)); let t=0; const ev=this.time.addEvent({delay:40,loop:true,callback:()=>{ t+=40; const w=Math.min(1,t/HH_BLOAT_T); g.clear(); if(!off)g.fillStyle(0xff3b3b,.12+.2*w).fillCircle(x,y,HH_BLOAT_R*(.6+.4*w)); if(!off)g.lineStyle(3,0xff5a5a,.8).strokeCircle(x,y,HH_BLOAT_R);
        if(t>=HH_BLOAT_T){ ev.remove(); g.destroy(); if(off){ off(); this.fxNew('fx_boom',x,y,{normal:false,scale:HH_BLOAT_R*2/352*1.15,depth:y+5}); this.shockPop(x,y,HH_BLOAT_R,0xff6a5a,y+4); } else this.vfxHitRing?.(x,y,0xff5a5a,true); this.cameras?.main?.shake?.(80,.006); const p=this.player; if(p&&this.state==='play'&&this.dist(p.x,p.y,x,y)<HH_BLOAT_R)this.hurtPlayer?.(Math.round(8+si*1.5)); } }}); this.floatText?.(x,y-40,'💥 Get away!',0xff5a5a); }
    else if(k==='split'){ if(this.supFxOn?.()){ this._emit?.(this.pSmoke,x,y,0xb9a3ff,8); this.fxNew('st_fx_apply',x,y,{scale:1.1,tint:0xc9b3ff,depth:y+6}); this.glowPop(x,y,60,0xb08cff,300,y+5); }   /* v8.3.208 แตกตัวพร้อมควัน */ for(const o of [-1,1]){ const c=this.sigSpawnAt(x+o*26,y+6,false,'basic'); if(c){ c._hhKid=true; c.setScale?.((c.scaleX||1)*.75); if(c.maxhp){ c.maxhp=Math.max(1,Math.round(c.maxhp*.45)); c.hp=c.maxhp; } else if(c.hp)c.hp=Math.max(1,Math.round(c.hp*.45)); c.setTint?.(0xb9a3ff); c.tintColor=0xb9a3ff; } } this.floatText?.(x,y-40,'👯 Split!',0xffd166); } }
  hhBeamGuide(g,H,e,w,t){
    if(!g?.lineBetween)return;
    const reduced=!!Save.data?.settings?.reducedMotion;
    const dx=e.x-H.x,dy=e.y-H.y;
    const size=Math.max(16,Math.min(36,(e.displayWidth||42)*.5));
    g.lineStyle?.(2.4,0xe2c2ff,.55+.35*w);
    for(const side of [-1,1]){
      const x=e.x+side*size;
      g.lineBetween(x,e.y-9,x,e.y+6);
      g.lineBetween(x,e.y+6,x-side*7,e.y+6);
    }
    if(reduced)return;
    for(let i=0;i<3;i++){
      const end=.15+.82*((w*1.4+i/3)%1),start=Math.max(.04,end-.09);
      g.lineStyle?.(i===1?3:2,0xd7f7ff,.52+.23*Math.sin(t*8+i));
      g.lineBetween(H.x+dx*start,H.y+dy*start,H.x+dx*end,H.y+dy*end);
    }
  }
  hhEmpoweredMark(g,e){
    if(!g?.lineBetween)return;
    const x=e.x,y=e.y+Math.min(26,(e.displayHeight||40)*.42);
    const half=Math.max(10,Math.min(21,(e.displayWidth||40)*.30));
    g.lineStyle?.(2,0xd3a4ff,.8);
    g.lineBetween(x-half,y,x,y+6);
    g.lineBetween(x,y+6,x+half,y);
    g.lineStyle?.(1.5,0xeec9ff,.75);
    g.lineBetween(x-half*.6,y+5,x,y+9);
    g.lineBetween(x,y+9,x+half*.6,y+5);
  }
  heraldHud(S,left){
    const n=Math.max(0,S?.powKills||0);
    return '💜 '+n+'/'+HH_EMPOWER_GOAL+' · '+Math.ceil(Math.max(0,left))+'s'+(n>=HH_GEAR_AT?' · 🎁':'');
  }
  hhOverheadMark(g,e){
    const x=e.x,y=e.y-(e.displayHeight||40)*.5-14;
    if(!g?.lineBetween)return;
    g.lineStyle?.(4,0x251438,1);
    g.lineBetween(x-6,y,x,y+6);g.lineBetween(x,y+6,x+6,y);
    g.lineStyle?.(2,0xf2d2ff,1);
    g.lineBetween(x-6,y,x,y+6);g.lineBetween(x,y+6,x+6,y);
  }
  hhTick(dt,o,S){ const p=this.player,H=S.h,g=S.fx; if(!p||!H)return; o.progress=Math.min(o.target,S.t||0);   /* v8.3.284 เจ้าของ: 60 วิจริง · sigTick นับ S.t ให้แล้ว (เดิมนับซ้ำ จบใน 30 วิ) */
    S.ang+=dt*.35; const tx=p.x+Math.cos(S.ang)*HH_ORBIT,ty=p.y+Math.sin(S.ang)*HH_ORBIT*.7,d=Math.hypot(tx-H.x,ty-H.y),mv=d>900?d-600:Math.min(d,(d>600?600:150)*dt); if(d>0){ H.x+=(tx-H.x)/d*mv; H.y+=(ty-H.y)/d*mv; } H.t?.setPosition?.(H.x,H.y+(this.artIsSpr(H.t)?0:-10));   // ลอยวนรอบผู้เล่นในจอเสมอ
    const near=[]; this.finaleHorde?.(o,S,o.target-S.t,S.powKills>=HH_EMPOWER_GOAL-3); this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&!e.isBoss&&!e._horde&&!e._hhPow&&!e._hhMin&&this.dist(e.x,e.y,H.x,H.y)<HH_BEAM_R)near.push(e); });
    S.beamCd-=dt; if(S.beamCd<=0&&!S.beam&&near.length){ S.beamCd=S.full?HH_BEAM_CD[1]:HH_BEAM_CD[0]; const e=(S.chargeFoes&&!S.chargeHint&&near.find(q=>this.hhChargeEligible(S,q)))||near[Math.floor(Math.random()*near.length)]; S.beam={e,t:.55}; this.tweens?.add?.({targets:H.t,scale:{from:(H.t?.scaleX||1)*1.12,to:H.t?.scaleX||1},duration:260}); this.a12?.('a16_herald_beam',.35,1.2)||this.a12?.('lg_breach_open',.18,1.5); }
    g?.clear?.(); if(!S.beamSpr&&this.realTex?.('hh85_beam')){ S.beamSpr=this.artSpr('hh85_beam',H.x,H.y,512,0,{depth:90024}); S.beamSpr?.setBlendMode?.(Phaser.BlendModes.ADD); S.beamSpr?.setVisible?.(false); }   /* v8.2.23 ใบ 85 ลำแสง (ไม่มีภาพ = เส้นวาดแบบเดิม) */
    if(S.beamSpr&&!(S.beam&&S.beam.e&&S.beam.e.active))S.beamSpr.setVisible?.(false);
    if(S.beam){ const B=S.beam,e=B.e; B.t-=dt; if(!e||!e.active){ S.beam=null; } else { const w=Math.min(1,Math.max(0,1-B.t/.55)); if(S.beamSpr){ const dx=e.x-H.x,dy=e.y-H.y; S.beamSpr.setVisible?.(true); S.beamSpr.setPosition?.((H.x+e.x)/2,(H.y+e.y)/2); S.beamSpr.setRotation?.(Math.atan2(dy,dx)); S.beamSpr.setDisplaySize?.(Math.max(40,Math.hypot(dx,dy)),8+13*w); } else { g?.lineStyle?.(5+5*w,0x7ad7ff,.35+.3*w); g?.lineBetween?.(H.x,H.y,e.x,e.y); g?.lineStyle?.(4,0xb36bff,.9); g?.lineBetween?.(H.x,H.y,e.x,e.y); } this.hhBeamGuide?.(g,H,e,w,S.t);
      if(B.t<=0){ this.hhEmpower(S,e); S.beamSpr?.setVisible?.(false); S.beam=null; } } }   // ลำแสงสีฟ้า-ม่วงเส้นเดียว
    let pw=0; const AU=this.realTex?.('hh85_empower_aura'); S.auras=(S.auras||[]).filter(a=>{ if(a.e?.active&&a.e._hhPow&&a.e._hhAu===a.s)return true; if(a.s?.active)a.s.destroy(); if(a.e?._hhAu===a.s)a.e._hhAu=null; return false; });
    this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&e._hhPow){ pw++; if(AU&&!e._hhAu&&S.auras.length<12){ const sp=this.artSpr('hh85_empower_aura',e.x,e.y,84*(e.scaleX||1),0,{depth:e.y-1}); if(sp){ sp.setBlendMode?.(Phaser.BlendModes.ADD); e._hhAu=sp; S.auras.push({e,s:sp}); } } if(e._hhAu){ e._hhAu.setPosition?.(e.x,e.y); e._hhAu.setDepth?.(e.y-1); e._hhAu.setAlpha?.(.63); } else { g?.lineStyle?.(2,0xb36bff,.55); g?.strokeCircle?.(e.x,e.y,29*(e.scaleX||1)); } this.hhEmpoweredMark?.(g,e); this.hhOverheadMark(g,e); } });   /* v8.2.23 ใบ 85 ออร่าม่วง (สูงสุด 12) */
    this.hhMutTick?.(dt,S,g);this.hhChargeGuide?.(g,S);this.hhUpdateTag?.(S,o.target-o.progress);
    for(const G of S.gates){ G.cd-=dt;
      const charge=Math.max(0,1-G.cd/.38);
      G.ring?.setStrokeStyle?.(2+1.5*charge,HH_GATE_LOOK[G.kind].c,.52+.43*charge);
      if(!this.artIsSpr(G.t))G.t.setRotation?.((S.t*2)%TAU); if(G.cd<=0){ G.cd=S.full?2.6:3.4; this.a12?.('lg_breach_open',.22,2); this.hhPack(S,G,1); } }   // ประตูเปิดค้างจนจบภารกิจ
    S.minions=S.minions.filter(m=>m&&m.active&&m._hhMin); S.mCd-=dt; if(S.mCd<=0&&S.minions.length<HH_MIN_MAX&&S.gates.length){ S.mCd=S.full?5:7; const G=S.gates[Math.floor(Math.random()*S.gates.length)],k=HH_MINIONS[Math.floor(Math.random()*HH_MINIONS.length)],L=HH_MIN_LOOK[k]; this._emergeKind='portal'; let m; try{ m=this.sigSpawnAt(G.x+(Math.random()-.5)*50,G.y+(Math.random()-.5)*50,false,L.type); }finally{ this._emergeKind=null; } if(m){ m._hhMin=k; m._hhT=0; m.setTint?.(L.c); m.tintColor=L.c; if(k==='possess')m.setAlpha?.(.75); this.artFollow?.(m,HH87_ART[k],64); S.minions.push(m); this.floatText?.(m.x,m.y-50,L.em+' '+L.name,L.c); } }
    S.icons=(S.icons||[]).filter(q=>{ if(q.m?.active&&q.m._hhMin&&q.m._hhIc===q.s){ q.s.setPosition?.(q.m.x,q.m.y-46); q.s.setDepth?.(q.m.y+20); return true; } if(q.s?.active)q.s.destroy(); if(q.m?._hhIc===q.s)q.m._hhIc=null; return false; });
    for(const m of S.minions){ const L=HH_MIN_LOOK[m._hhMin]; m._hhT+=dt; if(!m._hhIc&&this.realTex?.('hh85_minion_icons')){ const sp=this.artSpr('hh85_minion_icons',m.x,m.y-46,26,Math.max(0,HH_MINIONS.indexOf(m._hhMin))); if(sp){ m._hhIc=sp; S.icons.push({m,s:sp}); } } if(!m._hhIc){ g?.fillStyle?.(L.c,.95); g?.fillCircle?.(m.x,m.y-40,7); }   /* v8.2.23 ใบ 85 ไอคอนลูกน้อง */
      if(m._hhMin==='heal'&&m._hhT>=1){ m._hhT=0; let n=0; this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&e!==m&&!e.isBoss&&e.maxhp&&this.dist(e.x,e.y,m.x,m.y)<HH_HEAL_R&&e.hp<e.maxhp){ e.hp=Math.min(e.maxhp,e.hp+e.maxhp*HH_HEAL); n++; } }); if(n){ if(!this.artFx?.('hh87_heal_pulse',m.x,m.y,HH_HEAL_R*2)){ g?.lineStyle?.(3,0x6dffb4,.8); g?.strokeCircle?.(m.x,m.y,HH_HEAL_R); } this.a12?.('a16_heal_pulse',.28,1.2); } }
      else if(m._hhMin==='buff'&&m._hhT>=HH_BUFF_CD){ m._hhT=0; let best=null,bd=1e9; this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&e!==m&&!e._hhPow&&!e._hhMin&&!e.isBoss){ const dd=this.dist(e.x,e.y,m.x,m.y); if(dd<HH_HEAL_R&&dd<bd){ bd=dd; best=e; } } }); if(best&&this.hhEmpower(S,best))this.floatText?.(best.x,best.y-50,'🎺 Pumped up!',0xffd166); }
      else if(m._hhMin==='possess'){ if(!m._hhTo||!m._hhTo.active||m._hhTo._hhPow){ let best=null,bd=1e9; this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&e!==m&&!e._hhPow&&!e._hhMin&&!e.isBoss){ const dd=this.dist(e.x,e.y,m.x,m.y); if(dd<bd){ bd=dd; best=e; } } }); m._hhTo=best; }
        if(m._hhTo){ m._goTo={x:m._hhTo.x,y:m._hhTo.y}; if(this.dist(m.x,m.y,m._hhTo.x,m._hhTo.y)<40){ const t=m._hhTo; m._hhMin=null; m._goTo=null; m._hhTo=null; if(m._aura){ m._aura.destroy(); m._aura=null; } this.stopEnemyPresentation?.(m); m.setActive?.(false); m.setVisible?.(false); if(m.body)m.body.enable=false; this.vfxSpawnPoof?.(m.x,m.y); if(this.hhEmpower(S,t))this.floatText?.(t.x,t.y-50,'👻 Possessed!',0xe8e8ff); } } } }
    if(this.waveObjTxt?.active&&!this._waveTimed)this.waveObjTxt.setText('📯 Herald · '+Math.ceil(Math.max(0,o.target-S.t))+'s');
    if(S.powKills>=HH_EMPOWER_GOAL){ this.screenFlash?.(0xd9a6ff,.25,260); this.floatText?.(p.x,p.y-74,'📯 Herald overwhelmed! Gates slammed shut!',0xffd166); this.hhFinish(o,S); return; }
    if(S.t>=o.target)this.hhFinish(o,S); }   /* v8.2.23 จบเมื่อครบเวลาของตัวเองเสมอ (เวฟจับเวลาตั้ง target = เวลาเวฟ−1 อยู่แล้ว) · เดิมรอเวลาเวฟที่บางทางเข้าไม่มี → ค้าง */
  hhFinish(o,S){ if(o.done||S.fin)return; S.fin=true; o._finPts=S.gates.map(G=>({x:G.x,y:G.y})); if(S.h)o._finAt={x:S.h.x,y:S.h.y}; this.hhPresentationClear?.(S); for(const q of S.mi||[]){ if(q.t?.active)q.t.destroy(); if(q.e?._hhMi===q.t){ q.e._hhMi=null; q.e._hhMut=null; q.e._hhShell=0; } } S.mi=[]; this.a12?.('lg_gates_shut',.5,.5); S.fx?.clear?.(); for(const m of S.minions||[])if(m){ m._hhMin=null; m._goTo=null; m._hhTo=null; }
    for(const G of S.gates){ [G.t,G.ring,G.sh,G.gl,G.lb].forEach(q=>q?.setVisible?.(false)); this.vfxHitRing?.(G.x,G.y,0xd9a6ff,true); this.artFx?.('vfx78_gates_shut',G.x,G.y,160); } S.gates=[]; S.h?.t?.setVisible?.(false); const H=S.h||this.player;
    const si=this.stageIndex||0,su=Math.round((10+si*1.8)*(S.full?1.4:1)+(S.powKills+(S.mutKills||0))*(2+si*.4)),L0=this._lootAt; this.sugarStage+=su; this.sugarRun+=su; this.floatText?.(H.x,H.y-70,'📯 The Herald retreats · 💜 '+S.powKills+' empowered beaten',0xe3c4ff); this._lootAt={x:this.player?.x??H.x,y:this.player?.y??H.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; }   // ล้มตัวที่ถูกบัฟได้มาก = รางวัลมาก
    if(S.powKills>=HH_GEAR_AT){ this._lootMinRare=true; try{ const g=this.spawnLoot?.((this.player?.x||0)+50,(this.player?.y||0)-30,(si>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1900); }finally{ this._lootMinRare=false; } }
    o.progress=o.target; if(!o.done)this.completeWaveObjective(); }
  hhPack(S,G,mul){ const f=S.full,list=G.kind==='brute'?(f?['tank','tank','basic']:['tank','basic']):G.kind==='archer'?(f?['shooter','shooter','shooter','shooter']:['shooter','shooter','shooter']):(f?['fast','fast','fast','fast','fast']:['fast','fast','fast','fast']);   // v8.2.17 ประตูแต่ละแบบปล่อยมอนต่างกัน
    this._emergeKind='portal'; try{ for(let r=0;r<(mul||1);r++)for(const ty of list){ const m=this.sigSpawnAt(G.x+(Math.random()-.5)*70,G.y+(Math.random()-.5)*70,false,ty); if(m&&!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))m._xpMul=.25; } }finally{ this._emergeKind=null; } this.vfxHitRing?.(G.x,G.y,HH_GATE_LOOK[G.kind]?.c||0xb36bff,false); }
  /* ===== v8.1.83 Grandma’s Pot (League → Ritual แนว ก. · หม้อของคุณยาย + การ์ดสูตร · C1-3 ห้องเครื่องพริก)
     มอนดรอปวัตถุดิบ (🍓🍋🍫 · ⭐ ทองจาก Elite ในแบบเต็ม) · เดินเก็บ = ถือไว้ · เดินเข้าวงหม้อ = ใส่ที่สูตรต้องการ · วัตถุดิบเสียตามเวลา · ครบสูตร = จานรางวัล (สูตรมี ⭐ = ดีกว่า) ===== */
  /* v8.1.106 เจ้าของ: Grandma's Pot เดิม (เก็บผลไม้ส่งหม้อ) จืด → ทำแบบ Ritual ของ PoE ต่างแค่การดรอปรางวัล
     เดินเข้าวงหม้อ = เริ่มพิธี · นอกวงมืด (สปอตไลต์) · มอนหิวไหลเข้ามาเป็นคอร์ส (เบา 2 · เต็ม 3 + Elite คอร์สสุดท้าย) · ภัยพริกตกเป็นจุดเตือน
     ฆ่าในวง = รส 🍲 เข้าหม้อ (นอกวงไม่นับ) · ครบทุกคอร์ส = หม้อระเบิดของ ยิ่งรสเต็มยิ่งได้มาก (≥80% = กล่องอุปกรณ์) */
  /* v8.3.187 เจ้าของ 23 ธ.ค. "ไม่ต้องมีการขังผู้เล่น": หม้อลอยตามผู้เล่น · ไม่มีวง · ฆ่ามอนตัวไหนก็ได้ = +1 🍲 (Elite +4) · เต็มแล้ว popup: Serve / Salty / Spicy · จบที่โต๊ะคุณยายเสมอ */
  gpSetup(o,S){ const full=this.fpFull(),half=!!this._sigForceFull,p=this.player; { const d=(typeof Save!=='undefined'&&Save.data)||{}; if(!d.potStory){ d.potStory=1; (typeof Save!=='undefined'&&Save.save?.()); this.rubySay?.('That’s Grandma’s pot! She’s still frozen in the Sugar Prison, but her pot remembers her recipes. Feed it flavor!',5200,{face:'happy'}); } }
    const z=half||!full?'c1':'full';
    Object.assign(S,{x:p.x-60,y:p.y-24,full,half,lv:GP_LV[z],cook:GP_COOK[z],max:GP_ROUNDS[z],phase:'cook',round:0,foes:[],flavor:0,gain:0,need:0,mult:1,style:'plain',spice:0,spices:[],rt:0,fly:0}); o.target=1; o.progress=0;
    o.desc='The pot follows you · defeat all you can before it’s done · then serve, or cook on for more Flavor';
    S.pot=this.sigArt('gp_pot',0,S.x,S.y+34,84,'🍲',40,S.y); S.bar=this.add.graphics?this.sigAdd(this.add.graphics().setDepth(90019)):null;
    S.card=this.sigAdd(this.add.text(S.x,S.y-66,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#fff4dc',stroke:'#1a0f1e',strokeThickness:4,align:'center'}).setOrigin(.5).setDepth(90020)); this.gpRound(o,S,'plain'); }
  gpCard(S){ if(!S.card?.scene)return; /* v8.3.114 ป้ายถูกทำลายแล้ว (sigClear) → setText พัง 'cut' */ S.card.setText(S.phase==='cook'?this.gpHud(S):S.phase==='table'?'🍽️ '+(S.tribute|0)+' 🍲 to spend':'🍲 '+S.flavor); }
  gpSec(S){ return GP_SEC[S.round>1?1:0]; }
  /* รอบแรก: เลเวลหม้อ 0–7 ตามจำนวนที่ฆ่า · ต่ำกว่าเลเวล 1 = ได้ตามสัดส่วน */
  gpLevel(S){ return S.lv.need.filter(n=>S.gain>=n).length; }
  gpFull(S){ return S.gain>=(S.round>1?S.need:S.lv.need[S.lv.need.length-1]); }
  gpHeat(S){ const L=this.gpLevel(S); return L?S.lv.get[L-1]:Math.floor(S.lv.get[0]*S.gain/S.lv.need[0]); }
  gpHud(S){ const sec=' · '+Math.ceil(Math.max(0,this.gpSec(S)-S.rt))+'s'; if(S.round>1)return '🍲 '+(S.gain>=S.need?'Full!':S.gain+'/'+S.need)+sec; const L=this.gpLevel(S); return '🍲 '+(L>=S.lv.need.length?'Lv.MAX':'Lv.'+L+' '+S.gain+'/'+S.lv.need[L])+sec; }
  gpRound(o,S,style){ if(S.round===0)this.missionMusic?.('bgm_m_ritual'); const St=GP_STYLE[style]||GP_STYLE.plain; S.round++; S.phase='cook'; S.rt=0; S.gain=0; S.need=S.round>1?S.cook.need:S.lv.need[1]; S.style=style; S.mult=St.mult; S.spice=1.5; S.toSpawn=S.need; S.spawnT=0; S.lvSeen=0;
    if(style==='salty')this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&!e.isBoss&&!e.isMini&&!e.isDummy)this.gpSalt(e); });
    this.gpSpawn(S,Math.min(9,Math.ceil(S.need/2)),S.full&&!S.half&&S.round===S.max);
    this.vfxHitRing?.(S.x,S.y,0xffd166,true); this.floatText?.(S.x,S.y-100,S.round>1?'🍲 Cook on · '+S.need+' more!':'🍲 Feed the pot · '+this.gpSec(S)+'s!',0xffe08a); if(typeof Sfx!=='undefined')(this.a12?.('lg_pot_ritual',.5,.5)||Sfx.bossWarn?.()); this.gpCard(S); }
  gpSalt(e){ e.hp=Math.round(e.hp*GP_STYLE.salty.hp); e.maxhp=Math.round((e.maxhp||e.hp)*GP_STYLE.salty.hp); }
  /* โมจิหิววิ่งมาหาหม้อ: ครึ่งแรกทันที ที่เหลือทยอยมา → มีมอนพอเติมหม้อเสมอ แม้เวฟเงียบ */
  gpSpawn(S,n,elite){ const p=this.player,a0=Math.random()*TAU; for(let i=0;i<n&&S.toSpawn>0;i++){ S.toSpawn--; const a=a0+i/n*TAU+Math.random()*.3,r=300+Math.random()*60,e=this.sigSpawnAt(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,!!elite&&i===0); if(e){ e._gpFoe=true; e.setTint?.(0xffc078); e.tintColor=0xffc078; if(S.style==='salty')this.gpSalt(e); S.foes.push(e); } } }
  gpOnKill(e,o,S){ if(!e||!S||S.phase!=='cook'||e.isBoss||e.isDummy)return; e._gpFoe=false; const v=e.isElite?4:1; S.gain+=v; this.a12?.('lg_pot_flavor',.26,.12); if(v>1)this.floatText?.(e.x,e.y-40,'+'+v+' 🍲',0xffd166);
    if(this.realTex&&S.fly<6&&this.add?.text&&this.camWorld){ S.fly++; const q=this.camWorld(this.add.text(e.x,e.y-14,GP_FOOD[S.gain%GP_FOOD.length],{fontSize:'18px'}).setOrigin(.5).setDepth(90021)),x0=e.x,y0=e.y-14,h={k:0}; this.tweens.add({targets:h,k:1,duration:340,ease:'Quad.easeIn',onUpdate:()=>{ if(q.active)q.setPosition(x0+(S.x-x0)*h.k,y0+(S.y-10-y0)*h.k-Math.sin(h.k*Math.PI)*46); },onComplete:()=>{ S.fly--; q.destroy(); }}); }
    this.gpCard(S); }
  gpTick(dt,o,S){ const p=this.player; if(!p||o.done||S.popup)return;
    if(S.phase==='table'){ if(S.plates?.length)this.gpFinish(o,S); return; }   /* v8.3.120 โต๊ะ popup ปิดแล้วแต่ภารกิจยังไม่จบ → จบทันที */
    const k=Math.min(1,dt*4),side=(p.body?.velocity?.x||0)<-8?1:(p.body?.velocity?.x||0)>8?-1:(S.side||-1); S.side=side; S.x+=(p.x+side*60-S.x)*k; S.y+=(p.y-24-S.y)*k; const bob=Math.sin((S.t||0)*4)*4; S.pot?.setPosition?.(S.x,S.y+34+bob); S.pot?.setDepth?.(S.y+36); S.card?.setPosition?.(S.x,S.y-66+bob);
    { const g=S.bar; g?.clear?.(); if(g&&S.phase==='cook'){ const L=S.round>1?0:Math.min(this.gpLevel(S),S.lv.need.length-1),f=Math.min(1,S.gain/(S.round>1?S.need:S.lv.need[L])); g.fillStyle(0x1a0f1e,.85).fillRoundedRect(S.x-33,S.y-54+bob,66,9,4); if(f>0)g.fillStyle(S.style==='spicy'?0xff7a4d:0xffd166,1).fillRoundedRect(S.x-31,S.y-52+bob,Math.max(5,62*f),5,2); } }
    for(const q of S.spices){ q.t-=dt; if(q.t<=0&&!q.done){ q.done=true; q.w.setVisible?.(false); this.vfxHitRing?.(q.x,q.y,0xff7a4d,false); if(S.phase==='cook'&&this.dist(p.x,p.y,q.x,q.y)<70)this.hurtPlayer?.(Math.round(6+(this.stageIndex||0)*2.5),.4); } }
    S.spices=S.spices.filter(q=>!q.done);
    if(S.phase==='serve'){ S.tt-=dt; if(S.tt<=0)this.gpTable(o,S); return; }
    S.rt+=dt; this.finaleHorde?.(o,S,this.gpSec?.(S)-S.rt);
    if(S.style==='spicy'){ S.spice-=dt; if(S.spice<=0){ S.spice=S.full&&!S.half?2.2:3.2; const x=p.x+(Math.random()-.5)*120,y=p.y+(Math.random()-.5)*120,w=this.sigAdd(this.add.circle(x,y,70,0xff5a3c,.18).setStrokeStyle(3,0xff8a5c,.9).setDepth(y-2)); S.spices.push({x,y,t:1.1,w}); } }   // พริกตก: จุดเตือน 1.1 วิ
    if(S.toSpawn>0&&(S.spawnT+=dt)>=1){ S.spawnT=0; this.gpSpawn(S,Math.ceil(S.toSpawn/Math.max(1,this.gpSec(S)-S.rt-3))); }   // ทยอยให้ครบก่อนหมดรอบ 3 วิ
    { const L=S.round>1?(S.gain>=S.need?1:0):this.gpLevel(S); if(L>(S.lvSeen||0)){ S.lvSeen=L; this.vfxHitRing?.(S.x,S.y,0xffd166,true); this.floatText?.(S.x,S.y-100,S.round>1?'🍲 Full!':'🍲 Pot Lv.'+L+' · '+S.lv.get[L-1]+' Flavor',0xffe08a); } }
    if(S.rt>=this.gpSec(S)||this.gpFull(S)){ if(this.state==='play')this.gpRoundEnd(o,S); return; }   // เลเวลอัปพอดีเฟรมเดียวกัน → รอให้กลับมาเล่นก่อน ไม่งั้น popup เปิดไม่ได้
    this.gpCard(S); }
  /* v8.3.287 จบเมื่อหม้อเต็มหรือครบเวลา · รอบแรก = Flavor ตามเลเวลหม้อ → popup เสมอ · รอบต้มต่อ: ฆ่าครบ = +get × ตัวคูณ · ไม่ครบ = หม้อไหม้ เสีย 30% · cut = เวลาภารกิจหมด → เสิร์ฟเลย */
  gpRoundEnd(o,S,cut){ for(const e of S.foes)if(e)e._gpFoe=false; S.foes=[]; const first=S.round===1,ok=first||S.gain>=S.need;
    S.flavor=first?this.gpHeat(S):ok?S.flavor+Math.round(S.cook.get*S.mult):cut?S.flavor:Math.round(S.flavor*(1-GP_BURN)); S.gain=0;
    if(ok&&!cut&&S.round<S.max&&this.gpCourse(o,S))return; this.gpOut(o,S,ok||cut?'🍲 Order up!':'🔥 The pot burned! -'+Math.round(GP_BURN*100)+'% Flavor'); }
  /* popup ระหว่างรอบ · v8.3.266 เจ้าของ (แบบ B): 2 ปุ่ม หยุด / ต้มต่อ · ความยากของรอบต้มต่อสุ่มก่อนเปิดหน้า แล้วบอกผลจริงบนปุ่ม (Win / Fail) · เกมหยุด */
  gpCourse(o,S){ const need=S.cook.need,tw=Math.random()<.5?'salty':'spicy',win=S.flavor+Math.round(S.cook.get*GP_STYLE[tw].mult),fail=Math.round(S.flavor*(1-GP_BURN)),inStack=!!this._stackSwap&&this._stack?.o===o,go=i=>{ const run=()=>i===0?this.gpOut(o,S,'🍲 Order up!'):this.gpRound(o,S,tw); if(o.done||this._stack?.o!==o&&this.waveObjective!==o)return; if(inStack)this.stackRun(run); else run(); };
    const goal='Defeat '+need+' in '+GP_SEC[1]+'s',twist=tw==='salty'?'Monsters have +30% HP':'Dodge falling chilies',ok=this.msnChoice({title:'🍲 The pot is ready!',titleArt:'The pot is ready!',banner:'pop126_pot_ready',rnd:true,lines:[{t:'You have '+S.flavor+' Flavor',c:'#ffe08a',sz:16},{t:'Flavor buys prizes at Grandma’s table',c:'#ffd0b8',sz:12}],
      cards:[{ch:84,pot:'stop',chips:[['Keep '+S.flavor,'good']],em:'🍽️',art:['pop126_serve'],name:'Stop here',txt:'Keep '+S.flavor+' 🍲',col:0x8fd88a},{ch:126,pot:'cook',twist:tw,sub:[goal,twist],chips:[['Win '+win,'good'],['Fail '+fail,'bad']],em:tw==='salty'?'🧂':'🌶️',art:['pop126_'+tw],name:'Cook on!',txt:goal+' · Win '+win+' · Fail '+fail,col:0xff8a5c}],onPick:go});
    if(ok){ S.phase='choose'; S.objs?.push?.({active:true,destroy:()=>this._msnChoice?.cancel?.()}); } return ok; }
  gpOut(o,S,txt){ const si=this.stageIndex||0,su=Math.round((8+si*2)*1.7*(S.full&&!S.half?1.4:1)),L0=this._lootAt; S.phase='serve'; S.tt=this.mayhemFinale?.(o,{x:S.x,y:S.y})?1.6:.9; S.bar?.clear?.(); this.sugarStage+=su; this.sugarRun+=su;   /* 🍬 ส่วนที่เคยได้จาก Golem (~20 ใน C1) */
    this.floatText?.(S.x,S.y-100,txt+' · +'+su+' 🍬',0xffe08a); this._lootAt={x:S.x,y:S.y}; try{ this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},su); }finally{ this._lootAt=L0; } this.gpCard(S); }
  /* v8.1.115 เจ้าของ: Pot แบบ Ritual ของ PoE ตัวจริง (ไม่ใช่ Ultimatum ซ้ำกับ Trial) → จบคอร์สแล้วเป็น "โต๊ะอาหารของคุณยาย"
     จาน 4 ใบรอบหม้อ ราคาเป็นรส 🍲 ที่สะสมจากการฆ่าในวง · เดินไปยืนบนจาน = ซื้อ · ✔ Done = จบ · รสที่เหลือเก็บไว้ครึ่งหนึ่ง (สูงสุด 30) และจานแพงที่ซื้อไม่ไหว "ฝากคุณยาย" ไว้โผล่ครั้งหน้า (Defer)
     เนื้อเรื่อง: คุณยายแช่แข็งอยู่ในคุกน้ำตาล (C1-4) แต่หม้อยังจำสูตรของเธอได้ → ปลดหลังเจอคุณยาย (ผ่าน C1-4) */
  gpMenu(S,reroll,n0){ const si=this.stageIndex||0,d=(typeof Save!=='undefined'&&Save.data)||{},full=!!S.full,M={
      sugar_s:{em:'🍬',name:'Sugar Bowl',cost:4,sugar:Math.round(8+si*1.5)},sugar_l:{em:'🍰',name:'Sugar Feast',cost:15,sugar:Math.round(25+si*4)},
      jam:{em:'🟢',name:'Twist Cream ×2',cost:14,cur:'transmute',n:2},ink:{em:'💎',name:'Crystal Glaze',cost:18,cur:'glaze',n:1},
      box_r:{em:'🎁',name:'Gear Box',cost:20,box:'rare'},box_e:{em:'💜',name:'Epic Box',cost:33,box:'epic'},stone:{em:'🪨',name:'Hunger Stone',cost:45,stone:1},tea:{em:'🍵',name:'Grandma’s Tea',cost:6,fx:'tea',ch:2},onigiri:{em:'🍙',name:'Lucky Onigiri',cost:18,fx:'loot',ch:2},stew:{em:'🍜',name:'Hearty Stew',cost:21,fx:'stew',ch:2},spool:{em:'🧶',name:'Thread Spool',cost:23,fx:'thread',ch:2},curry:{em:'🌶️',name:'Spicy Curry',cost:24,fx:'curry',ch:3},cake:{em:'🎂',name:'Grandma’s Cake',cost:30,fx:'cake',ch:3},
      broth:{em:'🥣',name:'Warm Broth',cost:5,fx:'broth',ch:1,to:1},part:{em:'🧺',name:'Kitchen Part',cost:12,fx:'part',ch:1},crumbs:{em:'✨',name:'Charm Crumbs',cost:15,fx:'crumbs',ch:1},shield:{em:'🍘',name:'Rice Shield',cost:18,fx:'shield',ch:1},honey:{em:'🍯',name:'Honey Spoon',cost:21,fx:'honey',ch:1},bun:{em:'🥟',name:'Level Bun',cost:27,fx:'cake',ch:1,to:2},   /* v8.3.268 เจ้าของ: โชว์ 8 อย่าง + ของใหม่ 6 แบบ · broth ถึงบท 1 (บท 2 มี Tea) · bun ถึงบท 2 (บท 3 มี Cake) */
      legend:{em:'🌟',name:'Legend Box',cost:typeof GP_LEGEND!=='undefined'?GP_LEGEND.cost:53,box:'legend',rare:true}};
    const pick=[],want=n0||(typeof GP_SLOTS!=='undefined'?GP_SLOTS:8),ch=Math.floor(si/5)+1,can=k=>ch>=M[k].ch&&ch<=(M[k].to||9)&&(k!=='part'||!!(d.stageMastery||{})[3]&&(d.g2parts||[]).length<(typeof G2_MAX_INV!=='undefined'?G2_MAX_INV:18))&&(k!=='crumbs'||typeof charmOpen==='function'&&charmOpen()); if(!reroll){ if(d.potDeferred&&M[d.potDeferred])pick.push(d.potDeferred); if(!pick.includes('sugar_s'))pick.push('sugar_s'); }
    const pool=[...(reroll?['sugar_s']:[]),'sugar_l','jam','ink','box_r',...(full?['box_e']:[]),...(Math.random()<.2?['stone']:[]),...['tea','onigiri','stew','spool','curry','cake','broth','part','crumbs','shield','honey','bun'].filter(can)].filter(k=>!pick.includes(k)),fixed=pick.length,lp=typeof GP_LEGEND!=='undefined'?GP_LEGEND.p:.04;
    while(pick.length<want&&pool.length)pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    for(let i=fixed;i<pick.length;i++)if(!pick.includes('legend')&&Math.random()<lp)pick[i]='legend';   /* v8.3.107 🌟 จานหายาก 8%/ช่อง */
    if(!reroll)d.potDeferred=null; const scale=S.half?.65:1; return pick.map(id=>{ const it=Object.assign({id},M[id]); if(scale<1)it.cost=Math.max(2,Math.round(it.cost*scale)); return it; }); }
  gpTable(o,S){ const d=(typeof Save!=='undefined'&&Save.data)||{}; S.phase='table'; S.tribute=S.flavor+(d.potFlavor|0); d.potFlavor=0; S.tt=25;
    this.screenFlash?.(0xffd166,.18,220); this.vfxHitRing?.(S.x,S.y,0xffd166,true); this.a12?.('lg_dish_served',.5,.5); this.artFx?.('vfx78_dish_served',S.x,S.y,220);
    const menu=this.gpMenu(S); S.plates=[];
    if(typeof GP_POPUP!=='undefined'&&GP_POPUP&&this.add?.container&&this.camUI){ const p=this.player||S; S.plates=menu.map(m=>Object.assign({x:p.x,y:p.y,pc:0,taken:false},m)); this.gpPopup(o,S); if(!d.potTableSeen){ d.potTableSeen=1; (typeof Save!=='undefined'&&Save.save?.()); } this.gpCard(S); return; }   /* v8.3.106 popup แทนการเดินไปยืนบนจาน */
    S.plates=menu.map(q=>Object.assign({x:S.x,y:S.y,pc:0,taken:false},q)); this.gpCard(S); }   /* v8.3.187 ไม่มีจานให้เดินเหยียบแล้ว · เปิด popup ไม่ได้ = จบภารกิจรอบถัดไป (Flavor เก็บครึ่งหนึ่ง) */
  /* v8.3.106 เจ้าของ: โต๊ะคุณยายแบบ popup เหมือนเตาโกเลม · หยุดเกม · แตะจาน = ซื้อด้วย 🍲 · Done = จบ (ของที่เหลือฝากคุณยายตามเดิม) */
  gpPopup(o,S){ if(S.popup)return; S.popup=true; const inStack=!!this._stackSwap&&this._stack?.o===o,W=this.W,H=this.H,prev=this.state,F='NunitoUI, sans-serif',L=this.camUI(this.add.container(0,0).setDepth(130)); L.setScrollFactor?.(1); const chh=Math.max(62,Math.min(74,Math.floor((H-36-206)/4))),GPH=206+chh*4,sp=this.gameSpeed||1; this.physics?.pause?.(); this.state='cinematic';
    L.add(this.add.rectangle(0,0,W,H,0x120a06,.78).setOrigin(0)); const pw=Math.min(W-24,380),hb=this.popHeadH?.('pop126_pot_table',pw-20,H-36-GPH)||0,ph=GPH+hb,px=(W-pw)/2,p0y=(H-ph)/2,py=p0y+(hb?hb+4:0),bg=this.add.graphics(),fp=this.popFrame?.(L,px-6,p0y-6,pw+12,ph+12); if(!fp)bg.fillStyle(0x2a1a12,.98).fillRoundedRect(px,p0y,pw,ph,16).lineStyle(3,0xffd166,1).strokeRoundedRect(px,p0y,pw,ph,16); L.add(bg); if(hb){ this.popHead(L,'pop126_pot_table',px+10,p0y+10,pw-20,hb); if(fp)this.popFrame(L,px-6,p0y-6,pw+12,ph+12,1); }
    const T=(x,y,s,sz,col)=>{ const t=this.add.text(x,y,s,{fontFamily:F,fontStyle:'bold',fontSize:sz+'px',color:col,align:'center',wordWrap:{width:pw-24}}).setOrigin(.5); L.add(t); return t; };
    T(W/2,py+26,hb?'Grandma’s Table':'🍽️ Grandma’s Table',19,'#ffe08a'); const left=T(W/2,py+54,'',13,'#ffd9a8'),fl=!!this.realTex?.('pop126_flavor'),fi=(x,y,s)=>fl?(q=>(L.add(q),q))(this.add.image(x,y,'pop126_flavor').setDisplaySize(s,s)):null,fic=t=>fl?t.replace(/🍲 ?/,'      '):t,leftIc=fi(0,py+54,20); T(W/2,py+76,'Half your leftover Flavor is saved (max 30)',12,'#e8d8c8');
    /* v8.3.267 เจ้าของ: ภาพจานโดนบีบ → ผ้าปู การ์ด จาน และปุ่มวาดด้วยโค้ดตามขนาดจริง · บอกว่าจานให้อะไร (gpGives) · กดแล้วยุบ + ประกาย + ตรา Taken */
    const cw=(pw-24)/2,gap=6,tex=(k,w,h,rare)=>this.potTex?.('tb_'+k+(rare||''),w,h,c=>this.tableDraw(c,k,w,h,rare)),TH=chh*4+gap*3+16,cloth=tex('cloth',pw-12,TH); if(cloth)L.add(this.add.image(W/2,py+90+TH/2,cloth).setDisplaySize(pw-12,TH));
    const mv=this.hubMotionAllowed?.()!==false,tw=q=>this.tweens?.add?.({...q,duration:q.duration*sp,delay:(q.delay||0)*sp}),cards=S.plates.map((P,i)=>{ const w=cw-6,x=px+12+cw*(i%2)+cw/2,y=py+98+chh/2+Math.floor(i/2)*(chh+gap),ix=-w/2+31,tx=ix+30+(w-66)/2,A=this.add.container(x,y),kind=q=>q.rare?'gold':q.id==='box_e'?'epic':'norm',bgk=q=>tex('card',w,chh,kind(q)),im=bgk(P)?this.add.image(0,0,bgk(P)).setDisplaySize(w,chh):null,pt=tex('plate',76,76),plate=pt?this.add.image(ix,0,pt).setDisplaySize(54,54):null,g=this.add.graphics(),t=(yy,sz,col)=>this.add.text(tx,yy,'',{fontFamily:F,fontStyle:'bold',fontSize:sz+'px',color:col,align:'center',lineSpacing:-3,wordWrap:{width:sz<12?w-68:400}}).setOrigin(.5),em=this.add.text(ix,-1,P.em,{fontSize:'27px'}).setOrigin(.5),ic=this.add.image?.(ix,-1,'__DEFAULT')?.setVisible?.(false),nm=t(-chh/2+14,12.5,'#5a2a1c'),ef=t(-3,10.5,'#a8485a'),pr=t(chh/2-16,12.5,'#ffffff'),pi=fl?this.add.image(tx,chh/2-16,'pop126_flavor').setDisplaySize(19,19):null,st=this.add.container(0,0),sg=this.add.graphics(),sx=this.add.text(0,0,'✔ TAKEN',{fontFamily:F,fontStyle:'bold',fontSize:'15px',color:'#ffffff'}).setOrigin(.5);
      sg.fillStyle(0x3f9a55,1).fillRoundedRect(-46,-15,92,30,9).lineStyle(2.5,0xffffff,.95).strokeRoundedRect(-43,-12,86,24,7); st.add([sg,sx]); st.setAngle(-11).setVisible(false); A.add([im,g,plate,em,ic,nm,ef,pr,pi,st].filter(Boolean)); L.add(A); if(mv){ A.setScale(.8).setAlpha(0); tw({targets:A,scaleX:1,scaleY:1,alpha:1,duration:260,delay:i*60,ease:'Back.out'}); } return {i,tx,get P(){ return S.plates[this.i]; },x,y,w,h:chh,A,im,bgk,plate,em,ic,g,nm,ef,pr,pi,st}; }),gpIc=c=>{ const k='ic_gp_'+c.P.id,r=!!(c.ic&&c.P.id&&this.realTex?.(k)); if(r)c.ic.setTexture(k).setDisplaySize(42,42); c.ic?.setVisible?.(r); c.em.setVisible?.(!r); };   /* v8.3.135 ใบ 108 ไอคอนจานในป๊อปอัป · ไม่มีภาพ = emoji */ cards.forEach(gpIc);
    const mk=(x,w,name,col,i)=>{ const y=p0y+ph-60,R=this.candyBtn?.(L,{name,col,sz:16},x-w/2,y,w,46,i); if(!R){ const g=this.add.graphics(); g.fillStyle(col,1).fillRoundedRect(x-w/2,y,w,46,12); L.add(g); } return {x,y:y+23,w,h:46,R,label:R?.label||T(x,y+23,name,16,'#ffffff')}; };
    const done=mk(W/2+76,144,'✔ Done',0x4fa35a,5),rr=mk(W/2-76,144,'🎲 Reroll',0x7a55b8,4),rrIc=fl&&rr.R?rr.R.put(this.add.image(0,0,'pop126_flavor').setDisplaySize(19,19)):null,rrCost=()=>{ const R=typeof GP_REROLL!=='undefined'?GP_REROLL:[3,3]; return R[0]+R[1]*(S.rr|0); };   /* v8.3.107 Reroll 3 แล้ว +3 */
    const redraw=()=>{ left.setText(fic('🍲 '+(S.tribute|0)+' flavor to spend')); leftIc?.setX?.(W/2-(left.width||0)/2+8); const rc=rrCost(),rok=rc<=S.tribute&&S.plates.some(P=>!P.taken); rr.label.setText(rrIc?'🎲 Reroll '+rc+'      ':'🎲 Reroll 🍲 '+rc); rrIc?.setX(rr.label.x+(rr.label.width*(rr.label.scaleX||1))/2-11); rr.R?.A.setAlpha(rok?1:.5);
      for(const c of cards){ const P=c.P,ok=!P.taken&&P.cost<=S.tribute,a=P.taken?.4:1,tw0=c.w-66,fit=q=>{ q.setScale(1); if(q.width>tw0)q.setScale(tw0/q.width); }; if(c.im)c.im.setTexture(c.bgk(P)); c.nm.setText(P.name); fit(c.nm); c.ef.setText(P.taken&&P.got?P.got:this.gpGives(P)); fit(c.ef); c.pr.setText(P.taken?'':String(P.cost)+(c.pi?'':' 🍲')); c.pi?.setVisible(!P.taken); const pw2=(c.pr.width||0)+(c.pi?42:26); c.pr.setX(c.tx-(c.pi?10:0)); c.pi?.setX(c.tx+pw2/2-19).setAlpha(ok?1:.6);
        c.g.clear(); if(!c.im)c.g.fillStyle(0xffecd2,1).fillRoundedRect(-c.w/2,-c.h/2,c.w,c.h,14); if(!P.taken)c.g.fillStyle(ok?0xa8401c:0x6a5a58,1).fillRoundedRect(c.tx-pw2/2,c.h/2-26,pw2,21,10).fillStyle(ok?0xe8702e:0x9a8a88,1).fillRoundedRect(c.tx-pw2/2,c.h/2-27,pw2,19,10); c.g.setAlpha(1); for(const q of [c.plate,c.em,c.ic,c.nm])q?.setAlpha(a); c.im?.setAlpha(P.taken?.78:1); c.st.setVisible(!!P.taken); } };
    const pop=(c,x,y)=>{ this.buzz?.('mini'); if(!mv)return; this.tweens?.killTweensOf?.([c.A,c.st]); c.A.setScale(1).setAlpha(1); tw({targets:c.A,scaleX:.93,scaleY:.93,duration:70,yoyo:true}); c.st.setScale(2.2).setAlpha(0); tw({targets:c.st,scaleX:1,scaleY:1,alpha:1,duration:190,delay:120,ease:'Back.out'}); const cols=c.P.rare?[0xffd24a,0xffffff,0xfff0a0]:[0xff8fb0,0xffd24a,0xffffff]; for(let k=0;k<(PERF.lvl?8:20);k++){ const a=Math.random()*TAU,v=50+Math.random()*70,q=this.add.circle(c.x,c.y,2.5+Math.random()*3,cols[k%3]); L.add(q); tw({targets:q,x:c.x+Math.cos(a)*v,y:c.y+Math.sin(a)*v,alpha:0,scale:.3,duration:420,ease:'Quad.out',onComplete:()=>q.destroy()}); } const f=this.add.text(c.x,c.y-20,this.gpGives(c.P),{fontFamily:F,fontStyle:'bold',fontSize:'15px',color:'#fff3b8',stroke:'#4a1a14',strokeThickness:5}).setOrigin(.5); L.add(f); tw({targets:f,y:c.y-64,alpha:{from:1,to:0},duration:900,ease:'Quad.out'}); },
      no=c=>{ if(!mv)return; this.tweens?.killTweensOf?.(c.A); c.A.setPosition(c.x,c.y).setScale(1).setAlpha(1); tw({targets:c.A,x:c.x+6,duration:45,yoyo:true,repeat:2}); };
    let cleaned=false; const cleanup=()=>{ if(cleaned)return; cleaned=true; this.input?.off?.('pointerdown',onTap); if(L?.active)L.destroy(); this._gpPopupDone=null; this.candyFree?.(); if(S.popup){ S.popup=false; this.physics?.resume?.(); if(this.state==='cinematic')this.state=prev==='cinematic'?'play':prev; } };   /* v8.3.121 ป๊อปอัปถูกเก็บกวาดจากที่อื่น → คืนสถานะเกมด้วย (กันค้าง cinematic) */ S.objs?.push?.({active:true,destroy:cleanup}); this.events?.once?.('shutdown',cleanup);
    const close=()=>{ cleanup(); if(this.state==='cinematic')this.state=prev==='cinematic'?'play':prev; S.popup=false; if(inStack&&this._stack?.o===o)this.stackRun(()=>this.gpFinish(o,S)); else this.gpFinish(o,S);   /* v8.3.120 บั๊ก: Ritual เป็นภารกิจรอง → ปิดโต๊ะนอก stackRun ทำให้ภารกิจรองไม่จบ เวลาเวฟค้าง */ if(this.pendingLvl>0&&this.state==='play')(this.queueLevelUp?this.queueLevelUp():this.openLevelUp?.()); }; this._gpPopupDone=close;   /* บอท QA กด Done ได้ */
    const inside=(b,x,y)=>Math.abs(x-b.x)<=b.w/2&&Math.abs(y-b.y)<=b.h/2,t0=this.time?.now||0;
    let busy=false; const onTap=p0=>{ if(!p0||busy||(this.time?.now||0)-t0<300)return; const k=(typeof RENDER_DPR!=='undefined'&&RENDER_DPR)||1,x=p0.x/k,y=p0.y/k;
      if(inside(done,x,y)){ Sfx.select?.(); if(done.R&&this.time?.delayedCall){ busy=true; this.time.delayedCall(done.R.press(x,y)*sp,()=>{ if(S.popup)close(); }); } else close(); return; }
      if(inside(rr,x,y)){ if(this.gpReroll(S)){ for(const c of cards){ c.em.setText(c.P.em); gpIc(c); if(mv&&!c.P.taken){ this.tweens?.killTweensOf?.(c.A); c.A.setPosition(c.x,c.y).setAlpha(1).setScale(0,1); tw({targets:c.A,scaleX:1,duration:220,delay:c.i*50,ease:'Back.out'}); } } Sfx.select?.(); rr.R?.press(x,y); redraw(); } else Sfx.error?.(); return; }
      for(const c of cards)if(inside(c,x,y)){ if(c.P.taken)return; if(S.tribute<c.P.cost){ Sfx.error?.(); no(c); return; } const pl=this.player; if(pl){ c.P.x=pl.x; c.P.y=pl.y; } this.gpBuy(S,c.P); redraw(); pop(c,x,y); if(!S.plates.some(P=>!P.taken&&P.cost<=S.tribute)&&(rrCost()>S.tribute||!S.plates.some(P=>!P.taken)))this.time?.delayedCall?.(900*sp,()=>{ if(S.popup&&!busy)close(); }); return; } };
    redraw(); this.input?.on?.('pointerdown',onTap); }
  /* v8.3.107 สุ่มจานที่ยังไม่ได้ซื้อใหม่ · ราคา 3 แล้ว +3 ทุกครั้ง (หักจาก 🍲) */
  /* v8.3.267 บอกผลของจานบนการ์ด (ตัวเลขชุดเดียวกับ gpBuy / gpDishFx) */
  gpGives(P){ const F=typeof GP_DISH_FX!=='undefined'?GP_DISH_FX:{teaSpd:1.2,teaT:20,lootMul:1.5,stewHp:.15,threads:2,curryDmg:.2},pc=v=>'+'+Math.round(v*100)+'%'; if(P.sugar)return '+'+P.sugar+' Sugar'; if(P.cur)return P.cur==='glaze'?'Rerolls one gear mod':'Upgrades gear'; if(P.box)return P.box==='legend'?'Legendary gear now':P.box==='epic'?'Epic gear now':'Rare gear now'; if(P.stone)return 'Opens Hunger’s Belly';
    return {tea:'Full heal · speed '+pc(F.teaSpd-1)+' '+F.teaT+'s',loot:'Loot drops '+pc(F.lootMul-1),stew:'Max HP '+pc(F.stewHp),thread:'+'+F.threads+' Thread',curry:'Damage '+pc(F.curryDmg),cake:'Level up now',broth:'Heal '+Math.round((F.brothHeal||.4)*100)+'% HP',part:'+1 monster part',crumbs:'+'+(F.crumbs||5)+' charm pieces',shield:'Blocks '+(F.shield||3)+' hits',honey:'Unique ready now'}[P.fx]||''; }
  gpReroll(S){ const R=typeof GP_REROLL!=='undefined'?GP_REROLL:[3,3],cost=R[0]+R[1]*(S.rr|0),idx=(S.plates||[]).map((P,i)=>P.taken?-1:i).filter(i=>i>=0); if(!idx.length||S.tribute<cost)return false;
    S.tribute-=cost; S.rr=(S.rr|0)+1; const fresh=this.gpMenu(S,true,idx.length); idx.forEach((i,k)=>{ const old=S.plates[i],m=fresh[k]; if(m)S.plates[i]=Object.assign({x:old.x,y:old.y,pc:0,taken:false},m); }); this.gpCard(S); return true; }
  gpBuy(S,P){ const si=this.stageIndex||0; if(P.taken)return; if(S.tribute<P.cost){ if(!P.warn){ P.warn=1; this.floatText?.(P.x,P.y-70,'Not enough flavor',0xffb0c8); } return; }
    S.tribute-=P.cost; P.taken=true; [P.pad,P.em,P.nm,P.pr].forEach(q=>q?.setVisible?.(false)); this.vfxHitRing?.(P.x,P.y,0xffd166,false); this.a12?.('lg_pot_flavor',.35,.1);
    if(P.sugar){ const L0=this._lootAt; this.sugarStage+=P.sugar; this.sugarRun+=P.sugar; this._lootAt={x:P.x,y:P.y}; try{ this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},P.sugar); }finally{ this._lootAt=L0; } }
    if(P.cur){ if(typeof Save!=='undefined')Save.addCurrency?.(P.cur,P.n); const r=this._runCurrency||(this._runCurrency={}); r[P.cur]=(r[P.cur]||0)+P.n; }
    if(P.box){ if(typeof GEAR_OPEN_NOW!=='undefined'&&GEAR_OPEN_NOW&&this.gearOpenNow){ const r=this.gearOpenNow(P.box,P.x,P.y); if(r)P.got=r.emoji+' '+r.name; } else (this._runBoxes||(this._runBoxes=[])).push(P.box); }
    if(P.fx)this.gpDishFx(P.fx,P);
    if(P.stone&&typeof Save!=='undefined'){ Save.data.hungerStones=(Save.data.hungerStones|0)+1; (typeof Save!=='undefined'&&Save.save?.()); }
    this.floatText?.(P.x,P.y-70,P.em+' '+P.name,0xffe08a); this.gpCard(S); }
  /* v8.3.108 จานคุณยายที่มีผลจนจบด่าน */
  gpDishFx(k,P){ const p=this.player,F=typeof GP_DISH_FX!=='undefined'?GP_DISH_FX:{teaSpd:1.2,teaT:20,lootMul:1.5,stewHp:.15,threads:2,curryDmg:.2}; if(!p)return;
    if(k==='tea'){ const a=Math.max(0,(p.maxhp||0)-(p.hp||0)); p.hp=p.maxhp; if(a>0)this.popHeal?.(p.x,p.y,Math.round(a)); this._gpTeaT=F.teaT; }
    else if(k==='loot')this._gpLootMul=F.lootMul;
    else if(k==='stew'){ const b=p.maxhp||0; p.maxhp=b*(1+F.stewHp); p.hp=Math.min(p.maxhp,(p.hp||0)+(p.maxhp-b)); }
    else if(k==='thread'){ if(typeof Save!=='undefined')Save.addThreads?.(F.threads); }
    else if(k==='curry')p.dmgMul=(p.dmgMul||1)+F.curryDmg;
    else if(k==='broth'){ const a=Math.round((p.maxhp||0)*(F.brothHeal||.4)); p.hp=Math.min(p.maxhp,(p.hp||0)+a); this.popHeal?.(p.x,p.y,a); }
    else if(k==='shield')this._shield=(this._shield||0)+(F.shield||3);
    else if(k==='honey')this.uniqueCd=0;
    else if(k==='part'){ const p=this.kmPart(2),inv=this.g2Inv(); if(inv.length<G2_MAX_INV)inv.push(p); if(P)P.got='+1 '+this.kmName(p); Save.save?.(); }
    else if(k==='crumbs'){ const c=charmData(),C=CHARMS[Math.floor(Math.random()*CHARMS.length)],n=F.crumbs||5; c.frag[C.k]+=n; charmData(); if(P)P.got='+'+n+' '+C.frag; Save.save?.(); }
    else if(k==='cake'){ const need=Math.max(0,(this.xpNext||0)-(this.xp||0)); this.gainXp?.(need/(p.xpMul||1)+.01); } }
  gpFinish(o,S){ if(o.done)return; const d=(typeof Save!=='undefined'&&Save.data)||{},left=S.tribute|0,want=(S.plates||[]).filter(P=>!P.taken&&!P.done&&P.cost>left).sort((a,b)=>b.cost-a.cost)[0];
    d.potFlavor=Math.min(30,Math.floor(left/2)); if(want)d.potDeferred=want.id; (typeof Save!=='undefined'&&Save.save?.());
    for(const P of S.plates||[])[P.pad,P.em,P.nm,P.pr].forEach(q=>q?.setVisible?.(false));
    if(d.potFlavor||want)this.floatText?.(S.x,S.y-120,'👵 Grandma saves'+(d.potFlavor?' '+d.potFlavor+' 🍲':'')+(want?(d.potFlavor?' and ':' ')+want.em+' '+want.name:'')+' for next time',0xffe08a);
    this.completeWaveObjective(); }
  /* ===== v8.1.85 Grandma’s Golem (League → Metamorph · ตำราคุณยายมีสูตรอบโกเลมขนมจากชิ้นรส · C1-5 เตาอบมงกุฎ)
     Elite "ผู้ถือรส" ถือชิ้นส่วนคนละชิ้น (หัว แขน ขา หาง ใจ) · ฆ่า = ชิ้นตก เดินเก็บ · ยืนที่เตา 2s (มีอย่างน้อย min ชิ้น) = อบโกเลม
     ทุกชิ้นให้สกิล (หัว ยิงแยม · แขน ทุบพื้น · ขา วิ่งเร็ว · หาง เรียกลูกน้อง · ใจ ฟื้นเลือด) · ยิ่งใส่ชิ้นมาก โกเลมยิ่งแกร่ง รางวัลยิ่งมาก (เลือกอบเร็วได้)
     แบบเบา: 3 ชิ้น (อบได้ตั้งแต่ 2) · แบบเต็ม: 5 ชิ้น (อบได้ตั้งแต่ 3) + โกเลมเลือดหนากว่า ===== */
  sideCLoad(keys){
    const epoch=this._artEpoch,missing=keys.filter(k=>!this.realTex?.(k));
    const pin=()=>{if(epoch===this._artEpoch)for(const k of keys)this._stagePinned?.add(k);};
    if(!missing.length)pin();
    else this.ensureGroup?.(k=>missing.includes(k),pin,{all:true,quiet:true});
  }
  sideCFx(key,x,y,size,ui=false){
    if(Save.data?.settings?.vfx===0||!this.realTex?.(key))return null;
    const {count,fps,loop}=ASSET_SHEETS[key];
    if(!this.anims.exists(key)){
      this.anims.create({key,frames:this.anims.generateFrameNumbers(key,{start:0,end:count-1}),frameRate:fps,repeat:loop?-1:0});
    }
    const s=this.add.sprite(x,y,key,0).setDisplaySize(size,size);
    if(ui)this.menu.add(s);
    else this.trackArtVfx(this.camWorld(s.setDepth(90010)));
    if(!loop)s.once('animationcomplete',()=>s.destroy());
    s.play(key);
    return s;
  }
  sideCSoul(c,e){
    if(!this.player||!this.tweens||c.souls>=c.soulGoal)return;
    c.wisps??=new Set();
    if(c.wisps.size>=6)return;
    const s=this.sideCFx('side_c_soul',e.x,e.y,32);
    if(!s)return;
    c.wisps.add(s);
    const x=e.x,y=e.y,p=this.player;
    s.once('destroy',()=>{c.wisps.delete(s);this.tweens.killTweensOf(s);});
    this.tweens.add({targets:s,angle:25,duration:480,ease:'Quad.in',onUpdate:t=>{
      const u=t.progress;
      s.setPosition(x+(p.x-x)*u,y+(p.y-y)*u-48*Math.sin(Math.PI*u));
    },onComplete:()=>s.destroy()});
  }
  sideCPortal(c){
    const q=c.holes[c.holes.length-1]||c.end;
    if(!q||c.portalArt?.active)return;
    c.portalArt=this.sideCFx('side_c_portal',q.x,q.y,152);
    c.portalArt?.setDepth(5).setAlpha(.86);
  }
  sideCAura(e,S){
    const flavors=S.seasonings;
    if(!flavors.length||!e.active)return;
    if(!S.flavorArt?.active){
      S.flavorArt=this.sideCFx('side_c_aura',e.x,e.y,144);
      if(!S.flavorArt)return;
      S.flavorArt.setDisplaySize(144,74).setAlpha(.86);
    }
    const color={spicy:0xff6241,fizzy:0xffed65,salty:0x84cfff,sour:0xc0fe4c,sweet:0xff87bb,bitter:0xc689ff};
    const k=flavors[Math.floor(this.time.now/750)%flavors.length];
    S.flavorArt.setPosition(e.x,e.y+24).setDepth((e.depth||e.y)-1).setTint(color[k]||0xffffff);
  }
  kitchenStart(o,S){
    this.sideCLoad?.(['side_c_plate','side_c_aura']);
    for(const v of [S.pot,S.card])v?.setVisible?.(false);
    this.ggSetup(o,S);o.name='Grandma’s Kitchen';o.progress=0;
    S.kitchen=true;S.flavor=S.flavor||0;S.seasonings=[];S.bonus=0;S.sides=[];
    S.sides=Phaser.Utils.Array.Shuffle(KITCHEN_FLAVORS.slice()).slice(0,3).map(f=>({f,on:false}));   /* v8.3.188 เครื่องเทศเลือกใน popup ตอนอบ */
    this.showBanner?.('Grandma’s Kitchen','Gather parts, then season and bake',2000);
  }
  kitchenTick(dt,o,S){
    if(S.phase==='table')return this.gpTick(dt,o,S);
    if(S.phase==='serve'){this.sideTag?.(null);if((S.tt=(S.tt||0)-dt)>0)return;return this.gpTable(o,S);}
    if(S.phase==='collect'){
      this.sideTag?.(o,'Parts '+S.parts.length+'/'+S.min,'#ffdc91');
    }
    this.ggTick(dt,o,S);
    if(S.phase!=='fight'||!S.golem?.active)return;
    this.sideTag?.(o,'Monster · +'+S.bonus+'% Sugar','#ffdc91');
    this.kitchenEffects(dt,S.golem,S);
  }
  kitchenEffects(dt,e,S){
    this.sideCAura?.(e,S);
    if(S.seasonings.includes('sour')&&(S.acidT=(S.acidT??2)-dt)<=0){
      S.acidT=3;this.spawnHazard?.(e.x,e.y,66,8+this.stageIndex,0xade45b);
    }
    if(!S.healed&&S.seasonings.includes('sweet')&&e.hp>0&&e.hp<e.maxhp*.3){
      S.healed=true;e.hp+=Math.round(e.maxhp*.15);this.floatText?.(e.x,e.y-60,'Honey heal',0xffce70);
    }
  }
  kitchenApply(e,S){
    const has=k=>S.seasonings.includes(k);
    if(has('salty'))e.hp=e.maxhp=Math.round(e.hp*1.3);
    if(has('fizzy')&&e.spd)e.spd*=1.2;
    if(has('spicy')&&e.dmg)e.dmg=Math.round(e.dmg*1.25);
    if(has('bitter')){e._hhShell=3;e._hhShT=null;}
    e._kitchenOwner=S;
    S.list?.setVisible?.(false);
  }
  ggSetup(o,S){ const full=this.fpFull(),q=this.objectivePosition(0,1,160,240),n=full?5:3,pool=GOLEM_PARTS.slice(); { for(let i=pool.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; } }
    Object.assign(S,{x:q.x,y:q.y,full,min:full?3:2,want:pool.slice(0,n),parts:[],drops:[],carriers:[],golem:null,phase:'collect',respawn:0,fam:{}}); for(const p of S.want)S.fam[p.k]=this.kmRoll?.()||'ant'; this.kmNeed?.([this.kmStage(),...Object.values(S.fam)]); o.target=n;   /* v8.3.273 ภารกิจให้ 5 (แบบเบา 3) จาก 6 ช่อง ช่องที่เหลือคุณยายเติม */
    o.desc='Beat the carriers for monster parts · '+S.min+' parts are enough to bake · more parts = tougher monster, bigger reward';
    S.oven=this.sigArt('gg_oven',0,q.x,q.y+40,110,'🔥',50,q.y-10);
    S.list=this.sigAdd(this.add.text(q.x,q.y-72,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'18px',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5).setDepth(q.y+6));
    for(const p of S.want)S.carriers.push({p,e:null,cd:.5+S.carriers.length*.9,label:null,gold:Math.random()<GG_GOLD}); S.gold=[]; this.ggList(S); }   /* v8.2.17+1 ชิ้นทอง ✨ (หายาก) = ท่าแรงขึ้น + รางวัลดีขึ้น · ตัวถือชิ้นมีลูกน้องคุ้มกัน */
  ggList(S){ S.list?.setText(S.want.map(p=>S.parts.includes(p.k)?((S.gold||[]).includes(p.k)?'✨':'')+p.em:'▫️').join(' ')); }
  ggCarrier(S,c){ const p=this.player,a=Math.random()*TAU,e=this.sigSpawnAt(p.x+Math.cos(a)*420,p.y+Math.sin(a)*420,true); if(!e){ c.cd=1; return; } e._ggPart=c.p.k; e._ggGold=!!c.gold; c.e=e; const tc=c.gold?0xffd700:0xffd59a; e.setTint?.(tc); e.tintColor=tc; if(c.gold&&e.maxhp){ e.maxhp*=1.6; e.hp=e.maxhp; e.setScale?.((e.scaleX||1)*1.15); } c.label=this.sigArt('km_'+S.fam?.[c.p.k],this.kmFr?.(c.p.k)|0,e.x,e.y-60,40,(c.gold?'✨':'')+c.p.em,26);
    for(let i=0;i<GG_ESCORT;i++)this.sigSpawnAt(e.x+(Math.random()-.5)*110,e.y+(Math.random()-.5)*110,false,'basic');   // ลูกน้องคุ้มกันตัวถือชิ้น
    if(c.gold){ this.floatText?.(e.x,e.y-90,'✨ Golden part carrier!',0xffd700); c.glint=this.realTex?.('gg87_gold_glint')?this.artSpr('gg87_gold_glint',e.x,e.y,70,0,{depth:e.y+5}):null; c.glint?.setBlendMode?.(Phaser.BlendModes.ADD); } }
  ggDropPart(S,e,k){ const c=S.carriers.find(c=>c.p.k===k),gold=!!(c&&c.gold); c?.glint?.setVisible?.(false); if(c){ c.e=null; c.label?.setVisible?.(false); c.done=true; } const p=GOLEM_PARTS.find(x=>x.k===k); if(!p)return; const t=this.sigArt('km_'+S.fam?.[k],this.kmFr?.(k)|0,e.x,e.y,48,p.em,32); if(gold)t?.setTint?.(0xffd700); const gl=gold&&this.realTex?.('gg87_gold_glint')?this.artSpr('gg87_gold_glint',e.x,e.y,56,0,{depth:e.y+5}):null; gl?.setBlendMode?.(Phaser.BlendModes.ADD); S.drops.push({x:e.x,y:e.y,k,gold,t,gl}); this.floatText?.(e.x,e.y-60,(gold?'✨ Golden ':'')+p.em+' '+(this.kmName?.({s:k,f:S.fam?.[k]})||p.name)+' dropped',gold?0xffd700:0xffd59a); }
  ggPick(S){ const p=this.player;
      for(const d of S.drops){ if(this.dist(p.x,p.y,d.x,d.y)<60){ d.got=true; d.t.setVisible?.(false); d.gl?.setVisible?.(false); S.parts.push(d.k); if(d.gold)(S.gold||(S.gold=[])).push(d.k); this.a12?.('lg_golem_part',.35,.15); const P=GOLEM_PARTS.find(x=>x.k===d.k); this.floatText?.(p.x,p.y-80,P.em+' '+(this.kmName?.({s:d.k,f:S.fam?.[d.k]})||P.name)+' · '+P.skill,0xffe08a); this.ggList(S); } }
      S.drops=S.drops.filter(d=>!d.got); }
  ggTick(dt,o,S){ const p=this.player; if(!p)return; S.t=(S.t||0)+dt;
    if(S.phase==='collect'){
      for(const c of S.carriers){ if(c.done||S.parts.includes(c.p.k))continue; if(c.e&&(!c.e.active||c.e._ggPart!==c.p.k)){ c.e=null; c.label?.setVisible?.(false); c.cd=2; } if(!c.e){ c.cd-=dt; if(c.cd<=0)this.ggCarrier(S,c); } else { c.label?.setPosition?.(c.e.x,c.e.y-60); c.glint?.setPosition?.(c.e.x,c.e.y-10); } }
      this.missionEdgeMarks?.(S.carriers.filter(c=>c.e&&c.e.active&&!c.done&&!S.parts.includes(c.p.k)).map(c=>({x:c.e.x,y:c.e.y,em:c.p.em})));   /* v8.3.131 Fun Audit: ป้ายขอบจอชี้ตัวถือชิ้น */
      this.ggPick(S); o.progress=S.parts.length;
      if(S.parts.length>=S.min&&(S.askN!==S.parts.length||S.t-S.askT>GG_REASK))this.ggAsk(o,S); return; }
    if(S.phase==='fight'){ const e=S.golem; if(!e||!e.active||!e._golem){ S.respawn-=dt; if(S.respawn<=0)this.ggSpawnGolem(o,S); return; } if(e.hp<e.maxhp*.5)this.finaleHorde?.(o,S,0); const si=this.stageIndex||0,dm=Math.round((8+si*1.6)*(S.seasonings?.includes('spicy')?1.25:1)); this.kmTick?.(dt,e,S.km,dm); } }   /* v8.3.273 ท่าทั้งหมดอยู่ที่ kmTick (ใช้ร่วมกับเตาในด่าน) */
  /* v8.3.188 เจ้าของ: ชิ้นส่วนพอ = popup ถาม (ไม่ต้องยืนที่เตา) · แตะเครื่องเทศเปิด/ปิดได้ · เก็บต่อ = ถามใหม่เมื่อได้ชิ้นใหม่ หรือครบ GG_REASK วิ */
  ggAsk(o,S){ const n=S.parts.length,all=n>=S.want.length,inStack=!!this._stackSwap&&this._stack?.o===o,sides=S.sides||[];
    const ok=this.msnChoice({title:all?'🔥 All parts found!':'🔥 Enough parts to bake!',titleArt:all?'All parts found!':'Enough parts to bake!',banner:'pop126_golem_bake',fig:{h:216,draw:(L,cx,y,w,h)=>this.golemFigure(L,cx,y,w,h,S)},ch:54,lines:[{t:this.textures?.createCanvas?S.want.map(p=>(S.parts.includes(p.k)?((S.gold||[]).includes(p.k)?'✨':'✔'):'✖')+' '+(this.kmName?.({s:p.k,f:S.fam?.[p.k]})||p.name)).join('  '):'',c:'#ffe9c8',sz:12},{t:this.textures?.createCanvas?'':S.want.map(p=>S.parts.includes(p.k)?p.em:'▫️').join(' '),sz:22},{t:all?'':'More parts = tougher monster, bigger reward',c:'#ffd0b8',sz:12},{t:sides.length?'Tap spices for more risk and Sugar':'',c:'#b8f0ff',sz:12}],
      cards:sides.map(q=>({em:q.f.em,art:['side_a_icons',28+KITCHEN_FLAVORS.indexOf(q.f)],name:'+'+q.f.bonus+'% Sugar',txt:'Monster: '+q.f.label,col:0x8a6a50,q})),buttons:all?[{name:'🔥 Bake now',col:0xc25a2a}]:[{name:'🔥 Bake now',col:0xc25a2a},{name:'Keep gathering',col:0x5a4a60,sz:14}],
      onPick:i=>{ if(i!==0||o.done||S.phase!=='collect'||this._stack?.o!==o&&this.waveObjective!==o)return; const run=()=>this.ggBake(o,S); if(inStack)this.stackRun(run); else run(); }});
    if(ok){ S.askN=n; S.askT=S.t; S.objs?.push?.({active:true,destroy:()=>this._msnChoice?.cancel?.()}); } }
  ggBake(o,S){ S.phase='fight'; for(const q of S.sides||[])if(q.on){ S.seasonings.push(q.f.k); S.bonus+=q.f.bonus; }
    { const q=this.objectivePosition(0,1,160,240),dx=q.x-S.x,dy=q.y-S.y; S.x=q.x; S.y=q.y; if(S.oven){ S.oven.x+=dx; S.oven.y+=dy; S.oven.setDepth?.(q.y); } }   /* เตาย้ายมาใกล้ผู้เล่น โกเลมเกิดตรงนั้น */
    for(const c of S.carriers){ c.label?.setVisible?.(false); if(c.e&&c.e.active&&c.e._ggPart){ c.e._ggPart=null; c.e.clearTint?.(); } } for(const d of S.drops)d.t.setVisible?.(false); S.drops=[];
    this.objNodeG?.clear(); this.screenFlash?.(0xffb46b,.25,240); this.vfxHitRing?.(S.x,S.y,0xffb46b,true); this.a12?.('lg_golem_bake',.5,.5); this.artFx?.('vfx78_golem_bake',S.x,S.y,240); this.ggSpawnGolem(o,S);
    o.desc='Beat the Patchwork Monster · '+S.parts.length+' parts: '+S.parts.map(k=>GOLEM_PARTS.find(x=>x.k===k).em).join(''); }
  ggSpawnGolem(o,S){ const e=this.sigSpawnAt(S.x,S.y,true); if(!e){ S.respawn=1; return; } e._golem=true; S.golem=e; const n=S.parts.length; if(e.setScale)e.setScale((e.baseScale||e.scaleX||1)*(1.5+n*.1)); if(e.maxhp){ e.maxhp*=((S.full?3:2)+n*.8+(S.gold||[]).length*.4)*(S.parts.includes('body')?1.2:1); e.hp=e.maxhp; } const gc=(S.gold||[]).length?0xffd77a:0xffc38a; e.setTint?.(gc); e.tintColor=gc;
    if(this.kmFill){ S.km={parts:this.kmFill(S.parts.map(k=>({s:k,f:S.fam[k],t:1,gold:(S.gold||[]).includes(k)})))}; this.kmAttach(e,S.km.parts,170+n*10); }
    if(S.kitchen)this.kitchenApply(e,S);
    this.showBanner?.('🧟 Patchwork Monster','Baked with '+n+' part'+(n>1?'s':'')+': '+S.parts.map(k=>GOLEM_PARTS.find(x=>x.k===k).skill).join(' · '),1800); }
  ggDown(e,o,S){ if(S.kitchen&&(S.phase!=='fight'||e!==S.golem))return; if(S.km)S.km.live=false; this.kmDie?.(e); const _fin=this.mayhemFinale?.(o,{x:e.x,y:e.y}); this.a12?.('lg_golem_crumble',.5,.5); const si=this.stageIndex||0,n=S.parts.length,su=Math.round((8+si*2)*(1+n*.35)*(S.full?1.4:1)*(1+(S.bonus||0)/100)),L0=this._lootAt; o.progress=o.target; this.sugarStage+=su; this.sugarRun+=su; this.screenFlash?.(0xffe08a,.25,240);
    this.floatText?.(e.x,e.y-80,'🧟 The monster falls apart into treats!',0xffe08a); this._lootAt={x:e.x,y:e.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; } this.ggGoldLoot(S,e);
    if(S.kitchen){
      S.flavorArt?.destroy();S.flavorArt=null;S.golem=null;S.phase='serve';if(_fin)S.tt=1.6;S.flavor+=n*4+S.seasonings.length*2;
      this.showBanner?.('Kitchen · +'+su+' Sugar',S.parts.join(' + ')+' · '+(S.seasonings.join(', ')||'plain'),1900);
      return;
    }
    this.completeWaveObjective(); }
  ggGoldLoot(S,e){ const G=(S.gold||[]).length; if(!G)return; for(let i=0;i<G;i++){ const g=this.spawnCurrencyDrop?.(e.x+(i-(G-1)/2)*36,e.y-10,'recipeink'); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1900); } }   // v8.2.18 ชิ้นทองละ 1 Recipe Ink · ทอง ≥2 = กล่อง Gear
    if(G>=2){ this._lootMinRare=true; try{ const g=this.spawnLoot?.(e.x+50,e.y-30,(this.stageIndex>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1900); }finally{ this._lootMinRare=false; } } this.floatText?.(e.x,e.y-110,'✨ Golden parts bonus ×'+G,0xffd700); }
  /* ===== v8.1.86 Siege of the Hunger (League → Legion แบบ 5 Way · ห้องพิเศษใน Delve ตั้งแต่ชั้น 3)
     วงให้ยืน (คงที่) · ประตู 5 ทิศปล่อยมอนเป็นระลอก (ยิ่งนานยิ่งหลายประตู) · ฆ่าขณะยืนในวง = เติมกอง · ออกนอกวง = เวลาหยุด + กองรั่ว 1/s
     สุ่ม 45% Hunger Warlord ช่วงกลาง (+15 กอง) · ครบเวลา = กองระเบิดเป็นรางวัล (คูณตามความลึก) ===== */
  hsSetup(o,S){ this.missionMusic?.('bgm_m_siege'); const q=this.objectivePosition(0,1,120,200),d=(this._amapNode&&this._amapNode.d)||Math.max(3,this.stageIndex||0); Object.assign(S,{x:q.x,y:q.y,R:230,d,pot:0,wave:1.5,gates:[],warlord:Math.random()<.45?22:-1,leak:0,sapCd:HS_SAPPER_CD,saps:[],sup:0,crate:null});   /* v8.2.19 Sapper 💣 วิ่งมาระเบิดกองในวง (ฆ่าก่อน = +2) · ลังเสบียง 📦 ตกในวงที่ 15/30 วิ (ฮีล 25% + กอง +5) */
    o.target=45; o.desc='Hold the circle for 45s · five gates pour monsters in · kills inside fill the pot · leaving the circle drains it';
    S.ring=this.sigAdd(this.add.circle(q.x,q.y,S.R,0xffd166,.08).setStrokeStyle(6,0xffd166,.85).setDepth(q.y-3)); if(this.artSpr('hs_circle',q.x,q.y,S.R*2.06,0,{depth:q.y-2}))S.ring.setStrokeStyle(0); S.potT=this.sigAdd(this.add.text(q.x,q.y,'🍬 0',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'20px',color:'#fff4dc',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5).setDepth(q.y+6));
    const a0=Math.random()*TAU; for(let i=0;i<5;i++){ const a=a0+i*TAU/5,[x,y]=inMapPt(q.x+Math.cos(a)*(S.R+300),q.y+Math.sin(a)*(S.R+300),140); S.gates.push({x,y,t:this.sigArt('hh_gate',0,x,y,120,'🌀',40,y-8)}); }
    this.showBanner?.('🏰 Siege of the Hunger','Hold the circle — five gates are opening!',1500); }
  hsTick(dt,o,S){ const g=this.objNodeG,inside=this.sigNear(S.x,S.y,S.R); S.t=(S.t||0)+dt; S.ring.setFillStyle(0xffd166,inside?.16:.06);
    if(inside)o.progress=Math.min(o.target,o.progress+dt); else { S.leak+=dt; if(S.leak>=1){ S.leak=0; if(S.pot>0){ S.pot--; S.potT?.setText('🍬 '+S.pot); this.floatText?.(S.x,S.y-40,'-1 · get back in!',0xff9b9b); } } }
    S.wave-=dt; if(S.wave<=0){ const k=o.progress<15?2:o.progress<30?3:5,per=2+Math.floor(S.d/8); S.wave=2.4; const order=S.gates.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,k); this.a12?.('lg_siege_gate',.22,1.2); for(const i of order){ const G=S.gates[i]; for(let n=0;n<per;n++)this.sigSpawnAt(G.x+(Math.random()-.5)*60,G.y+(Math.random()-.5)*60); this.vfxHitRing?.(G.x,G.y,0xb36bff,false); } }
    if(S.warlord>0&&o.progress>=S.warlord){ S.warlord=-1; const G=S.gates[Math.floor(Math.random()*5)],e=this.sigSpawnAt(G.x,G.y,true); if(e){ e._hsWarlord=true; if(e.setScale)e.setScale((e.baseScale||e.scaleX||1)*1.6); this.artFollow?.(e,'hs_warlord',160); if(e.maxhp){ if(this.eliteBig)this.eliteBig(e,4); else { e.maxhp*=4; e.hp=e.maxhp; } } e.setTint?.(0xff9b6a); this.showBanner?.('👑 Hunger Warlord','A warlord storms the gate — beat it for a huge pot bonus',1400); } }
    for(const G of S.gates)if(!this.artIsSpr(G.t))G.t.setRotation?.((S.t*2)%TAU);
    this.hsExtrasTick(dt,o,S);
    g?.clear(); const f=o.progress/o.target; g?.fillStyle(0x190b24,.8).fillRoundedRect(S.x-60,S.y-S.R-24,120,8,4).fillStyle(0xffd166,.95).fillRoundedRect(S.x-58,S.y-S.R-22,116*f,4,2);
    if(o.progress>=o.target)this.hsBurst(o,S); }
  hsExtrasTick(dt,o,S){ const p=this.player; S.saps=(S.saps||[]).filter(e=>e&&e.active&&e._hsSapper);
    if(o.progress>=8){ S.sapCd-=dt; if(S.sapCd<=0){ S.sapCd=HS_SAPPER_CD; const G=S.gates[Math.floor(Math.random()*S.gates.length)],e=G&&this.sigSpawnAt(G.x,G.y,false,'fast'); if(e){ e._hsSapper=true; e._goTo={x:S.x,y:S.y}; e.setTint?.(0xff7a3a); e.tintColor=0xff7a3a; this.artFollow?.(e,'hs85_sapper',64); S.saps.push(e); this.floatText?.(G.x,G.y-60,'💣 A sapper runs for the pot!',0xff9b6a); } } }
    for(const e of S.saps){ if(this.dist(e.x,e.y,S.x,S.y)<60){ e._hsSapper=false; e._goTo=null; if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation?.(e); e.setActive?.(false); e.setVisible?.(false); if(e.body)e.body.enable=false; this.vfxHitRing?.(S.x,S.y,0xff7a3a,true); this.screenShake?.(160,.008); S.pot=Math.max(0,S.pot-HS_SAPPER_COST); S.potT?.setText('🍬 '+S.pot); this.floatText?.(S.x,S.y-40,'💣 -'+HS_SAPPER_COST+' · the sapper blew the pot!',0xff9b6a); this.a12?.('a16_sapper_boom',.45,.3); } }
    if(S.sup<HS_SUPPLY.length&&o.progress>=HS_SUPPLY[S.sup]&&!S.crate){ S.sup++; const a=Math.random()*TAU,r=60+Math.random()*(S.R-90); S.crate={x:S.x+Math.cos(a)*r,y:S.y+Math.sin(a)*r}; S.crate.t=this.sigArt('hs85_supply_crate',0,S.crate.x,S.crate.y+30,70,'📦',32); if(this.artIsSpr(S.crate.t)){ const C=S.crate.t,ty=C.y; C.y=ty-260; this.tweens?.add?.({targets:C,y:ty,duration:700,ease:'Bounce.easeOut',onComplete:()=>C.setFrame?.(1)}); }   /* v8.2.23 ใบ 85 ลังห้อยร่มตกลงมา */ this.floatText?.(S.crate.x,S.crate.y-50,'📦 Supplies!',0xffe08a); }
    if(S.crate&&p&&this.dist(p.x,p.y,S.crate.x,S.crate.y)<55){ S.crate.t?.setVisible?.(false); S.crate=null; if(p.maxhp)p.hp=Math.min(p.maxhp,(p.hp||0)+p.maxhp*.25); S.pot+=5; S.potT?.setText('🍬 '+S.pot); this.floatText?.(p.x,p.y-70,'📦 +25% HP · +5 pot',0xffe08a); } }
  hsOnKill(e,o,S){ if(!e||e.isBoss)return; const w=e._hsWarlord; e._hsWarlord=false; if(e._hsSapper){ e._hsSapper=false; e._goTo=null; S.pot+=2; S.potT?.setText('🍬 '+S.pot); this.floatText?.(e.x,e.y-50,'💣 Sapper stopped · +2',0xffe08a); return; } if(!this.sigNear(S.x,S.y,S.R+20))return; S.pot+=w?15:e.isElite||e.isMini?3:1; S.potT?.setText('🍬 '+S.pot); }
  hsBurst(o,S){ if(o.done)return; const su=Math.max(10,Math.round(S.pot*(1+S.d*.05)*(.8+(this.stageIndex||0)*.15))); this.screenFlash?.(0xffd166,.25,240); this.screenShake?.(220,.01); this.vfxHitRing?.(S.x,S.y,0xffd166,true); this.a12?.('lg_siege_break',.55,.5); this.artFx?.('vfx78_siege_break',S.x,S.y,460);
    this.floatText?.(S.x,S.y-60,'🏰 The siege breaks!',0xffe08a); this.sugarStage+=su; this.sugarRun+=su; const L0=this._lootAt; this._lootAt={x:S.x,y:S.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; } for(const G of S.gates)G.t.setVisible?.(false); this.completeWaveObjective(); }
  /* ===== v8.1.92 Hunger's Domain (เจ้าของ: Hunger Stone = ห้องพิเศษ · แบบ Breachstone ของ PoE)
     ใช้ 🪨 1 ก้อนที่แผนที่ Delve (ปุ่ม Domain) → ทั้งถ้ำอยู่ในรอยแยก: 30s มอนรอยแยกหลั่งไหล (ฆ่า = ดรอป 🔮) → Breachlord โผล่กลางวง
     บอส: วงกระสุน 12 ทิศ 3.2s · ระเบิดใต้เท้า 4.5s · เรียกมือ (Elite) 9s · ตาย = รางวัลใหญ่ (Sugar + สกุลแถว 4 + 🔮 20 + ของ Legend) · ตายในห้อง = เสียหิน ===== */
  hdSetup(o,S){ this.missionMusic?.('bgm_m_domain'); this.a12?.('lg_domain_open',.55,.5); const p=this.player,d=(this._amapNode&&this._amapNode.d)||Math.max(5,this.stageIndex||0); Object.assign(S,{x:p.x,y:p.y,d,domain:true,phase:'flood',T:30,spawn:.4,lord:null,cd:{},sp:0}); o.target=1;
    o.desc='Survive the flood, then defeat the Grabber'; S.ring=this.sigAdd(this.add.circle(p.x,p.y,1400,0x2a0a3d,.2).setStrokeStyle(10,0xb36bff,.9).setDepth(p.y-80));
    S.hud=this.sigAdd(this.add.text(0,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'16px',color:'#f1dcff',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5).setDepth(99990));
    this.screenFlash?.(0x8a4fd8,.3,300); this.artFx?.('vfx78_breach_open',S.x,S.y,420); this.showBanner?.('🪨 Hunger’s Belly','Stone spent — survive the flood, then beat the Grabber',1800); }
  hdTick(dt,o,S){ const p=this.player,g=this.objNodeG; if(!p)return; S.t=(S.t||0)+dt; const dm=Math.round(10+S.d*1.4);
    if(S.phase==='clearing'){ S.re=(S.re||0)-dt; if(S.re<=0)this.hdLord(o,S); return; }
    if(S.phase==='flood'){ S.T-=dt; S.spawn-=dt; if(S.spawn<=0){ S.spawn=.55; for(let k=0;k<3+Math.floor(S.d/10);k++){ const a=Math.random()*TAU,r=280+Math.random()*260,e=this.sigSpawnAt(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,Math.random()<.08); if(e){ e._breach=true; e.setTint?.(0xc59bff); this.breachFoeArt?.(e); } } }
      S.hud?.setText('🪨 Flood '+Math.ceil(S.T)+'s   🔮 '+S.sp).setPosition(p.x,p.y-84); if(S.T<=0)this.hdLord(o,S); return; }
    const e=S.lord; if(!e||!e.active||!e._hdLord){ S.re=(S.re||0)-dt; if(S.re<=0)this.hdLord(o,S); return; }
    const hpf=e.maxhp?e.hp/e.maxhp:1,ph=hpf>HD_PHASE[0]?1:hpf>HD_PHASE[1]?2:3; if(ph!==(S.ph||1)){ S.ph=ph; this.screenShake?.(320,.014); this.screenFlash?.(ph===3?0xff4d6a:0x8a4fd8,.3,300); S.ring?.setStrokeStyle?.(12,ph===3?0xff4d6a:0xd9a6ff,.95); if(ph===3){ e.setTint?.(0xff6a8a); e.tintColor=0xff6a8a; } this.showBanner?.(ph===2?'🖐️ The Grabber splits the ground':'🖐️ The Grabber rages!',ph===2?'Quake lines now crack toward you':'Faster rings and more hands',1400); }   // v8.2.19 บอส 3 เฟส (66% / 33%)
    const sp=ph===3?.75:1,tick=(k,sec,fn)=>{ sec*=sp; S.cd[k]=(S.cd[k]??sec*.5)-dt; if(S.cd[k]<=0){ S.cd[k]=sec; this.artFollowAct?.(e); fn(); } };
    if(ph>=2)tick('quake',5,()=>{ const a=Math.atan2(p.y-e.y,p.x-e.x); for(let k=1;k<=7;k++)this.time?.delayedCall?.(k*90,()=>this.spawnHazard?.(e.x+Math.cos(a)*k*80,e.y+Math.sin(a)*k*80,50,dm,0xb36bff)); });
    tick('ring',3.2,()=>{ for(let i=0;i<12;i++)this.foeShot?.(e.x,e.y,i*TAU/12+S.t,210,dm,0xb36bff,1); });
    tick('slam',4.5,()=>{ this.spawnHazard?.(p.x,p.y,100,Math.round(dm*1.5),0xb36bff); });
    tick('hands',ph===3?6:9,()=>{ for(let i=0;i<2;i++){ const h=this.sigSpawnAt(e.x+(Math.random()-.5)*160,e.y+(Math.random()-.5)*160,true); if(h){ h._breach=true; h.setTint?.(0x9b6bff); } } });
    S.hud?.setText(e.maxhp?'🖐️ Grabber '+Math.max(0,Math.round(e.hp/e.maxhp*100))+'%':'').setPosition(p.x,p.y-84); g?.clear(); }
  hdLord(o,S){ this.a12?.('lg_breachlord',.55,.5); const p=this.player,a=Math.random()*TAU,lx=p.x+Math.cos(a)*300,ly=p.y+Math.sin(a)*300; if(S.phase==='flood'){ S.phase='clearing'; this.enemies?.children?.iterate?.(q=>{ if(q&&q.active&&q._breach&&!q.isBoss){ q._breach=false; q._brSp=null; if(q._aura){ q._aura.destroy(); q._aura=null; } this.stopEnemyPresentation?.(q); q.setActive(false).setVisible(false); if(q.body)q.body.enable=false; this.vfxSpawnPoof?.(q.x,q.y); } }); }   /* น้ำท่วมจบ → ดูดมอนรอยแยกกลับ เปิดที่ให้บอส */
    let e=this.sigSpawnAt(lx,ly,true); if(!e){ e=this.spawnElite?.(true,true); if(e)e.setPosition?.(lx,ly); } if(!e){ S.re=1; return; } S.phase='lord'; S.lord=e; e._hdLord=true; e._breach=false; this.artFollow?.(e,'hm_breachlord',240);
    if(e.setScale)e.setScale((e.baseScale||e.scaleX||1)*2.2); if(e.maxhp){ if(this.eliteBig)this.eliteBig(e,10*(1+S.d*.05)); else { e.maxhp*=10*(1+S.d*.05); e.hp=e.maxhp; } } e.setTint?.(0x8a4fd8); e.tintColor=0x8a4fd8;
    this.screenShake?.(300,.012); this.showBanner?.('🖐️ The Grabber','The master of the mouth reaches through — beat it!',1800); }
  hdDown(e,o,S){ if(o.done)return; const si=this.stageIndex||0,su=Math.round((40+S.d*6)*(1+si*.05)),L0=this._lootAt; o.progress=1; this.sugarStage+=su; this.sugarRun+=su; this.screenFlash?.(0xd9a6ff,.35,320); this.screenShake?.(320,.014);
    this.floatText?.(e.x,e.y-90,'🖐️ The Grabber falls!',0xe3c4ff); this._lootAt={x:e.x,y:e.y}; try{ this.missionLootBurst?.({type:'tree',noHold:true},su); }finally{ this._lootAt=L0; }
    for(let i=0;i<3;i++)this.leagueCurrencyDrop?.(o); this.hmSplinters?.(20); try{ this.grantGear?.('legend'); }catch(_){} this.completeWaveObjective(); }
  /* v8.1.84 ภารกิจ League ดรอปสกุลแถว Reforge (Herald ได้เพิ่ม 1) */
  leagueCurrencyDrop(o){ const P=this.missionPoint?.(o)||this.player,si=this.stageIndex||0,S=this._sig,n=(this.fpFull?.()?2:1)+(o&&o.type==='hungerHerald'?1:0),W=[['transmute',73],['starsugar',si>=5?15:5],['recipeink',12]],T=W.reduce((a,b)=>a+b[1],0);
    for(let i=0;i<n;i++){ let r=Math.random()*T,k=W[0][0]; for(const [kk,w] of W){ r-=w; if(r<0){ k=kk; break; } } this.spawnCurrencyDrop?.(P.x+(Math.random()-.5)*70,P.y+(Math.random()-.5)*50,k); } }
  /* ===== v8.1.93 อาร์ตภารกิจ ใบ 71–74 · ไม่มีภาพ = ใช้อีโมจิ/วงกราฟิกเดิม ===== */
  missionArtKeys(idx){ const A=typeof ASSET_FX!=='undefined'?ASSET_FX:{},pre=p=>Object.keys(A).filter(x=>x.startsWith(p)),k=[],by={0:['hh_'],1:['hm_','brm_'],2:['gp_'],3:['fp_'],4:['gg_'],7:['cr_root_'],13:['ult_']},m={6:['msn71_bubble'],8:['msn71_season_shrines','msn71_petals'],10:['msn71_rift','vfx_seed_rift_feed'],11:['msn71_tree'],12:['msn71_mirror','msn71_crystal','msn71_crystal_blast','vfx_mirror_path_lock']};   /* v8.3.130 Last Light ยุบแล้ว → ไม่โหลดอาร์ตตะเกียง */
    const fx={hh_:['gates_shut'],hm_:['breach_open','splinter_pick','breach_chest','stone_fuse'],gp_:['dish_served'],fp_:['statue_paint'],gg_:['golem_bake'],cr_root_:['root_cut'],hs_:['siege_break'],ult_:['trial_curse','trial_take','trial_risk']};
    const homes=idx<5?[0,1,2,3,4].filter(h=>h===idx||(h<idx&&h<4)):[idx],prefixes=homes.flatMap(h=>by[h]||[]);   /* v8.3.30 ภารกิจรอง C1 ฉบับเต็มของด่านก่อนหน้ามาได้ */
    if(prefixes.includes('gp_')&&!prefixes.includes('gg_'))prefixes.push('gg_');
    if(this.recipeMode||this._recipeRequested||this.riftMode)prefixes.push('hm_','brm_','hs_','ult_');
    for(const prefix of prefixes)k.push(...pre(prefix),...(fx[prefix]||[]).map(name=>'vfx78_'+name));
    { const M85={0:['hh85_','hh87_'],3:['fp85_'],4:['gg87_'],7:['cr87_'],10:['sr87_'],11:['st87_','st137_'],12:['mp85_'],13:['ult85_'],14:['ll85_']}; for(const h of homes)for(const pf of M85[h]||[])k.push(...pre(pf)); k.push(...pre('mc86_'),...pre('hn87_')); k.push(...pre('cb93_'),...pre('hn92_'),...pre('ws92_'),...pre('hc_new_'));   /* v8.2.24 การ์ดแจก + ขวดพิษ Hunt ทุกด่าน */ if(idx>=(typeof STACK_FROM!=='undefined'?STACK_FROM:5))k.push(...pre('hh87_'),...pre('st87_'),...pre('cr87_'),...pre('sr87_'),...pre('gg87_'),...pre('ui87_')); if(this.recipeMode||this._recipeRequested||this.riftMode)k.push(...pre('hs85_'),...pre('ult85_')); if(idx>=(typeof STACK_FROM!=='undefined'?STACK_FROM:5))k.push(...pre('hh85_'),...pre('mp85_'),...pre('ll85_')); }   /* v8.2.23 ใบ 85 · ภารกิจเสริม (ซ้อน) ใน Ch2+ อาจเป็น Herald/Mirror/Last Light */
    k.push(...(m[idx]||[]),'msn71_stalker_captain','msn71_stalker_captain_attack','msn71_stalker_captain_death'); if(idx<5)k.push('msn71_supply_crate');
    if(idx>=5&&idx!==10&&typeof SR_EVENT_ON!=='undefined'&&SR_EVENT_ON)k.push('msn71_rift',...pre('sr87_')); if(idx>=5)k.push('msn71_petals');   /* Harvest เหตุการณ์สุ่ม */   /* v8.2.83 เหตุการณ์ Seed Rift สุ่มได้ทุกด่าน Ch2–3 */
    return [...new Set(k)].filter(x=>x!=='hm_rim'&&A[x]); }
  artSpr(key,x,y,px,frame=0,o={}){ if(!key||!this.textures?.exists?.(key))return null; const fd=(typeof ASSET_FX!=='undefined'&&ASSET_FX[key])||{},s=this.camWorld(this.add.sprite(x,y,key,frame)),fw=fd.fw||s.width,fh=fd.fh||s.height;
    s.setScale(px/Math.max(fw,fh)); s.setOrigin(.5,(o.feet!=null?o.feet:fd.anchor==='feet')?.94:.5); s.setDepth(o.depth!=null?o.depth:y+2);
    if(o.anim!==false&&fd.loop&&fd.frames>1){ if(!this.anims.exists(key))this.anims.create({key,frames:this.anims.generateFrameNumbers(key,{start:0,end:fd.frames-1}),frameRate:fd.rate||8,repeat:-1}); s.play(key); }
    if(o.sig!==false&&this._sig)this._sig.objs.push(s); return s; }
  sigArt(key,frame,x,y,px,emoji,fs,ey){ return this.artSpr(key,x,y,px,frame)||this.sigText(x,ey!=null?ey:y,emoji,fs); }
  artIsSpr(o){ return !!o&&o.type==='Sprite'; }
  artFx(key,x,y,px){ if(!this.textures?.exists?.(key))return null; const fd=ASSET_FX[key]||{}; const sprite=this.spawnFxAnim?.(key,x,y,{normal:true,scale:px/Math.max(fd.fw||256,fd.fh||256),depth:90020}); if(sprite&&(/^(?:vfx78|brm)_/.test(key)||fd.url?.includes('/motion77/')))this.trackArtVfx?.(sprite); return sprite; }
  // Keep the base enemy and its Arcade body. A delayed request may finish after pool reuse.
  sideActorArt(e,key,px,current){
    const epoch=this._artEpoch;
    const attach=()=>{
      if(!e.active||epoch!==this._artEpoch||!current()||!this.realTex?.(key))return;
      const sprite=this.artFollow(e,key,px);
      if(sprite){sprite._sideMotion=true;this._stagePinned?.add(key);e.setAlpha?.(.01);}
    };
    if(this.realTex?.(key))attach();
    else this.ensureGroup?.(k=>k===key,attach,{all:true,quiet:true});
  }
  sideActorStrike(e){
    if(e?._artOv?._sideMotion)e._artOv._strikeAt=this.time.now;
  }
  sideActorFrame(s,e){
    if(this.state!=='play'||e.frozen>0)return;
    const now=this.time.now,age=now-(s._strikeAt??-1000);
    const wind=e._soulBoss?this._crack?.soulCD:e._hnPh==='wind'?e._hnT:null;
    const duration=e._soulBoss ? .5 : HUNT_WIND;
    let frame=Math.floor(now/100)%8;
    if(wind!=null&&wind<=duration)frame=8+Math.min(3,Math.floor(4*(1-wind/duration)));
    else if(age>=0&&age<360)frame=12+Math.floor(age/90);
    if(s.frame?.name!==frame)s.setFrame(frame);
  }
  artFollow(e,key,px){
    if(!e||!this.textures?.exists?.(key))return null;
    if(e._artOv?.active)e._artOv.destroy();
    const s=this.artSpr(key,e.x,e.y,px,0,{sig:false,feet:false});
    if(!s)return null;
    s._fe=e; s._idle=key; s._act=key+'_attack'; s._die=key+'_death'; s._px=px;
    s._nearActAt=(this.time?.now||0)+2500;
    e._artOv=s; (this._artFol||(this._artFol=[])).push(s);
    this.artFollowWant?.([s._act,s._die]);
    return s;
  }
  /* v8.3.168 ใบ 113/114/116: แผ่นตี/ตายที่ยังไม่โหลด → โหลดเงียบ ๆ (ลองใหม่ได้ทุก 10 วิ ถ้าถูกคืนหน่วยความจำ) */
  artFollowWant(keys){ const A=typeof ASSET_FX!=='undefined'?ASSET_FX:{},R=this._afReq||(this._afReq={}),now=this.time?.now||0;
    const ks=(keys||[]).filter(k=>k&&A[k]&&!this.realTex?.(k)&&!(R[k]>now)); if(!ks.length)return 0;
    for(const k of ks)R[k]=now+10000; try{ this.ensureGroup?.(k=>ks.includes(k),()=>{},{all:true,fx:true,quiet:true}); }catch(err){} return ks.length; }
  /* v8.3.168 ใบ 114/116: มอนพิเศษได้ภาพของตัวเอง (ภาพทับ · hitbox/HP/ความเร็ว/รางวัลเดิม) · ยังไม่โหลด = โหลดแล้วค่อยใส่ · ไม่มีภาพ = ย้อมสีแบบเดิม */
  specialFoeArt(e,key,px,ok){ const A=typeof ASSET_FX!=='undefined'?ASSET_FX:{}; if(!e||!A[key])return false; const epoch=this._artEpoch;
    const attach=()=>{ if(!e.active||epoch!==this._artEpoch||(ok&&!ok())||!this.realTex?.(key))return false; const sp=this.artFollow(e,key,px); if(!sp)return false; this._stagePinned?.add?.(key); e.setAlpha?.(.01); e._foeArt=key; return true; };
    if(this.realTex?.(key))return attach();
    try{ this.ensureGroup?.(k=>k===key,attach,{all:true,fx:true,quiet:true}); }catch(err){} return false; }
  artFollowAct(e){
    const s=e?._artOv,now=this.time?.now||0;
    if(!e?.active||!s?.active||s._acting||now<(s._actAt||0)||!this.textures?.exists?.(s._act))return false;
    const key=s._act,def=ASSET_FX[key];
    if(!def)return false;
    if(!this.anims.exists(key)){
      this.anims.create({key,frames:this.anims.generateFrameNumbers(key,{start:0,end:def.frames-1}),frameRate:def.rate,repeat:0});
    }
    s._acting=true; s._actAt=now+1200; s._nearActAt=now+2500;
    s.once('animationcomplete-'+key,()=>{
      if(!s.active||!e.active||e._artOv!==s)return;
      s._acting=false;
      if(ASSET_FX[s._idle]?.loop)s.play(s._idle);
      else s.setTexture(s._idle,0);
    });
    s.play(key);
    return true;
  }
  artFollowDeath(e,s=e?._artOv){
    if(!s?.active||s._deathTried||!this.textures?.exists?.(s._die))return;
    s._deathTried=true;
    const sprite=this.artFx?.(s._die,e?.x??s.x,e?.y??s.y,s._px);
    if(sprite){
      sprite.setFlipX?.(!!s.flipX);
      if(e)e._missionDeathArt=true;
    }
  }
  artFollowTick(){
    const list=this._artFol;
    if(!list?.length)return;
    this._artFol=list.filter(s=>{
      const e=s._fe;
      if(!s.active){ if(e&&e._artOv===s){ e._artOv=null; e.setAlpha?.(1); } return false; }   /* v8.2.51 เจ้าของ: ภาพซ้อนถูกลบก่อน → ตัวมอนค้างโปร่ง (เห็นแต่เงา) */
      if(!e||!e.active||e._artOv!==s){
        if(e&&e._artOv===s){
          this.artFollowDeath?.(e,s);
          e._artOv=null; e.setAlpha?.(1);
        }
        s.destroy();
        return false;
      }
      s.setPosition(e.x,e.y).setDepth((e.depth||e.y)+1);
      if(e.alpha>.02)e.setAlpha(.01);
      if(e._fpTok){
        const frozen=e.frozen>0;
        if(frozen!==s._fpFrozen){
          s._fpFrozen=frozen;
          if(frozen){ s.setTint?.(0x9dd7ff); s.anims?.pause?.(); }
          else { s.clearTint?.(); s.anims?.resume?.(); }
        }
      }
      const vx=e.body?.velocity?.x||0;
      if(Math.abs(vx)>5)s.setFlipX(vx<0);
      const p=this.player;
      if(s._sideMotion){this.sideActorFrame(s,e);return true;}
      if(p&&this.time?.now>=s._nearActAt&&this.dist(e.x,e.y,p.x,p.y)<180)this.artFollowAct?.(e);
      return true;
    });
  }
  /* v8.2.31 ใบ 90 ประกายมอนทอง: สไปรต์ซ้อนตามตัว (ไม่ซ่อนมอน) · สูงสุด 16 · หายเมื่อมอนตาย/ถูกใช้ซ้ำ */
  goldShimAdd(e){ const L=this._goldShims||(this._goldShims=[]); if(L.length>=16||!this.add?.sprite)return null; const sp=this.camWorld(this.add.sprite(e.x,e.y,'ev90_gold_shimmer',0).setDisplaySize(64,64).setDepth((e.depth||e.y)+1)); try{ if(this.anims&&!this.anims.exists('ev90_gold_shimmer'))this.anims.create({key:'ev90_gold_shimmer',frames:this.anims.generateFrameNumbers('ev90_gold_shimmer',{start:0,end:5}),frameRate:12,repeat:-1}); sp.play?.('ev90_gold_shimmer'); }catch(err){} L.push({s:sp,e}); return sp; }
  goldShimTick(){ const L=this._goldShims; if(!L||!L.length)return; this._goldShims=L.filter(q=>{ if(!q.s.active)return false; if(!q.e||!q.e.active||!q.e._gold){ q.s.destroy(); return false; } q.s.setPosition(q.e.x,q.e.y-6).setDepth((q.e.depth||q.e.y)+1); return true; }); }
  artFollowClear(){ this.kmClear?.(); for(const s of this._artFol||[]){ const e=s._fe; if(e&&e._artOv===s){ e._artOv=null; e.setAlpha?.(1); } if(s.active)s.destroy(); } this._artFol=[]; }
  sigNear(x,y,R){ const p=this.player; return !!p&&this.dist(p.x,p.y,x,y)<R; }
  sigTick(dt,o){ const S=this._sig; if(!S||S.type!==o.type||this.state!=='play')return; const g=this.objNodeG,si=this.stageIndex||0; if(o.type!=='vaultAltar'&&o.type!=='ultimatum')S.t=(S.t||0)+dt;   /* สองแบบนี้ใช้ S.t เป็นเวลาถอยหลังเอง (เดิมบวกลบหักกัน นาฬิกาค้าง) */
    if(o.type==='seedRift'){ const P=this.player,R=S.R+S.seeds*12; S.curR=R; S.ring.setRadius(R); if(this.artIsSpr(S.core))S.core.setDisplaySize(R*2.1,R*2.1);
      if(P){ const d=this.dist(P.x,P.y,S.x,S.y); if(d>30&&d<1100){ const k=Math.min(d-20,S.pull*dt*(d<700?1:.5)); P.x-=(P.x-S.x)/d*k; P.y-=(P.y-S.y)/d*k; }
        S.hurtT-=dt; if(d<R*.55&&S.hurtT<=0){ S.hurtT=.7; this.hurtPlayer?.(Math.round(6+si*.8)); } }
      S.carriers=S.carriers.filter(e=>e&&e.active&&e._seedCarrier===S.tag);
      S.spawn-=dt; if(S.spawn<=0&&S.carriers.length<4){ S.spawn=1.4; const a=Math.random()*TAU; this.srCarrier(S,S.x+Math.cos(a)*420,S.y+Math.sin(a)*420,this.srPick()); }
      let feedCue=false;
      for(const e of S.carriers){ if(this.dist(e.x,e.y,S.x,S.y)<R*.5){ e._seedCarrier=null; e._goTo=null; if(e._aura){ e._aura.destroy(); e._aura=null; } this.stopEnemyPresentation?.(e); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false; if(!feedCue&&this.realTex?.('vfx_seed_rift_feed'))feedCue=!!this.artFx?.('vfx_seed_rift_feed',S.x,S.y-44,144);
          if(!feedCue)this.vfxSpawnPoof?.(e.x,e.y);
          S.seeds++; S.pull=Math.min(170,S.pull+20); this.floatText?.(S.x,S.y-R-20,'🌰 The rift feeds — it pulls harder!',0x9cff6b); this.screenShake?.(140,.006); } }
      g?.clear(); const tt=S.t||0; for(let i=0;i<6;i++){ const a=tt*1.6+i/6*TAU,r1=R+70+((tt*90+i*40)%120),r2=R*.8; g?.lineStyle(2,0xb88cff,.35); g?.beginPath(); g?.moveTo(S.x+Math.cos(a)*r1,S.y+Math.sin(a)*r1*.7); g?.lineTo(S.x+Math.cos(a+.5)*r2,S.y+Math.sin(a+.5)*r2*.7); g?.strokePath(); }
      for(const e of S.carriers){ const r=e._srWorth>1?9:6; g?.fillStyle(e._srC||0x9cff6b,.9).fillCircle(e.x,e.y-38,r); g?.lineStyle(2,0x2c5a14,1).strokeCircle(e.x,e.y-38,r); } }
    else if(o.type==='shakeTrees')this.stTick(dt,o,S,g,si);
    else if(o.type==='mirrorPath')this.mwTick(dt,o,S);
    else if(o.type==='vaultAltar'||o.type==='ultimatum'){ this.ultTick(dt,o,S); }
    else if(o.type==='frozenPantry'){ this.fpTick(dt,o,S); }
    else if(o.type==='hungersMouth'){ this.hmTick(dt,o,S); }
    else if(o.type==='creepingRoots'){ this.crTick(dt,o,S); }
    else if(o.type==='hungerHerald'){ this.hhTick(dt,o,S); }
    else if(S.kitchen){ this.kitchenTick(dt,o,S); }
    else if(o.type==='grandmasPot'){ this.gpTick(dt,o,S); }
    else if(o.type==='grandmasGolem'){ this.ggTick(dt,o,S); }
    else if(o.type==='hungerSiege'){ this.hsTick(dt,o,S); }
    else if(o.type==='hungerDomain'){ this.hdTick(dt,o,S); }
    else if(o.type==='lastLight'){ let alive=0; g?.clear(); this.llExtrasTick?.(dt,o,S); for(const L of S.lamps){ if(!L.alive)continue; alive++; let att=0; this.enemies.children.iterate(e=>{ if(e&&e.active&&!e.isBoss&&this.dist(e.x,e.y,L.x,L.y)<130)att++; }); L.hp-=att*(2.2+si*.15)*dt; if(this.sigNear(L.x,L.y,125))L.hp=Math.min(L.maxhp,L.hp+16*dt);
        if(L.hp<=0){ L.alive=false; alive--; (this.artIsSpr(L.t)&&this.textures.exists('msn71_lantern_out')?L.t.stop?.().setTexture('msn71_lantern_out',0):L.t.setAlpha(.3)); L.ring.setVisible(false); this.objBonusFail?.(); this.floatText?.(L.x,L.y-60,'🏮 Lantern out!',0xff9b6a); continue; }
        const w=70,f=L.hp/L.maxhp; g?.fillStyle(0x190b24,.78).fillRoundedRect(L.x-w/2,L.y-70,w,8,4).fillStyle(f<.35?0xff5f7a:0xffb347,.95).fillRoundedRect(L.x-w/2+2,L.y-68,(w-4)*f,4,2); L.t.setScale(1+.04*Math.sin(S.t*6+L.x)); }
      if(alive<=0){ o.progress=Math.max(0,o.progress-o.target*.3); for(const L of S.lamps){ L.alive=true; L.hp=L.maxhp*.6; (this.artIsSpr(L.t)&&this.anims.exists('msn71_lantern')?L.t.setTexture('msn71_lantern',0).play('msn71_lantern'):L.t.setAlpha(1)); L.ring.setVisible(true); } this.showBanner?.('🌑 All lights out · timer -30%','The lanterns flicker back — guard them!',1500); }
      o.progress=Math.min(o.target,o.progress+dt); if(o.progress>=o.target)this.completeWaveObjective(); } }
  /* ===== v8.1.80 Ultimatum (Sugar Crown Trial) — แต่ละรอบ: เลือกคำสาป 1/3 (ซ้อนกัน) → ทำเป้ารอบ → รับของออก หรือ สู้ต่อ · แพ้ = ได้ครึ่งกอง ===== */
  ultPad(x,y,em,label,col){ const ci=(typeof ULT_CURSES!=='undefined'?ULT_CURSES.findIndex(c=>c.em===em):-1),pk=ci>=0&&ci<6?'ult_curse_pads':ci>=6?(this.realTex?.('ult85_curse_pads')?'ult85_curse_pads':null):(em==='🎁'||em==='⚔️')?'ult_choice_pads':null,   /* v8.2.23 ใบ 85 คำสาปช่อง 7–8 */   /* v8.2.19 คำสาปใหม่ (ช่อง 7–8) ยังไม่มีภาพ → แผ่นวาดด้วยโค้ด */pf=ci>=6?ci-6:ci>=0?ci:em==='⚔️'?1:0,art=pk&&this.artSpr(pk,x,y,100,pf,{depth:y-1});   /* v8.1.93 ใบ 74 */
    const ring=this.sigAdd(this.add.circle(x,y,50,col,art?.06:.2).setStrokeStyle(3,col,art?.4:.9).setDepth(y-2)),t=art||this.sigText(x,y-4,em,30),l=this.sigAdd(this.add.text(x,y+40,label,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#ffeef6',stroke:'#1a0f1e',strokeThickness:3,align:'center'}).setOrigin(.5).setDepth(y+6)); this.tweens.add({targets:ring,scale:{from:.94,to:1.06},duration:600,yoyo:true,repeat:-1}); return {x,y,objs:[ring,t,l]}; }
  /* v8.3.25 popup เลือกคำสาปแบบ Ultimatum: หยุดเวลา (physics + state cinematic) · วงพิธีหมุน + จอขอบมืด · แตะการ์ด 1 ใน 3 */
  // Only active fights apply penalties. Never write modifiers into persistent hero stats.
  ultActive(){
    const active=S=>S?.phase==='fight'&&S.tier&&Array.isArray(S.curses);
    if(active(this._sig))return this._sig;
    if(active(this._stack?.S))return this._stack.S;
    return null;
  }
  ultTier(n){
    const slow=n>=2, frail=n>=3, weak=n>=4;
    return {speed:slow ? .92 : 1,damage:frail?1.15:1,heal:weak ? .5 : 1,
      label:[slow&&'Speed -8%',frail&&'DMG taken +15%',weak&&'Hearts & regen -50%'].filter(Boolean).join(' · ')};
  }
  ultScale(n){return 1+.15*Math.max(0,n-1);}
  ultCursePopup(o,S){ if(this.state!=='play'||S.popupOn||!this.add?.container||!this.camUI)return; S.popupOn=true; const W=this.W,H=this.H,prev=this.state,F='NunitoUI, sans-serif',L=this.camUI(this.add.container(0,0).setDepth(130)); L.setScrollFactor?.(1); this.physics?.pause?.(); this.state='cinematic';
    const dim=this.add.rectangle(0,0,W,H,0x0a0410,.72).setOrigin(0); L.add(dim); const vg=this.add.graphics(); for(let k=0;k<8;k++)vg.lineStyle(40,0x000000,.07).strokeRect(-20+k*6,-20+k*6,W+40-k*12,H+40-k*12); L.add(vg);
    const cx=W/2,cy=H*.30,R=Math.min(W*.42,H*.21,170),ring=this.add.container(cx,cy),rg=this.add.graphics(); rg.lineStyle(3,0xff8fb0,.85).strokeCircle(0,0,R).lineStyle(1.5,0xffd166,.6).strokeCircle(0,0,R*.82).lineStyle(1,0xff8fb0,.35).strokeCircle(0,0,R*1.12);
    for(let i=0;i<12;i++){ const a=i*TAU/12; rg.fillStyle(0xffd166,.9).fillPoints([{x:Math.cos(a)*R,y:Math.sin(a)*R-6},{x:Math.cos(a)*R+5,y:Math.sin(a)*R},{x:Math.cos(a)*R,y:Math.sin(a)*R+6},{x:Math.cos(a)*R-5,y:Math.sin(a)*R}],true); }
    for(let i=0;i<3;i++){ const a=i*TAU/3; rg.lineStyle(1.5,0xff8fb0,.5).lineBetween(Math.cos(a)*R*.82,Math.sin(a)*R*.82,Math.cos(a+TAU/3)*R*.82,Math.sin(a+TAU/3)*R*.82); }
    if(this.realTex?.('fx96_vault_ring')){ rg.setVisible(false); ring.add(this.add.image(0,0,'fx96_vault_ring').setDisplaySize(R*2.3,R*2.3)); }   /* v8.3.29 ใบ 96 วงพิธี */
    ring.add(rg); L.add(ring); this.tweens.add({targets:ring,angle:360,duration:16000,repeat:-1}); this.tweens.add({targets:rg,alpha:{from:.55,to:1},duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    const glow=this.add.circle(cx,cy,R*.55,0xff5c8a,.16); L.add(glow); this.tweens.add({targets:glow,scale:{from:.85,to:1.15},alpha:{from:.1,to:.28},duration:1100,yoyo:true,repeat:-1});
    { const mi=typeof MC86_ORDER!=='undefined'&&this.realTex?.('mc86_faces')?MC86_ORDER.indexOf(o.type):-1; L.add(mi>=0?this.add.image(cx,cy-20,'mc86_faces',mi).setDisplaySize(84,84):this.add.text(cx,cy-12,'⚖️',{fontSize:'44px'}).setOrigin(.5)); } L.add(this.add.text(cx,cy+34,(o.type==='ultimatum'?'Dare':'Vault Altar')+' · Round '+S.r+'/'+S.rounds,{fontFamily:F,fontStyle:'bold',fontSize:'15px',color:'#ffe08a',stroke:'#1a0f1e',strokeThickness:4}).setOrigin(.5));
    L.add(this.add.text(cx,H*.54,'Choose a curse · time is frozen',{fontFamily:F,fontSize:'12px',color:'#e6d6f0',stroke:'#1a0f1e',strokeThickness:3}).setOrigin(.5));
    const cw=Math.min(112,(W-40)/3),ch=Math.min(128,H*.26),y0=H*.73,zones=[];
    const risk=this.ultTier(S.r).label;
    const note=this.add.text(cx,H*.92,'☠ '+S.r+'  '+(risk||'First curse · no extra penalty'),{fontFamily:F,fontSize:'13px',color:'#ffd4de',align:'center',wordWrap:{width:W-18}}).setOrigin(.5);
    L.add(note);
    S.offer.forEach((c,i)=>{ const x=W/2+(i-1)*(cw+10),win=Math.round((S.base||0)*(1+.5*S.r)*((S.mult||1)+c.v)),card=this.add.container(x,y0),g=this.add.graphics();
      g.fillStyle(0x2a1030,.97).fillRoundedRect(-cw/2,-ch/2,cw,ch,12).lineStyle(2.5,0xff8fb0,1).strokeRoundedRect(-cw/2,-ch/2,cw,ch,12).lineStyle(1,0xffd166,.5).strokeRoundedRect(-cw/2+4,-ch/2+4,cw-8,ch-8,9);
      const ci=typeof ULT_CURSES!=='undefined'?ULT_CURSES.findIndex(q=>q.id===c.id):-1,pk=ci>=6?'ult85_curse_pads':'ult_curse_pads',ca=ci>=0&&this.realTex?.(pk);
      card.add([g,ca?this.add.image(0,-34,pk,ci>=6?ci-6:ci).setDisplaySize(48,48):this.add.text(0,-34,c.em,{fontSize:'30px'}).setOrigin(.5),this.add.text(0,4,c.name,{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#ffffff',align:'center',wordWrap:{width:cw-12}}).setOrigin(.5),this.add.text(0,38,'Win: 🍬 +'+win,{fontFamily:F,fontSize:'11px',color:'#ffe08a'}).setOrigin(.5)]);
      card.setScale(.6).setAlpha(0); L.add(card); this.tweens.add({targets:card,scale:1,alpha:1,duration:260,delay:120*i,ease:'Back.out'}); this.tweens.add({targets:g,alpha:{from:1,to:.75},duration:700,yoyo:true,repeat:-1,delay:400+i*150}); zones.push({x,y:y0,c,card}); });
    try{ Sfx.bossWarn?.(); this.a12?.('tr_curse_pick',.35,.3); }catch(e){}
    let done=false,delay;
    const shutdown=()=>close(false);
    const close=(resume=true)=>{
      if(S.cancelCurse!==close)return;
      S.cancelCurse=null; S.popupOn=false; done=true;
      this.input?.off?.('pointerdown',onTap); this.events?.off?.('shutdown',shutdown);
      delay?.remove?.(false); L.destroy();
      if(resume&&this.state==='cinematic'){this.state=prev==='cinematic'?'play':prev;this.physics?.resume?.();}
    };
    const t0=this.time?.now||0,onTap=p0=>{ if(done||!p0||this.state!=='cinematic')return; if((this.time?.now||0)-t0<450)return; const k=(typeof RENDER_DPR!=='undefined'&&RENDER_DPR)||1,px=p0.x/k,py=p0.y/k; const z=zones.find(z=>Math.abs(px-z.x)<=cw/2+6&&Math.abs(py-z.y)<=ch/2+6); if(!z)return; done=true; this.input?.off?.('pointerdown',onTap);
      this.tweens.add({targets:z.card,scale:1.18,duration:160,yoyo:true}); this.screenFlash?.(0xff8fb0,.18,220);
      delay=this.time.delayedCall(260,()=>{
        if(S.cancelCurse!==close)return;
        const stacked=this._stack?.o===o,valid=this.state==='cinematic'&&!o.done&&S.phase==='pick'&&(stacked||this.waveObjective===o);
        close(); if(!valid)return;
        S.offer=null;
        const go=()=>this.ultStartFight(o,S,z.c);
        if(stacked)this.stackRun(go);else go();
      }); };
    S.cancelCurse=close; this.events?.once?.('shutdown',shutdown);
    this.input?.on?.('pointerdown',onTap); }
  // Explicit touch choice for Trial/Vault. Walking across the arena cannot spend the pot.
  ultDecisionOpen(o,S){
    if(S.decision||!this.add?.container||!this.camUI||!this.time?.addEvent||this.state!=='play')return false;
    const L=this.camUI(this.add.container(0,0).setDepth(132)),art=this.add.container?.(0,0),G=this.add.graphics(),F='NunitoUI, sans-serif',prev=this.state;
    L.setScrollFactor?.(1); const dim=this.realTex?.('pop126_frame')?this.add.rectangle(0,0,this.W,this.H,0x0a0410,.72).setOrigin(0):null; if(dim)L.add(dim); if(art)L.add(art); L.add(G); this.physics?.pause?.(); this.state='cinematic';
    const txt=(s,px,c)=>{const t=this.add.text(0,0,s,{fontFamily:F,fontStyle:'bold',fontSize:px+'px',color:c,align:'center'}).setOrigin(.5); L.add(t); return t;};
    const nextCurse=(typeof ULT_CURSES==='undefined'?[]:ULT_CURSES).filter(c=>!S.curses?.includes(c.id)).reduce((lo,c)=>Math.min(lo,c.v*this.ultScale(S.r+1)),Infinity),
      nextPay=Math.round(S.base*(1+.5*(S.r+1))*(S.mult+(Number.isFinite(nextCurse)?nextCurse:0)));
    const title=txt('Round '+S.r+'/'+S.rounds+' cleared',20,'#ffe08a'),sub=txt(nextPay>0?'Next win: at least 🍬 +'+nextPay:'Choose what happens to your pot',13,'#e8d9f0'),
      a=txt('Take & leave',16,'#fff'),b=txt('Risk the next round',16,'#fff'),pot=txt('🍬 '+S.pot+(S.boxes?'   🎁 ×'+S.boxes:''),16,'#f4ffe9'),
      loss=txt('Fail: keep 🍬 '+Math.floor(S.pot/2)+(S.boxes?'   🎁 ×'+Math.floor(S.boxes/2):''),14,'#ffebf4'),tip=txt('',12,'#e8d9f0');
    const warning=txt(this.ultTier?.(S.r+1)?.label||'',11,'#ffb9c6');
    const now=this.time.now||0,D=S.decision={L,prev,now,until:now+8000,z:[],w:0,h:0};
    const fit=()=>{const W=this.W,H=this.H;if(W<200||H<210||D.w===W&&D.h===H)return; D.w=W;D.h=H;
      const pw=Math.min(W-20,326),h=Math.min(H-12,268),bh=this.popHeadH?.('pop126_trial_decide',pw-20,H-36-h)||0,x=W/2,y=H/2+bh/2,hb=Math.min(52,h*.21),bw=pw-28,ty=y-h/2-bh; art?.removeAll?.(true); dim?.setSize?.(W,H); const fp=art&&this.popFrame?.(art,x-pw/2-6,ty-6,pw+12,h+bh+20); if(bh){ this.popHead(art,'pop126_trial_decide',x-pw/2+10,ty+10,pw-20,bh); if(fp)this.popFrame(art,x-pw/2-6,ty-6,pw+12,h+bh+20,1); }
      G.clear(); if(!fp)G.fillStyle(0x0a0410,.72).fillRect(0,0,W,H).fillStyle(0x25162f,1).fillRoundedRect(x-pw/2,y-h/2,pw,h,16).lineStyle(2,0xff8fb0,.9).strokeRoundedRect(x-pw/2,y-h/2,pw,h,16);
      title.setPosition(x,y-h*.36);sub.setPosition(x,y-h*.24);tip.setPosition(x,y+h*.43);warning.setPosition(x,y+h*.35);if(warning.width>bw)warning.setScale(bw/warning.width);
      D.z=[{y:y-h*.035,act:'take',color:0x3a684d},{y:y+h*.195,act:'go',color:0x8d3b67}].map(z=>({...z,x,w:bw,h:hb}));
      D.z.forEach(z=>{G.fillStyle(z.color,1).fillRoundedRect(x-bw/2,z.y-hb/2,bw,hb,10);});
      a.setPosition(x,D.z[0].y-hb*.18);pot.setPosition(x,D.z[0].y+hb*.18);
      b.setPosition(x,D.z[1].y-hb*.18);loss.setPosition(x,D.z[1].y+hb*.18);
    };
    const choose=act=>{
      if(S.decision!==D||this.state!=='cinematic'||S.phase!=='decide')return;
      const stacked=this._stack?.o===o;if(!stacked&&this.waveObjective!==o){this.ultDecisionClose(S);return;}
      this.ultDecisionClose(S);
      const apply=()=>{this.a12?.(act==='take'?'tr_take':'tr_risk',.45,.3);const P=this.player;if(P)this.artFx?.(act==='take'?'vfx78_trial_take':'vfx78_trial_risk',P.x,P.y,160);if(act==='take')this.ultFinish(o,S,'take');else this.ultNextPick(o,S);};
      if(stacked)this.stackRun(apply);else apply();
    };
    D.tap=p=>{if(!p||(this.time.now||0)-D.now<350)return;fit();const k=(typeof RENDER_DPR!=='undefined'&&RENDER_DPR)||1,x=p.x/k,y=p.y/k;
      const z=D.z.find(q=>Math.abs(x-q.x)<=q.w/2&&Math.abs(y-q.y)<=q.h/2);if(z)choose(z.act);};
    D.shutdown=()=>this.ultDecisionClose(S,false);
    this.input?.on?.('pointerdown',D.tap);this.events?.once?.('shutdown',D.shutdown);fit();
    const step=()=>{if(S.decision!==D)return;fit();const left=D.until-(this.time.now||0);tip.setText('No choice = take the pot ('+Math.max(0,Math.ceil(left/1000))+'s)');if(left<=0)choose('take');};
    D.timer=this.time.addEvent({delay:125,loop:true,callback:step});step();return true;
  }
  ultDecisionClose(S,resume=true){const D=S?.decision;if(!D)return;S.decision=null;this.input?.off?.('pointerdown',D.tap);this.events?.off?.('shutdown',D.shutdown);D.timer?.remove?.(false);D.L?.destroy?.();
    if(resume&&this.state==='cinematic'){this.state=D.prev;this.physics?.resume?.();}}
  ultPadsClear(S){ this.ultDecisionClose?.(S); for(const pd of S.pads||[])for(const q of pd.objs){ this.tweens.killTweensOf(q); q.destroy(); } S.pads=[]; }
  ultSetup(o,S,rounds){ const q=this.objectivePosition(0,1,170,240),si=this.stageIndex||0,tier=(this._recipe&&this._recipe.tier)||0; Object.assign(S,{x:q.x,y:q.y,rounds,r:0,curses:[],mult:1,pot:0,boxes:0,phase:'pick',pads:[],base:Math.round((10+3*Math.max(si,8)+tier*4)*(this.diffMul?.().reward||1))});
    S.altar=this.sigArt('ult_altar',0,q.x,q.y+44,110,'⚖️',46,q.y); S.ring=this.sigAdd(this.add.circle(q.x,q.y,230,0xffd166,.04).setStrokeStyle(3,0xffd166,.45).setDepth(q.y-4)); if(this.artSpr('ult_circle',q.x,q.y,470,0,{depth:q.y-3}))S.ring.setStrokeStyle(0); o._ocDone=true; this.ultNextPick(o,S); }
  ultNextPick(o,S){ S.r++; S.phase='pick'; this.ultPadsClear(S); o._ultSec=false; o.target=1; o.progress=0; o.name=(o.type==='ultimatum'?'Dare':'Vault Altar')+' · Round '+S.r+'/'+S.rounds; o.desc='Walk onto a curse stone — curses stack every round';
    const all=ULT_CURSES.filter(c=>!S.curses.includes(c.id)),pick=Phaser.Utils.Array.Shuffle(all.slice()).slice(0,3).map(c=>({...c,v:c.v*this.ultScale(S.r)}));
    if(o.type==='vaultAltar'||(o.type==='ultimatum'&&typeof ULT_POPUP!=='undefined'&&ULT_POPUP)){ S.offer=pick; S.pickT=S.r>1?0:.6; o.desc='Choose a curse — curses stack every round';   /* v8.3.188 ไม่ต้องเดินไปแท่น · รอบแรกหน่วง .6 วิ ให้เห็นชื่อภารกิจ */   /* v8.3.130 Fun Audit (เจ้าของ): Ultimatum ใช้ popup หยุดเวลาแบบ Vault Altar (ไม่เหยียบแท่นผิดตอนหลบ) */ this.ultLadder(S); this.renderWaveObjectiveHUD?.(); return; }   /* v8.3.25 เจ้าของ: Vault Altar = popup เลือกคำสาป เวลาหยุด */
    pick.forEach((c,i)=>{ const a=-Math.PI/2+(i-1)*1.05,x=S.x+Math.cos(a)*165,y=S.y+Math.sin(a)*165+40,pd=this.ultPad(x,y,c.em,c.name+'\nWin: 🍬 +'+Math.round((S.base||0)*(1+.5*S.r)*((S.mult||1)+c.v)),0xff8fb0);   /* v8.2.27 เจ้าของ: บอก 🍬 ที่จะได้จริงแทน % */ pd.c=c; S.pads.push(pd); });
    this.showBanner?.('⚖️ Round '+S.r+'/'+S.rounds+' · choose a curse','Pot: 🍬 '+S.pot+(S.boxes?' · 🎁 ×'+S.boxes:''),1600); this.ultLadder(S); this.renderWaveObjectiveHUD?.(); }
  ultStartFight(o,S,c){ if(o.done||S.phase!=='pick'||S.curses.includes(c.id))return; this.missionMusic?.('bgm_m_trial'); this.a12?.('tr_curse_pick',.45,.3); S.curses.push(c.id); S.mult+=c.v; S.tier=this.ultTier(S.curses.length); if(c.id==='noheal')S.noHeal=true; this.ultPadsClear(S); const G=ULT_GOALS[(S.r+Math.floor(Math.random()*ULT_GOALS.length))%ULT_GOALS.length]; S.goal=G; S.phase='fight'; S.t=G==='slay'?28:22; S.kills=0; S.altHp=300; S.seeds=[]; S.cd={};
    o._ultSec=G!=='slay'&&G!=='collect'; o.target=G==='slay'?14+S.r*4:G==='collect'?5:20; o.progress=0; o.name=(o.type==='ultimatum'?'Dare':'Vault Altar')+' · R'+S.r+' · '+{survive:'Hold the circle',slay:'Slay',defend:'Defend the altar',collect:'Grab the seeds'}[G];
    if(G==='collect')this.ultSeed(S); if(c.id==='elite')this.sigSpawnAt(S.x+200,S.y,true); this.screenFlash?.(0xff8fb0,.12,200); this.artFx?.('vfx78_trial_curse',S.x,S.y,200); if(typeof Sfx!=='undefined')Sfx.bossWarn?.();
    this.showBanner?.(c.em+' '+c.name+' · '+o.name.split(' · ').pop(),G==='slay'?'Defeat '+o.target+' in '+S.t+'s':G==='collect'?'Grab 5 seeds in '+S.t+'s':G==='defend'?'Keep the altar alive for 20s':'Stay inside the gold circle for 20s',1800); this.renderWaveObjectiveHUD?.(); }
  ultLadder(S){ if(!S.lad&&this.add?.text)S.lad=this.sigAdd(this.add.text(S.x,S.y-230,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'16px',color:'#fff4dc',stroke:'#1a0f1e',strokeThickness:4,align:'center'}).setOrigin(.5).setDepth(S.y+8)); let t=''; for(let i=1;i<=S.rounds;i++)t+=(i<S.r||(i===S.r&&S.phase==='decide')?'✅':i===S.r?'⚔️':i===S.rounds?'👑':'▫️')+' '; S.lad?.setText(t.trim()+'\n🍬 '+S.pot+(S.boxes?'  🎁×'+S.boxes:'')); }   // v8.2.19 แถบขั้นรางวัลเหนือแท่น
  ultSeed(S){ const a=Math.random()*TAU,r=80+Math.random()*170; S.seed={x:S.x+Math.cos(a)*r,y:S.y+Math.sin(a)*r}; S.seed.o=this.sigArt('ult_seed',0,S.seed.x,S.seed.y,34,'🌰',26); }
  ultCurseTick(dt,S){ const p=this.player,cd=S.cd,has=id=>S.curses.includes(id),tick=(id,every,f)=>{ if(!has(id))return; every/=this.ultScale(S.curses.length); cd[id]=(cd[id]??every)-dt; if(cd[id]<=0){ cd[id]=every; f(); } };
    tick('swarm',1.4,()=>{ for(let k=0;k<2;k++){ const a=Math.random()*TAU; this.sigSpawnAt(p.x+Math.cos(a)*300,p.y+Math.sin(a)*300); } });
    tick('elite',7,()=>{ const a=Math.random()*TAU; this.sigSpawnAt(p.x+Math.cos(a)*320,p.y+Math.sin(a)*320,true); });
    tick('bombs',2.6,()=>{ this.spawnHazard?.(p.x+(Math.random()-.5)*120,p.y+(Math.random()-.5)*120,58,Math.round(8+(this.stageIndex||0)*1.6),0xff8fb0); });
    tick('shots',3.6,()=>{ const n=10,gap=Math.floor(Math.random()*n); for(let i=0;i<n;i++){ if(i===gap||i===(gap+1)%n)continue; const a=i*TAU/n; this.foeShot?.(p.x+Math.cos(a)*270,p.y+Math.sin(a)*270,a+Math.PI,220,Math.round(8+(this.stageIndex||0)*1.5),0xff8fb0,.9); } });
    tick('drain',1,()=>{ if(p.hp>p.maxhp*.25)p.hp-=p.maxhp*.015; });
    tick('ghosts',4.5,()=>{ const a=Math.atan2(p.vy||p.body?.velocity?.y||0,p.vx||p.body?.velocity?.x||1)+Math.PI,e=this.sigSpawnAt(p.x+Math.cos(a)*260,p.y+Math.sin(a)*260,false,'fast'); if(e){ e.setTint?.(0xe8e8ff); e.tintColor=0xe8e8ff; e.setAlpha?.(.7); } });   // v8.2.19 ผีหิวโผล่ข้างหลัง
    tick('quake',5,()=>{ const a=Math.random()*Math.PI,dm=Math.round(8+(this.stageIndex||0)*1.5); for(let k=-3;k<=3;k++)this.spawnHazard?.(p.x+Math.cos(a)*k*70,p.y+Math.sin(a)*k*70,46,dm,0xff8f4d); }); }   // v8.2.19 แนวแผ่นดินไหวผ่านตัว
  ultTick(dt,o,S){ const p=this.player; if(!p)return; S.t=(S.t||0); if(S.phase!=='done')this.sideTag?.(o,'⚖️ '+Math.max(1,S.r)+'/'+S.rounds+'  ☠ '+(S.curses?.length||0)+'  🍬 '+S.pot+(S.boxes?' 🎁×'+S.boxes:''),'#ffe08a');   /* v8.3.131 เจ้าของ: ป้ายขวาแบบภารกิจรองอื่น */
    if(S.phase==='pick'&&S.offer){ S.pickT=(S.pickT||0)-dt; if(!S.popupOn&&S.pickT<=0)this.ultCursePopup(o,S); return; }
    if(S.phase==='pick'){ for(const pd of S.pads)if(this.dist(p.x,p.y,pd.x,pd.y)<52){ this.ultStartFight(o,S,pd.c); break; } return; }
    if(S.phase==='decide'){ if(S.decision||this.ultDecisionOpen?.(o,S))return; S.dt-=dt;if(S.dt<=0)this.ultFinish(o,S,'take');return; }
    if(S.phase!=='fight')return;
    if(S.curses.length>=4&&this.camUI&&!S.curseEdge){
      S.curseEdge=this.camUI(this.add.graphics().setDepth(98));
      S.curseEdge.lineStyle(10,0xff4055,.6).strokeRect(0,0,this.W,this.H);
    }
    S.t-=dt; this.ultCurseTick(dt,S); const G=S.goal,g=this.objNodeG; g?.clear(); if(S.r>=S.rounds)this.finaleHorde?.(o,S,G==='survive'||G==='defend'?o.target-o.progress:99,!(G==='survive'||G==='defend')&&o.progress>=o.target*.5);
    if(G==='survive'){ const inside=this.dist(p.x,p.y,S.x,S.y)<230; if(inside)o.progress=Math.min(o.target,o.progress+dt); S.ring.setFillStyle(0xffd166,inside?.12:.04); }
    else if(G==='defend'){ let att=0; this.enemies.children.iterate(e=>{ if(e&&e.active&&!e.isBoss&&this.dist(e.x,e.y,S.x,S.y)<120)att++; }); S.altHp-=att*3*dt; if(this.dist(p.x,p.y,S.x,S.y)<130)S.altHp=Math.min(300,S.altHp+10*dt); o.progress=Math.min(o.target,o.progress+dt);
      g?.fillStyle(0x190b24,.8).fillRoundedRect(S.x-50,S.y-70,100,8,4).fillStyle(S.altHp<100?0xff5f7a:0xffd166,.95).fillRoundedRect(S.x-48,S.y-68,96*Math.max(0,S.altHp/300),4,2); if(S.altHp<=0)return this.ultFinish(o,S,'fail'); }
    else if(G==='collect'){ if(S.seed&&this.dist(p.x,p.y,S.seed.x,S.seed.y)<40){ S.seed.o.destroy(); o.progress++; this.burst?.(S.seed.x,S.seed.y,0xffd166); if(o.progress<o.target)this.ultSeed(S); else S.seed=null; } }
    if(o.progress>=o.target)return this.ultRoundWon(o,S); if(G!=='survive'&&G!=='defend'&&S.t<=0)return this.ultFinish(o,S,'fail'); if(this.waveObjTxt?.active&&(G==='slay'||G==='collect'))this.waveObjTxt.setText('⚖️ '+o.name+' · '+o.progress+'/'+o.target+' · '+Math.ceil(Math.max(0,S.t))+'s'); }
  ultRoundWon(o,S){ if(o.done||S.phase!=='fight')return; S.phase='decide'; S.noHeal=false; S.curses.includes('noheal')&&(S.noHeal=true); const add=Math.round(S.base*(1+.5*S.r)*S.mult); S.pot+=add; if(S.r>=2)S.boxes++; this.vfxHitRing?.(S.x,S.y,0xffd166,true); (this.a12?.('tr_round_won',.45,.3))||Sfx.orderCue?.('mission_bonus_get',.45,.3); this.floatText?.(S.x,S.y-80,'🍬 +'+add+' to the pot',0xffd166);
    if(S.r>=S.rounds)return this.ultFinish(o,S,'clear'); S.dt=8; this.ultPadsClear(S);
    o.name=(o.type==='ultimatum'?'Dare':'Vault Altar')+' · Pot 🍬 '+S.pot+(S.boxes?' 🎁×'+S.boxes:''); this.ultLadder(S); this.renderWaveObjectiveHUD?.(); this.ultDecisionOpen?.(o,S); }
  ultFinish(o,S,how){ if(o.done||S.phase==='done'||o._ultResult)return; S.phase='done'; o._finAt={x:S.x,y:S.y}; S.curseEdge?.destroy?.(); S.curseEdge=null; this.ultPadsClear(S); S.lad?.setVisible?.(false); S.noHeal=false; let pot=S.pot,boxes=S.boxes; if(how==='fail'){ this.a12?.('tr_fail',.5,.5); pot=Math.floor(pot/2); boxes=Math.floor(boxes/2); this.showBanner?.('⚖️ Dare failed','You keep half the pot',1800); } else if(how==='clear'){ boxes+=1; this.showBanner?.('👑 Dare conquered!','The whole pot is yours',2000); this.screenFlash?.(0xffd166,.25,300); }
    o._teleSugar=pot; if(pot>0){ this.sugarStage+=pot; this.sugarRun+=pot; const L0=this._lootAt; this._lootAt={x:S.x,y:S.y}; try{ this.missionLootBurst?.({type:'trial',noCur:how==='fail'},pot); }finally{ this._lootAt=L0; } }
    if(this.spawnLoot)for(let k=0;k<boxes;k++){ this._lootMinRare=true; try{ const a=k/Math.max(1,boxes)*TAU,g=this.spawnLoot(S.x+Math.cos(a)*90,S.y+Math.sin(a)*70,how==='clear'&&k===boxes-1?3:2); if(g){ if(how==='clear'&&k===boxes-1&&g.lootTier!=='legend')g.lootTier='epic'; this.lootHold?.(g,1900); } } finally{ this._lootMinRare=false; } }
    o._ultResult=how; if(how==='fail'){ this.finishTrialFailure(o,pot,boxes); return; } if(how==='take')this.showBanner?.('🎁 Dare cashed out','You took the pot',1800); o.progress=o.target; if(!o.done)this.completeWaveObjective(); }
  breachFoeArt(e){
    if(e._hmLord||e._hdLord)return;
    const species=['mite','maw','claw','eye'];
    const sp=species[Math.abs((e.x*31+e.y*17)|0)%species.length];
    const size={mite:56,maw:90,claw:70,eye:64}[sp];
    const overlay=this.artFollow?.(e,'brm_'+sp+'_walk',size);
    if(!overlay)return;
    e._brSp=sp;
    e.clearTint?.();
  }
  breachFoeDeath(e){
    const sp=e?._brSp;
    if(!sp)return;
    e._brSp=null;
    const sprite=this.artFx?.('brm_'+sp+'_death',e.x,e.y,{mite:56,maw:90,claw:70,eye:64}[sp]);
    if(sprite){
      sprite.setFlipX?.(!!e._artOv?.flipX);
      e._missionDeathArt=true;
    }
  }
  /* ===== เจ้าของอนุมัติ 29 ธ.ค.: ต้นไม้เสี่ยงโชค · เขย่าได้ 3 ครั้ง รางวัลรวม ×1 → ×2 → ×4 · โอกาสมอนออก 20/45/70% · ยืนต่อ = เขย่าต่อ เดินออก = พอ · ครบทุกต้น = ต้นไม้ยักษ์ตื่น ===== */
  stTick(dt,o,S,g,si){ g?.clear(); const N=ST_LUCK,bt=this.elapsed||0; if(S.great){ this.stGreatTick(dt,o,S,g,si); return; }
    for(const t of S.trees){ if(t.bees)t.bees.forEach((b,j)=>{ if(t.done)b?.setVisible?.(false); else b?.setPosition?.(t.x+Math.cos(bt*3.2+j*Math.PI)*52,t.y-34+Math.sin(bt*3.2+j*Math.PI)*20); });
      if(t.waitFoes&&!t.counted){ t.waitT=(t.waitT||0)+dt; t.waitFoes=t.waitFoes.filter(f=>f&&f.active); if(!t.waitFoes.length||t.waitT>=25){ t.counted=true; o.progress++; this.floatText?.(t.x,t.y-54,'🌳 Tree cleared!',0x9cff6b); } }
      if(t.done)continue;
      if(!t.n&&this._smap&&this.smapRoomOut?.(t.x,t.y)){ const q=this.wispSpots?.(1)?.[0]; if(q){ const dx=q.x-t.x,dy=q.y-t.y; t.x=q.x; t.y=q.y; t.t.setPosition(t.t.x+dx,t.t.y+dy).setDepth(q.y+52); t.shine?.setPosition?.(q.x,q.y-70); this.vfxSpawnPoof?.(q.x,q.y); } }
      if(t.shakeT>0){ t.shakeT-=dt; if(t.shakeT<=0)this.stShake(t,o,S,si); continue; }
      if(!this.sigNear(t.x,t.y,t.n?N.stay:70)){ t.hold=0; continue; }
      if(t.n){ t.hold+=dt; const k=Math.min(1,t.hold/N.hold); g?.lineStyle(6,0x1a2410,.55).strokeCircle(t.x,t.y-100,19); g?.lineStyle(6,k<.6?0x9cff6b:0xffd166,1).beginPath().arc(t.x,t.y-100,19,-Math.PI/2,-Math.PI/2+TAU*k).strokePath(); if(t.hold<N.hold)continue; }
      t.hold=0; t.shakeT=.45; this.tweens?.add?.({targets:t.t,angle:{from:-7-3*t.n,to:7+3*t.n},duration:70,yoyo:true,repeat:3,onComplete:()=>t.t?.setAngle?.(0)}); }
    if(S.trees.every(t=>t.counted&&(t.done||!(t.shakeT>0)&&!this.sigNear(t.x,t.y,N.stay))))this.stGreatWake(o,S); }
  stShake(t,o,S,si){ const N=ST_LUCK,i=t.n++,P=this.player; this.screenShake?.(90,.004+.002*i); t.shine?.setVisible?.(false);
    const finish=()=>{ t.done=true; t.t.setRotation?.(0); if(this.artIsSpr(t.t))t.t.setFrame(1); else t.t.setAlpha?.(.45); };
    if(t.kind==='hive'||t.kind==='mimic'){ finish(); t.waitFoes=[]; t.waitT=0; this.stTreeSurprise(t,si); if(!t.waitFoes.length){ t.counted=true; o.progress++; } return; }
    if(!i){ t.counted=true; o.progress++; }
    const k=N.add[i],L0=this._lootAt; let su=Math.round((4+si*1.2)*k); if(t.kind==='golden'){ if(!i){ this.stTreeSurprise(t,si); su=0; } else su=Math.round((4+si*1.2)*2.5*k); }
    if(su){ this.sugarStage+=su; this.sugarRun+=su; this._lootAt={x:t.x,y:t.y+20}; try{ this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},su); }finally{ this._lootAt=L0; } }
    if(t.kind==='candy'){ for(let q=0;q<=i;q++)this.spawnSugarCoins?.(Math.round(4+si),t); if(P?.active&&P.maxhp){ const h=Math.round(P.maxhp*.03*(i+1)); P.hp=Math.min(P.maxhp,P.hp+h); this.floatText?.(P.x,P.y-52,'💚 +'+h,0x8affb8); } }
    const bad=t.kind==='bomb'||Math.random()<N.risk[i]; if(bad)this.stTreeFoes?.(t,si); if(t.kind==='bomb')this.stBombs(t,3+2*i);
    this.floatText?.(t.x,t.y-86,(bad?'⚠ ':'🍀 ')+'×'+N.total[i],bad?0xffb36b:0x9cff6b);
    if(t.n>=N.total.length)finish(); else this.time?.delayedCall?.(420,()=>{ if(!t.done&&t.t?.active)this.floatText?.(t.x,t.y-112,'Stay: ×'+N.total[t.n]+'?',0xffe08a); }); }
  /* ผลระเบิดหล่นใส่มอนรอบต้น ไม่โดนเรา */
  stBombs(t,n){ const pop=(x,y)=>{ if(this.state!=='play')return; this.vfxHitRing?.(x,y,0xff6a4a,true); this.artFx?.('msn71_crystal_blast',x,y,150)?.setTint?.(0xff7a4a); Sfx.boom?.(); for(const q of this.finFoes?.({x,y},78)||[]){ const e=q.e,was=this._rawPctHit; if(!e.active)continue; this._rawPctHit=true; try{ this.damage(e,e.maxhp*(e.isElite?.12:.7),e.x,e.y); }finally{ this._rawPctHit=was; } } };
    for(let i=0;i<n;i++)this.time?.delayedCall?.(700+i*170,()=>{ if(this.state!=='play'||!this.player)return; const L=(this.finFoes?.(t,260)||[]).filter(q=>q.e.active),e=L.length?L[Math.floor(Math.random()*L.length)].e:null,a=Math.random()*TAU,x=e?e.x:t.x+Math.cos(a)*90,y=e?e.y:t.y+Math.sin(a)*70,b=this.camWorld(this.add.text(t.x,t.y-70,'🍒',{fontSize:'26px'}).setOrigin(.5).setDepth(90030));
      this.tweens.add({targets:b,x,duration:360}); this.tweens.add({targets:b,y:{from:t.y-120,to:y},duration:360,ease:'Quad.in',onComplete:()=>{ b.destroy(); pop(x,y); }}); }); }
  stGreatWake(o,S){ const q=(this._smap?this.wispSpots?.(1)?.[0]:null)||this.objectivePosition(0,1,150,200),real=!!this.realTex?.('st137_tree_great'),t=this.sigArt(real?'st137_tree_great':'msn71_tree',0,q.x,q.y+90,230,'🌳',96,q.y-20);
    if(!real)t.setTint?.(0xc98a5a); const sx=t.scaleX||1,sy=t.scaleY||1; t.setScale?.(sx,sy*.05); this.tweens?.add?.({targets:t,scaleY:sy,duration:900,ease:'Back.out'}); S.great={x:q.x,y:q.y,t,w:1.3,cd:1.6,n:0,e:null}; this.showBanner?.('🌳 The Great Tree wakes!','Beat it for a Gear box',1700); this.screenShake?.(500,.01); this.vfxHitRing?.(q.x,q.y,0x9cff6b,true); if(typeof Sfx!=='undefined')Sfx.bossWarn?.(); this.finaleHorde?.(o,S,0); }
  stGreatTick(dt,o,S,g,si){ const G=S.great,P=this.player; if(G.fin)return; if(G.w>0){ G.w-=dt; return; }
    if(!G.e){ const e=this.sigSpawnAt(G.x,G.y,true); if(!e){ G.w=.8; if((G.miss=(G.miss||0)+1)>8){ G.fin=true; o.progress=o.target; this.completeWaveObjective(); } return; } G.e=e; e._stMimic=true; e._stGreat=S; e._hnHold=true; e._hideOk=true; e.maxhp*=si>=5?ST_LUCK.hp:ST_LUCK.hpEarly; e.hp=e.maxhp; e.setScale?.((e.scaleX||1)*1.7); if(this.artIsSpr(G.t))G.t.setFrame(1); }
    const e=G.e; if(!e.active||e._stGreat!==S){ G.fin=true; G.t.setAlpha?.(.5); o.progress=o.target; o._finPts=S.trees.map(t=>({x:t.x,y:t.y})).concat({x:G.x,y:G.y}); this.completeWaveObjective(); return; }
    if(this._smap&&this.smapRoomOut?.(G.x,G.y)){ const q=this.wispSpots?.(1)?.[0]; if(q){ G.t.setPosition(G.t.x+q.x-G.x,G.t.y+q.y-G.y).setDepth(q.y+92); G.x=q.x; G.y=q.y; this.vfxSpawnPoof?.(q.x,q.y); } }
    e.setPosition(G.x,G.y); e.setAlpha?.(.01); const k=Math.max(0,e.hp/e.maxhp); g?.fillStyle(0x000000,.6).fillRoundedRect(G.x-52,G.y-150,104,12,6); g?.fillStyle(0x9cff6b,1); if(k>0)g?.fillRoundedRect(G.x-50,G.y-148,Math.max(8,100*k),8,4);
    G.cd-=dt; if(G.cd>0||!P)return; G.cd=2.6; const dmg=Math.round(8+si*1.1),c=0x8fbf4a; this.tweens?.add?.({targets:G.t,angle:{from:-4,to:4},duration:80,yoyo:true,repeat:2,onComplete:()=>G.t?.setAngle?.(0)});
    if(G.n++%2===0){ const a=Math.atan2(P.y-G.y,P.x-G.x); for(let i=1;i<=6;i++)this.time?.delayedCall?.(i*90,()=>{ if(e.active&&this.state==='play')this.spawnHazard?.(G.x+Math.cos(a)*i*74,G.y+Math.sin(a)*i*74,42,dmg,c); }); }
    else for(let i=0;i<5;i++){ const a=i*TAU/5+Math.random(),d=i?70+Math.random()*70:0; this.spawnHazard?.(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,42,dmg,0xff7a4a); } }
  stTreeSurprise(t,si){ const L0=this._lootAt; this._lootAt={x:t.x,y:t.y+20};   // v8.2.17 ผลของต้นไม้แต่ละแบบ
    try{ if(t.kind==='golden'){ const su=Math.round((4+si*1.2)*2.5); this.sugarStage+=su; this.sugarRun+=su; this.missionLootBurst?.({type:'tree',noCur:true,noHold:true},su); this.spawnSugarCoins?.(Math.round(6+si*1.5),t); for(let i=0;i<2;i++){ const g=this.spawnCurrencyDrop?.(t.x+(i?40:-40),t.y,'berryjam'); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1900); } } this.showBanner?.('✨ Golden tree!','Extra Sugar and Berry Jam',1100); this.vfxHitRing?.(t.x,t.y,0xffd166,true); }
      else if(t.kind==='hive'){ this.showBanner?.('🐝 A beehive!','Defeat the angry bees to clear the tree',1100); for(let k=0;k<ST_HIVE;k++){ const m=this.sigSpawnAt(t.x+(Math.random()-.5)*120,t.y+(Math.random()-.5)*90,false,'fast'); if(m){ m.setTint?.(0xffd34d); m.tintColor=0xffd34d; m._xpMul=.5; this.artFollow?.(m,'st87_bee',44); if(t.waitFoes)t.waitFoes.push(m); } } const g=this.spawnCurrencyDrop?.(t.x,t.y+10,'honeydrop'); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1900); } }
      else if(t.kind==='mimic'){ const e=this.sigSpawnAt(t.x,t.y,si>=5,si>=5?undefined:'tank'); t.t.setVisible?.(false); this.showBanner?.('🌳 It was a monster!','Beat the tree mimic for a Gear box',1200); this.screenShake?.(220,.008); if(e){ e._stMimic=true; e.setScale?.((e.scaleX||1)*1.4); e.setTint?.(0x7fbf5a); e.tintColor=0x7fbf5a; if(e.maxhp){ e.maxhp*=1.5; e.hp=e.maxhp; } if(t.waitFoes)t.waitFoes.push(e); } } }
    finally{ this._lootAt=L0; } }
  stMimicDown(e){ this._lootMinRare=true; try{ const g=this.spawnLoot?.(e.x,e.y-20,(this.stageIndex>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1900); }finally{ this._lootMinRare=false; } this.floatText?.(e.x,e.y-60,e._stGreat?'🌳 Great Tree down!':'🌳 Mimic down!',0x9cff6b); }
  sigOnKill(e){ if(this._stack&&!this._stackSwap&&!this._stack.o.done)this.stackRun(()=>this.sigOnKill(e));   // v8.2.21 แจ้งภารกิจเสริมด้วย
    const o=this.waveObjective,S=this._sig; if(e&&this._twist?.foes?.includes?.(e)&&typeof Sfx!=='undefined')Sfx.a40?.('twin_die',.45,.2);   /* v8.3.170 A40 */ if(e&&e._fogWx)e._fogWx=false; if(e&&e._fogWraith)this.fogWraithKill?.(e); if(e&&e._fogDelirium){ e._fogDelirium=false; const ca=this._cleanAir; if(ca&&ca.v2&&ca.phase==='dark'){ ca.kills=(ca.kills||0)+1; const nt=Math.min(5,1+Math.floor(ca.kills/8)); const su=1+(nt>=3?1:0); this.sugarStage=(this.sugarStage||0)+su; this.sugarRun=(this.sugarRun||0)+su; this.gainXp?.(Math.max(1,Math.round((e.xp||2)*.35))); this.vfxHitRing?.(e.x,e.y,0xc98cff,false); if(nt>(ca.tier||1)){ ca.tier=nt; this.floatText?.(this.player?.x||e.x,(this.player?.y||e.y)-75,'🌫️ Fog Tier '+nt+'! (+Loot)',0xd8a8ff); } } } if(e?._breach)this.breachFoeDeath?.(e); this.artFollowDeath?.(e); if(e&&e._stMimic){ e._stMimic=false; this.stMimicDown(e); return; } if(e&&e._hhPow&&(!e._hhOwner||e._hhOwner===S)){ e._hhPow=false;e._hhOwner=null; const mut=e._hhMut; e._hhMut=null; e._hhShell=0; if(o&&!o.done&&S&&o.type==='hungerHerald'){ S.powKills=(S.powKills||0)+1; this.floatText?.(e.x,e.y-50,'💜 +1',0xc9a6ff); if(mut){ S.mutKills=(S.mutKills||0)+1; this.hhMutDeath(e,mut,S); } } this.hhChargeRelease?.(e,true); } if(e&&e._hhMin){ e._hhMin=null; e._goTo=null; } if(e&&e._crSplit){ e._crSplit=false; if(o&&!o.done&&S&&o.type==='creepingRoots')this.crSplit(e,e._lanePath,e._laneI); } if(e&&e._srSplit){ e._srSplit=false; if(o&&!o.done&&S&&o.type==='seedRift'&&e._seedCarrier===S.tag)this.srSplit(e,S); } if(e&&e._fpTok&&this.fpOnKill(e,o,S))return; if(e&&e._lanePath){ e._lanePath=null; e._goTo=null; } if(o&&!o.done&&S&&o.type==='hungersMouth'){ this.hmOnKill(e,o,S); return; } if(e&&e._breach){ e._breach=false; e._hmLord=false; if(o&&!o.done&&S&&o.type==='hungerDomain'&&Math.random()<.35){ this.hmSplinters?.(1); S.sp=(S.sp|0)+1; } } if(o&&!o.done&&S&&o.type==='hungerSiege'){ this.hsOnKill(e,o,S); return; } if(e&&e._hdLord){ e._hdLord=false; if(o&&!o.done&&S&&o.type==='hungerDomain')this.hdDown(e,o,S); return; } if(e&&e._herald){ e._herald=false; e._goTo=null; return; } if(o&&!o.done&&S&&!S.kitchen&&o.type==='grandmasPot'){ this.gpOnKill(e,o,S); return; } if(e&&(e._ggPart||e._golem)){ if(!S||(S.golem!==e&&!S.carriers?.some(c=>c.e===e)))return; const part=e._ggPart,gol=e._golem; e._ggPart=null; e._golem=false; if(o&&!o.done&&S&&(S.kitchen||o.type==='grandmasGolem')){ if(gol)this.ggDown(e,o,S); else this.ggDropPart(S,e,part); } return; } if(o&&!o.done&&S&&(o.type==='ultimatum'||o.type==='vaultAltar')&&S.phase==='fight'&&S.goal==='slay'&&e&&!e.isBoss){ o.progress=Math.min(o.target,o.progress+(e.isElite?2:1)); return; } if(!o||o.done||!S||o.type!=='seedRift'||!e||e.isBoss)return; if(e._seedCarrier!==S.tag)return; const w=e._srWorth||1; e._srWorth=0; e._seedCarrier=null; e._goTo=null; o.progress=Math.min(o.target,o.progress+w); this.floatText?.(e.x,e.y-50,w>1?'🌰 Armored carrier ×'+w+'!':'🌰 Caught!',0x9cff6b); if(o.progress>=o.target)this.time?.delayedCall?.(0,()=>{ if(this.waveObjective===o&&!o.done)this.completeWaveObjective(); }); }
  /* v8.1.77 เจ้าของ: Survive มีอะไรให้ทำ → กล่องเสบียงตก 2 ครั้ง (30% / 65% ของเวลา) วิ่งไปเก็บ Sugar (+หัวใจบางครั้ง) */
  surviveSupply(o){ if(this._inTutorial||this.recipeMode||!this.player||!this.loots)return; const at=[.3,.65],k=o._sup||0; if(k>=at.length||o.progress<o.target*at[k])return; o._sup=k+1;
    const P=this.objectivePosition(0,1,150,240),gift=this.artSpr('msn71_supply_crate',P.x,P.y-320,80,0,{sig:false,depth:P.y+6})||this.camWorld(this.add.image(P.x,P.y-320,'gift').setScale(.8).setDepth(P.y+6)),sh=this.camWorld(this.add.ellipse(P.x,P.y+10,16,6,0x000000,.35).setDepth(P.y-1));
    this.showBanner?.('📦 Supply drop!','Grab it before the swarm does',1400); Sfx.orderCue?.('quest_focus',.3,.5);
    this.tweens.add({targets:sh,width:60,height:20,duration:650,ease:'Quad.in'});
    this.tweens.add({targets:gift,y:P.y,duration:650,ease:'Quad.in',onComplete:()=>{ gift.destroy(); sh.destroy(); if(this.state!=='play'||this.waveObjective!==o)return; this.burst?.(P.x,P.y,0xffd166); this.screenShake?.(90,.004);
      const su=Math.round(3+(this.stageIndex||0)*1.2); this.sugarStage+=su; this.sugarRun+=su; const L0=this._lootAt; this._lootAt={x:P.x,y:P.y}; try{ this.missionLootBurst?.({type:'supply',noCur:true,noHold:true},su); }finally{ this._lootAt=L0; } if(Math.random()<.5)this.dropHeal?.(P.x+30,P.y-10,'mini'); }}); }
  tickWaveObjective(dt){ this.artFollowTick?.(); this.kmFrame?.(dt);
    { const o0=this.waveObjective; if(o0&&!o0.done&&o0._armPad&&this.missionArmTick?.(o0,dt))return; }
    this.objBonusTick?.(dt);
    const o=this.waveObjective;if(!o||o.done)return;
    if(o.type==='capture'&&this._crack)this.objNodeG?.clear?.();
    this.ensureHuntTarget?.();
    this.tickWaveEvent(dt);
    // v4.87.1: กันปั๊มเลเวล — ภารกิจไม่มี timer (hunt/purge/capture) ถ้าลากนานเกิน มอนธรรมดาหยุดให้ EXP + เป้า Hunt เลิกวาร์ปหนี
    if(['hunt','purge','capture'].includes(o.type)&&!o._overtime){ o._objT=(o._objT||0)+dt; const lim=o.type==='hunt'?25*o.target+20:o.type==='purge'?30*o.target+20:Math.round(o.target*1.6+25); if(o._objT>=lim){ o._overtime=true; this.showBanner(this.usesStoryBudget?.()?'Find the objective':'⏰ Overtime!',this.usesStoryBudget?.()?'Follow the marker — progress and EXP are preserved':((typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF)?'Hunt targets stop fleeing — finish the objective!':'Enemies no longer drop EXP — finish the objective!'),1800); } }
    let huntD=Infinity;
    this.enemies.children.iterate(e=>{if(e&&e.active&&e._waveObjectiveTarget){
      // 🎯 Hunt: เป้าหมายวาร์ปหนีเมื่อเข้าใกล้ + ทิ้งกับดักไว้ที่เดิม
      if(o.type==='hunt'){const lim=WORLD/2-120;e.setPosition(...inMapPt(e.x,e.y,120));const dd=this.dist(this.player.x,this.player.y,e.x,e.y);if(dd<huntD)huntD=dd;e._huntFlee=!o._overtime&&e._hnPh==='flee'&&Math.abs(e.x)<lim-8&&Math.abs(e.y)<lim-8;}   // v8.2.22 เจ้าของ: หนีเฉพาะหลังปาของใส่ (เดิมหนีเมื่อเข้าใกล้)
      if(o.type==='hunt'&&o.progress>=o.target-1&&e.hp<e.maxhp*.5)this.finaleHorde?.(o,o,0);
      if(o.type==='hunt'&&(!o._overtime||e._hnTk||e._hnBrk>0))this.huntThrowAI(e,dt);   // v8.2.22 เจ้าของ: ตัวพิเศษเดินมาปาของใส่แล้วหนี (แทนวาร์ปหนี + พิษตามเวลา)
      if(e._objectiveMark)e._objectiveMark.setPosition(e.x,e.y-72).setDepth(e.y+8);if(e._objectiveAura)e._objectiveAura.setPosition(e.x,e.y).setDepth(e.y-1);}});
    if(o.type==='hunt'&&o._huntPhase!=='clear')this.tickHuntCurse(dt,huntD);else if(o._huntPhase==='clear')this.endHuntCurse();
    if(o.type==='survive'){o.progress=Phaser.Math.Clamp(o.target-Math.max(0,this.waveTimer),0,o.target);this.surviveSupply?.(o);if(!o._rubyTimer&&o.target>=20&&this.waveTimer>0&&this.waveTimer<=10){o._rubyTimer=true;this.rubyVoiceReact?.('timer');}}
    else if(o.type==='purge'){
      this.tickPurifyWisp(dt);
    }
    else if(o.type==='cleanAir'){
      this.tickCleanAir(dt);if(!this.waveObjective)return;
      if(!this._cleanAir?.v3)this.fogShadeTick?.(dt);   /* v8.3.27 เจ้าของ: Monster เงา (ย้ายจาก Mirror Path) = ศัตรูประจำ Clear the Fog */
    }
    else if(o.type==='defendNectar'){
      this.tickNectarGarden(dt);if(!this.waveObjective)return;
    }
    else if(o.type==='seasonCycle'){
      this.tickSeasonObjective(dt);if(!this.waveObjective)return;
    }
    else if((typeof SIG_MISSIONS!=='undefined'&&SIG_MISSIONS.includes(o.type))){
      this.sigTick(dt,o);if(!this.waveObjective)return;
    }
    else if(o.type==='capture'&&this._crack){this.tickHungerCrack(dt,o);if(!this.waveObjective)return;}
    else if(o.type==='capture'&&this._captureZone){const inside=this.dist(this.player.x,this.player.y,this._captureZone.x,this._captureZone.y)<=this._captureZone.radiusGoal;
      o.progress=Phaser.Math.Clamp(o.progress+(inside?dt:0),0,o.target);this._captureZone.setFillStyle(o.color,inside?0.24:0.10);this.tickCaptureFX(dt,inside,o);this.captureBleed?.(dt,inside,o);if(!this.waveObjective)return;if(o.progress>=o.target){this.captureDoneFX();this.completeWaveObjective();return;}}   // v5.21: ยืนในวง 25 วิจริง (ไม่มีโบนัสฆ่าแล้ว)
    if(o.type!=='purge'&&o.type!=='defendNectar'&&o.type!=='seasonCycle'&&!(o.type==='capture'&&this._crack)&&!(typeof SIG_MISSIONS!=='undefined'&&SIG_MISSIONS.includes(o.type))&&this.objNodeG)this.objNodeG.clear();   // Nectar draws its flower HP bars into the same graphics layer.
    this.renderWaveObjectiveHUD();
  }
  /* v8.3.131 เจ้าของ (โน้ต 9 ธ.ค.): ป้ายนับเล็กชิดขวาใต้แถบภารกิจ · Herald / Mouth / Vault / Hunt overtime ใช้ร่วมกัน · หายเองเมื่อภารกิจจบ */
  sideTag(o,txt,col){ if(typeof SIDE_TAG!=='undefined'&&!SIDE_TAG)return; let T=this._sideTag; this._vaultBadge?.setVisible(false); if(!o||!txt||o.done){ T?.setVisible?.(false); if(T)T._o=null; return; } if(!this.add?.text||!this.W)return;
    if(!T||T.active===false){ T=this._sideTag=this.add.text(0,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'13px',color:'#fff4dc',stroke:'#1a0f1e',strokeThickness:3,backgroundColor:'rgba(23,19,32,0.78)',padding:{x:7,y:3}}); T.setOrigin?.(1,0); T.setScrollFactor?.(1); T.setDepth?.(54); this.camUI?.(T); }
    const b=this.waveObjBar,y=Math.round(b&&b.visible?b.y+10:(this._pad||8)+HUD_ROWS.objective+24);
    if(T.text!==txt){ const grow=T._o===o&&T.text; T.setText?.(txt); if(grow)this.tweens?.add?.({targets:T,scale:{from:1.14,to:1},duration:200,ease:'Back.out'}); }
    T._o=o; T.setColor?.(col||'#fff4dc'); T.setPosition?.(this.W-10,y); T.setVisible?.(true);
    if(o.type==='vaultAltar'&&this.realTex?.('side_a_icons')&&T.x-T.width>26){
      if(!this._vaultBadge?.active)this._vaultBadge=this.camUI(this.add.image(0,0,'side_a_icons',35).setDisplaySize(20,20).setDepth(54));
      this._vaultBadge.setPosition(T.x-T.width-12,y+10).setVisible(true);
    }
  }
  /* v8.3.131 Fun Audit: ป้ายเล็กที่ขอบจอชี้ของนอกจอ (ตัวถือชิ้น Golem) · สูงสุด 4 ป้าย */
  missionEdgeMarks(pts){ const L=this._edgeMarks||(this._edgeMarks=[]),cam=this.cameras?.main,wv=cam?.worldView; let k=0;
    if(pts&&wv&&wv.width&&this.add?.text)for(const q of pts){ if(k>=4)break; if(!q||q.x==null)continue; const sx=(q.x-wv.x)/wv.width*this.W,sy=(q.y-wv.y)/wv.height*this.H; if(sx>8&&sx<this.W-8&&sy>8&&sy<this.H-8)continue;
      let T=L[k]; if(!T||T.active===false){ T=L[k]=this.add.text(0,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'18px',stroke:'#1a0f1e',strokeThickness:4,backgroundColor:'rgba(23,19,32,0.7)',padding:{x:4,y:2}}); T.setOrigin?.(.5); T.setScrollFactor?.(1); T.setDepth?.(54); this.camUI?.(T); }
      const m=34,top=(this._pad||8)+150; T.setText?.(q.em||'❗'); T.setPosition?.(Phaser.Math.Clamp(sx,m,this.W-m),Phaser.Math.Clamp(sy,top,this.H-150)); T.setVisible?.(true); k++; }
    for(;k<L.length;k++)L[k]?.setVisible?.(false); }
  renderWaveObjectiveHUD(){
    const o=this.waveObjective; if(this._sideTag&&this._sideTag._o&&this._sideTag._o!==o)this.sideTag(null); if(o&&o._overtime&&!o.done&&!this.usesStoryBudget?.()&&!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))this.sideTag(o,'⏰ EXP ✕ · finish it!','#ff9b9b');   /* v8.3.131 Fun Audit: บอกตรง ๆ ว่า overtime ไม่ได้ EXP */
    if(!o||o.done){ this.sideTag(null); this.missionEdgeMarks?.(null);for(const q of [this.waveObjTxt,this.waveObjBg,this.waveObjBar])if(q)q.setVisible(false);this.syncSeasonIcons?.(null);return;}
    const frac=Phaser.Math.Clamp(o.progress/Math.max(1,o.target),0,1),value=o.type==='hungerHerald'?'Defeat the marked foes':o._v3?Math.max(0,o.target-Math.floor(o.progress))+'s · 👻 '+(this._cleanAir?.kills||0)+' · +'+Math.round((this.fogWxPct?.(this._cleanAir)||0)*100)+'%':o._v2?Math.floor(o.progress)+' / '+o.target+' 🌟':(o.type==='capture'&&this._crack)?this.hungerCrackHud(frac):o.type==='survive'?Math.ceil(Math.max(0,this.waveTimer))+'s':(o.type==='capture'||o.type==='cleanAir'||o.type==='defendNectar'||o.type==='lastLight'||o._ultSec)?o.progress.toFixed(1)+' / '+o.target+'s':(o.type==='seasonCycle'?this.stormHudText(o,this.realTex?.('ui_c24_season_icons')):Math.floor(o.progress)+' / '+o.target);
    const step=o._huntPhase?'Step '+(o.progress*2+(o._huntPhase==='clear'?1:2))+'/'+(o.target*2)+' · '+(o._huntPhase==='clear'?'Clear '+o._huntKills+'/'+o._huntKillGoal:'Defeat marked Elite'):(o.type==='fill'&&this.usesStoryBudget?.()?'Step 1/2 · Defeat '+Math.floor(o.progress)+'/'+o.target:null);
    const bw=Math.min(230,this.W-84),vm=this._v83Mission&&this._v83Mission.o===o&&this._v83Mission.until!=null?Math.ceil(Math.max(0,this._v83Mission.until-(this.elapsed||0))):null,vmTag=vm!=null&&o.type!=='survive'&&o.type!=='hungerHerald'&&!o._v3?' · '+vm+'s':'',txtCol=vm!=null&&vm<=10?(vm<=5?'#ff5f7a':'#ffb347'):'#'+o.color.toString(16).padStart(6,'0');
    this.waveObjTxt.setText((step||(o.type==='seasonCycle'?value:(o.emoji+' '+o.name+' · '+value)))+vmTag+(this.objBonusTag?.(o)||'')).setVisible(true).setColor(txtCol);this.waveObjBg.setVisible(true);this.waveObjBar.setVisible(true).setFillStyle(vm!=null&&vm<=10?0xff7b4d:o.color);this.waveObjBar.width=Math.max(2,bw*(o._huntPhase?(o.progress*2+(o._huntPhase==='elite'?1:o._huntKills/o._huntKillGoal))/(o.target*2):(o.type==='fill'&&this.usesStoryBudget?.()?frac/2:frac)));
    if(this.state==='play'&&this.player&&o.target>=2&&frac<1){ if(!o._ms50&&frac>=.5){ o._ms50=true; this.floatText?.(this.player.x,this.player.y-84,'✨ Halfway!',0xffe08a); this.tweens?.add?.({targets:this.waveObjBar,scaleY:{from:1.5,to:1},duration:260}); } const isTime=o._ultSec||['survive','capture','cleanAir','defendNectar','lastLight'].includes(o.type); if(!o._msAlmost&&(frac>=.85||(!isTime&&o.target-o.progress<=1))){ o._msAlmost=true; this.floatText?.(this.player.x,this.player.y-84,'🔥 Almost done!',0xffb347); this.tweens?.add?.({targets:this.waveObjTxt,scale:{from:1.1,to:1},duration:280,ease:'Back.out'}); } }
    this.syncSeasonIcons?.(o);
    const now=Date.now(); if(!this._objPulseAt)this._objPulseAt=now; if(now-this._objPulseAt>12000){ this._objPulseAt=now; this.tweens.add({targets:this.waveObjTxt,scale:{from:1.04,to:1},duration:450,ease:'Back.out'}); const wo=this.waveObjective; if(wo&&!wo.done&&!this._ruby&&(now-(this._rubyRemAt||0)>24000)){ this._rubyRemAt=now; const tp=RUBY_TIPS[wo._huntPhase?'huntClear':wo.type]; if(tp&&tp.short&&this.rubySay){ if((this._tipNew||{})[wo._huntPhase?'huntClear':wo.type])this.rubySay(tp.short+(wo.target&&wo.type!=='seasonCycle'&&wo.type!=='hungerHerald'?'  ·  '+Math.floor(wo.progress)+'/'+wo.target:''),2600,{face:'cheer'}); } else if(!this._speech)this.showSpeechBubble(wo.emoji+' '+wo.name+' · '+(wo.target?Math.floor(wo.progress)+'/'+wo.target:''),2400); } }   // v5.71 เตือนภารกิจทุก 12 วิ · v8.3.243 Ruby เตือนเฉพาะด่านที่เพิ่งสอนภารกิจนั้นครั้งแรก
  }
  /* v7.8.32 ไอคอนฤดู (อาร์ต A10) หน้าข้อความภารกิจ Season Storm: แถวบน=ยังไม่ผ่าน 0–3 · ผ่านแล้ว 4–7 */
  syncSeasonIcons(o){const T=this.waveObjTxt;if(!T)return;const on=!!(o&&o.type==='seasonCycle'&&o.storm&&T.visible&&this.realTex?.('ui_c24_season_icons'));
    if(!on){if(this._seasonIcons)for(const i of this._seasonIcons)i.setVisible(false);if(this._seasonIconsOn){this._seasonIconsOn=false;T.setOrigin(.5,0).setX(this.W/2).setFontSize(12).setWordWrapWidth(this.W-54);}return;}
    if(!this._seasonIcons?.every(i=>i.active))this._seasonIcons=[0,1,2,3].map(()=>{const i=this.add.image(0,0,'ui_c24_season_icons',0).setScrollFactor(1).setDepth(54);this.camUI(i);return i;});
    const sz=16,gap=2,iw=4*sz+3*gap;T.setFontSize(11).setWordWrapWidth(this.W-54-iw-6);const total=iw+6+T.width,x0=this.W/2-total/2,cy=T.y+T.height/2;this._seasonIconsOn=true;T.setOrigin(0,0).setX(x0+iw+6);
    this._seasonIcons.forEach((im,k)=>{const cur=o.storm.cur&&o.storm.cur.idx===k&&!o.storm.passed[k];im.setTexture('ui_c24_season_icons',o.storm.passed[k]?4+k:k).setDisplaySize(cur?sz+4:sz,cur?sz+4:sz).setPosition(x0+sz/2+k*(sz+gap),cy).setVisible(true);});}
  /* v8.1.50 เจ้าของ: เป้ารองต่อภารกิจ (แบบ Deep Rock) · ทำได้ = EXP +50% ของรางวัลคลื่น + Sugar +50% · ไม่มีในบทสอน/Fill */
  /* v8.3.24 เจ้าของ: ต้นไม้สั่นแล้วมีมอนออกมา · บางครั้งทยอยออก บางครั้งโผล่ทีเดียว */
  stTreeFoes(t,si){ const P=this.player; if(!P||!t)return; const n=3+Math.floor((si||0)/3),burst=Math.random()<.5,one=k=>{ if(this.state!=='play'||!this.player)return; const a=k*TAU/n+Math.random()*.4,x=t.x+Math.cos(a)*60,y=t.y+Math.sin(a)*40,ang=Math.atan2(y-P.y,x-P.x),dist=Math.max(70,Math.hypot(x-P.x,y-P.y)); this.spawnEnemy(k%3===2?'fast':'basic',ang,dist,true); };
    if(burst){ for(let k=0;k<n;k++)one(k); this.vfxHitRing?.(t.x,t.y,0xc9e07a,true); this.floatText?.(t.x,t.y-70,'Ambush!',0xffd166); }
    else for(let k=0;k<n;k++)this.time?.delayedCall?.(350*k,()=>one(k)); }
  objBonusInit(o,planned){ const B={survive:['Take 5 hits or fewer','hits',5],hunt:['Catch them before Overtime','overtime'],purge:['Let no raider reach the Wisp','wisp'],capture:this._crack?['Finish the final hole','crackClear']:['Never bleed outside the ring','bleed'],cleanAir:typeof CLEANAIR_V3!=='undefined'&&CLEANAIR_V3?['Take 8 hits or fewer','hits',8]:['Stay in clean air (3s outside max)','out',3],defendNectar:['Don’t lose a flower','flower'],seasonCycle:['Take 8 hits or fewer','hits',8],breakRoots:['Take 6 hits or fewer','hits',6],seedRift:['Never let the rift close','rift'],shakeTrees:['Take 6 hits or fewer','hits',6],mirrorPath:['Take 6 hits or fewer','hits',6],vaultAltar:['Take 8 hits or fewer','hits',8],ultimatum:['Take 12 hits or fewer','hits',12],lastLight:['Keep all 3 lanterns lit','lantern'],frozenPantry:['Take 6 hits or fewer','hits',6],hungersMouth:['Take 6 hits or fewer','hits',6],creepingRoots:['Don’t lose the flower','flower'],hungerHerald:['Take 6 hits or fewer','hits',6],grandmasPot:['Take 8 hits or fewer','hits',8],grandmasGolem:['Take 8 hits or fewer','hits',8],hungerSiege:['Take 10 hits or fewer','hits',10],hungerDomain:['Take 12 hits or fewer','hits',12]}[o.type];
    if(!B||planned||this._inTutorial||this.recipeMode||this.riftMode){o.bonus=null;return;} o.bonus={label:B[0],kind:B[1],lim:B[2]||0,n:0,ok:true}; this.time?.delayedCall?.(6600,()=>{ if(this.waveObjective===o&&o.bonus?.ok)this.floatText?.(this.player.x,this.player.y-90,'⭐ Bonus: '+o.bonus.label,0xffe08a); }); }
  objBonusFail(){ const b=this.waveObjective?.bonus; if(!b||!b.ok||this.waveObjective.done)return; b.ok=false; Sfx.orderCue?.('out_of_zone',.18,.8); this.floatText?.(this.player.x,this.player.y-80,'☆ Bonus lost',0xb8a8c8); }
  objBonusHit(){ const b=this.waveObjective?.bonus; if(!b||!b.ok||b.kind!=='hits')return; b.n++; if(b.n>b.lim)this.objBonusFail(); }
  objBonusTick(dt){ const o=this.waveObjective,b=o?.bonus; if(!b||!b.ok||o.done)return;
    if(b.kind==='overtime'&&o._overtime)this.objBonusFail();
    else if(b.kind==='bleed'){ const z=this._captureZone; if(z&&this.dist(this.player.x,this.player.y,z.x,z.y)<=(z.radiusGoal||z.radius||110))b._in=true; if(b._in&&(o._bleedStk||0)>0)this.objBonusFail(); }   /* v8.1.67 นับหลังเข้าวงครั้งแรก (เดิมเสียโบนัสตอนเดินไปหาวง) */
    else if(b.kind==='out'&&this._cleanAir){ const c=this._cleanAir; if(this.dist(this.player.x,this.player.y,c.x,c.y)<=c.r)b._in=true; else if(b._in){ b.n+=dt; if(b.n>b.lim)this.objBonusFail(); } } }
  objBonusTag(o){ const b=o?.bonus; if(!b)return ''; if(!b.ok)return ' · ☆'; if(b.kind!=='hits')return ' · ⭐'; const left=Math.max(0,b.lim-b.n); if(left===1&&!b._warn1){ b._warn1=true; this.tweens?.add?.({targets:this.waveObjTxt,scale:{from:1.12,to:1},duration:280,ease:'Back.out'}); } return left===1?' · ⭐ 1 hit left!':' · ⭐ ≤'+left+' hits'; }
  objBonusPay(o,sugar){ const b=o?.bonus; if(!b||!b.ok)return 0; const extra=Math.round(sugar*.5); this.sugarStage+=extra; this.sugarRun+=extra;
    const sb=this._storyBudget,xp=Math.round(((sb&&sb.reward)||20)*.5); if(xp>0)this.gainXp(xp); this.floatText?.(this.player.x,this.player.y-96,'⭐ Bonus · EXP +'+xp,0xffe08a); return extra; }
  /* v8.1.51 เจ้าของ: ภารกิจเสร็จ = ของทะลักออกจากจุดภารกิจ (แบบ POE) · Sugar เป็นก้อนให้เดินเก็บ · ⭐ = กล่องอุปกรณ์ขั้นต่ำ Rare · 6 วิแล้วดูดเข้าตัวเอง */
  missionPoint(o){ if(this._lootAt)return this._lootAt; const z=this._crack?.tip||this._captureZone||this._cleanAir; if(z&&z.x!=null)return {x:z.x,y:z.y}; const w=this._wisp; if(w?.active)return {x:w.x,y:w.y}; return {x:this.player.x,y:this.player.y}; }
  lootHold(g,ms){ if(!g)return g; g._holdUntil=(this.time?.now||0)+(ms||1800); g._mag=false; g._vac=false; return g; }
  /* v8.1.75 เจ้าของ: มินิบอส/บอสดรอปเยอะขึ้น · มินิ = น้ำพุ Sugar + กล่องการันตี (ขั้นต่ำ Rare) ค้างให้เห็นแล้วดูดเข้าตัว · บอส = กล่องเพิ่มเข้ารางวัลจบด่าน (ด่านปิดบท +1) + Sugar โบนัส */
  bigFoeLoot(x,y,kind){ if(this._inTutorial||!this.loots)return null; const si=this.stageIndex||0,ch=Math.min(2,Math.floor(si/5)),end=si%5===4,rw=this.diffMul?.().reward||1;   /* v8.1.76 เจ้าของ: ด่านแรกไม่ต้องเยอะ (ของเฟ้อ) → ไล่ตาม Chapter */
    if(kind==='mini'){ const sugar=Math.round([4+si,8+si*2,10+si*3][ch]*rw); this.sugarStage+=sugar; this.sugarRun+=sugar; const o={type:'mini'},P0=this._lootAt; this._lootAt={x,y}; let out=[]; try{ out=this.missionLootBurst(o,sugar)||[]; }finally{ this._lootAt=P0; }
      const boxes=ch===0?(Math.random()<.3?1:0):ch===1?1:(Math.random()<.3?2:1); this._lootMinRare=ch===2; this._lootUp=1; let gn=0; try{ for(let k=0;k<boxes;k++){ const a=Math.random()*Math.PI*2,g=this.spawnLoot(x+Math.cos(a)*64,y+Math.sin(a)*48,ch===0?1:2); if(g){ this.lootHold(g,1900); gn++; } } } finally{ this._lootMinRare=false; this._lootUp=0; }
      { const T=this.storyLootRun?.()&&typeof BOSS_BOMB!=='undefined'?BOSS_BOMB[Math.max(1,Math.min(3,this.stageDiff|0||1))]:null; if(T&&T.field>0)this.fieldItemGift?.(x,y); }   /* v8.3.160 ไอเทมสนามจากมินิบอส (กลาง/ยาก) · บอสท้ายด่านจบด่านทันทีเลยใช้ไม่ได้ */
      const cur=out.filter(g=>g&&g.dropType&&g.dropType!=='sugar').length; this.time?.delayedCall?.(700,()=>{ if(this.state==='play')this.showBanner?.('🎁 Miniboss loot','🍬 +'+sugar+' Sugar'+(gn?' · 🎁 '+gn+' gear':'')+(cur?' · ✨ crafting':''),2000); });   /* v8.1.144 owner 🐞: say what dropped while it is on screen */ return out; }
    if(kind==='boss'){ if(!this._runBoxes)this._runBoxes=[]; const sr=this.storyLootRun?.()&&typeof BOSS_BOMB!=='undefined',T=sr?BOSS_BOMB[Math.max(1,Math.min(3,this.stageDiff|0||1))]:null,n=(T?T.gear:[end?1:0,end?2:1,end?3:2][ch])+(this.greedSum?.('gear')||0),epic=Math.min(.6,.12+si*.03),b0=this._runBoxes.length; for(let k=0;k<n;k++)this._runBoxes.push(ch===0?'rare':Math.random()<epic?'epic':'rare'); if(T&&T.up&&n>0){ const t=this._runBoxes[b0],up={common:'rare',rare:'epic',epic:'legend'}[t]; if(up)this._runBoxes[b0]=up==='legend'&&!this.storyLegendTake?.()?'epic':up; } for(let k=b0;k<this._runBoxes.length;k++)this._runBoxes[k]+='+3'; let sugar=Math.round([8+si*2,15+si*4,25+si*6][ch]*rw); this.sugarStage+=sugar; this.sugarRun+=sugar; { const gm=(this.greedSum?.('sugar')||0)+(this._oath==='greedy'?.3:0),gx=gm>0?Math.round((this.sugarStage||0)*gm):0; if(gx>0){ this.sugarStage+=gx; this.sugarRun+=gx; sugar+=gx; } if((this._greed?.n||0)>0&&typeof Sfx!=='undefined')Sfx.a40?.('greed_payout',.4,2); }   /* v8.3.161 การ์ดโลภ Juicy Foes / Greedy Oath: Sugar ของด่าน +% ตอนฆ่าบอส */ const th=T?T.thread|0:0; if(th&&typeof Save!=='undefined')Save.addThreads?.(th); this._bossLoot={boxes:n,sugar,piles:T?T.piles:8,thread:th}; return this._bossLoot; }   /* v8.3.160 เจ้าของ: loot bomb ตามระดับ (BOSS_BOMB) */
    return null; }
  /* v8.2.27 เจ้าของ (SCAMPER): จบภารกิจให้สะใจ = จอหยุดชั่วครู่ + แสงทอง + วงแหวน · ของรางวัลพุ่งเข้าตัวเอง (missionLootBurst) · Ruby/แฟนแฟร์ใช้ของเดิม */
  /* ===== v8.3.214 Mayhem Finale (ภารกิจรองใน Story) ===== */
  finOk(){ return !this._inTutorial&&!this.recipeMode&&!this.riftMode&&!this.bossRush&&!!this.player&&this.state!=='menu'; }
  /* รอเวลา · ถ้าเปิด popup/เลเวลอัปอยู่ให้รอจนกลับมาเล่น · เปลี่ยนด่าน = ยกเลิก */
  finStep(ms,fn){ const ep=this._finEp; const go=()=>{ if(this._finEp!==ep||this.state==='menu'||!this.player)return; if(this.state!=='play'){ this.time.delayedCall(200,go); return; } fn(); }; this.time?.delayedCall?.(ms,go); }
  /* ฝูงกรูช่วงท้าย: ครั้งเดียวต่อภารกิจ · C1-1 ไม่มี · เครื่องช้าได้ 60/40 ตัว */
  finSide(o){ return !!o&&!!(o._stack||this._v83Mission?.o===o)&&this.finOk(); }
  finaleHorde(o,S,sec,now){ if(!S||S._finH||!(now||sec<=FIN_LAST))return 0; S._finH=true; if(!this.finSide(o)||(this.stageIndex||0)<1||this.mode!=='wave')return 0;
    let left=Math.round(FIN_HORDE*(1-.25*((typeof PERF!=='undefined'&&PERF.mob)||0))); const n=left; this.showBanner?.('🌊 They all come at once!','Hold on — the big finish is close',1300); Sfx.bossWarn?.(); this.screenShake?.(300,.008);
    for(let d=0;left>0;d+=900){ const k=Math.min(left,FIN_BATCH); left-=k; this.finStep(d,()=>{ if(this.mode==='wave')this.spawnHordeBatch(k); }); } return n; }
  finRing(x,y,c,R,ms=520,w=16){ const q=this.add?.circle?.(x,y,40,c,.12); if(!q)return; this.camWorld(q.setStrokeStyle(w,c,1).setDepth(90015)); this.tweens.add({targets:q,scale:R/40,alpha:{from:1,to:0},duration:ms,ease:'Cubic.easeOut',onComplete:()=>q.destroy()}); }
  /* เส้นแสงแวบเดียว (กากบาท Hunt · ลำแสงกระจก) */
  finLine(a,b,c,w=12,ms=320){ const q=this.add?.rectangle?.((a.x+b.x)/2,(a.y+b.y)/2,Math.hypot(b.x-a.x,b.y-a.y),w,c,.95); if(!q)return; this.camWorld(q.setRotation(Math.atan2(b.y-a.y,b.x-a.x)).setDepth(90018)); this.tweens.add({targets:q,scaleY:0,alpha:0,duration:ms,ease:'Quad.in',onComplete:()=>q.destroy()}); }
  finCandy(x,y,tex='candy',cols){ const lv=(typeof PERF!=='undefined'&&PERF.lvl)||0; if(lv>=2||Save.data.settings?.vfx===0||!this.textures?.exists?.(tex))return; const n=lv?14:28,C=cols||[0xffd166,0xff9dc4,0x9fe8ff,0xb6f0d6];
    for(let i=0;i<n;i++){ const a=Math.random()*TAU,d=120+Math.random()*260,q=this.camWorld(this.add.image(x,y,tex).setTint(C[i%C.length]).setScale(1.7).setDepth(90022)); this.tweens.add({targets:q,x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.8,angle:540,duration:520+Math.random()*260,ease:'Cubic.out'}); this.tweens.add({targets:q,alpha:0,scale:.5,delay:560,duration:320,onComplete:()=>q.destroy()}); } }
  finFoes(P,R){ const v=this.cameras?.main?.worldView,out=[]; this.enemies?.children?.iterate?.(e=>{ if(!e||!e.active||e.isBoss||e.isMini||e.isDummy||e._golem||e===this._thief||e===this._mouthRed?.boss)return; const d=Math.hypot(e.x-P.x,e.y-P.y); if(R?d<=R:!v||(e.x>v.x-40&&e.x<v.x+v.width+40&&e.y>v.y-40&&e.y<v.y+v.height+40))out.push({e,d}); }); return out.sort((a,b)=>a.d-b.d); }
  finHit(e,elite){ if(!e?.active||e.isBoss||e.isMini)return 0; if(e.isElite){ if(!elite)return 0; const was=this._rawPctHit; this._rawPctHit=true; try{ this.damage(e,(e.maxhp||e.hp)*FIN_ELITE,e.x,e.y); }finally{ this._rawPctHit=was; } } else { e._xpMul=(e._xpMul??1)*FIN_XP; this._koNow=2; this.killEnemy(e); this._koNow=0; } return e.active?0:1; }   /* v8.3.215 เจ้าของ: EXP จากระเบิด ×½ */
  /* ชื่อภารกิจกระแทกจอตอนเริ่ม */
  finOpen(type){ if(!this.finOk())return false; const D=WAVE_OBJECTIVES[type]; if(D&&this.playSlam?.({kind:'kill',title:D.emoji+' '+D.name,col:FIN_FX[type]?.c||0xffd166,tier:1,ms:900,rate:.9})){ this.screenShake?.(220,.008); return true; } return false; }
  /* คืน true = เล่นฉากจบแล้ว (missionJuice ไม่ต้องเล่นชุดเล็กซ้ำ) */
  mayhemFinale(o,at){ if(!o||o._finDone)return !!o; if(!this.finSide(o))return false; o._finDone=true;
    const T=o.type,F=FIN_FX[T],c=F?F.c:0xffd166,q=at||o._finAt||this.missionPoint?.(o)||this.player,P={x:q.x,y:q.y},gates=(o._finPts||[]).slice(),SC=[0,1,2,3].map(i=>this.seasonInfo?.(i)?.color||c),pop=(G,k,R=190)=>{ this.finRing(G.x,G.y,k,R,340,12); this.artFx?.('msn71_crystal_blast',G.x,G.y,R*1.6)?.setTint?.(k); this.screenShake?.(130,.009); this.a12?.('a18_mission_impact',.35,.05); },move=k=>{ for(let i=1;i<=9;i++)this.finStep(i*60,()=>{ for(const {e} of this.finFoes(P))if(!e.isElite)e.setPosition(e.x+(P.x-e.x)*k,e.y+(P.y-e.y)*k); }); }; let frz=[];
    if(F){ this.msnSlowMo?.(FIN_SLOW); this.a12?.('lg_breach_open',.5,.1);
      if(T==='hungersMouth')move(.16);
      else if(T==='frozenPantry'){ this.screenFlash?.(0xdff6ff,.35,300); this.finRing(P.x,P.y,c,700,450,10); frz=this.finFoes(P).map(k=>k.e).filter(e=>!e._timeStop); for(const e of frz){ e._timeStop=true; e.setVelocity?.(0,0); e.setTint?.(0x9fe0ff); } }
      else if(T==='hungerHerald')gates.forEach((G,i)=>this.finStep(80+i*140,()=>pop(G,c)));
      else if(T==='grandmasPot')for(let i=0;i<4;i++)this.finStep(i*140,()=>{ this.finRing(P.x,P.y,i%2?0xffe08a:c,90+i*25,240,8); this.screenShake?.(90,.004); });
      /* v8.3.215 เจ้าของ: ฉากจบเฉพาะของภารกิจที่เหลือ */
      else if(T==='hunt')[[-1,-1],[1,-1]].forEach(([a,b],i)=>this.finStep(180+i*200,()=>{ this.finLine({x:P.x+a*330,y:P.y+b*330},{x:P.x-a*330,y:P.y-b*330},i?0xffffff:c,22,420); this.screenShake?.(150,.01); this.a12?.('a18_mission_impact',.4,.05); }));
      else if(T==='capture')gates.forEach((G,i)=>this.finStep(40+i*(FIN_SLOW-80)/Math.max(1,gates.length),()=>pop(G,c,150)));
      else if(T==='cleanAir'){ move(.1); for(let i=0;i<4;i++)this.finStep(i*130,()=>{ const q=this.add?.circle?.(P.x,P.y,40,0xffffff,.1); if(!q)return; this.camWorld(q.setStrokeStyle(5,c,.9).setDepth(90015).setScale(13)); this.tweens.add({targets:q,scale:.4,duration:420,ease:'Cubic.easeIn',onComplete:()=>q.destroy()}); }); }
      else if(T==='seasonCycle')SC.forEach((k,i)=>this.finStep(i*140,()=>{ this.finRing(P.x,P.y,k,240+i*110,420,18); this.finCandy(P.x,P.y,'sakura_petal',[k]); this.screenShake?.(110,.007); }));
      else if(T==='shakeTrees')gates.forEach((G,i)=>this.finStep(260+i*70,()=>{ pop(G,c); this.finCandy(G.x,G.y); }));
      else if(T==='mirrorPath')gates.forEach((G,i)=>this.finStep(i*160,()=>{ this.finLine(G,P,0xffffff,14,520); this.finRing(G.x,G.y,c,110,320,8); this.a12?.('a18_mission_impact',.3,.05); }));
      else if(T==='purge')for(let i=0;i<3;i++)this.finStep(i*190,()=>this.finRing(P.x,P.y,i%2?0xffffff:c,130+i*60,360,10));
      else if(T==='defendNectar'){ move(-.05); for(let i=0;i<3;i++)this.finStep(i*180,()=>{ this.finCandy(P.x,P.y,'sakura_petal',[0xff9dc4,0xffc9dc,0xffffff]); this.finRing(P.x,P.y,c,160+i*80,420,10); }); }
      else if(T==='vaultAltar')for(let i=-1;i<=1;i++)this.finStep(120+(i+1)*140,()=>{ const x=P.x+i*70; this.finLine({x,y:P.y+30},{x,y:P.y-620},i?c:0xfff4c0,i?34:54,620); this.screenShake?.(140,.008); }); }
    this.finStep(F?FIN_SLOW:0,()=>{ for(const e of frz){ e._timeStop=false; if(e.active){ if(e.tintColor)e.setTint?.(e.tintColor); else e.clearTint?.(); } }
      this.a12?.('a18_mission_impact',F?.8:.55,.05); if(T==='grandmasGolem')this.a12?.('lg_golem_slam',.6,.05); this.screenFlash?.(c,F?.4:.22,F?340:240); this.screenShake?.(F?420:240,F?.012:.008); this.camPunch?.(F?.08:.04,F?320:220);
      const R=F?780:FIN_MID_R; { this.artFx?.('msn71_crystal_blast',P.x,P.y,F?1100:R*2)?.setTint?.(c); this.finRing(P.x,P.y,c,R); if(F){ this.finRing(P.x,P.y,0xffffff,R*.8,420,8); this.finCandy(P.x,P.y,'candy',T==='vaultAltar'?[0xffd166,0xffe9a8]:null); if(T==='cleanAir'||T==='seasonCycle')SC.forEach((k,i)=>this.finRing(P.x,P.y,k,R*(.9-i*.18),560,12)); } }
      if(T==='hungersMouth')this.artFx?.('hm_collapse',P.x,P.y,520); else if(T==='grandmasPot')this.artFx?.('vfx78_dish_served',P.x,P.y,420); else if(T==='grandmasGolem'){ this.artFx?.('vfx78_golem_bake',P.x,P.y,460); for(const i of [1,2])this.finStep(i*170,()=>{ this.finRing(P.x,P.y,c,R,460,18); this.screenShake?.(240,.012); this.a12?.('lg_golem_slam',.45,.05); }); }
      /* ฆ่าไล่จากใกล้ไปไกล 6 จังหวะ กันกระตุก */
      const L=this.finFoes(P,F?0:R),W=6,ids=L.map(k=>k.e._finId=(this._finN=(this._finN||0)+1)); let ko=0,ice=0; this._mkK=99; this._mkAt=this.elapsed||0;
      const wave=w=>{ for(let i=Math.floor(w*L.length/W);i<Math.floor((w+1)*L.length/W);i++){ const e=L[i].e; if(!e.active||e._finId!==ids[i])continue; const x=e.x,y=e.y; if(T==='frozenPantry'&&ice++<10)this.artFx?.('fp_shatter',x,y,100); ko+=this.finHit(e,!!F); }
        if(w<W-1){ this.finStep(70,()=>wave(w+1)); return; }
        if(F&&ko>=5){ const t=F.slam+' ×'+ko; if(!this.playSlam?.({kind:'kill',title:t,col:c,tier:2,big:true,ms:1100,rate:1.1,y:.62}))this.floatText?.(this.player.x,this.player.y-110,t,c); } };
      wave(0); }); return true; }
  missionJuice(o){ if(!this.player||this.state==='menu')return; if(this.mayhemFinale?.(o))return; this.a12?.('a18_mission_impact',.45,.3); try{ this.hitStop?.(typeof MISSION_JUICE_STOP!=='undefined'?MISSION_JUICE_STOP:90); }catch(e){} this.screenFlash?.(0xffe08a,.16,200); this.screenShake?.(140,.004); const P=this.missionPoint?.(o)||this.player; this.vfxHitRing?.(P.x,P.y,0xffd166,true); }
  /* v8.2.27 Double Clear: ภารกิจหลัก + ภารกิจเสริมสำเร็จในเวฟเดียวกัน → กล่องของ 1 ชิ้น + Sugar เพิ่ม */
  doubleClearMark(kind){ const w=this.waveIndex||0,si=this.stageIndex||0; let D=this._dblClear; if(!D||D.w!==w||D.si!==si)D=this._dblClear={w,si,main:false,side:false,paid:false}; D[kind]=true; if(!D.main||!D.side||D.paid||!this.player)return false; D.paid=true; this.maEarn?.(1);
    const P=this.player,su=Math.round(8+(si+1)*2+w*2); this.sugarStage+=su; this.sugarRun+=su; if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun);
    this._lootMinRare=true; try{ const g=this.spawnLoot?.(P.x+40,P.y-50,(si>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1400); }finally{ this._lootMinRare=false; }
    this.time?.delayedCall?.(900,()=>{ if(this.state==='menu')return; this.showBanner?.('✨ DOUBLE CLEAR!','Main + side mission in one wave · Gear box · Sugar +'+su,1900); (this.a12?.('a18_double_clear',.5,.3))||Sfx.orderCue?.('mission_bonus_get',.5,.3); this.screenFlash?.(0x9fe8ff,.18,220); if(this.player)this.artFx?.('ev90_double_clear',this.player.x,this.player.y,260); this.rubyVoiceReact?.('double',300); }); return true; }
  /* ===== v8.3.92 เจ้าของ (5 ธ.ค.): รางวัลภารกิจรองชัดขึ้น · บอกรางวัลก่อนเริ่ม · จบ = กล่องตามระดับ + ลำแสงสี + slow-mo · เก็บของ = ประวัติด้านซ้าย ===== */
  missionSugarPreview(o){ if(!o||this.recipeMode)return 0; const si=this.stageIndex||0,wi=this.waveIndex||0,pay=this.maPay?.(o)||1;
    if(o._stack)return Math.round((6+(si+1)*2+wi*2)*pay);
    if(this._v83Run&&this._v83Mission&&this._v83Mission.o===o)return Math.round((8+si*3)*(this.diffMul?.().reward||1)*pay);
    if(this._replayMeter&&this._replayMission&&this._replayMission.o===o)return Math.round((10+si*3)*(this.diffMul?.().reward||1));
    const zone=['purge','capture','cleanAir','breakRoots','defendNectar',...(typeof SIG_MISSIONS!=='undefined'?SIG_MISSIONS:[])].includes(o.type); return Math.round((6+(si+1)*2+wi*2)*(zone?1.5:1)*(o._altarMul||1)*(o._gold?GOLD_WAVE_MUL:1)*(this.rpMsnRw?.(o.type)||1)*pay); }
  missionBoxTier(o,R,bonus){ if(o?._gold||bonus)return 'gold'; if(R&&R.k==='gear')return 'purple'; if(R)return 'blue'; return 'white'; }
  missionRewardLine(o){ if(!o||this._inTutorial)return ''; const R=o._rw||(o._rw=this.missionReward?.(o)),su=this.missionSugarPreview(o),D=MSN_BOX[this.missionBoxTier(o,R)],parts=[]; if(su>0)parts.push('🍬 ~'+su); if(R)parts.push(R.txt); { const C=typeof CHARMS!=='undefined'&&charmOpen()&&CHARMS.find(q=>q.m===o.type); if(C)parts.push(C.fem+' '+C.frag+' +'+charmGainN(this.stageDiff)); } return parts.length?'🎁 '+parts.join(' · ')+' · '+D.em+' '+D.name+' box':''; }
  msnSlowMo(ms){ const W=this.physics?.world; if(!W||this._isHitStop||this._msnSlow)return false; this._msnSlow=true; this._isHitStop=true; W.timeScale=(1/(this.gameSpeed||1))/MSN_SLOW;
    this.time?.delayedCall?.(ms,()=>{ this._msnSlow=false; this._isHitStop=false; if(this.physics?.world)this.physics.world.timeScale=1/(this.gameSpeed||1); }); return true; }
  msnGive(o,bonus,give){ const R=o?._rw||this.missionReward?.(o); this.missionBox(o,this.missionBoxTier(o,R,bonus),give); return true; }
  missionBox(o,tier,give){ const can=!!(this.add&&this.player&&this.state!=='menu'&&!this._inTutorial&&this.camWorld); if(!can){ give&&give(); return null; }
    const P0=this.missionPoint?.(o)||this.player,P={x:P0.x,y:P0.y}; this._msnCollect=[]; let got; try{ give&&give(); }finally{ got=this._msnCollect||[]; this._msnCollect=null; }
    const now=this.time?.now||0,T=MSN_BOX_OPEN_MS,CK=['_pickupGlow','_pickupRing','_dropBeam','_pickupGlint','_curIcon','_pillar','_pillarCore'];
    for(const g of got){ if(!g||!g.active)continue; g._holdUntil=Math.max(g._holdUntil||0,now+T+400); g._msnHid=true; g.setVisible?.(false); for(const k of CK)g[k]?.setVisible?.(false); }
    const D=MSN_BOX[tier]||MSN_BOX.white,col=D.c,dp=Math.max(90000,P.y+10),key=this.realTex?.('prize_chest')?'prize_chest':'gift';
    const box=this.camWorld(this.add.image(P.x,P.y-140,key).setDepth(dp+2)),sc=56/Math.max(1,box.width||56,box.height||56); box.setScale?.(sc*.6); box.setAlpha?.(0);
    const bm=this.camWorld(this.add.image(P.x,P.y+8,'vfx_glow').setDepth(dp+1)); bm.setOrigin?.(.5,1); bm.setTint?.(col); bm.setBlendMode?.(Phaser.BlendModes.ADD); bm.setAlpha?.(0); bm.setDisplaySize?.(tier==='gold'?46:30,8);
    const core=this.camWorld(this.add.image(P.x,P.y+8,'vfx_glow').setDepth(dp+1)); core.setOrigin?.(.5,1); core.setBlendMode?.(Phaser.BlendModes.ADD); core.setAlpha?.(0); core.setDisplaySize?.(8,8);
    this.tweens.add({targets:box,y:P.y,alpha:1,scale:sc,duration:300,ease:'Bounce.out'});
    this.tweens.add({targets:bm,displayHeight:D.h,alpha:.75,duration:260,delay:120,ease:'Cubic.out',onComplete:()=>{ if(bm.active)this.tweens.add({targets:bm,alpha:{from:.75,to:.4},duration:300,yoyo:true,repeat:-1}); }});
    this.tweens.add({targets:core,displayHeight:D.h*.9,alpha:.9,duration:260,delay:120,ease:'Cubic.out'});
    if(typeof Sfx!=='undefined')Sfx.orderCue?.('box_reveal_'+D.sfx,tier==='gold'?.55:.42,.1);
    this.time?.delayedCall?.((typeof MISSION_JUICE_STOP!=='undefined'?MISSION_JUICE_STOP:90)+30,()=>{ if(this.state==='play')this.msnSlowMo(MSN_SLOW_MS); });
    this.time?.delayedCall?.(T,()=>{ if(box.active)this.tweens.add({targets:box,scale:sc*1.35,alpha:0,duration:200,ease:'Quad.out',onComplete:()=>box.destroy()});
      for(const q of [bm,core])if(q.active){ this.tweens.killTweensOf(q); this.tweens.add({targets:q,alpha:0,displayWidth:2,duration:900,delay:200,onComplete:()=>q.destroy()}); }
      if(this.state==='menu')return; this.vfxHitRing?.(P.x,P.y,col,true); if(tier==='purple'||tier==='gold')this.screenFlash?.(col,.12,160); this.burst?.(P.x,P.y,col);
      for(const g of got){ if(!g||!g.active||!g._msnHid)continue; g._msnHid=false; g.setVisible?.(true); for(const k of CK)g[k]?.setVisible?.(true);
        if(g.dropType==='sugar'){ const tx=g.x,ty=g.y; this.tweens.killTweensOf(g); g.setPosition(P.x,P.y); this.tweens.add({targets:g,x:tx,y:ty,duration:360,ease:'Quad.out',onUpdate:()=>g.body?.reset?.(g.x,g.y)}); } else this.lootPopIn?.(g,g.y); } });
    return {box,beam:bm,got}; }
  pickupLog(key,n,label,tex,em,col){ if(!PICKUP_LOG_ON||!this.add?.container||!this.camUI||!this.W||this.state==='menu'||!(n>0))return null; const L=this._pkLog||(this._pkLog=[]),now=this.time?.now||0;
    let r=L.find(q=>q.key===key&&!q.out&&q.c?.active!==false);
    if(r){ r.n+=n; r.until=now+PICKUP_LOG_MS; this.pickupLogText(r); this.tweens?.killTweensOf?.(r.t); r.t.setScale?.(1); this.tweens?.add?.({targets:r.t,scale:{from:1.25,to:1},duration:180,ease:'Back.out'}); return r; }
    const hx='#'+(col||0xffffff).toString(16).padStart(6,'0'),c=this.add.container(-170,this.H*PICKUP_LOG_Y).setDepth(56); c.setScrollFactor?.(1);
    const g=this.add.graphics(),real=!!(tex&&this.realTex?.(tex)),ic=real?this.add.image(16,0,tex):this.add.text(16,0,em||'✨',{fontSize:'15px'}).setOrigin(.5); if(real)ic.setScale?.(18/Math.max(1,ic.width||18,ic.height||18));
    const t=this.add.text(30,0,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:hx,stroke:'#1a1224',strokeThickness:3}).setOrigin(0,.5); c.add([g,ic,t]); this.camUI(c);
    r={key,n,label,c,g,t,col:col||0xffffff,until:now+PICKUP_LOG_MS}; this.pickupLogText(r); L.push(r); while(L.length>PICKUP_LOG_MAX)this.pickupLogDrop(L.shift());
    this.pickupLogLayout(); this.tweens?.add?.({targets:c,x:8,duration:220,ease:'Back.out'}); return r; }
  pickupLogText(r){ r.t.setText('+'+r.n+' '+r.label); const w=(r.t.width||60)+40; r.g.clear?.(); r.g.fillStyle?.(0x1a1224,.62); r.g.fillRoundedRect?.(0,-12,w,24,12); r.g.lineStyle?.(1.5,r.col,.8); r.g.strokeRoundedRect?.(0,-12,w,24,12); }
  pickupLogLayout(){ const L=this._pkLog||[],base=this.H*PICKUP_LOG_Y; L.forEach((r,i)=>{ const y=base-(L.length-1-i)*28; if(r.c.y!==y){ this.tweens?.add?.({targets:r.c,y,duration:160,ease:'Quad.out'}); } }); }
  pickupLogDrop(r){ if(!r)return; r.out=true; this.tweens?.killTweensOf?.(r.c); r.c?.destroy?.(); }
  pickupLogTick(){ const L=this._pkLog; if(!L||!L.length)return; if(this.state==='menu'){ for(const r of L)this.pickupLogDrop(r); this._pkLog=[]; return; } const now=this.time?.now||0;
    for(const r of L){ if(r.out||now<r.until)continue; r.out=true; this.tweens?.add?.({targets:r.c,x:-40,alpha:0,duration:380,ease:'Quad.in',onComplete:()=>{ r.c?.destroy?.(); const i=(this._pkLog||[]).indexOf(r); if(i>=0){ this._pkLog.splice(i,1); this.pickupLogLayout(); } }}); } }
  missionLootBurst(o,sugar){ if(!this.loots||!this.player)return []; const P=this.missionPoint(o),out=[],n=Math.max(4,Math.min(6,Math.round(sugar/8)||4)); sugar=Math.max(0,Math.round(sugar||0));
    if(sugar>0){ this.sugarStage-=sugar; this.sugarRun-=sugar; let left=sugar; for(let i=0;i<n;i++){ const v=i===n-1?left:Math.floor(sugar/n); left-=v; let g=this.loots.getFirstDead(false); const tex=this.textures?.exists?.('ic_sugar')?'ic_sugar':'gift'; if(!g)g=this.loots.create(P.x,P.y,tex); else { g.setActive(true).setVisible(true); if(g.body)g.body.enable=true; g.setPosition(P.x,P.y); } if(!g){ this.sugarStage+=v; this.sugarRun+=v; continue; }
      g.setTexture(tex).clearTint().setAlpha(1); g.setScale(22/Math.max(1,g.width||36)); g.dropType='sugar'; g.sugarVal=v; g.curKey=null; g.lootTier=null; g.forgeExtra=false; g._mag=false; g._holdUntil=(this.time?.now||0)+(typeof MISSION_PULL_MS!=='undefined'?MISSION_PULL_MS:600); g._vac=false; if(g.body)g.body.setAllowGravity?.(false); this.camWorld(g); out.push(g); this._msnCollect?.push(g); } }   /* v8.2.27 พุ่งเข้าตัวหลัง 0.6 วิ */
    const ck=o?.noCur||(typeof CREAM_MISSION_P==='number'&&Math.random()>=CREAM_MISSION_P)?null:typeof forgeCurrency==='function'?forgeCurrency(this.currencyTierFor?.(),this._forgeLoot):null; if(ck){ const cg=this.spawnCurrencyDrop(P.x,P.y,ck); if(cg&&typeof cg==='object')out.push(cg); } 
    if(o?.bonus?.ok){ this._lootMinRare=true; try{ const ga=Math.random()*Math.PI*2; const lg=this.spawnLoot(P.x+Math.cos(ga)*70,P.y+Math.sin(ga)*56,(this.stageIndex>=10||this.endgameDropActive?.())?2:1); if(lg)this.lootHold(lg,1900); } finally { this._lootMinRare=false; } }   /* v8.1.67 กล่องเกิดที่จุดตกเลย (เดิมวงแสง/ลำแสงค้างที่จุดกลาง) */
    if(!o?.noHold)out.forEach(g=>this.lootHold(g,1900));   /* v8.1.75 เจ้าของ: ของภารกิจค้างให้เห็นก่อน ~1.9 วิ แล้วดูดเข้าตัวพร้อมกันทั้งหมด */
    out.forEach((g,i)=>{ if(g.dropType!=='sugar')return; const a=i/out.length*Math.PI*2+Math.random()*.5,d=50+Math.random()*60; this.tweens.killTweensOf(g); g.setPosition(P.x,P.y); this.tweens.add({targets:g,x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d*.8,duration:420,ease:'Quad.out',onUpdate:()=>g.body?.reset?.(g.x,g.y)}); });
    this.time?.delayedCall?.(6000,()=>out.forEach(g=>{ if(g.active)g._mag=true; })); this.vfxHitRing?.(P.x,P.y,0xffd166,true); if(typeof Sfx!=='undefined')Sfx.orderCue?.('mission_loot_burst',.45,.3); return out; }
  /* mission_end keeps the old how field for existing queries; outcome distinguishes successful play from cleanup. */
  /* v8.3.167 เจ้าของ (กราฟิกเมมเต็ม เฟส 2): อาร์ตภารกิจ = คืนเมื่อภารกิจนั้นไม่มีทางเริ่มอีกในด่านนี้ (ตอนแจกไพ่ + 8 วิหลังภารกิจจบ) · ภารกิจที่ยังเริ่มได้ = ไพ่เวฟที่เหลือ · วัตถุภารกิจรองที่ยังไม่ทำ · ภารกิจซ้อน · ภารกิจประจำด่าน · ที่กำลังเล่นอยู่ */
  missionTexKeys(types){ const F=typeof MISSION_TEX_FAM!=='undefined'?MISSION_TEX_FAM:{},pre=[]; for(const t of types||[])for(const p of F[t]||[])pre.push(p); const out=new Set(); if(!pre.length)return out; const add=k=>{ if(pre.some(p=>k.startsWith(p)))out.add(k); }; for(const k in ASSET_IMAGES)add(k); for(const k in ASSET_SHEETS)add(k); for(const k in ASSET_FX)add(k); return out; }
  missionTexLive(after){ const d=this._missionDeal; if(this.recipeMode||this._recipeRequested||this.riftMode||this.bossRush||this._inTutorial||this._replayMeter||!d)return null;   // โหมดอื่นสุ่มภารกิจระหว่างเล่น → ไม่คืน
    const live=new Set(),idx=this.stageIndex|0,st=(typeof STAGES!=='undefined'&&STAGES[idx])||{},w0=after?(this.waveIndex|0)+1:0;
    for(const w in d.waves||{})if((+w)>=w0)live.add(d.waves[w]); for(const t of st.objectives||[])live.add(t); if(st.lead)live.add(st.lead); if(this._mwSh)live.add('mirrorPath');   /* เงายังอยู่ → ห้ามคืนเปลว */
    const C=this._c1Combat; for(const ob of C?.objects||[])if(!ob.done&&ob.def?.mission)live.add(ob.def.mission); if(!C?.objects)for(const m of C?.deck||[])if(m.mission)live.add(m.mission);
    if(typeof STACK_ON!=='undefined'&&STACK_ON&&idx>=(typeof STACK_FROM!=='undefined'?STACK_FROM:5)&&typeof STACK_POOL!=='undefined')for(const t of STACK_POOL)if(WAVE_OBJECTIVES[t]&&!(typeof MISSION_CUT!=='undefined'&&MISSION_CUT.includes(t)))live.add(t);
    for(const o of [this.waveObjective,this._stack?.o,this._stackPrimary,this._v83Mission?.o])if(o&&!o.done&&o.type)live.add(o._teleType||o.type);
    if(this._g2?.golem)live.add('grandmasGolem'); if(!after)for(const t of this._roamMissions||[])live.add(t);
    return live; }
  texMissionFree(after){ if(typeof TEX_MISSION_FREE==='undefined'||!TEX_MISSION_FREE||typeof MISSION_TEX_FAM==='undefined')return 0; try{ const live=this.missionTexLive(after); if(!live)return 0;
      const ks=this.missionTexKeys(Object.keys(MISSION_TEX_FAM).filter(t=>!live.has(t))); for(const k of this.missionTexKeys([...live]))ks.delete(k); if(!ks.size)return 0;
      for(const k of ks)this._stagePinned?.delete(k); const n=this.texEvict(k=>ks.has(k),null,true,{core:true}); if(n)this._texMisFreed=(this._texMisFreed||0)+n; return n; }catch(e){ return 0; } }
  missionTexNeed(types){ try{ const ks=this.missionTexKeys(types); for(const k of [...ks])if(this.realTex(k))ks.delete(k); else this._stagePinned?.add(k); if(ks.size)this.ensureGroup(k=>ks.has(k),()=>{ try{ this.buildDeferredAnims?.(); }catch(e){} },{all:true,fx:true,quiet:true}); }catch(e){} }   // ไพ่ใหม่/ภารกิจซ้อนที่อาร์ตถูกคืนไปแล้ว → โหลดกลับ
  texMissionDone(o){ if(!o||o._texDone||typeof TEX_MISSION_FREE==='undefined'||!TEX_MISSION_FREE)return; o._texDone=true; const ep=this._artEpoch; this.time?.delayedCall?.(typeof TEX_MISSION_FREE_DELAY!=='undefined'?TEX_MISSION_FREE_DELAY:8000,()=>{ if(this._artEpoch!==ep||!['play','levelup'].includes(this.state))return; this.texMissionFree(true); }); }
  missionTele(o,outcome){ this.texMissionDone?.(o); if(!o||o._teleSent||o._teleTutorial||this._inTutorial||typeof Tele==='undefined'||!Tele.ev)return false; o._teleSent=true;
    const how=['done','death'].includes(outcome)?outcome:'end';
    const sec=Math.max(0,Math.round(((this.elapsed||0)-(o._teleT??(this.elapsed||0)))*10)/10),R=(outcome==='done'||outcome==='cash_out')?o._rw:null;
    const src=o._teleSrc||(this.recipeMode?(this._amapNode?'delve':'recipe'):this._replayMission?.o===o?'bounty':this._v83Mission?.o===o||o._stack?'side':this.riftMode?'rift':'story');
    try{ Tele.ev('mission_end',{type:String(o._teleType||o.type||'?'),ok:outcome==='done',how,outcome,reason:o._teleReason||outcome,sec,wave:o._teleW|0,src,
      path:o._telePath||src,stage_index:o._teleStage??this.stageIndex,sugar:o._teleSugar|0,rw:R&&R.k?String(R.k):null,gold:!!o._gold,bot:!!(typeof window!=='undefined'&&window.__qaBot)},o._teleStage??this.stageIndex); }catch(e){}
    return true; }
  missionEndRun(outcome='end'){
    this.missionTele?.(this._stackSwap?this._stackPrimary:this.waveObjective,outcome);
    this.missionTele?.(this._g2?.golem?.mission,outcome);
    if(this._stackSwap&&this._stack){
      this.missionTele?.(this._stack.o,outcome);
      this._stack.o.done=true;
      this._stack.endAfterSwap=[false,outcome];
    }else this.stackEnd?.(false,outcome);
  }
  finishTrialFailure(o,pot,boxes){
    if(!o||o.done)return;
    const outcome=pot>0||boxes>0?'partial':'failed';
    o.done=true; o._teleReason='trial_failed';
    this.missionTele?.(o,outcome);
    if(this._stackSwap){
      const K=this._stack;
      this.time?.delayedCall?.(0,()=>{ if(this._stack===K)this.stackEnd(false,outcome); });
      return;
    }
    if(this.recipeMode&&this._recipeMission)this._recipeMission=null;  // No generic clear reward or Hunger advance on failure.
    if(this._replayMission?.o===o){
      this._replayMission=null;
      if(this._replayMeter)this._replayMeter.nextBounty=this._replayMeter.time+50+Math.random()*20;
    }
    this.clearWaveObjective(true,outcome);
  }
  completeWaveObjective(){
    if(this._stackSwap)return this.stackComplete();
    if(this.waveObjective&&!this.waveObjective.done&&this.waveObjective.type!=='fill')this.missionMusicEnd?.(true);   // v8.2.21 ภารกิจเสริม (ซ้อน) จบ → ไม่ปิดเวฟ
    const o=this.waveObjective;if(!o||o.done)return;const outcome=o._ultResult==='take'?'cash_out':'done';this.charmGain?.(o.type);if(o.type==='defendNectar')this.a23Cue?.('event_defend_nectar_complete',.34,1);this.rubyVoiceReact?.('objdone',300);Sfx.orderCue?.('mission_tube_pop',.4,.5);
    if(!this.recipeMode&&o.type!=='fill')(typeof DailyQ!=='undefined')&&!this._inTutorial&&DailyQ.tick('objective'); this._liqPop=this.time?.now||0;   // v8.0.14 หลอดน้ำกระเพื่อม + เปล่งแสงตอนสำเร็จ
    if(outcome!=='cash_out'&&(o.type!=='fill'||!this.usesStoryBudget?.()))this.rubySay?.('We did it! Another little piece of [flavor] is safe. Nice work!',2400,{face:'happy'});
    if(o.type==='hunt'&&o._huntPhase!=='clear')Sfx.rewardCue?.('sfx_event_hunt_threat_complete',.65);
    if(o.type==='fill'&&this.usesStoryBudget?.()){o.type='hunt';o.name='Elite Showdown';o.emoji='🎯';o.progress=0;o.target=1;o._huntPhase='elite';o._huntSpawnAt=this.time.now;o.desc='Defeat the marked Elite to finish this mission';this.renderWaveObjectiveHUD();this.showBanner('Step 2/2: Elite Showdown',o.desc,1800);return;}
    if(this.recipeMode&&this.delveRoomMissionDone?.(o,outcome))return;   /* v8.3.237 ภารกิจ = ตัวห้อง */
    if(this.recipeMode&&this._recipeMission){ o.done=true; const bn=Math.round((20+((this._amapNode&&this._amapNode.d)||1)*4)*this.diffMul().reward*(this._goldWave?2:1)*(o._fogMul||1));   /* v8.3.81 Gold Wave ใน Delve = Sugar ภารกิจ ×2 */ this.sugarStage+=bn; this.sugarRun+=bn; o._teleSugar=(o._teleSugar||0)+bn; this.clearWaveObjective(false,outcome); this._recipeMission.done=true; this._hunger+=this.recipeHungerGoal()*MISSION_HUNGER; this.showBanner((outcome==='cash_out'?'🎁 Dare cashed out':'✅ Mission complete')+' · Sugar +'+bn+' · Hunger +'+Math.round(MISSION_HUNGER*100)+'%',this._hunger>=this.recipeHungerGoal()?'The boss is coming':'Fill the Hunger Meter to call the boss',2000); if(!['capture','hunt','purge'].includes(o.type))Sfx.clear(); return; }
    if(this._replayMeter&&this._replayMission&&this._replayMission.o===o){ o.done=true; const m=this._replayMeter,bn=Math.round((10+this.stageIndex*3)*(this.diffMul?.().reward||1)*(o._killMul||1)); this.sugarStage+=bn; this.sugarRun+=bn; const _rb=this.objBonusPay?.(o,bn)||0; let _rw=null; ((f)=>this.msnGive?.(o,(_rb),f)??f())(()=>{ this.missionLootBurst?.(o,bn+_rb); _rw=this.missionRewardGive?.(o); }); m.kills=Math.min(m.goal,m.kills+m.goal*.08); o._teleSugar=(o._teleSugar||0)+bn+_rb; this.clearWaveObjective(false,outcome); this._replayMission=null; m.nextBounty=m.time+50+Math.random()*20; if(!this.missionStamp?.(o,outcome==='cash_out'?'🎁 TRIAL CASHED OUT':'⭐ BOUNTY COMPLETE','Sugar +'+(bn+_rb)+' · Stage progress +8%',_rw&&_rw.txt))this.showBanner((outcome==='cash_out'?'🎁 Dare cashed out':'⭐ Bounty complete')+' · Sugar +'+(bn+_rb),'Stage progress +8%',1800); if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); return; }   /* v8.1.75 Bounty ตอนเล่นซ้ำ */
    if(this._v83Run&&this._v83Mission&&this._v83Mission.o===o){ const VM=this._v83Mission; o.done=true; VM.won=true; const bn=Math.round((8+this.stageIndex*3)*(this.diffMul?.().reward||1)*(this.maPay?.(o)||1)*(o._fogMul||1)*(o._killMul||1)); this.sugarStage+=bn; this.sugarRun+=bn; ((f)=>this.msnGive?.(o,(false),f)??f())(()=>{ this.missionLootBurst?.(o,bn); this.missionRewardGive?.(o); }); this.missionJuice?.(o); o._teleSugar=(o._teleSugar||0)+bn; this.clearWaveObjective(true,outcome); if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); this.showBanner?.(outcome==='cash_out'?'🎁 Dare cashed out':'✅ Side mission complete','Sugar +'+bn,1600); Sfx.orderCue?.('mission_tube_pop',.4,.5); return; }   /* v8.3.28 */
    o.done=true;const zoneObj=['purge','capture','cleanAir','breakRoots','defendNectar',...(typeof SIG_MISSIONS!=='undefined'?SIG_MISSIONS:[])].includes(o.type),bonus=Math.round((6+(this.stageIndex+1)*2+this.waveIndex*2)*(zoneObj?1.5:1)*(o._altarMul||1)*(o._ocMul||1)*(o._fogMul||1)*(o._gold?GOLD_WAVE_MUL:1)*(this.rpMsnRw?.(o.type)||1)*(this.maPay?.(o)||1)*(o._killMul||1));this.sugarStage+=bonus;this.sugarRun+=bonus;const _ob=this.objBonusPay?.(o,bonus)||0;o._teleSugar=(o._teleSugar||0)+bonus+_ob;if(_ob)Sfx.orderCue?.('mission_bonus_get',.5,.3);let _rw=null;if(!this._inTutorial)((f)=>this.msnGive?.(o,(_ob),f)??f())(()=>{ this.missionLootBurst?.(o,bonus+_ob); if(typeof LEAGUE_MISSIONS!=='undefined'&&LEAGUE_MISSIONS.includes(o.type))this.leagueCurrencyDrop?.(o); _rw=this.missionRewardGive?.(o); });   /* v8.0.18 เจ้าของ: ภารกิจคุ้มกัน/ยืนในวงได้ Sugar ×1.5 + ฟื้น HP 20% */ if(zoneObj&&this.player){const P=this.player,h=Math.round(P.maxhp*.2);P.hp=Math.min(P.maxhp,P.hp+h);this.floatText?.(P.x,P.y-70,'+'+h+' ❤️',0x6dffb4);}if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun);
    if(!this._inTutorial){ this.missionJuice?.(o); this.doubleClearMark?.('main'); this.maEarn?.((1+(_ob?1:0))*(o._gold?2:1)); }
    const title=(outcome==='cash_out'?'🎁 Dare cashed out · ':_ob?'⭐ Bonus! · ':'✅ Objective Complete · ')+'Sugar +'+(bonus+_ob)+(zoneObj?' · ❤️ +20%':'');this.clearWaveObjective(false,outcome);const _wrap=!!this._waveTimed&&this.waveTimer>WAVE_WRAP;this._waveTimed=false;if(_wrap){this.rubyVoiceReact?.('early',900);const _sk=this._stack,_left=this.waveTimer;this.waveTimer=WAVE_WRAP;if(_sk&&!_sk.o.done)this.waveTimer=Math.max(WAVE_WRAP,Math.min(_sk.T,_left));}   /* v8.2.21 ภารกิจเสริมยังทำอยู่ → เวฟรอจนภารกิจเสริมหมดเวลา */else{this.mode='waveclear';this.waveTimer=0;if(this.usesStoryBudget?.()){this.clearFoes();this.clearEnemies();this.settleStoryBudget(true);}}{ const sub=_wrap?'Done early! The wave ends in '+WAVE_WRAP+'s':this.usesStoryBudget?.()?'Earned EXP collected + objective reward — choose upgrades':'Clear the remaining enemies to advance'; if(!this.missionStamp?.(o,outcome==='cash_out'?'🎁 TRIAL CASHED OUT':_ob?'⭐ BONUS CLEAR!':'✅ MISSION COMPLETE','Sugar +'+(bonus+_ob)+(zoneObj?' · ❤️ +20%':'')+'\n'+sub,_rw&&_rw.txt))this.showBanner(title,sub,1500); }if(!['capture','hunt','purge'].includes(o.type))Sfx.clear();
  }
  clearWaveObjective(force,outcome='end'){const VM=this._v83Mission;if(!force&&VM&&this._v83Run&&this.waveObjective===VM.o&&!VM.o.done)return;this.missionTele?.(this.waveObjective,outcome);   /* v8.3.28 ภารกิจรองแบบหลัก (Hunt/Escort/Crack/Fog/Crown Root) อยู่ข้ามเวฟ */
    if(VM&&(force||VM.o.done||this.waveObjective===VM.o))this._v83Mission=null;if(!this._stackSwap)this.missionMusicEnd?.(false);this.artFollowClear?.();this.sigClear?.();{ const o=this.waveObjective; if(o){ this.missionArmClear?.(o); if(o._oc){ for(const q of o._oc.objs||[]){ this.tweens?.killTweensOf?.(q); q.destroy?.(); } o._oc=null; } } }Sfx.eventLoopStop?.('event_capture_charge');this._pbTarget=null;this._pbShow=0;if(this.pbFx&&this.pbFx.scene)this.pbFx.clear();if(this.replayProgressFrame)this.replayProgressFrame.setVisible(false);if(this.replayProgressFill)this.replayProgressFill.setVisible(false); if(this.endHuntCurse)this.endHuntCurse(); this._huntFar=0;
    this.clearWaveEvent();
    if(this.waveNodes)this.waveNodes.children.iterate(n=>{if(!n)return;if(n._objectiveCue){this.tweens.killTweensOf(n._objectiveCue);if(n._objectiveCue.active)n._objectiveCue.destroy();n._objectiveCue=null;}n._waveObjectiveNode=false;n.setActive(false).setVisible(false);if(n.body)n.body.enable=false;});
    if(this.enemies)this.enemies.children.iterate(e=>{if(!e)return;this.clearObjectiveTargetFx(e);e._waveObjectiveTarget=false;e._wispRaider=false;});
    this._raidT=null;
    for(const s of this._seasonShrines||[]){for(const q of [s.zone,s.ring,s.label])if(q){this.tweens.killTweensOf(q);if(q.active)q.destroy();}}this._seasonShrines=null;
    { const st=this.waveObjective?.storm; if(st){ for(const d of st.drops||[]){ this.tweens.killTweensOf(d.img); d.img?.destroy(); } st.drops=[]; } }
    for(const b of this._cleanAir?.bub||[]){ this.tweens.killTweensOf(b.img); if(b.img.active)b.img.destroy(); }
    this.cleanAirV2Clear?.();
    this.clearHungerCrack?.();for(const k of ['_captureZone','_captureRing','_captureFill','_captureArc','_captureSec','_cleanAirZone','_cleanAirRing','_cleanAirWisp','_cleanAirPath','_cleanAirFog','_cleanAirFogRT']){const q=this[k];if(q){this.tweens.killTweensOf(q);if(q.active)q.destroy();this[k]=null;}}this._cleanAir=null;for(const f of this._nectarFlowers||[]){for(const q of [f.sprite,f.ring,f.floor])if(q){this.tweens.killTweensOf(q);if(q.active)q.destroy();}}this._nectarFlowers=null;
    this.killPurifyWisp(false);
    if(this.objNodeG)this.objNodeG.clear();
    this.waveObjective=null;for(const q of [this.waveObjTxt,this.waveObjBg,this.waveObjBar])if(q)q.setVisible(false);this.syncSeasonIcons?.(null);
  }
  // ล้างมอนธรรมดาที่ค้าง (เก็บบอส/มินิไว้) — ใช้ตอนจบเวฟ/Waitดครบเวลา
  // v5.19.1 Hunt: ถ้าไม่ไล่ตามเป้า (ห่าง >460 นาน 2.5 วิ) โดนคำสาปเลือดลดเรื่อย ๆ จนกว่าจะเข้าใกล้
  huntCd(){ return this.eliteUpOn?.()?HUNT_UP.cd:HUNT_THROW_CD; }   /* v8.3.221 */
  huntThrowAI(e,dt){ const p=this.player; if(!p)return; if(e._hnTk||e._hnBrk>0){ this.hunterTrickTick(e,dt); return; } e._hnPh=e._hnPh||'approach'; e._hnT=(e._hnT??HUNT_THROW_CD)-dt; const dd=this.dist(p.x,p.y,e.x,e.y);
    if(e._hnPh==='approach'){ if(e._hnT<=0&&dd<HUNT_THROW_R){ e._hnPh='wind'; e._hnT=HUNT_WIND; e.setVelocity?.(0,0); this.tweens?.add?.({targets:e,scaleX:(e.scaleX||1)*1.12,scaleY:(e.scaleY||1)*.9,duration:HUNT_WIND*500,yoyo:true}); this.floatText?.(e.x,e.y-60,e._hunter?.em||'🧪',e._hunter?.tint||0xb37bff); } }
    else if(e._hnPh==='wind'){ e.setVelocity?.(0,0); if(e._hnT<=0){ const dmg=Math.round((6+(this.stageIndex||0)*1.2)*(this.eliteUpOn?.()?HUNT_UP.dmg:1)); if(e._hunter){this.sideActorStrike?.(e);if(this.hunterTrick?.(e,e._hunter,dmg)){ e._hnPh='trick'; this.a12?.('a16_bottle_throw',.4,.3); return; } this.hunterAttack(e,e._hunter,dmg);} else if(this.huntLob)this.huntLob(e.x,e.y,p.x,p.y,dmg); else { const a=Math.atan2(p.y-e.y,p.x-e.x),b=this.foeShot?.(e.x,e.y,a,280,dmg,0x9b5bff,1.7); if(b)b._huntCurse=true; } e._hnPh='flee'; e._hnT=HUNT_FLEE; this.a12?.('a16_bottle_throw',.4,.3)||Sfx.zap?.(); }   /* v8.2.24 ใบ 87 ขวด + A16 เสียงปา */ }   // ปาขวดพิษ
    else if(e._hnPh==='flee'&&e._hnT<=0){ e._hnPh='approach'; e._hnT=this.huntCd?.()??HUNT_THROW_CD; } }
  /* v8.2.45 เจ้าของอนุมัติใบ 92 ชุด B: ขวดพิษโยนโค้งลงจุดที่ฮีโร่ยืนตอนปา · เป้าบนพื้นหดเข้าหากลาง (บอกเวลา) · ลอย HUNT_LOB_T วิ · ยืนในวงตอนตก = พิษ 1 ชั้น + ดาเมจเท่าเดิม · เดินออกได้ = หลบได้ · ภาพวาดด้วยโค้ด (อาร์ตใบ 92 มาแล้วค่อยสลับ) */
  feedbackSprite(key,x,y,w,h,depth,loop=false){
    if(!this.realTex?.(key)||(loop&&!this.bpAnim?.(key)))return null;
    const sprite=this.trackArtVfx(this.camWorld(this.add.sprite(x,y,key,0).setDisplaySize(w,h).setDepth(depth)));
    if(loop)sprite.play(key);
    return sprite;
  }
  huntLob(sx,sy,tx,ty,dmg){ const T=(typeof HUNT_LOB_T!=='undefined'?HUNT_LOB_T:.85)*1000,R=typeof HUNT_LOB_R!=='undefined'?HUNT_LOB_R:44,RY=R*.62,pl=this.player,ep=this._artEpoch,gone=()=>this.state!=='play'||this.player!==pl||this._artEpoch!==ep;
    const mark=this.camWorld(this.add.graphics().setDepth(-99300)),bt=this.realTex?.('hn87_poison_bottle');
    const danger=this.feedbackSprite?.('hn92_target_mark',tx,ty,R*2/.88,R*2/.88,-99299);
    const shadow=this.feedbackSprite?.('hn92_bottle_shadow',sx,sy,22,11,-99290);
    const sh=shadow?null:this.camWorld(this.add.graphics().setDepth(-99290));
    const bot=this.camWorld(bt?this.add.sprite(sx,sy,'hn87_poison_bottle',0).setScale(30/64):this.add.circle(sx,sy,8,0x9b5bff,1).setStrokeStyle(2,0xe6d0ff,1)); bot.setDepth(99000);
    if(bt&&this.bpAnim?.('hn87_poison_bottle'))bot.play?.('hn87_poison_bottle');
    const st={k:0},H=90+Math.min(120,this.dist(sx,sy,tx,ty)*.25),kill=()=>{ for(const o of [mark,danger,shadow,sh,bot])if(o?.active)o.destroy(); };
    this.tweens.add({targets:st,k:1,duration:T,ease:'Linear',onUpdate:()=>{ if(!bot.active)return; if(gone()){ kill(); return; } const k=st.k,z=H*4*k*(1-k),x=sx+(tx-sx)*k,y=sy+(ty-sy)*k;
        bot.setPosition(x,y-z).setRotation(k*Math.PI*3);
        mark.clear(); mark.fillStyle(0x9b5bff,.16+.14*k).fillEllipse(tx,ty,R*2,RY*2); mark.lineStyle(2.5,0xd9b3ff,.55+.4*k).strokeEllipse(tx,ty,R*2,RY*2); if(danger?.active)danger.setFrame(Math.min(7,Math.floor(k*8))); else mark.lineStyle(2,0xb37bff,.85).strokeEllipse(tx,ty,R*2*(1-k),RY*2*(1-k)); mark.fillStyle(0xe6d0ff,.7).fillCircle(tx,ty,2.5);
        const ss=.45+.55*k; if(shadow?.active)shadow.setPosition(x,y).setDisplaySize(22*ss,11*ss); else if(sh){sh.clear(); sh.fillStyle(0x000000,.28).fillEllipse(x,y,22*ss,10*ss);} },
      onComplete:()=>{ kill(); if(gone())return; this.huntLobLand(tx,ty,R,RY,dmg); }}); }
  huntLobLand(x,y,R,RY,dmg){ const p=this.player; this.artFx?.('hn87_poison_splash',x,y,90)||this.burst?.(x,y,0x9b5bff); this.a12?.('a16_bottle_shatter',.45,.2);
    let pd=this.feedbackSprite?.('hn92_poison_puddle',x,y,R*2.3,RY*3.1,-99310,true);
    if(!pd){pd=this.camWorld(this.add.graphics().setDepth(-99310)); pd.fillStyle(0x6b2fa8,.32).fillEllipse(x,y,R*2.3,RY*2.3); pd.fillStyle(0x9b5bff,.28).fillEllipse(x+R*.2,y-RY*.1,R*1.2,RY*1.1);} this.tweens.add({targets:pd,alpha:0,delay:1400,duration:600,onComplete:()=>pd.destroy()});
    if(!p?.active||this._inTutorial)return; const dx=(p.x-x)/R,dy=(p.y-y)/RY; if(dx*dx+dy*dy>1)return;
    if(this.huntTargetActive?.())this.huntCurseHit?.(); this.hurtPlayer?.(dmg,0.5); }
  huntCurseHit(){ const p=this.player; if(!p||this._inTutorial)return; this._huntStk=Math.min(HUNT_STK_MAX,(this._huntStk||0)+1);   // v8.2.22 พิษซ้อนตามจำนวนครั้งที่โดนปา (ไม่ใช่ตามเวลา) · ฆ่าตัวพิเศษ = หาย
    if(!this._huntCursed){ this._huntCursed=true; this.showBanner?.('☠️ Elite Poison','Every bottle it throws stacks more poison — defeat it to cure!',1600); Sfx.rewardCue?.('sfx_event_hunt_curse_apply',.62); }
    this.floatText?.(p.x,p.y-62,'☠️ Poison ×'+this._huntStk,0x7dff6a); }
  tickHuntCurse(dt,d){ const p=this.player;if(!p||this._inTutorial||!this.huntTargetActive()){this.endHuntCurse();return;}
    // v8.2.22 เจ้าของ: ชั้นพิษมาจากขวดที่โดนปา (huntCurseHit) ไม่เพิ่มตามเวลาแล้ว
    const stk=this._huntStk||0; if(stk<=0||!this._huntCursed)return;
    this._curseTick=(this._curseTick||0)+dt;if(this._curseTick>=0.5){this._curseTick=0;Sfx.orderCue?.('poison_tick',.12,.45);const dmg=Math.max(1,Math.round(p.maxhp*0.003*stk));p.hp-=dmg;this.floatText(p.x,p.y-46,'-'+dmg+' ☠️',0x7dff6a);
      const r=this.camWorld(this.add.circle(p.x,p.y,34,0x5adf4a,0.28).setDepth(p.depth-1));this.tweens.add({targets:r,scale:1.8,alpha:0,duration:420,onComplete:()=>r.destroy()}); if(p.hp<=0){this.die();return;}}
    p.setTint(0xa6ff8c); }
  endHuntCurse(){ this._huntPois=0;this._huntStk=0; if(!this._huntCursed)return;this._huntCursed=false;this._curseTick=0;if(this.player)this.player.clearTint(); }
  clearEnemies(keepCrack){ this.enemies.children.iterate(e=>{ if(keepCrack&&e?._hcTag)return; if(e&&e._fleeing){e._fleeing=false;this.tweens.killTweensOf(e);e.setAlpha(1);} if(e&&e.active&&!e.isBoss&&!e.isMini){ if(e._aura){e._aura.destroy();e._aura=null;} this.stopEnemyPresentation(e);e.setActive(false).setVisible(false); if(e.body)e.body.enable=false; } }); }
  // เรียกทุกเฟรม: คุมนับเวลา + เกิดมอนต่อเนื่อง
  tickJackpotEvent(dt){
    if(this.state!=='play'||this.mode!=='wave'||this._inTutorial||this.bossRush||this.boss||(this.pendingLvl||0)>0||this._jackpotEventRolled)return false;
    this._jackpotEventTime=(this._jackpotEventTime||0)+dt;if(this._jackpotEventTime<60)return false;
    this._jackpotEventRolled=true;if(Math.random()>=0.15)return false;
    this.openMysteryCards(()=>{});return true;
  }
  chapterCombatFormation(pattern,n,r,arc){
    const points=[],add=(x,y,type='basic')=>points.push({x,y,type});
    for(let i=0;i<n;i++){
      const col=i%3-1,row=Math.floor(i/3),side=i%2?1:-1;
      if(pattern==='Ambush'){
        const a=arc?(n>1?i/(n-1)-.5:0)*arc:i*TAU/n;add(Math.cos(a)*r,Math.sin(a)*r);
      }else if(pattern==='Stampede')add(r+row*58,col*61,'fast');
      else if(pattern==='Commander')add(r+(i===0?30:0),i===0?0:(i%2?1:-1)*Math.ceil(i/2)*48,i===0?'elite':'basic');
      else if(pattern==='Barrage')add(r+(i<2?0:46),(i-(n-1)/2)*58,i<2?'shooter':'basic');
      else if(pattern==='Pincer')add(side*r,(Math.floor(i/2)-(Math.ceil(n/2)-1)/2)*58,i<2?'fast':'basic');
      else if(pattern==='Hunter Pack')add(r+row*42,col*38,i===0?'dasher':'fast');
      else if(pattern==='Fortress')add(r+(i%2===0?0:72),(Math.floor(i/2)-1)*76,i%2===0?'tank':i===1?'shooter':'basic');
      else if(pattern==='Hazard Shift')add(side*r,(Math.floor(i/2)-1)*64,'fast');
      else if(pattern==='Loot Rush')add(r+(i%2)*45,(i-(n-1)/2)*56);
      else if(pattern==='Splitters')add(r+row*60,col*66,'tank');
      else if(pattern==='Spore Bloom')add(r+row*50,col*58,i%2?'fast':'basic');
      else if(pattern==='Sniper Nest')add(r+90+(i>=3?50:0),(i%3-1)*70,i<3?'shooter':'basic');
      else if(pattern==='Shield Carrier')add(r+(i===0?40:0),i===0?0:(i%2?1:-1)*Math.ceil(i/2)*52,i===0?'tank':'basic');
      else if(pattern==='Elite Duo')add(r,(i?1:-1)*90,'elite');
      else if(pattern==='Shrinking Arena'){const a=i*TAU/n;add(Math.cos(a)*r*.8,Math.sin(a)*r*.8,i%3===0?'fast':'basic');}
      else if(pattern==='Crossfire'){const perp=i%2===0;add(perp?r:(i-n/2)*56,perp?(i-n/2)*56:r,i<4?'shooter':'basic');}
      else if(pattern==='Shield Wall')add(r+(i<3?0:68),(i%3-1)*64,i<3?'tank':'fast');
      else if(pattern==='Spiral'){const a=i*TAU/n+i*.35,rr=r*(.75+.08*(i%3));add(Math.cos(a)*rr,Math.sin(a)*rr,i%2?'fast':'basic');}
      else if(pattern==='Sniper Line')add(r+40,(i-(n-1)/2)*66,i<4?'shooter':'basic');
      else if(pattern==='Dasher Wave'){const a=i*TAU/n;add(Math.cos(a)*r,Math.sin(a)*r,i<4?'dasher':'fast');}
      else if(pattern==='Twin Flanks'){const k=i<Math.ceil(n/2)?1:-1,j=i%Math.ceil(n/2);add(k*r*.85+j*24,k*r*.55+(j-1)*44,j===0?'tank':'fast');}
      else if(pattern==='Boiling Floor'||pattern==='Mortar Rain'){const a=i*TAU/n;add(Math.cos(a)*r,Math.sin(a)*r,pattern==='Mortar Rain'&&i<2?'shooter':'fast');}
      else if(pattern==='Juggernaut')add(r+(i===0?-10:55),i===0?0:(i%2?1:-1)*Math.ceil(i/2)*54,i===0?'elite':'basic');
      else if(pattern==='Box-In'){const q=i%4,sx=q<2?1:-1,sy=q%2?1:-1;add(sx*r*.82+(i>=4?sx*40:0),sy*r*.82,i%2?'fast':'basic');}
      else if(pattern==='Relay')add(r+i*42,(i%3-1)*72,'fast');
      else if(pattern==='Healer Cult')add(r+(i===0?45:0),i===0?0:(i%2?1:-1)*Math.ceil(i/2)*52,i===0?'elite':'basic');
      else if(pattern==='Mirror Squad'){const j=Math.floor(i/2);add(side*r,(j-1)*60,j===0?'shooter':'basic');}
      else if(pattern==='Minefield')add(r+row*48,col*62,i%2?'fast':'basic');
      else if(pattern==='Blitz Rush'){const k=i===0?0:Math.ceil(i/2),sg=i%2?1:-1;add(r+k*36,sg*k*42,'fast');}
      else if(pattern==='Hot Potato'||pattern==='Syrup Floor'||pattern==='Red Light'||pattern==='Pinata Parade'){const a=i*TAU/n;add(Math.cos(a)*r*.9,Math.sin(a)*r*.9,pattern==='Pinata Parade'?'fast':i%3===0?'tank':'basic');}
      else if(pattern==='Giant & Tiny'){const a=i*TAU/n;add(i===0?r*.85:Math.cos(a)*r*.9,i===0?0:Math.sin(a)*r*.9,i===0?'tank':'fast');}
      else if(pattern==='Golden Caravan'||pattern==='Rainbow Stampede')add(r+i*44,(i%3-1)*68,'fast');
      else if(pattern==='Blessing Circle'||pattern==='Secret Feast'){const a=i*TAU/n;add(Math.cos(a)*r*.95,Math.sin(a)*r*.95,i===0?'elite':i%2?'fast':'basic');}
      else if(pattern==='Secret Ingredient'||pattern==='Starfall'){const a=i*TAU/n;add(Math.cos(a)*r*.9,Math.sin(a)*r*.9,i%2?'fast':'basic');}
      else if(pattern==='Elite Triumvirate'){const a=i*TAU/3;add(Math.cos(a)*r*.85,Math.sin(a)*r*.85,'elite');}
      else if(pattern==='Rift Tear'||pattern==='Rift Overdrive'){const a=i*TAU/n;add(Math.cos(a)*r*.88,Math.sin(a)*r*.88,(pattern==='Rift Overdrive'&&i<2)?'elite':'fast');}
      else if(pattern==='Vault Guard')add(r+(i===0?35:0),i===0?0:(i%2?1:-1)*Math.ceil(i/2)*54,i===0?'elite':'tank');
      else add(side*(r+Math.floor(i/2)*36),side*(Math.floor(i/2)-1)*50,i%3===0?'fast':'basic');
    }
    return points;
  }
  /* v8.3.10 เจ้าของ: ภารกิจแทรกเฉพาะที่เคยเจอ (home ≤ ด่านนี้) · ของด่านนี้มาก่อน แล้วสุ่มที่เหลือ */
  /* v8.3.256 เจ้าของ: ภารกิจรอง = กองกลางกองเดียว (ทุกใบที่ปลดแล้ว home ≤ ด่านนี้) น้ำหนักเท่ากัน × อัป Atlas · ด่านที่ยังไม่เคยผ่าน: ใบใหม่ของด่านนั้นออกแน่นอน ช่องที่เหลือสุ่มจากกอง */
  /* ผ่าน C1-1 ครั้งแรก = ไม่มีภารกิจรอง (เล่นซ้ำค่อยมี) · ดาวและรางวัลผ่านครั้งแรกไม่เกี่ยวกับภารกิจรอง */
  sidePool(i){ const late=i>=5&&typeof C2_SIDE_MISSIONS!=='undefined'; let pool;
    if(!late)pool=C1_SIDE_EVENTS.filter(e=>e.home<=i);
    else { const c1=(typeof SIDE_C1_IN_C2==='undefined'||SIDE_C1_IN_C2)&&typeof C1_SIDE_EVENTS!=='undefined'?C1_SIDE_EVENTS.filter(e=>e.mission&&!e.g2).map(e=>({...e,half:false,types:[]})):[];
      pool=C2_SIDE_MISSIONS.filter(m=>m.home<=i).map(m=>({...m,name:m.name||WAVE_OBJECTIVES[m.mission]?.name||m.mission,types:[]})).concat(c1); }
    return pool; }
  c1SideDeck(i){ if(i===0&&!((Save.data||{}).stageMastery||{})[0])return []; const n=sideDealN(i),late=i>=5&&typeof C2_SIDE_MISSIONS!=='undefined',pool=this.sidePool(i);
    const first=!((Save.data||{}).stageMastery||{})[i],sure=first?pool.filter(m=>m.home===i&&!(late&&m.g2)).slice(0,n):[],deck=sure.concat(this.sideRollDeck(sure.some(m=>m.g2)?pool.filter(m=>!m.g2):pool,n-sure.length));
    if(late){ const roam=[...new Set(deck.filter(m=>m.home!==i&&m.mission).map(m=>m.mission))]; if(roam.length)try{ this.missionRoamArt?.(roam); }catch(e){} }   /* โหลดอาร์ตภารกิจของด่านอื่นที่จั่วได้ (stage-lazy) */
    return deck; }
  /* v8.3.171 เจ้าของ 20 ธ.ค.: ภารกิจรองไม่กระจุกช่วงต้น · เกลี่ยเท่า ๆ กันบนเวฟต่อสู้ (ไม่ใช้เวฟแรก/มินิบอส) · คืนเวฟที่ภารกิจถัดไปเริ่มได้ (ถึงแล้วหรือเลยแล้ว) */
  sidePlanWave(d){ if(typeof SIDE_SPREAD==='undefined'||!SIDE_SPREAD||!d)return null; if(d._sidePlan===undefined)d._sidePlan=sideSpreadWaves(STAGES?.[this.stageIndex],(d.deck||[]).filter(m=>!m.g2).length); const P=d._sidePlan; return P?(P[d._autoN|0]??null):null; }
  sideRollDeck(pool,n){ let items=pool.slice();const out=[]; while(out.length<n&&items.length){ const wt=items.map(m=>SIDE_RATE*(typeof cardRankMul==='function'?cardRankMul('side:'+sideKey(m)):1));
      let r=Math.random()*wt.reduce((x,y)=>x+y,0),k=0; for(;k<items.length-1;k++){ r-=wt[k]; if(r<=0)break; } const m=items[k]; out.push(m); if(m.g2)items=items.filter(q=>!q.g2); } return out; }   /* v8.3.156 เจ้าของ: ออกซ้ำได้ (สุ่มคืนกอง) · Golem (g2) ได้ครั้งเดียวต่อด่าน */
  /* v8.3.10 เจ้าของ: แจกไพ่ก่อนด่าน C1 แบบใหม่ = บอกเฉย ๆ ว่าแต่ละเวฟเจออะไร (ไม่มี Reroll) · ภารกิจแทรกโผล่ในเวฟ 2 และ 4 */
  /* v8.3.12 เจ้าของ: การ์ดก่อนด่าน = ชื่อสถานการณ์ของแต่ละเวฟ + ภารกิจรองที่มีในแมพ (ไม่มี Reroll) */
  c1PreviewDeal(i){const st=STAGES[i];if(!st)return null;const labels={},waves={},slots=[],d=this._c1Combat;
    if(d)d.waveSits={};
    let k=0;for(let w=0;w<(st.waves||5);w++){if(w===st.miniAt)continue;slots.push(w);waves[w]='_c1';const got=(d&&this.rollCombatSituation)?this.rollCombatSituation(d,w,true):null,sp=got?.special;if(sp){(d.waveSpec||(d.waveSpec={}))[w]=sp;k++;labels[w]={name:sp.name,emoji:sp.emoji,rarity:'epic',art:typeof sitCardArt==='function'?sitCardArt(sp.id):null};continue;}   /* v8.3.155 การ์ดพิเศษอยู่ในกองเดียวกับการ์ดปกติ */
    const sit=got?(d.waveSits[w]=got):null;k++;labels[w]=sit?{name:sit.name,emoji:C1_SIT_EMOJI[sit.pattern]||'⚔️',rarity:sit.rarity||'common',art:typeof sitCardArt==='function'?sitCardArt(sit.id):null}:{name:'Combat',emoji:'⚔️',rarity:'common'};}
    const side=(this._c1Combat?.deck||[]).map(e=>e.name),sideDefs=(this._c1Combat?.deck||[]).slice();
    return {waves,slots,lead:null,plan:true,preview:true,labels,side,sideDefs};}
  /* v8.3.281 เวฟพักสั้น = เวฟถัดจากมินิบอส (C1–C2 เวฟ 4 · C3 เวฟ 5 — เดิม C3 ใช้ตารางของ C1 เลยไม่มีช่วงพัก) */
  chapterRestWave(){ const m=STAGES[this.stageIndex]?.miniAt; return (Number.isInteger(m)?m:2)+1; }
  chapterCombatPhase(){
    const rest=this.chapterRestWave?.()??3;
    if(this.waveIndex===0)return 'warm';
    if(this.waveIndex<rest-1)return 'pressure';
    if(this.waveIndex===rest)return this.waveTimer>C1_WAVE_SEC[3]-C1_RECOVERY_SEC?'recovery':'escalation';
    return 'swarm';
  }
  tickChapterCombat(dt){
    const d=this._c1Combat;
    if(!d)return;
    this.tickChapterCombatHazard(d,dt);
    if(d.route){
      d.route.left-=dt;
      if(d.route.left<=0)this.clearChapterCombatRoute(d);
    }
    if(d.command){
      const {leader,id,followers}=d.command;
      if(!leader.active||leader._c1SpawnId!==id)this.clearChapterCombatCommand(d);
      else for(const f of followers)if(f.enemy.active&&f.enemy._c1SpawnId===f.id){
        if(d.command.shield){f.enemy._c1Dr=.5;f.enemy.setTint?.(0x9fd0ff);}   /* v8.3.23 Shield Carrier: ลูกทีมรับดาเมจครึ่งเดียวจนกว่าตัวถือโล่ล้ม */
        else f.enemy.spd=this.dist(f.enemy.x,f.enemy.y,leader.x,leader.y)<240?f.speed*1.22:f.speed;
      }
    }
    for(const [foe,id] of d.loot)if(!foe.active||foe._c1SpawnId!==id)d.loot.delete(foe);
    this.tickChapterNewPatterns(d,dt);   /* v8.3.23 */
    if(d.event)this.tickChapterSideEvent(d,dt);
    else if(!d.delve)this.tickChapterSideObjects(d);   /* v8.3.12 ภารกิจรอง = วัตถุในแมพทั้งด่าน · แตะเพื่อเริ่ม */
    this.tickChapterSituation(d,dt);
    if(d.delve){ this.delveSitSchedule(d); return; }   /* v8.3.81 Delve: สถานการณ์ตามหลอด Hunger · ไม่มี pattern สุ่ม/ภารกิจรอง */
    const phase=this.chapterCombatPhase();
    if(d.phase!==phase){
      d.phase=phase;
      d.patterns=[];
    }
    d.delay-=dt;
    if(d.delay>0||d.event||d.hazard||d.route||d.arena||d.wall||this.waveTimer<4)return;
    const room=Math.min(this.maxLive,this.storyLiveCap())-this.enemies.countActive(true);
    if(room<3){d.delay=1;return;}
    if(d.sit&&d.sit.state==='pending')return;   /* รอให้สถานการณ์หลักของเวฟเริ่มก่อน */
    const pattern=this.chapterCombatPick(d,phase,room);
    if(!pattern){d.delay=2;return;}
    this.spawnChapterCombatPattern(d,pattern,room);
    d.recent=[pattern,...(d.recent||[])].slice(0,2);d.last=pattern;
    d.delay=7+Math.random()*3;
  }
  /* v8.3.12 เจ้าของ: เลือก pattern ตามเงื่อนไข ไม่สุ่มลอย ๆ · คะแนน = เอกลักษณ์ด่าน × ช่วงเวลาในเวฟ × จำนวนศัตรูในสนาม · ห้ามซ้ำ 2 ครั้งล่าสุด · สุ่มเฉพาะตอนคะแนนเท่ากัน */
  chapterCombatPatternScore(name,phase,fill,late){
    const minimum=C1_PATTERN_FROM;if(this.stageIndex<(minimum[name]||0))return 0;   /* v8.3.23 pattern ใหม่เปิดตั้งแต่ C2 / C3 */
    if(!(C1_COMBAT_PATTERNS[phase]||[]).includes(name))return 0;
    const identity=(C1_STAGE_PATTERN_WEIGHT[this.stageIndex]||{})[name]||1,heavy=C1_HEAVY_PATTERNS.includes(name);
    const field=fill>=C1_FIELD_FULL?(heavy?.15:1):fill<=C1_FIELD_EMPTY?(heavy?1.5:.8):1;
    const time=heavy?(late?1.3:.8):(late?.9:1.15);
    return identity*field*time;
  }
  chapterCombatPick(d,phase,room){
    const cap=Math.max(1,Math.min(this.maxLive,this.storyLiveCap())),fill=1-room/cap,dur=this.waveDur||1,late=(this.waveTimer||0)<dur*.5;
    const recent=d.recent||[],names=[...new Set(Object.values(C1_COMBAT_PATTERNS).flat())];
    let best=0,pick=[];
    for(const name of names){if(recent.includes(name)||(name==='Commander'&&d.command))continue;const v=this.chapterCombatPatternScore(name,phase,fill,late);if(v<=0)continue;
      if(v>best+1e-9){best=v;pick=[name];}else if(Math.abs(v-best)<=1e-9)pick.push(name);}
    if(!pick.length)return null;
    return pick[Math.floor(Math.random()*pick.length)];
  }
  /* v8.3.12 เจ้าของ: ภารกิจหลัก = สถานการณ์การต่อสู้ทุกเวฟ · เริ่มหลังต้นเวฟ 2 วิ (เวฟ 4 รอช่วงพักจบ) · ทำเป้าได้ = EXP burst */
  /* v8.3.83 เจ้าของ 3 ธ.ค.: ทุกเวฟสุ่มจากกองเดียว SIT_POOL · เลือกเทียร์ตามน้ำหนัก (C1 Epic+ ×SIT_C1_HIGH_MUL) แล้วสุ่มใบในเทียร์ (ท่าประจำด่าน ×SIT_STAGE_THEME_MUL) · C1-1 เวฟแรก = Ambush สอนเล่น */
  sitAvail(si,seen){ return SIT_POOL.filter(s=>!seen.includes(s.id)&&(!s.only||s.only.includes(si))); }
  rollCombatSituation(d,w,withSp){   /* v8.3.155 เจ้าของ: กาชาเรทรายใบ · withSp = รวมการ์ดพิเศษ (ตั้งแต่ HORDE_FROM) → คืน {special} */
    const st=STAGES[this.stageIndex];if(!st||w===st.miniAt)return null;
    if(typeof SIT_POOL==='undefined'||!SIT_POOL.length)return null;
    const si=this.stageIndex||0,seen=d?.sitSeen||[],noRep=typeof SIT_STORY_REPEAT!=='undefined'&&SIT_STORY_REPEAT?[]:seen;   /* v8.3.156 เจ้าของ: การ์ดออกซ้ำได้ */
    let chosen=si===0&&w===0?SIT_POOL.find(s=>s.id===SIT_FIRST_ID):null; if(chosen&&(this.stageDiff||1)===1&&typeof SIT_FIRST_ARC!=='undefined')chosen={...chosen,name:SIT_FIRST_ARC.name,hint:SIT_FIRST_ARC.hint,arc:SIT_FIRST_ARC.span};
    if(!chosen){
      let avail=this.sitAvail(si,noRep);if(!avail.length)avail=this.sitAvail(si,[]);if(!avail.length)return null;
      const hi=si<5?SIT_C1_HIGH_MUL:1,theme=SIT_STAGE_THEME[si]||[],items=[],wt=[],mul=k=>typeof cardRankMul==='function'?cardRankMul(k):1;
      for(const s of avail){ const r=s.rarity||'common'; items.push(s); wt.push((CARD_RATE[r]||1)*(r==='epic'||r==='legend'||r==='mythic'?hi:1)*(typeof Events!=='undefined'?Events.luckyMul(r):1)*(theme.includes(s.pattern)?SIT_STAGE_THEME_MUL:1)*mul('sit:'+s.id)); }   /* v8.3.86 🌟 Lucky week */
      if(withSp&&typeof SITU_SPECIAL!=='undefined'&&si>=HORDE_FROM)for(const s of SITU_SPECIAL){ items.push({_sp:s}); wt.push(situRate(s.id)*100); }
      let roll=Math.random()*wt.reduce((a,b)=>a+b,0),k=0;for(;k<items.length-1;k++){roll-=wt[k];if(roll<=0)break;}
      if(items[k]._sp)return {special:items[k]._sp};
      chosen=items[k];
    }
    if(d)d.sitSeen=[chosen.id,...seen].slice(0,6);
    return chosen;
  }
  startChapterSituationWave(w){const d=this._c1Combat;if(!d)return;this._situ=null;const carded=this.sitCardQueue?.(w);const sp=d.waveSpec?.[w];if(sp){d.sit=null;this._situ={id:sp.id,w,t:0,left:0,warned:false,acc:0};if(!carded)this.showBanner?.(sp.emoji+' '+sp.name,sp.hint,1500);return;}   /* v8.3.154 */
const def=(d.waveSits&&d.waveSits[w])||this.rollCombatSituation(d,w);d.sit=def?{def,wave:w,state:'pending',delay:2,id:(d.sitN=(d.sitN||0)+1),marks:new Map(),left:C1_SIT_SEC,hit:false,carded}:null;}
  tickChapterSituation(d,dt){
    const S=d.sit;if(!S||S.wave!==this.waveIndex)return;
    if(S.state==='pending'){
      if(this.waveIndex===(this.chapterRestWave?.()??3)&&this.waveTimer>C1_WAVE_SEC[3]-C1_RECOVERY_SEC)return;
      S.delay-=dt;if(S.delay>0||d.hazard||d.route)return;
      const room=d.delve?Math.max(5,this.maxLive-this.enemies.countActive(true)):Math.min(this.maxLive,this.storyLiveCap())-this.enemies.countActive(true);if(room<3)return;
      S.state='active';
      const rm=(typeof SIT_RARITY_META!=='undefined'&&SIT_RARITY_META[S.def.rarity||'common'])||{label:'',col:'#ffe9bd',bar:0xffd166,xpMul:1,sugar:0};
      S.meta=rm;
      const em=(typeof C1_SIT_EMOJI!=='undefined'&&C1_SIT_EMOJI[S.def.pattern])||'⚔️';
      if(!S.carded&&(!this._bannerUntil||!this.time||this.time.now>=this._bannerUntil))this.showBanner?.((rm.label?rm.label+' · ':'')+em+' '+S.def.name,S.def.hint,2200);
      this.spawnChapterCombatPattern(d,S.def.pattern,Math.max(room,5),S);
      S.total=Math.max(S.total||0,S.marks.size);
      d.recent=[S.def.pattern,...(d.recent||[])].slice(0,2);d.last=S.def.pattern;d.delay=Math.max(d.delay||0,8);
      if(S.def.goal==='leader'&&d.command)S.leaderId=d.command.id;
      return;
    }
    if(S.state!=='active')return;
    S.left-=dt;
    let done=false;
    if(S.def.goal==='pack'){for(const [foe,id] of S.marks)if(!foe.active||foe._c1SpawnId!==id)S.marks.delete(foe);S.total=Math.max(S.total||0,S.marks.size);done=S.marks.size===0;}
    else if(S.def.goal==='leader')done=!d.command||d.command.id!==S.leaderId;
    else if(S.def.goal==='dodge'){if(S.hit){this.endChapterSituation(d,false);return;}done=!d.hazard;}
    else if(S.def.goal==='collect'){ done=!!(S.mech&&S.mech.total>0&&S.mech.got>=S.mech.total); }
    if(done){this.endChapterSituation(d,true);return;}
    if(S.left<=0){this.endChapterSituation(d,false);return;}
    this.tickSituationMechanics?.(d,S,dt);
    const barCol=S.meta?.bar||0xffd166,txtCol=S.meta?.col||'#ffe9bd';
    if(this.add?.graphics&&this.camWorld&&(S.def.goal==='pack'||S.def.goal==='leader')){ const g=(d.sitMarkG&&d.sitMarkG.scene)?d.sitMarkG:(d.sitMarkG=this.camWorld(this.add.graphics().setDepth(-975))); g.clear(); const pulse=.55+.3*Math.sin((this.elapsed||0)*7);
      if(S.def.goal==='pack'){ for(const [foe] of S.marks){ if(!foe?.active)continue; const rx=Math.max(18,(foe.displayWidth||38)*.48),ry=rx*.56; g.lineStyle(2.5,barCol,pulse).strokeEllipse(foe.x,foe.y+12,rx*2,ry*2); } }
      else if(d.command?.leader?.active){ const L=d.command.leader,rx=Math.max(24,(L.displayWidth||48)*.55); g.lineStyle(3,barCol,.85).strokeEllipse(L.x,L.y+14,rx*2,rx*1.12); } }
    const what=S.def.goal==='pack'?(S.total?((S.total-S.marks.size)+'/'+S.total):S.marks.size+' left'):S.def.goal==='collect'?((S.mech?.got||0)+'/'+(S.mech?.total||3)):S.def.goal==='leader'?'Defeat the leader':'Don’t get hit';
    const badge=(S.meta?.label?S.meta.label+' · ':'⚔️ ');
    if(this._v83Mission){ if(!d.sitPill&&this.add?.text&&this.camUI){ const y=(this.waveObjBg?.y||92)+18; d.sitPill=this.camUI(this.add.text(this.W/2,y,'',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'11px',color:txtCol,backgroundColor:'#261436cc',padding:{x:8,y:2},stroke:'#14081d',strokeThickness:2}).setOrigin(.5,0).setScrollFactor(1).setDepth(55)); } d.sitPill?.setText(badge+S.def.name+' · '+what+' · '+Math.ceil(S.left)+'s').setColor(txtCol).setVisible(true); return; }
    d.sitPill?.setVisible?.(false);
    if(!d.event){ const bw=Math.min(230,(this.W||390)-84),frac=S.def.goal==='pack'?((S.total||1)-S.marks.size)/Math.max(1,S.total||1):S.def.goal==='collect'?(S.mech?.got||0)/Math.max(1,S.mech?.total||1):S.def.goal==='leader'?(d.command?.leader?.maxhp?1-d.command.leader.hp/d.command.leader.maxhp:0):1-Math.max(0,S.left)/C1_SIT_SEC;
      this.waveObjTxt?.setText(badge+S.def.name+' · '+what+' · '+Math.ceil(S.left)+'s').setVisible(true).setColor(S.left<=5?'#ffb347':txtCol);this.waveObjBg?.setVisible(true);if(this.waveObjBar){this.waveObjBar.setVisible(true).setFillStyle(barCol);this.waveObjBar.width=Math.max(2,bw*Phaser.Math.Clamp(frac,0,1));} }
  }
  endChapterSituation(d,success){
    const S=d.sit;if(!S||S.state!=='active')return;S.state=success?'won':'lost';
    this.clearSituationMechanics?.(d,S);
    d.sitMarkG?.clear?.();d.sitPill?.setVisible?.(false);
    if(!d.event&&!this._v83Mission)for(const o of [this.waveObjTxt,this.waveObjBg,this.waveObjBar])o?.setVisible(false);
    const P=this.player;if(!P)return;
    const rm=S.meta||(typeof SIT_RARITY_META!=='undefined'&&SIT_RARITY_META[S.def.rarity||'common'])||{xpMul:1,sugar:0};
    if(success){
      const total=Math.max(4,Math.round(storyXpNext(this.level||1)*C1_SIT_XP*(rm.xpMul||1))),n=6;
      for(let i=0;i<n;i++){const a=i*TAU/n;this.dropOrb?.(P.x+Math.cos(a)*70,P.y+Math.sin(a)*70,Math.max(1,Math.round(total/n)));}
      if(rm.sugar>0){ const su=Math.round(rm.sugar+(this.stageIndex||0)*2); this.spawnSugarCoins?.(su,P); this.floatText?.(P.x,P.y-82,'🍬 +'+su+' bonus Sugar!',0xffd166); }
      if(S.def.pattern==='Pinata Parade'){ this.spawnSugarCoins?.(18+(this.stageIndex||0)*2,P); this.vfxHitRing?.(P.x,P.y,0xffb3e6,true); }
      this.awardSituationJackpot?.(S,P);
      this.floatText?.(P.x,P.y-60,S.def.name+' cleared · EXP burst!',0x9fffb0);Sfx.clear?.();
    }else if(S.def.goal==='pack'&&S.total>0&&(S.total-S.marks.size)/S.total>=.6){
      const cleared=S.total-S.marks.size,part=Math.max(2,Math.round(storyXpNext(this.level||1)*C1_SIT_XP*.25));
      for(let i=0;i<3;i++){const a=i*TAU/3;this.dropOrb?.(P.x+Math.cos(a)*60,P.y+Math.sin(a)*60,Math.max(1,Math.round(part/3)));}
      this.floatText?.(P.x,P.y-60,'⚔️ Almost! ('+cleared+'/'+S.total+') · +EXP',0xffe08a);
    }else this.floatText?.(P.x,P.y-60,S.def.name+' passed',0xcfc6dc);
  }
  spawnChapterCombatPattern(d,pattern,room,sit){
    const audioPattern=pattern.toLowerCase().replace(/ /g,'_'),player=this.player,epoch=this._artEpoch;
    this.a23Cue?.('pattern_'+audioPattern+'_warning',.29,2);
    for(const [delay,action] of [[250,'arrival'],[4800,'release']])this.time?.delayedCall?.(delay,()=>{if(this.state==='play'&&this.player===player&&this._artEpoch===epoch)this.a23Cue?.('pattern_'+audioPattern+'_'+action,.18,2);});
    if(typeof VoiceActing!=='undefined'){if(pattern==='Pincer')VoiceActing.reaction?.(this,1,'ruby');else if(pattern==='Last Stand')VoiceActing.reaction?.(this,6,'ruby');else if(pattern==='Ambush'&&Math.random()<.3)VoiceActing.reaction?.(this,2,'ruby');else if(Math.random()<.2)VoiceActing.reaction?.(this,1);}
    const P=this.player,angle=Math.random()*TAU,c=Math.cos(angle),s=Math.sin(angle);
    const r=Math.max(210,Math.min(330,this.W/(this.viewZoom||1)*.66));
    const [ox,oy]=[P.x,P.y];
    const n=pattern==='Elite Duo'?2:pattern==='Elite Triumvirate'?3:pattern==='Giant & Tiny'?7:pattern==='Rainbow Stampede'?8:Math.min(room,pattern==='Last Stand'||pattern==='Box-In'||pattern==='Spiral'||pattern==='Pinata Parade'||pattern==='Rift Overdrive'||pattern==='Secret Feast'?7:pattern==='Loot Rush'||pattern==='Sniper Line'||pattern==='Juggernaut'||pattern==='Golden Caravan'?4:pattern==='Splitters'?3:pattern==='Shrinking Arena'||pattern==='Shield Wall'||pattern==='Crossfire'||pattern==='Twin Flanks'||pattern==='Mirror Squad'||pattern==='Healer Cult'||pattern==='Rift Tear'||pattern==='Blessing Circle'?6:5);
    const points=this.chapterCombatFormation(pattern,n,r,sit?.def?.arc),followers=[],routes=[];
    let leader=null;const duo=[];
    for(const p of points){
      const dx=p.x*c-p.y*s,dy=p.x*s+p.y*c;
      const point=this.chapterVisibleSpawn(Math.atan2(dy,dx),Math.hypot(dx,dy))||this.smapRoomPt?.(Math.atan2(dy,dx));
      if(!point)continue;
      const enemy=p.type==='elite'?this.spawnElite(false,false,point):this.spawnEnemy(p.type,point.angle,point.distance,true);
      if(!enemy)continue;
      const id=enemy._c1SpawnId;
      if(sit&&sit.def.goal==='pack')sit.marks.set(enemy,id);
      if(p.type==='elite'){
        this.spawnRise(enemy,point.x,point.y,true);
        if(pattern==='Elite Duo')duo.push({enemy,id});else leader=enemy;
      }else if(pattern==='Commander'||(pattern==='Shield Carrier'&&p.type!=='tank'))followers.push({enemy,id,speed:enemy.spd});
      if(pattern==='Shield Carrier'&&p.type==='tank'&&!leader){leader=enemy;enemy.hp*=1.4;enemy.maxhp=enemy.hp;this.foeTough?.(enemy);}
      if(pattern==='Splitters'){enemy._c1Split=id;enemy.hp*=1.2;enemy.maxhp=enemy.hp;this.foeTough?.(enemy);this.specialFoeArt?.(enemy,'fo116_splitter',90,()=>enemy._c1SpawnId===id);}
      if(pattern==='Commander'&&p.type==='elite')this.specialFoeArt?.(enemy,'fo116_commander',100,()=>enemy._c1SpawnId===id);   /* v8.3.168 ใบ 116 */
      if(pattern==='Fortress'&&p.type==='tank'){this.foeTough?.(enemy);this.specialFoeArt?.(enemy,'fo116_shield_bearer',100,()=>enemy._c1SpawnId===id);}
      if(pattern==='Spore Bloom')enemy._c1Spore=id;
      if(pattern==='Sniper Nest'&&enemy.shooter){enemy.shootCd=1.4;enemy.spd*=.35;}
      if(pattern==='Stampede'){
        const [x,y]=inMapPt(ox-r*c-p.y*s,oy-r*s+p.y*c);
        const target={x,y};enemy._goTo=target;routes.push({enemy,id,target});
      }
      if(pattern==='Barrage'&&enemy.shooter)enemy.shootCd=2;
      if(pattern==='Loot Rush'){
        enemy.hp*=.65;enemy.maxhp=enemy.hp;
        d.loot.set(enemy,id);
      }
      if(pattern==='Juggernaut'&&p.type==='elite'){ enemy.hp*=1.45; enemy.maxhp=enemy.hp; enemy.setScale?.((enemy.scaleX||1)*1.35); enemy.setTint?.(0xff9b6a); enemy.tintColor=0xff9b6a; this.specialFoeArt?.(enemy,'fo116_juggernaut',130,()=>enemy._c1SpawnId===id); }
      if(pattern==='Healer Cult'&&p.type==='elite'){ enemy._c1Healer=id; enemy.setTint?.(0x6dffb4); enemy.tintColor=0x6dffb4; }
      if(pattern==='Healer Cult'&&p.type!=='elite')followers.push({enemy,id,speed:enemy.spd});
      if(pattern==='Sniper Line'&&enemy.shooter)enemy.shootCd=1.3;
      if(pattern==='Relay'){ const [x,y]=inMapPt(ox-r*1.1*c-p.y*s,oy-r*1.1*s+p.y*c); const target={x,y}; enemy._goTo=target; enemy.spd=(enemy.spd||100)*1.35; routes.push({enemy,id,target}); }
      if(pattern==='Minefield'){ enemy._c1Miner=id; this.foeTough?.(enemy); this.specialFoeArt?.(enemy,'fo116_mine_layer',70,()=>enemy._c1SpawnId===id); if(!this.realTex?.('fo116_sugar_mine'))this.artFollowWant?.(['fo116_sugar_mine']); }
      if(pattern==='Giant & Tiny'){ if(p.type==='tank'){ enemy.setScale?.((enemy.scaleX||1)*2.1); enemy.hp*=2.2; enemy.maxhp=enemy.hp; this.foeTough?.(enemy); enemy.spd=(enemy.spd||80)*.65; } else { enemy.setScale?.((enemy.scaleX||1)*.65); enemy.hp*=.45; enemy.maxhp=enemy.hp; enemy.spd=(enemy.spd||100)*1.35; } }
      if(pattern==='Pinata Parade'){ enemy._c1Pinata=id; enemy.hp*=.85; enemy.maxhp=enemy.hp; enemy.setTint?.(0xffa6e8); enemy.tintColor=0xffa6e8; d.loot.set(enemy,id); }
      if(pattern==='Golden Caravan'||pattern==='Rainbow Stampede'){ const [x,y]=inMapPt(ox-r*1.15*c-p.y*s,oy-r*1.15*s+p.y*c); const target={x,y}; enemy._goTo=target; enemy.spd=(enemy.spd||100)*1.3; enemy.hp*=.8; enemy.maxhp=enemy.hp; const tint=pattern==='Golden Caravan'?0xffd166:([0xff76a8,0xffd166,0x7dff9b,0x8fe6ff,0xc98cff][routes.length%5]); enemy.setTint?.(tint); enemy.tintColor=tint; routes.push({enemy,id,target}); d.loot.set(enemy,id); }
      if(pattern==='Rift Tear'||pattern==='Rift Overdrive'){ enemy.setTint?.(0xc48cff); enemy.tintColor=0xc48cff; }
      if(pattern==='Vault Guard'&&p.type==='elite'){ enemy.hp*=1.5; enemy.maxhp=enemy.hp; enemy.setTint?.(0xffd166); enemy.tintColor=0xffd166; }
      if(pattern==='Vault Guard'&&p.type!=='elite')followers.push({enemy,id,speed:enemy.spd});
    }
    if(leader)d.command={leader,id:leader._c1SpawnId,followers,shield:pattern==='Shield Carrier'||pattern==='Vault Guard',healer:pattern==='Healer Cult'};
    if(duo.length===2)d.duo=duo;
    if(pattern==='Sniper Nest')this.startChapterThornWall(d,angle,r);
    if(pattern==='Shrinking Arena')this.startChapterArena(d);
    if(routes.length)d.route={left:5.8,entries:routes};
    if(pattern==='Hazard Shift')this.startChapterCombatHazard(d,angle,sit?.def?.hint);
    if(pattern==='Boiling Floor'||pattern==='Mortar Rain')this.startSituationFloorHazard(d,pattern,sit);
    if(sit&&['Hot Potato','Syrup Floor','Red Light','Minefield','Pinata Parade','Healer Cult','Blessing Circle','Secret Feast','Secret Ingredient','Starfall','Rift Tear','Rift Overdrive'].includes(pattern))this.initSituationMechanics?.(d,sit);
    if(pattern==='Loot Rush'||pattern==='Last Stand')this.floatText?.(ox,oy-58,pattern,0xffd166);
  }
  startSituationFloorHazard(d,pattern,sit){
    const P=this.player;if(!P)return;
    const isMortar=pattern==='Mortar Rain',n=isMortar?5:4,circles=[];
    for(let i=0;i<n;i++){
      const a=i*TAU/n+Math.random()*.5,dist=isMortar?(70+Math.random()*140):(50+i*48);
      const [x,y]=inMapPt(P.x+Math.cos(a)*dist,P.y+Math.sin(a)*dist);
      const col=isMortar?0xff6a5a:0xffa04d;
      circles.push({vx:(Math.random()-.5)*(isMortar?16:34),vy:(Math.random()-.5)*(isMortar?16:34),ring:this.camWorld(this.add.circle(x,y,isMortar?56:48,col,.16).setStrokeStyle(2.5,col,.9).setDepth(-990))});
    }
    d.hazard={left:isMortar?6.5:6,cd:0,circles};
    this.floatText?.(P.x,P.y-55,sit?.def?.hint||'Watch the floor!',isMortar?0xff8a7a:0xffc27a);
  }
  initSituationMechanics(d,S){
    const P=this.player,pat=S.def.pattern; if(!P)return;
    S.mech={pat,t:0,objs:[]};
    if(pat==='Hot Potato'){
      const g=this.realTex?.('cs105_hot_potato')?this.camWorld(this.add.sprite(P.x,P.y-44,'cs105_hot_potato',0).setDisplaySize(52,52).setDepth(90060)):this.camWorld(this.add.text(P.x,P.y-46,'🥔💣',{fontSize:'22px'}).setOrigin(.5).setDepth(90060)); if(g?.play&&this.bpAnim?.('cs105_hot_potato'))g.play('cs105_hot_potato');
      S.mech.holder='player'; S.mech.fuse=4.0; S.mech.bomb=g; S.mech.objs.push(g);
    }else if(pat==='Syrup Floor'){
      S.mech.puddles=[];
      for(let i=0;i<4;i++){
        const a=i*TAU/4+.4,rr=115+Math.random()*65,[x,y]=inMapPt(P.x+Math.cos(a)*rr,P.y+Math.sin(a)*rr);
        const spr=this.realTex?.('cs105_syrup_puddle')?this.camWorld(this.add.image(x,y,'cs105_syrup_puddle').setDisplaySize(160,120).setAlpha(.82).setDepth(-988)):this.camWorld(this.add.ellipse(x,y,150,104,0xd9822b,.34).setStrokeStyle(3,0xffcb70,.75).setDepth(-988));
        S.mech.puddles.push({x,y,r:72,spr}); S.mech.objs.push(spr);
      }
    }else if(pat==='Red Light'){
      S.mech.phase='green'; S.mech.swT=3.0;
      this.floatText?.(P.x,P.y-74,'🟢 GREEN LIGHT!',0x7dff9b);
    }else if(pat==='Minefield'){
      S.mech.mines=[]; S.mech.dropT=1.2;
    }else if(pat==='Healer Cult'){
      S.mech.healT=2.5;
    }else if(pat==='Blessing Circle'||pat==='Secret Feast'){
      const isFeast=pat==='Secret Feast',R=isFeast?155:130;
      const spr=this.realTex?.('cs105_blessing_ring')?this.camWorld(this.add.sprite(P.x,P.y,'cs105_blessing_ring',0).setDisplaySize(R*2,R*1.5).setBlendMode?.(Phaser.BlendModes?.ADD).setDepth(-987)):this.camWorld(this.add.ellipse(P.x,P.y,R*2,R*1.45,0xffd166,.14).setStrokeStyle(3.5,isFeast?0xffe066:0xfff0a6,.9).setDepth(-987)); if(spr?.play&&this.bpAnim?.('cs105_blessing_ring'))spr.play('cs105_blessing_ring');
      S.mech.ring={x:P.x,y:P.y,r:R,spr}; S.mech.healCd=0; S.mech.objs.push(spr);
    }else if(pat==='Secret Ingredient'||pat==='Starfall'){
      const isStar=pat==='Starfall',cnt=isStar?5:3,ems=['🍯','🍄','⭐','🌟','✨'];
      S.mech.items=[]; S.mech.got=0; S.mech.total=cnt;
      for(let i=0;i<cnt;i++){
        const a=i*TAU/cnt+Math.random()*.4,rr=150+Math.random()*110,[x,y]=inMapPt(P.x+Math.cos(a)*rr,P.y+Math.sin(a)*rr);
        const spr=this.realTex?.('cs105_secret_ing')?this.camWorld(this.add.image(x,y,'cs105_secret_ing',i%3).setDisplaySize(44,44).setDepth(y+8)):this.camWorld(this.add.text(x,y,ems[i%ems.length],{fontSize:'26px',stroke:'#1a0f1e',strokeThickness:3}).setOrigin(.5).setDepth(y+8));
        const halo=this.camWorld(this.add.circle(x,y,26,isStar?0xffe066:0x8fe6ff,.2).setStrokeStyle(2.5,isStar?0xffe066:0x8fe6ff,.9).setDepth(y+7));
        S.mech.items.push({x,y,spr,halo,got:false}); S.mech.objs.push(spr,halo);
      }
    }else if(pat==='Rift Tear'||pat==='Rift Overdrive'){
      const nR=pat==='Rift Overdrive'?2:1; S.mech.rifts=[];
      for(let i=0;i<nR;i++){
        const a=i*Math.PI+.6,[x,y]=inMapPt(P.x+Math.cos(a)*190,P.y+Math.sin(a)*150);
        const spr=this.realTex?.('cs105_rift_tear')?this.camWorld(this.add.sprite(x,y,'cs105_rift_tear',0).setDisplaySize(170,170).setBlendMode?.(Phaser.BlendModes?.ADD).setDepth(y-2)):this.camWorld(this.add.ellipse(x,y,74,132,0x8b3dff,.32).setStrokeStyle(4,0xe0aaff,.95).setDepth(y-2)); if(spr?.play&&this.bpAnim?.('cs105_rift_tear'))spr.play('cs105_rift_tear');
        S.mech.rifts.push({x,y,spr}); S.mech.objs.push(spr);
      }
    }
  }
  tickSituationMechanics(d,S,dt){
    const M=S.mech,P=this.player; if(!M||!P)return;
    M.t+=dt;
    if(M.pat==='Hot Potato'){
      M.fuse-=dt;
      if(M.holder==='player'){
        M.bomb?.setPosition?.(P.x,P.y-46);
        for(const [foe] of S.marks){
          if(!foe?.active)continue;
          if(this.dist(P.x,P.y,foe.x,foe.y)<62){ M.holder=foe; M.fuse=Math.max(1.2,M.fuse); this.floatText?.(foe.x,foe.y-56,'🥔 Passed!',0xffb347); this.vfxHitRing?.(foe.x,foe.y,0xffb347,false); break; }
        }
        if(M.fuse<=0){ this.hurtPlayer?.(Math.max(4,Math.round(6+(this.stageIndex||0)*1.2)),.4); this.vfxHitRing?.(P.x,P.y,0xff5f7a,true); this.floatText?.(P.x,P.y-64,'💥 Scorched! Pass it!',0xff5f7a); M.fuse=4.0; }
      }else{
        const F=M.holder;
        if(!F?.active){ M.holder='player'; M.fuse=4.0; return; }
        M.bomb?.setPosition?.(F.x,F.y-46);
        if(M.fuse<=0){
          const bx=F.x,by=F.y,dmg=Math.round((45+(this.stageIndex||0)*12)*(P.dmgMul||1));
          this.vfxHitRing?.(bx,by,0xff8a3d,true); this.screenShake?.(180,.008);
          this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&!e.isBoss&&this.dist(e.x,e.y,bx,by)<150)this.damage?.(e,dmg,e.x,e.y); });
          this.floatText?.(bx,by-60,'💥 BOOM!',0xffd166);
          M.holder='player'; M.fuse=4.0;
        }
      }
    }else if(M.pat==='Syrup Floor'){
      const inPud=(x,y)=>M.puddles.some(q=>this.dist(x,y,q.x,q.y)<q.r);
      if(inPud(P.x,P.y))this.moveSlowT=Math.max(this.moveSlowT||0,.18);
      for(const [foe] of S.marks){ if(!foe?.active)continue; if(inPud(foe.x,foe.y)){ if(!foe._syrSpd)foe._syrSpd=foe.spd||100; foe.spd=foe._syrSpd*.65; } else if(foe._syrSpd){ foe.spd=foe._syrSpd; foe._syrSpd=0; } }
    }else if(M.pat==='Red Light'){
      M.swT-=dt;
      if(M.swT<=0){
        M.phase=M.phase==='green'?'red':'green'; M.swT=3.0;
        const isRed=M.phase==='red';
        this.floatText?.(P.x,P.y-74,isRed?'🔴 RED LIGHT! Freeze!':'🟢 GREEN LIGHT!',isRed?0xff5f7a:0x7dff9b);
        for(const [foe] of S.marks){ if(!foe?.active)continue; if(!foe._rlSpd)foe._rlSpd=foe.spd||100; foe.spd=isRed?0:foe._rlSpd*1.25; foe._c1Dr=isRed?-.35:0; if(isRed)foe.setTint?.(0xff7a90); else foe.clearTint?.(); }
      }
      if(M.phase==='green')this.pathHasteT=Math.max(this.pathHasteT||0,.2);
    }else if(M.pat==='Minefield'){
      M.dropT-=dt;
      if(M.dropT<=0&&M.mines.length<10){
        M.dropT=1.4;
        for(const [foe] of S.marks){ if(!foe?.active)continue; const g=this.artSpr?.('fo116_sugar_mine',foe.x,foe.y,40,0,{sig:false,feet:false,depth:-986})||this.camWorld(this.add.circle(foe.x,foe.y,14,0xff5f7a,.45).setStrokeStyle(2.5,0xffd166,.95).setDepth(-986));   /* v8.3.168 ใบ 116 ระเบิดน้ำตาล (ไม่มีภาพ = วงเดิม) */ M.mines.push({x:foe.x,y:foe.y,t:2.2,g}); M.objs.push(g); break; }
      }
      for(const mn of M.mines){
        if(mn.done)continue; mn.t-=dt; if(mn.t<.8&&mn.g?.anims&&!mn.hot){ mn.hot=true; mn.g.anims.timeScale=2.5; mn.g.setTint?.(0xff8a8a); }
        if(mn.t<=0||this.dist(P.x,P.y,mn.x,mn.y)<26){ mn.done=true; mn.g?.destroy?.(); this.vfxHitRing?.(mn.x,mn.y,0xff7a5a,false); if(this.dist(P.x,P.y,mn.x,mn.y)<64)this.hurtPlayer?.(Math.round(6+(this.stageIndex||0)*1.3),.35); }
      }
      M.mines=M.mines.filter(mn=>!mn.done);
    }else if(M.pat==='Healer Cult'){
      M.healT-=dt;
      const L=d.command?.leader;
      if(M.healT<=0&&L?.active&&L._c1Healer===L._c1SpawnId){
        M.healT=2.5; this.vfxHitRing?.(L.x,L.y,0x6dffb4,true);
        for(const f of d.command.followers||[])if(f.enemy?.active&&f.enemy.maxhp)f.enemy.hp=Math.min(f.enemy.maxhp,f.enemy.hp+f.enemy.maxhp*.15);
        this.floatText?.(L.x,L.y-52,'💚 Pack healed!',0x6dffb4);
      }
    }else if(M.pat==='Pinata Parade'){
      for(const [foe] of S.marks){
        if(!foe?.active)continue;
        if(this.dist(P.x,P.y,foe.x,foe.y)<220){ const away=Math.atan2(foe.y-P.y,foe.x-P.x)+Math.sin(M.t*3)*.6; const [tx,ty]=inMapPt(foe.x+Math.cos(away)*160,foe.y+Math.sin(away)*160); foe._goTo={x:tx,y:ty}; }
      }
    }else if(M.pat==='Blessing Circle'||M.pat==='Secret Feast'){
      const R=M.ring; if(!R)return;
      if(this.dist(P.x,P.y,R.x,R.y)<=R.r){
        this.pathHasteT=Math.max(this.pathHasteT||0,.25);
        M.healCd-=dt;
        if(M.healCd<=0&&P.maxhp){ M.healCd=1.0; const h=Math.max(1,Math.round(P.maxhp*(M.pat==='Secret Feast'?.03:.02))); P.hp=Math.min(P.maxhp,(P.hp||0)+h); }
      }
    }else if(M.pat==='Secret Ingredient'||M.pat==='Starfall'){
      for(const it of M.items||[]){
        if(it.got)continue;
        if(this.dist(P.x,P.y,it.x,it.y)<52){
          it.got=true; M.got++; it.spr?.setVisible?.(false); it.halo?.setVisible?.(false);
          this.vfxHitRing?.(it.x,it.y,M.pat==='Starfall'?0xffe066:0x8fe6ff,true);
          this.floatText?.(it.x,it.y-40,(M.pat==='Starfall'?'🌠 ':'🍯 ')+M.got+'/'+M.total,M.pat==='Starfall'?0xffe066:0x8fe6ff);
          if(M.pat==='Starfall'){
            const dmg=Math.round((50+(this.stageIndex||0)*14)*(P.dmgMul||1));
            this.enemies?.children?.iterate?.(e=>{ if(e&&e.active&&!e.isBoss&&this.dist(e.x,e.y,it.x,it.y)<180)this.damage?.(e,dmg,e.x,e.y); });
          }
        }
      }
    }else if(M.pat==='Rift Overdrive'){
      this.pathHasteT=Math.max(this.pathHasteT||0,.25);
    }
  }
  awardSituationJackpot(S,P){
    const pat=S.def.pattern,rar=S.def.rarity||'common',si=this.stageIndex||0;
    const dropBox=(tier)=>{ if(!this.spawnLoot)return; this._lootMinRare=true; try{ const g=this.spawnLoot(P.x+42,P.y-20,tier); if(g){ if(tier>=3&&g.lootTier!=='legend')g.lootTier='epic'; this.lootHold?.(g,1800); } }finally{ this._lootMinRare=false; } };
    const addCur=(id,n)=>{ if(typeof Save!=='undefined')Save.addCurrency?.(id,n); const rc=this._runCurrency||(this._runCurrency={}); rc[id]=(rc[id]||0)+n; };
    if(rar==='epic'){   /* v8.3.83 Epic = แจ็กพอต Rare เดิม · Legend/Mythic = แจ็กพอต Mythic เดิม */
      if(pat==='Golden Caravan'||pat==='Elite Triumvirate'){ dropBox(2); this.floatText?.(P.x,P.y-106,'💎 Rare+ Gear box!',0x8fe6ff); }
      else if(pat==='Blessing Circle'){ addCur('transmute',1); this.floatText?.(P.x,P.y-106,'💎 +1 Twist Cream!',0x8fe6ff); }
      else if(pat==='Secret Ingredient'){ addCur('berryjam',1); addCur('honeydrop',1); this.floatText?.(P.x,P.y-106,'💎 Rare Ingredients collected!',0x8fe6ff); }
      else if(pat==='Rift Tear'){ addCur('recipeink',1); this.hmSplinters?.(5); this.floatText?.(P.x,P.y-106,'💎 Rift sealed · +1 Recipe Ink!',0xc98cff); }
    }else if(rar==='legend'||rar==='mythic'){
      this.screenFlash?.(rar==='mythic'?0xff5d8f:0xff8f3a,.26,300);
      dropBox(3);
      if(pat==='Secret Feast'){ addCur('berryjam',1); addCur('honeydrop',1); if(P.maxhp)P.hp=Math.min(P.maxhp,(P.hp||0)+Math.round(P.maxhp*.35)); }
      else if(pat==='Rainbow Stampede'){ this.spawnSugarCoins?.(30+si*3,P); }
      else if(pat==='Rift Overdrive'){ addCur('recipeink',3); }
      else if(pat==='Vault Guard'){ addCur('transmute',2); this.spawnSugarCoins?.(24+si*2,P); }
      else if(pat==='Starfall'){ this.spawnSugarCoins?.(25+si*2,P); const x2=Math.max(6,Math.round(storyXpNext(this.level||1)*C1_SIT_XP)); this.dropOrb?.(P.x,P.y-40,x2); }
      this.floatText?.(P.x,P.y-112,rar==='mythic'?'🌟 MYTHIC JACKPOT · Epic Gear!':'🔥 LEGEND JACKPOT · Epic Gear!',rar==='mythic'?0xff5d8f:0xff8f3a);
    }
  }
  clearSituationMechanics(d,S){
    const M=S?.mech; if(!M)return;
    for(const o of M.objs||[])o?.destroy?.();
    for(const [foe] of S.marks||[]){ if(!foe)continue; if(foe._syrSpd){ foe.spd=foe._syrSpd; foe._syrSpd=0; } if(foe._rlSpd){ foe.spd=foe._rlSpd; foe._rlSpd=0; foe._c1Dr=0; foe.clearTint?.(); } if(foe._c1Pinata)foe._goTo=null; }
    S.mech=null;
  }
  clearChapterCombatRoute(d){
    for(const {enemy,id,target} of d.route?.entries||[]){
      if(enemy._c1SpawnId===id&&enemy._goTo===target)enemy._goTo=null;
    }
    d.route=null;
  }
  clearChapterCombatCommand(d){
    for(const f of d.command?.followers||[])if(f.enemy._c1SpawnId===f.id){f.enemy.spd=f.speed;if(f.enemy._c1Dr){f.enemy._c1Dr=0;f.enemy.clearTint?.();}}
    d.command=null;
  }
  startChapterCombatHazard(d,angle,text){
    const P=this.player,c=Math.cos(angle),s=Math.sin(angle);
    const circles=[-1,1].map(k=>{
      const [x,y]=inMapPt(P.x+k*(c*150-s*104),P.y+k*(s*150+c*104));
      return {vx:-k*c*54,vy:-k*s*54,ring:this.camWorld(this.add.circle(x,y,52,0x83c9fd,.14)
        .setStrokeStyle(2,0xcaeeff,.85).setDepth(-990))};
    });
    d.hazard={left:6,cd:0,circles};
    this.floatText?.(P.x,P.y-55,text||'Ice drifts across the floor',0xcaeeff);
  }
  tickChapterCombatHazard(d,dt){
    const h=d.hazard;
    if(!h)return;
    h.left-=dt;h.cd-=dt;
    if(h.left<=0){this.clearChapterCombatHazard(d);return;}
    if(h.left>5)return;
    for(const {ring,vx,vy} of h.circles){
      ring.setPosition(...inMapPt(ring.x+vx*dt,ring.y+vy*dt));
      ring.setFillStyle(0x83c9fd,.28);
      if(h.cd<=0&&this.dist(this.player.x,this.player.y,ring.x,ring.y)<52){
        h.cd=1.1;if(d.sit&&d.sit.state==='active'&&d.sit.def.goal==='dodge')d.sit.hit=true;this.hurtPlayer?.(4+this.stageIndex);
        if(this.state!=='play')return;
      }
    }
  }
  /* v8.3.29 โหลดอาร์ตใบ 96 ตอนใช้ (ภาพใหญ่ เล่นครั้งเดียว) · ไม่ทันก็ข้าม */
  art96Need(key,cb){ if(this.realTex?.(key)){ cb&&cb(); return true; } if(!this.ensureGroup)return false; const ep=this._artEpoch; try{ this.ensureGroup(k=>k===key,()=>{ if(this._artEpoch===ep&&this.realTex?.(key))cb&&cb(); },{all:true,quiet:true,fx:true}); }catch(e){} return false; }
  fogWispIntro(){ this.art96Need('fx96_wisp_fly',()=>{ if(this.state!=='play'||!this.camUI)return; const W=this.W,H=this.H,dk=this.camUI(this.add.rectangle(0,0,W,H,0x05020a,0).setOrigin(0).setScrollFactor(1).setDepth(60)),sp=this.camUI(this.add.sprite(W/2,H/2,'fx96_wisp_fly',0).setScrollFactor(1).setDepth(61)); sp.setDisplaySize(Math.max(W,H)*.9,Math.max(W,H)*.9);
    if(this.bpAnim?.('fx96_wisp_fly')){ sp.play('fx96_wisp_fly'); sp.once('animationcomplete',()=>sp.destroy()); } else this.time?.delayedCall?.(750,()=>sp.destroy());
    this.tweens.add({targets:dk,fillAlpha:{from:0,to:.6},duration:520,yoyo:true,hold:300,onComplete:()=>dk.destroy()}); }); }
  rootGrowFx(x,y){ this.art96Need('fx96_root_grow',()=>{ if(this.state!=='play')return; const s=this.camWorld(this.add.sprite(x,y-40,'fx96_root_grow',0).setDepth(y+4)); s.setDisplaySize(160,160);
    if(this.bpAnim?.('fx96_root_grow')){ s.play('fx96_root_grow'); s.once('animationcomplete',()=>{ this.tweens.add({targets:s,alpha:0,delay:2500,duration:600,onComplete:()=>s.destroy()}); }); } else this.time?.delayedCall?.(3000,()=>s.destroy()); }); }
  /* v8.3.28 เริ่มภารกิจพื้นฐาน (ไม่ใช่ sig) เป็นภารกิจหลักของเวฟในโหมดต่อเนื่อง · หมดเวลา = หนีไป · บอสมา = จบ */
  v83MissionStart(type){ if(!this._v83Run||this.waveObjective||this._v83Mission)return null; const dur=(MISSION_WAVE_DUR[type]||MISSION_WAVE_DUR._); this.setupWaveObjective(Math.max(1,this.waveIndex||1),{dur,forceType:type}); const o=this.waveObjective; if(!o)return null;
    o._teleSrc='side'; o._telePath='side'; const long=type==='capture'&&!!this._crack,VM=this._v83Mission={o,type,until:long?undefined:(this.elapsed||0)+dur,won:false};   /* v8.3.277 รอยแยกไม่มีเวลาหมด จบด้วยตัวเอง */ this.renderWaveObjectiveHUD?.(); const _bn=()=>this.showBanner?.('➕ '+(WAVE_OBJECTIVES[type]?.emoji||'')+' '+(WAVE_OBJECTIVES[type]?.name||type),(long?'':Math.round(dur)+'s · ')+(WAVE_OBJECTIVES[type]?.desc||'')+(this.missionRewardLine?.(o)?'\n'+this.missionRewardLine(o):''),2600); Sfx.orderCue?.('wave_start',.35,.6); if(this.finOpen?.(type))this.finStep(850,()=>{ if(this._v83Mission===VM&&!o.done)_bn(); }); else _bn(); return VM; }
  tickV83Mission(){ const VM=this._v83Mission; if(!VM||this.state!=='play')return;   /* v8.3.121 ป๊อปอัปเปิดกลางเฟรม (cinematic) → ไม่ให้ภารกิจหมดเวลาใต้ป๊อปอัป */ if(this.waveObjective!==VM.o||VM.o.done){ if(this.waveObjective!==VM.o)this._v83Mission=null; return; }
    if(['boss','bossWarning','reward'].includes(this.mode)&&!(this.mode==='bossWarning'&&this.crackLive?.())||(this.elapsed||0)>=VM.until){ const gone=(this.elapsed||0)>=VM.until; this.clearWaveObjective(true,gone?'timeout':'end'); if(gone)this.floatText?.(this.player?.x||0,(this.player?.y||0)-80,'⌛ '+(WAVE_OBJECTIVES[VM.type]?.name||'Mission')+' slipped away',0xcfc6dc); } }
  /* v8.3.27 Monster เงาในหมอก: ทุก 5 วิ เงา 2 ตัวโผล่จากหมอก (สูงสุด 6) · เร็วขึ้น 30% · สีมืดโปร่ง */
  fogShadeTick(dt){ const P=this.player; if(!P)return; this._fogShadeT=(this._fogShadeT??3)-dt; if(this._fogShadeT>0)return; this._fogShadeT=5; let n=0; this.enemies.children.iterate(e=>{ if(e&&e.active&&e._fogShade)n++; });
    for(let i=0;i<2&&n<6;i++,n++){ const a=Math.random()*TAU,e=this.spawnEnemy('fast',a,Math.max(this.W,this.H)/(this.viewZoom||1)*.45,true); if(!e)continue; e._fogShade=true; e.spd=(e.spd||100)*1.3; if(!(this.realTex?.('e96_shade_walk')&&this.artFollow?.(e,'e96_shade_walk',56))){ e.setTint?.(0x3a2a5a); e.tintColor=0x3a2a5a; e.setAlpha?.(.72); } } }   /* v8.3.29 ใบ 96 ภาพมอนเงา */
  /* ===== v8.3.273 เจ้าของ: เตาคุณยายในด่าน → Patchwork Monster (ชิ้นส่วน/ท่า/ภาพ: src/29-game-kitchen-monster.js) ===== */
  g2Inv(){ const d=Save.data; if(!Array.isArray(d.g2parts))d.g2parts=[]; const L=d.g2parts; if(this.kmFix)for(let i=0;i<L.length;i++)if(!L[i]?.s)L[i]=this.kmFix(L[i]); return L; }
  /* แผงอบเปิดเองเมื่อมีชิ้นครบ G2_ASK ช่อง หรือถุงเต็ม */
  g2Ready(){ const L=this.g2Inv?.()||[]; return new Set(L.map(p=>p.s)).size>=G2_ASK||L.length>=G2_MAX_INV; }
  g2OnKill(e){ const G=this._g2; if(!G||G.golem&&e===G.golem.e)return this.g2GolemDown(e); if(!G||e.isDummy)return;
    if(e.isBoss){ for(let i=0;i<3;i++)this.g2Take(this.kmPart(3),e.x,e.y); } else if(e.isMini){ for(let i=0;i<2;i++)this.g2Drop(e.x+(i?28:-28),e.y,this.kmPart(2)); } else if(Math.random()<G2_DROP_MOB)this.g2Drop(e.x,e.y,this.kmPart(1)); }
  g2Drop(x,y,p){ const G=this._g2; if(!G||G.picks.length>=10&&p.t<2)return; const K=this.kmFam(p.f),t=p.t,col=t===3?0xffd166:t===2?0xc9a3ff:0xffffff,q={x,y,p,life:G2_PICK_LIFE},draw=()=>{ if(q.done||this._g2!==G)return; q.tx?.destroy?.(); q.tx=this.camWorld(this.kmIcon(q.x,q.y,p,54,16).setDepth(y+3)); q.g.setFillStyle?.(K.c,this.realTex?.('km_'+p.f)?.14:.35); this.tweens.add({targets:q.tx,y:'-=6',duration:600,yoyo:true,repeat:-1,ease:'Sine.inOut'}); };
    q.g=this.camWorld(this.add.circle(x,y,18,K.c,.14).setStrokeStyle(t>1?3:2,col,t>1?.95:.5).setDepth(y+2)); draw(); if(!this.realTex?.('km_'+p.f))this.kmNeed([p.f],draw); G.picks.push(q); }
  /* v8.3.274 🐞 เจ้าของ: เก็บชิ้นส่วนไม่ได้ตอนจะไปสู้มินิบอส → เดิมเก็บได้เฉพาะช่วงเวฟ · ตอนนี้เก็บได้ทุกช่วง (เดินไปห้องถัดไป มินิบอส บอส) และเวลาหายของชิ้นหยุดเดินนอกเวฟ */
  g2Take(p,x,y){ const P=this.player,inv=this.g2Inv(); if(inv.length<G2_MAX_INV){ inv.push(p); Save.save?.(); const K=this.kmFam(p.f),nm=this.kmName(p); this.floatText?.(P.x,P.y-60,K.em+' '+G2_TIERS[p.t]+' '+nm+'  ('+inv.length+'/'+G2_MAX_INV+')',p.t===3?0xffd166:0xe8dcff); this.pickupLog?.('g2_'+p.s+p.f+'_'+p.t,1,G2_TIERS[p.t]+' '+nm,null,K.em,p.t===3?0xffd166:p.t===2?0xc9a3ff:0xe8dcff); this.vfxCollectSparkle?.(x,y,K.c); Sfx.orderCue?.('lg_golem_part',.35,.15); } else this.floatText?.(P.x,P.y-60,'Monster part bag full ('+G2_MAX_INV+')',0xcfc6dc); }
  partPickTick(dt){ const G=this._g2,P=this.player; if(!P||this.state!=='play')return; const live=this.mode==='wave'&&!this.smapWalking?.();
    if(G?.picks?.length){ for(const q of G.picks){ if(live)q.life-=dt; if(this.dist(P.x,P.y,q.x,q.y)<G2_PICK_R){ q.got=true; this.g2Take(q.p,q.x,q.y); }
      if(q.got||q.life<=0){ q.done=true; this.tweens.killTweensOf([q.g,q.tx]); q.g.destroy(); q.tx.destroy(); } }
    G.picks=G.picks.filter(q=>!q.done);
    }
    if(live)return; const K=this._stack,ok=S=>S&&S.type==='grandmasGolem'&&S.phase==='collect'&&S.drops?.length; if(ok(this._sig))this.ggPick(this._sig); if(ok(K?.S))this.stackRun(()=>this.ggPick(K.S)); }
  g2Tick(dt){ const G=this._g2,P=this.player; if(!G||!P)return; if(!G.art){ G.art=true; this.kmNeed([this.kmStage(),...this.g2Inv().map(p=>p.f)]); }
    const Q=G.golem; if(!Q)return; const e=Q.e; if(!e.active||e._g2Id!==Q.id){ Q.live=false; Q.flavorArt?.destroy(); Q.lab?.destroy?.(); Q.hpG?.destroy?.(); this._kmG?.clear?.(); G.golem=null; return; } const si=this.stageIndex||0,dm=Math.round((8+si*1.6)*(Q.seasonings?.includes('spicy')?1.25:1));
    if(Q.seasonings)this.kitchenEffects(dt,e,Q);
    this.kmTick(dt,e,Q,dm);
    const topY=e.y-(e._kmRig?250*e._kmRig.sc:(e.displayHeight||80)*.7); Q.lab?.setPosition(e.x,topY-10);
    if(Q.hpG&&Q.hpG.scene){ const f=Phaser.Math.Clamp((e.hp||0)/Math.max(1,e.maxhp||1),0,1),w=84; Q.hpG.clear(); Q.hpG.fillStyle(0x180c08,.85).fillRoundedRect(e.x-w/2-2,topY+2,w+4,10,4); Q.hpG.fillStyle(f<.3?0xff5f7a:0xf2b06b,1).fillRoundedRect(e.x-w/2,topY+4,Math.max(2,w*f),6,3); } }
  /* แผงอบ: เครื่องเทศ · ตัวมอนตรงกลางเปลี่ยนตามชิ้นที่ใส่ · ช่อง 6 ช่องสองข้าง · ถุงชิ้นส่วนด้านล่าง (แตะ = ลงช่องของมันเอง) */
  g2OvenOpen(o){ this.sideCLoad?.(['side_c_aura']);const G=this._g2; if(!G||G.golem||G.popup)return; const inv=this.g2Inv(); if(!inv.length){ this.floatText?.(o.x,o.y-80,'Bring monster parts: foes, minibosses and bosses drop them',0xffe08a); return; } if(!this.add?.container||!this.camUI)return;
    G.popup=true; const W=this.W,H=this.H,prev=this.state,F='NunitoUI, sans-serif',L=this.camUI(this.add.container(0,0).setDepth(130)); L.setScrollFactor?.(1); this.physics?.pause?.(); this.state='cinematic';
    L.add(this.add.rectangle(0,0,W,H,0x120a06,.78).setOrigin(0)); const pw=Math.min(W-24,380),ph=Math.min(H-28,592),px=(W-pw)/2,py=(H-ph)/2; const pk=this.potTex?.('g2_panel',pw,ph,c=>this.tableDraw(c,'panel',pw,ph)); if(pk)L.add(this.add.image(px+pw/2,py+ph/2,pk).setDisplaySize(pw,ph)); else { const bg=this.add.graphics(); bg.fillStyle(0x2a1a12,.98).fillRoundedRect(px,py,pw,ph,16).lineStyle(3,0xf2b06b,1).strokeRoundedRect(px,py,pw,ph,16); L.add(bg); }   /* v8.3.267 แผงเตาวาดด้วยโค้ดตามขนาดจริง */
    const T=(x,y,s,sz,col,o2)=>{ const t=this.add.text(x,y,s,{fontFamily:F,fontStyle:'bold',fontSize:sz+'px',color:col,align:'center',wordWrap:{width:pw-24}}).setOrigin(.5,o2??.5); L.add(t); return t; };
    T(W/2,py+18,'Build a Patchwork Monster',16,'#ffe08a');
    const flavors=G.flavors??=Phaser.Utils.Array.Shuffle(KITCHEN_FLAVORS.slice()).slice(0,3);
    const spiceBtns=flavors.map((f,i)=>{
      const w=(pw-20)/3,x=W/2+(i-1)*w,y=py+55,g=this.add.graphics();L.add(g); const R=this.candyBox?.(L,{x:x-w/2+1,y:y-22,w:w-3,h:46,K:this.candyPal(0x7a4a5e),K2:this.candyPal(0x4fa35a),i,lip:5,cols:[0xffffff,0xffe08a,0x9fe08a]});
      const icons=this.realTex?.('side_a_icons');
      if(icons)L.add(this.add.image(x-w/2+14,y,'side_a_icons',28+KITCHEN_FLAVORS.indexOf(f)).setDisplaySize(20,20));
      const label=T(x+(icons?11:0),y,(icons?'':f.em+' ')+f.label+'\n+'+f.bonus+'% Sugar',10,'#fff1c8');
      const room=w-(icons?30:6);if(label.width>room)label.setScale(room/label.width);
      if(R){ for(const q of [L.list?.[L.list.length-1]===label&&icons?L.list[L.list.length-2]:null,label])if(q){ R.put(q); q.setPosition(q.x-R.A.x,-1); } R.top(); }
      return {x,y,w:w-3,h:42,g,f,R,on:false};
    });
    const bonus=()=>spiceBtns.reduce((n,b)=>n+(b.on?b.f.bonus:0),0),sel=[],key=p=>p.s+'|'+p.f+'|'+p.t,counts=()=>{ const m=new Map(); for(const p of inv)m.set(key(p),(m.get(key(p))||0)+1); for(const p of sel)m.set(key(p),m.get(key(p))-1); return m; };
    const colT=t=>t===3?0xffd166:t===2?0xc9a3ff:0xf2e2c8,cT=t=>t===3?'#ffd166':t===2?'#e0c8ff':'#ffffff';
    /* จอเตี้ย: ย่อช่วงตัวมอนก่อน แล้วค่อยย่อแถวถุง */
    const midH=Math.max(150,Math.min(210,ph-382)),my=py+84,sh=midH/3,sw=Math.min(72,sh+4),stage=this.add.graphics(); L.add(stage); const mx0=px+sw+18,mw=pw-(sw+18)*2; stage.fillStyle(0x140c08,.75).fillRoundedRect(mx0,my,mw,midH-4,14).lineStyle(2,0xf2b06b,.7).strokeRoundedRect(mx0,my,mw,midH-4,14).fillStyle(0xffa040,.22).fillEllipse(W/2,my+midH-24,mw*.8,26);
    const slots=GOLEM_PARTS.map((S,i)=>{ const x=i<3?px+12+sw/2:px+pw-12-sw/2,y=my+sh*(i%3)+sh/2-2,g=this.add.graphics(),t=T(x,y+sh/2-10,'',9.5,'#c9a98a'); L.addAt?.(g,L.list.indexOf(t)); return {S,x,y,w:sw,h:sh-6,g,t,im:null}; });
    const body=this.add.container(W/2,my+midH/2-4); L.add(body); let fig=null;
    const info=T(W/2,my+midH+2,'',11,'#ffd9a8',0),chips=[]; let chipObjs=[]; const cy0=my+midH+84,rows=3,rowH=Math.min(54,(py+ph-60-cy0+24)/rows),cols=6,cw=(pw-20)/cols;
    const redraw=()=>{
      for(const b of spiceBtns)if(b.R)b.R.set(b.on); else b.g.clear().fillStyle(b.on?0x42744f:0x473042,1).fillRoundedRect(b.x-b.w/2,b.y-21,b.w,42,7).lineStyle(2,b.on?0x99ffc3:0x906881,1).strokeRoundedRect(b.x-b.w/2,b.y-21,b.w,42,7);
      for(const s of slots){ const p=sel.find(q=>q.s===s.S.k); s.im?.destroy?.(); s.im=null; s.g.clear().fillStyle(p?0x4a2f1c:0x1c110a,1).fillRoundedRect(s.x-s.w/2,s.y-s.h/2,s.w,s.h,11).lineStyle(p?3:2,p?colT(p.t):0x8a6a50,1).strokeRoundedRect(s.x-s.w/2,s.y-s.h/2,s.w,s.h,11); if(p){ s.im=this.kmIcon(s.x,s.y-6,p,s.h-10,15); L.add(s.im); } s.t.setText(p?this.kmName(p):s.S.name).setColor(p?cT(p.t):'#c9a98a').setScale(1); if(s.t.width>s.w-6)s.t.setScale((s.w-6)/s.t.width); L.bringToTop?.(s.t); }
      fig?.C.destroy(); const parts=this.kmFill(sel); for(const k in parts)if(parts[k].fill)parts[k].miss=true; fig=this.kmFigure(parts); fig.C.setScale((midH-22)/510).setPosition(0,-6*(midH/200)); body.add(fig.C); G.fig=fig;
      const pts=this.kmPts(sel),kinds=[...new Set(sel.map(p=>p.f))],win='Win: 🍬 '+Math.round((10+(this.stageIndex||0)*3)*pts*(1+bonus()/100))+(pts>=6?' · Rare+ Gear':'')+(kinds.length>=3?' · extra Rare+ + Ink':'');
      info.setText(sel.length?win+'\n'+sel.map(p=>GOLEM_PARTS.find(q=>q.k===p.s).skill+(p.s==='body'||p.s==='heart'?'':' + '+this.kmFam(p.f).fx)).join(' · '):'Tap parts below. Grandma fills empty spots with plain parts (no extra reward).').setScale(1);
      info.setScale(Math.min(1,52/Math.max(1,info.height)));
      for(const q of chipObjs)q.destroy(); chipObjs=[]; chips.length=0; const m=counts(),ids=[...m.keys()].filter(id=>m.get(id)>0),ord=GOLEM_PARTS.map(q=>q.k); ids.sort((a,b)=>{ const [s1,,t1]=a.split('|'),[s2,,t2]=b.split('|'); return ord.indexOf(s1)-ord.indexOf(s2)||t2-t1; }).slice(0,cols*rows).forEach((id,j)=>{ const [s,f,t0]=id.split('|'),p={s,f,t:+t0},x=px+10+cw*(j%cols)+cw/2,y=cy0+Math.floor(j/cols)*rowH,h=rowH-5,g=this.add.graphics(),n=m.get(id);
        g.fillStyle(0x3a2618,1).fillRoundedRect(x-cw/2+2,y-h/2,cw-4,h,9).lineStyle(2,colT(p.t),p.t>1?1:.45).strokeRoundedRect(x-cw/2+2,y-h/2,cw-4,h,9); const ic=this.kmIcon(x,y,p,Math.min(cw-8,h-4),14); L.add([g,ic]); chipObjs.push(g,ic); if(n>1){ const c=this.add.text(x+cw/2-6,y+h/2-3,'×'+n,{fontFamily:F,fontStyle:'bold',fontSize:'11px',color:'#fff6e0',stroke:'#1a0f08',strokeThickness:3}).setOrigin(1,1); L.add(c); chipObjs.push(c); } chips.push({x,y,w:cw-4,h,p}); }); };
    const btn=(x,y,w,label,col)=>{ const R=this.candyBtn?.(L,{name:label,col,sz:14},x-w/2,y-20,w,42,4); if(R)return {x,y,w,h:42,R}; const g=this.add.graphics(); g.fillStyle(col,1).fillRoundedRect(x-w/2,y-20,w,40,12); L.add(g); T(x,y,label,14,'#ffffff'); return {x,y,w,h:40}; };
    const by=py+ph-32,bw=(pw-40)/3,later=btn(px+14+bw/2,by,bw,'Later',0x5a4b75),auto=btn(W/2,by,bw,'⚡ Auto-Fill',BTN.alt),bake=btn(px+pw-14-bw/2,by,bw,'🔥 Bake',BTN.pay); redraw();
    this.kmNeed([this.kmStage(),...inv.map(p=>p.f)],()=>{ if(G.popup&&this._g2===G&&L.active!==false)redraw(); });
    const mv=this.hubMotionAllowed?.()!==false,t1=this.time?.now||0,idle=()=>{ if(fig?.C.active!==false&&fig?.Q)this.kmPose(fig,((this.time?.now||0)-t1)/1000,false,null); }; if(mv)this.events?.on?.('update',idle);
    const close=()=>{ this._ovenLater=null; this.events?.off?.('update',idle); this.input?.off?.('pointerdown',onTap); L.destroy(); if(this.state==='cinematic')this.state=prev==='cinematic'?'play':prev; this.physics?.resume?.(); G.popup=false; this.candyFree?.(); }; this._ovenLater=close;   /* บอท QA กด Later ได้ */
    const inside=(b,x,y)=>Math.abs(x-b.x)<=b.w/2&&Math.abs(y-b.y)<=(b.h||40)/2; const t0=this.time?.now||0; let busy=false; const after=(b,x,y,fn)=>{ if(b.R&&this.time?.delayedCall){ busy=true; this.time.delayedCall(b.R.press(x,y)*(this.gameSpeed||1),()=>{ busy=false; if(G.popup&&this._g2===G)fn(); }); } else fn(); };
    const onTap=p0=>{ if(!p0||busy||(this.time?.now||0)-t0<300)return; const k=(typeof RENDER_DPR!=='undefined'&&RENDER_DPR)||1,x=p0.x/k,y=p0.y/k;
      if(!G.popup||this._g2!==G||this.state!=='cinematic')return;
      const spice=spiceBtns.find(b=>inside(b,x,y));
      if(spice){spice.on=!spice.on;Sfx.select?.();redraw();spice.R?.press(x,y);return;}
      if(inside(later,x,y)){ Sfx.select?.(); after(later,x,y,()=>{ close(); this.floatText?.(this.player.x,this.player.y-70,'Parts saved for the next stage',0xffe08a); }); return; }
      if(inside(auto,x,y)){ sel.length=0; for(const p of this.kmBest(inv))sel.push({s:p.s,f:p.f,t:p.t}); Sfx.select?.(); auto.R?.press(x,y); redraw(); return; }
      if(inside(bake,x,y)){ if(!sel.length)return; Sfx.select?.(); after(bake,x,y,()=>{ for(const p of sel){ const i=inv.findIndex(q=>key(q)===key(p)); if(i>=0)inv.splice(i,1); } G.recipe=spiceBtns.filter(b=>b.on).map(b=>b.f); close(); this.g2SpawnGolem(o,sel.slice()); Save.save?.(); }); return; }
      const s=slots.find(q=>inside(q,x,y)); if(s){ const i=sel.findIndex(q=>q.s===s.S.k); if(i>=0){ sel.splice(i,1); Sfx.select?.(); redraw(); } return; }
      const c=chips.find(q=>inside(q,x,y)); if(c){ const i=sel.findIndex(q=>q.s===c.p.s); if(i>=0)sel.splice(i,1); sel.push({...c.p}); Sfx.select?.(); redraw(); } };
    this.input?.on?.('pointerdown',onTap); }
  g2SpawnGolem(o,sel){ const G=this._g2,P=this.player; if(!G||!P)return; const ang=Math.atan2(o.y-P.y,o.x-P.x),dist=Math.max(90,Math.hypot(o.x-P.x,o.y-P.y)),e=this.spawnEnemy('tank',ang,dist,true); if(!e){ this.floatText?.(o.x,o.y-80,'The oven is busy — try again',0xffe08a); for(const p of sel)this.g2Inv().push(p); o._askAt=(this.elapsed||0)+5; return; }
    const pts=this.kmPts(sel),kinds=[...new Set(sel.map(p=>p.f))],parts=this.kmFill(sel),K=this.kmFam(parts.body.f);
    e.maxhp=Math.round((e.maxhp||100)*(4+pts*1.2)*(parts.body.fill?1:KM.body)); e.hp=e.maxhp; this.foeTough?.(e); e.setScale?.((e.scaleX||1)*1.8); e.setTint?.(K.c); e.tintColor=K.c; e._g2Id=(this._g2Seq=(this._g2Seq||0)+1); this.kmAttach(e,parts,170+Math.round(pts*6));
    const lab=this.camWorld(this.add.text(e.x,e.y-80,'🧟 Patchwork · '+kinds.map(k=>this.kmFam(k).em).join(''),{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'12px',color:'#ffe08a',stroke:'#1a0f08',strokeThickness:3}).setOrigin(.5).setDepth(90020));
    const hpG=this.add?.graphics&&this.camWorld?this.camWorld(this.add.graphics().setDepth(90019)):null;
    G.golem={e,id:e._g2Id,parts,kinds,pts,lab,hpG,obj:o,mission:{type:'grandmasGolem',_teleT:this.elapsed||0,_teleW:this.waveIndex||0,_teleStage:this.stageIndex,_teleSrc:'side',_telePath:'golem'}};
    const recipe=G.recipe||[];G.recipe=null;
    G.golem.seasonings=recipe.map(f=>f.k);G.golem.bonus=recipe.reduce((v,f)=>v+f.bonus,0);
    this.kitchenApply(e,G.golem);
    o.done=true; for(const v of o.visuals)v.destroy(); o.visuals=[];
    this.vfxHitRing?.(o.x,o.y,0xf2b06b,true); this.screenShake?.(160,.008); Sfx.bossWarn?.(); this.showBanner?.('🧟 Patchwork Monster','Baked with '+sel.length+' part'+(sel.length>1?'s':'')+' · '+kinds.map(k=>this.kmFam(k).em+' '+this.kmFam(k).fx).join(' · '),2200); }
  g2GolemDown(e){ const G=this._g2,Q=G&&G.golem; if(!Q||e!==Q.e||e._g2Id!==Q.id)return; G.golem=null; Q.live=false; this.kmDie?.(e); Q.flavorArt?.destroy();Q.lab?.destroy?.(); Q.hpG?.destroy?.(); const si=this.stageIndex||0,su=Math.round((10+si*3)*Q.pts*(1+(Q.bonus||0)/100)); this.spawnSugarCoins?.(su,e); this.floatText?.(e.x,e.y-70,'🧟 Sugar +'+su+(Q.bonus?' · '+Q.seasonings.join(' + '):''),0xffd166); this.screenFlash?.(0xffe08a,.22,240);
    if(Q.pts>=6&&this.spawnLoot){ this._lootMinRare=true; try{ const g=this.spawnLoot(e.x,e.y,Q.pts>=8?3:2); if(g)this.lootHold?.(g,1600); }finally{ this._lootMinRare=false; } }
    if(Q.kinds.length>=3){ if(this.spawnLoot){ this._lootMinRare=true; try{ const g=this.spawnLoot(e.x+36,e.y,2); if(g)this.lootHold?.(g,1800); }finally{ this._lootMinRare=false; } } if(typeof Save!=='undefined')Save.addCurrency?.('recipeink',1); const rc=this._runCurrency||(this._runCurrency={}); rc.recipeink=(rc.recipeink||0)+1; this.floatText?.(e.x,e.y-104,'🔥 Master Roast! Rare+ Gear & Ink',0xffd166); }
    if(Q.mission){ Q.mission._teleSugar=su; Q.mission._rw=Q.pts>=6||Q.kinds.length>=3?{k:'gear'}:null; this.missionTele?.(Q.mission,'done'); }
    this.charmGain?.('grandmasGolem'); if(typeof DailyQ!=='undefined')DailyQ.tick?.('objective',1); this.doubleClearMark?.('side'); if(typeof maEarn==='function')maEarn(1); }
  /* ===== v8.3.213 เจ้าของ 24 ธ.ค.: เศษ + เครื่องรางประจำภารกิจรอง ===== */
  charmGain(type){ if(this._inTutorial||typeof CHARMS==='undefined'||!Save?.data)return 0; const C=CHARMS.find(q=>q.m===type); if(!C)return 0; const c=charmData(),n=charmGainN(this.stageDiff),had=c.n[C.k]; c.frag[C.k]+=n; charmData(); Save.save?.();
    if(!charmOpen())return n; this.pickupLog?.('charm_'+C.k,n,C.frag,'ch124_frag_'+C.k,C.fem,0xffd9a0); const P=this.player; if(c.n[C.k]>had&&P)this.time?.delayedCall?.(1700,()=>this.showBanner?.(C.em+' '+C.name+' ready!',C.desc+' · pick it on the stage page',1800)); return n; }
  /* ใช้เครื่องรางที่เลือกไว้ตอนเริ่มด่าน Story */
  charmApply(){ this._charm=null; this._charmHealed=false; if(typeof CHARMS==='undefined'||!(this.stageIndex>=0&&this.stageIndex<15)||this._inTutorial||this.recipeMode||this.riftMode||this.bossRush||!charmOpen())return null;
    const c=charmData(),C=CHARMS.find(q=>q.k===c.pick); if(!C)return null; let sub=C.desc;
    if(C.k==='golem'){ const inv=this.g2Inv(); if(inv.length+CHARM_FX.golem>G2_MAX_INV){ this.time?.delayedCall?.(1600,()=>this.showBanner?.('🧟 Part bag is full','Your '+C.name+' was not used',1800)); return null; }
      const sl=GOLEM_PARTS.slice(); for(let i=0;i<CHARM_FX.golem;i++)inv.push(this.kmPart(2,null,sl.splice(Math.floor(Math.random()*sl.length),1)[0].k)); }
    c.n[C.k]--; if(!c.n[C.k])c.pick=null; Save.save?.(); this._charm=C.k;
    if(C.k==='pot'){ const D=[['tea','🍵 Grandma’s Tea','Speed +20% for 20s'],['loot','🍙 Lucky Onigiri','Gear boxes drop 50% more often'],['stew','🍜 Hearty Stew','+15% max HP']],q=D[Math.floor(Math.random()*D.length)]; this.gpDishFx(q[0]); sub=q[1]+' · '+q[2]; }
    this.time?.delayedCall?.(1600,()=>this.showBanner?.(C.em+' '+C.name,sub,1800)); return C.k; }
  /* จบด่าน: Sugar/กล่องโบนัส · คืนจำนวน Sugar ที่เพิ่ม (ไม่นับในค่าอ้างอิง Sweep) */
  charmClear(){ const k=this._charm; if(!k)return 0; if(k==='fog'){ const s=Math.round((this.sugarStage||0)*CHARM_FX.sugar); this.sugarStage+=s; this.sugarRun=(this.sugarRun||0)+s; return s; }
    if(k==='mirror'||k==='vault'){ let t=rollFieldGearTier(this.stageIndex,1,0,this.storyHard?.()?STORY_HARD_LEGEND:0); if(t==='legend'&&!this.storyLegendTake?.())t='epic'; if(k==='vault'&&t!=='legend')t='epic'; (this._runBoxes||(this._runBoxes=[])).push(t); } return 0; }
  charmTick(){ const P=this.player; if(this._charm!=='nectar'||this._charmHealed||!P||!(P.hp>0)||P.hp/P.maxhp>=CHARM_FX.healAt)return; this._charmHealed=true; const h=Math.round(P.maxhp*CHARM_FX.heal); P.hp=Math.min(P.maxhp,P.hp+h); this.popHeal?.(P.x,P.y,h); this.floatText?.(P.x,P.y-80,'🍯 Nectar Vial!',0xffd9a0); }
  g2Clear(){ const G=this._g2; if(!G)return; this.missionTele?.(G.golem?.mission,'end'); for(const q of G.picks||[]){ this.tweens?.killTweensOf?.([q.g,q.tx]); q.g?.destroy?.(); q.tx?.destroy?.(); } G.golem?.flavorArt?.destroy(); G.golem?.lab?.destroy?.(); G.golem?.hpG?.destroy?.(); this._g2=null; }
  /* ===== v8.3.23 เจ้าของ: Combat Situation แบบใหม่สำหรับ C2–C3 ===== */
  chapterNewPatternKill(d,e){ if(!e)return; const P=this.player; if(!P)return; this.g2OnKill(e);
    if(e._c1Split&&e._c1Split===e._c1SpawnId){ e._c1Split=0; const S=d.sit&&d.sit.state==='active'&&d.sit.def.pattern==='Splitters'?d.sit:null;
      for(const k of [-1,1]){ const x=e.x+k*26,y=e.y,ang=Math.atan2(y-P.y,x-P.x),dist=Math.max(70,Math.hypot(x-P.x,y-P.y)),c=this.spawnEnemy('fast',ang,dist,true); if(!c)continue; c.hp*=.55;c.maxhp=c.hp;c.setScale?.((c.scaleX||1)*.8); if(S)S.marks.set(c,c._c1SpawnId); const cid=c._c1SpawnId; this.specialFoeArt?.(c,'fo116_splitter_mini',55,()=>c._c1SpawnId===cid); }
      this.vfxHitRing?.(e.x,e.y,0xc9a3ff,false); }
    if(e._c1Spore&&e._c1Spore===e._c1SpawnId){ e._c1Spore=0; const L=d.spores||(d.spores=[]); if(L.length>=8)return; const g=this.camWorld(this.add.circle(e.x,e.y,16,0xb48cff,.55).setStrokeStyle(3,0xe0c8ff,.9).setDepth(-980)); L.push({x:e.x,y:e.y,t:2,g}); this.tweens?.add({targets:g,scale:{from:.6,to:1.6},duration:2000,ease:'Sine.in'}); } }
  tickChapterNewPatterns(d,dt){ const P=this.player; if(!P)return; this.g2Tick(dt); this.tickV83Mission();
    if(d.spores){ for(const s of d.spores){ s.t-=dt; if(s.t>0)continue; s.done=true; s.g?.destroy?.(); this.vfxHitRing?.(s.x,s.y,0xb48cff,true); const pw=(10+this.stageIndex*2)*(P.dmgMul||1);
        this.enemies.children.iterate(e=>{ if(e&&e.active&&!e.isBoss&&this.dist(e.x,e.y,s.x,s.y)<80)this.damage(e,pw*3,e.x,e.y); });
        if(this.dist(P.x,P.y,s.x,s.y)<62)this.hurtPlayer?.(3+this.stageIndex,.5); }
      d.spores=d.spores.filter(s=>!s.done); if(!d.spores.length)d.spores=null; }
    if(d.duo){ const [a,b]=d.duo; const live=q=>q.enemy.active&&q.enemy._c1SpawnId===q.id; if(!live(a)||!live(b)){ for(const q of d.duo)if(live(q)){ q.enemy._c1Dr=0; q.enemy.clearTint?.(); } d.duo=null; }
      else { const near=this.dist(a.enemy.x,a.enemy.y,b.enemy.x,b.enemy.y)<260; for(const q of d.duo){ q.enemy._c1Dr=near?.5:0; if(near)q.enemy.setTint?.(0xffd166); else q.enemy.clearTint?.(); } } }
    if(d.wall){ const W=d.wall; W.left-=dt; W.cd-=dt; if(W.left<=0){ this.clearChapterThornWall(d); }
      else if(W.cd<=0){ const t=Math.max(0,Math.min(1,((P.x-W.x1)*(W.x2-W.x1)+(P.y-W.y1)*(W.y2-W.y1))/W.len2)),qx=W.x1+(W.x2-W.x1)*t,qy=W.y1+(W.y2-W.y1)*t; if(Math.hypot(P.x-qx,P.y-qy)<22){ W.cd=.8; this.hurtPlayer?.(3+this.stageIndex,.5); } } }
    if(d.arena){ const A=d.arena; A.left-=dt; A.r=Math.max(A.rMin,A.r-(A.r0-A.rMin)/14*dt); A.g?.clear?.(); A.g?.lineStyle?.(6,0x9b5cff,.75)?.strokeCircle?.(A.x,A.y,A.r); A.g?.lineStyle?.(18,0x9b5cff,.14)?.strokeCircle?.(A.x,A.y,A.r+12);
      this.arenaDark(A,dt,this.dist(P.x,P.y,A.x,A.y)>A.r);
      A.cd-=dt; if(this.dist(P.x,P.y,A.x,A.y)>A.r&&A.cd<=0){ A.cd=1; this.hurtPlayer?.(4+this.stageIndex,.5); this.floatText?.(P.x,P.y-50,'Back inside!',0xc9a3ff); }
      const S=d.sit; if(A.left<=0||(S&&S.def.pattern==='Shrinking Arena'&&S.state!=='active'&&S.state!=='pending'))this.clearChapterArena(d); } }
  startChapterThornWall(d,angle,r){ if(d.wall)return; const P=this.player,c=Math.cos(angle),s=Math.sin(angle),cx=P.x+c*(r+30),cy=P.y+s*(r+30),half=150,[x1,y1]=inMapPt(cx-s*half,cy+c*half),[x2,y2]=inMapPt(cx+s*half,cy-c*half);
    const wl=Math.hypot(x2-x1,y2-y1),wn=Math.max(2,Math.round(wl/54)),im=[]; if(this.realTex?.('cs_thorn_piece'))for(let k=0;k<wn;k++){ const t=(k+.5)/wn,o=this.artSpr('cs_thorn_piece',x1+(x2-x1)*t,y1+(y2-y1)*t-8,96,0,{sig:false,depth:-984+t*.5*(y2>y1?1:-1)}); if(o){ if(k%2)o.setFlipX(true); im.push(o); } }   /* v8.3.297 ใบ 149 */
    if(im.length){ d.wall={x1,y1,x2,y2,len2:Math.max(1,(x2-x1)**2+(y2-y1)**2),left:20,cd:0,im}; return; }
    const g=this.camWorld(this.add.graphics().setDepth(-985)); g.lineStyle(10,0x5b3a2a,.9).lineBetween(x1,y1,x2,y2); g.lineStyle(3,0x9fdc6a,.9).lineBetween(x1,y1,x2,y2);
    for(let k=0;k<=12;k++){ const x=x1+(x2-x1)*k/12,y=y1+(y2-y1)*k/12; g.fillStyle(0x7a4a30,1).fillTriangle(x-6,y+4,x+6,y+4,x,y-12); }
    d.wall={x1,y1,x2,y2,len2:Math.max(1,(x2-x1)**2+(y2-y1)**2),left:20,cd:0,g}; }
  clearChapterThornWall(d){ d.wall?.g?.destroy?.(); d.wall?.im?.forEach(o=>o.destroy?.()); d.wall=null; }
  startChapterArena(d){ if(d.arena)return; const P=this.player,r0=Math.max(380,Math.min(460,this.W/(this.viewZoom||1)*.6)); d.arena={x:P.x,y:P.y,r0,r:r0,rMin:190,left:22,cd:1,g:this.camWorld(this.add.graphics().setDepth(-984))}; }
  clearChapterArena(d){ d.arena?.g?.destroy?.(); d.arena?.dk?.destroy?.(); d.arena=null; }
  /* v8.3.217 เจ้าของ: ออกนอกวงม่วง → รอบนอกค่อย ๆ มืด (เต็มที่ใน ARENA_DARK.inS วิ) ในวงยังสว่างให้เห็นทางกลับ · กลับเข้าวง = สว่างคืนเร็ว */
  arenaDark(A,dt,out){ A.dark=Math.max(0,Math.min(1,(A.dark||0)+(out?dt/ARENA_DARK.inS:-dt/ARENA_DARK.outS))); if(!(A.dark>0)){ A.dk?.setVisible?.(false); return; }
    if(!A.dk){ const g=this.add?.graphics?.(); if(!g)return; A.dk=this.camWorld(g.setDepth(ARENA_DARK.depth)); } const g=A.dk,N=48,R=A.r+ARENA_DARK.reach; g.setVisible?.(true); g.clear?.(); g.fillStyle?.(0x0a0414,ARENA_DARK.alpha*A.dark);
    for(let i=0;i<N;i++){ const a=i/N*Math.PI*2,b=(i+1)/N*Math.PI*2,x1=A.x+Math.cos(a)*A.r,y1=A.y+Math.sin(a)*A.r,x2=A.x+Math.cos(b)*A.r,y2=A.y+Math.sin(b)*A.r,X1=A.x+Math.cos(a)*R,Y1=A.y+Math.sin(a)*R,X2=A.x+Math.cos(b)*R,Y2=A.y+Math.sin(b)*R; g.fillTriangle?.(x1,y1,X1,Y1,X2,Y2); g.fillTriangle?.(x1,y1,X2,Y2,x2,y2); } }
  clearChapterNewPatterns(d){ if(this._g2&&d===this._c1Combat&&!d.objects)this.g2Clear(); for(const s of d.spores||[])s.g?.destroy?.(); d.spores=null; if(d.duo){ for(const q of d.duo)if(q.enemy.active){ q.enemy._c1Dr=0; q.enemy.clearTint?.(); } d.duo=null; } this.clearChapterThornWall(d); this.clearChapterArena(d); }
  clearChapterCombatHazard(d){
    for(const q of d.hazard?.circles||[])q.ring.destroy();
    d.hazard=null;
  }
  /* v8.3.12 เจ้าของ: ภารกิจรอง = วัตถุอยู่ในแมพตั้งแต่ต้นจนจบด่าน · เดินไปแตะ = เริ่ม · ไม่แตะ = ไม่มีโทษ · ทำได้ทีละอัน */
  placeChapterSideObjects(d){
    d.objects=[];const list=d.deck||[]; this.popArtNeed?.(list.map(q=>q.mission).filter(Boolean));
    list.forEach((def,k)=>{const {x,y}=this.objectivePosition(k,list.length,300,520),visuals=[];
      if(typeof SIDE_AUTO!=='undefined'&&SIDE_AUTO){ const ob={def,x,y,visuals,done:false}; d.objects.push(ob); if(def.g2)this._g2={x,y,obj:ob,picks:[],golem:null}; return; }   /* v8.3.106 เริ่มเอง: ไม่วางวัตถุ/เสาแสงไกล ๆ */
      const art=this.artSpr?.(def.key,x,y+22,72,0,{sig:false,depth:y+3});   /* v8.3.19 เจ้าของ: เอาวงกลมสีออก · ไม่ต้องแตะ เดินไปเหยียบวัตถุ = เริ่ม */
      visuals.push(art||this.camWorld(this.add.text(x,y-12,def.icon,{fontSize:'27px',stroke:'#171321',strokeThickness:3}).setOrigin(.5).setDepth(y+4)));
      if(this.realTex?.('so100_beacon')&&this.bpAnim?.('so100_beacon')){ const bc=this.camWorld(this.add.sprite(x,y+40,'so100_beacon',0).setOrigin(.5,.92).setDisplaySize(90,180).setTint(0x7fd8ff).setAlpha(.85).setDepth(y+2)); bc.play('so100_beacon'); visuals.push(bc); }   /* v8.3.57 ใบ 100 เสาแสงให้เห็นจากไกล */
      d.objects.push({def,x,y,visuals,done:false}); if(def.g2){ this._g2={x,y,obj:d.objects[d.objects.length-1],picks:[],golem:null}; } });
  }
  /* ===== v8.3.187 เจ้าของ 23 ธ.ค.: ภารกิจไม่เริ่มเอง → popup Start / Skip (เกมหยุด) · Skip = ไม่มีโทษ ภารกิจนั้นหายไปจากรอบนี้ ===== */
  sideAsk(d,o){ const df=o.def,T=df.mission||df.key,start=()=>{ if(o.done||this._c1Combat!==d||this._stack||this._v83Mission)return; if(this.player){ o.x=this.player.x; o.y=this.player.y; } this.chapterSideObjectStart(d,o); },
      skip=()=>{ o.done=true; for(const v of o.visuals)v.destroy?.(); o.visuals=[]; },half=!!df.half&&!this._storyReplay;
    if(!df.mission||!this.missionAsk(T,{kind:'Side mission',half,sec:Math.round((MISSION_WAVE_DUR[T]||MISSION_WAVE_DUR._)*(half?C1_SIDE_HALF:1)),src:'side',stack:SIG_MISSIONS.includes(T)},start,skip))start(); }
  missionAsk(type,c,start,skip){ const def=WAVE_OBJECTIVES[type]; if(!def)return false; const tmp={type,_stack:!!c.stack},tip=RUBY_TIPS[type]?.say||def.desc||'',pot=type==='grandmasPot';
    this.popArtNeed?.([type]); return this.msnChoice({title:def.emoji+' '+def.name,titleArt:def.name,banner:typeof popKey==='function'?popKey(type):null,kind:c.kind,lines:[{t:tip.replace(/[\[\]]/g,''),c:'#ffffff',sz:14},{t:pot?'⏱ '+GP_SEC[0]+'s · cook on '+GP_SEC[1]+'s up to '+(GP_ROUNDS[c.half||!this.fpFull()?'c1':'full']-1)+'×':'⏱ '+c.sec+'s',c:'#b8f0ff',sz:13},{t:this.missionRewardLine?.(tmp)||'',c:'#ffe08a',sz:13}],
      buttons:[{name:'▶ Start',col:0x4b8e3c},{name:'Skip',col:0x5a4a60}],onPick:i=>{ if(i===0){ start(); return; } this.missionTele?.({type,_teleSrc:c.src,_teleW:this.waveIndex||0,_teleStage:this.stageIndex},'skip'); this.floatText?.(this.player?.x||0,(this.player?.y||0)-80,'Mission skipped',0xe8d8c8); skip?.(); }}); }
  /* กล่องเลือกกลาง: หยุดเกม · การ์ดเรียงลง (cards) หรือปุ่มคู่ (buttons) · มีทั้งสอง = การ์ดเป็นสวิตช์เปิด/ปิด (c.q.on) · this._msnChoice.pick(i) ให้บอท QA */
  /* v8.3.220 ใบ 126: ภาพ popup ภารกิจ · ไม่มีภาพ = กล่องกับอีโมจิเดิม */
  popArtNeed(types){ try{ const ks=new Set(); for(const k of this.missionTexKeys(types))if(/^(?:pop126|ic_gp|ch124)_/.test(k)){ this._stagePinned?.add?.(k); if(!this.realTex(k))ks.add(k); } if(ks.size)this.ensureGroup(k=>ks.has(k),()=>{},{all:true,quiet:true}); }catch(e){} }
  popHeadH(key,w,room){ if(!key||!this.realTex?.(key))return 0; const full=Math.round(w*315/720); return room>=full?full:room>=90?Math.floor(room):0; }
  popHead(L,key,x,y,w,h){ const s=w/720,vis=Math.min(315,h/s),cy=(315-vis)*.45,im=this.add.image(x,y-cy*s,key).setOrigin(0).setDisplaySize(w,315*s).setCrop(0,cy,720,vis); L.add(im); return im; }
  popFrame(L,x,y,w,h,cell=0){ const p=typeof TEMPLE_UI!=='undefined'&&TEMPLE_UI.pop126_frame&&this.realTex?.('pop126_frame')?this.tuPanel?.('pop126_frame',cell,x,y,w,h,.75):null; if(p)L.add(p); return p; }
  popPlate(L,cell,x,y,w,h){ const p=typeof TEMPLE_UI!=='undefined'&&TEMPLE_UI.pop126_card&&this.realTex?.('pop126_card')?this.tuPanel?.('pop126_card',cell,x,y,w,h,0,1.55):null; if(p)L.add(p); return p; }
  msnChoice(P){ if(this.state!=='play'||this._msnChoice||!this.add?.container||!this.camUI||!this.input?.on)return false; const W=this.W,H=this.H,F='NunitoUI, sans-serif',L=this.camUI(this.add.container(0,0).setDepth(131)); L.setScrollFactor?.(1); this.physics?.pause?.(); this.state='cinematic';
    const pw=Math.min(W-28,360),fig=P.fig&&this.textures?.createCanvas&&this.golemFigure?P.fig:null,ban=fig?null:P.banner,items=[],T=(s,sz,col)=>this.add.text(W/2,0,s,{fontFamily:F,fontStyle:'bold',fontSize:sz+'px',color:col,align:'center',wordWrap:{width:pw-36}}).setOrigin(.5,0); let h=16;
    const put=(t,gap)=>{ items.push([t,h]); h+=(t.height||18)+gap; }; if(P.kind)put(T(P.kind,12,'#d8c4b0'),2); put(T(P.titleArt&&(fig||this.realTex?.(P.banner))?P.titleArt:P.title,20,'#ffe08a'),8); let figY=0,FG=null; if(fig){ figY=h; h+=8; } if(!fig&&P.strip&&this.realTex?.(P.strip.key)){ const c=this.add.container(0,0),n=P.strip.f.length; P.strip.f.forEach(([f,on],i)=>c.add(this.add.image(W/2+(i-(n-1)/2)*42,18,P.strip.key,f).setDisplaySize(36,36).setAlpha(on?1:.25))); items.push([c,h]); h+=44; } for(const l of P.lines||[])if(l.t)put(T(l.t,l.sz||13,l.c||'#ffffff'),8);
    const zones=[],toggles=[],CH=P.ch||66,cards=P.cards||[],btn=P.buttons||[],CY=[0]; cards.forEach((c,i)=>{ CY[i+1]=CY[i]+(c.ch||CH)+8; }); h+=4; const y0=h; h+=CY[cards.length]+(btn.length?52:0); h+=10; const fh=fig?Math.round(Math.max(110,Math.min(fig.h,H-28-h))):0; if(fig){ for(const q of items)if(q[1]>=figY)q[1]+=fh; h+=fh; } const yc=y0+fh,bh=this.popHeadH?.(ban,pw-20,H-28-h)||0,fr=bh?bh+4:0; h+=fr; const top=Math.round((H-h)/2),px=(W-pw)/2;
    L.add(this.add.rectangle(0,0,W,H,0x120a06,.72).setOrigin(0)); const bg=this.add.graphics(),fp=this.popFrame?.(L,px-6,top-6,pw+12,h+12); if(!fp)bg.fillStyle(0x2a1a12,.98).fillRoundedRect(px,top,pw,h,16).lineStyle(3,0xffd166,1).strokeRoundedRect(px,top,pw,h,16); if(bh){ this.popHead(L,ban,px+10,top+10,pw-20,bh); if(fp)this.popFrame(L,px-6,top-6,pw+12,h+12,1); } L.add(bg); for(const [t,y] of items){ t.y=top+fr+y; L.add(t); } if(fig)FG=fig.draw(L,W/2,top+figY,pw-28,fh);
    cards.forEach((c,i)=>{ const y=top+fr+yc+CY[i],x=px+14,w=pw-28; if(c.pot){ const b=this.potBtn?.(L,c,x,y,w,c.ch,i); if(b){ zones.push({x,y,w,h:c.ch,btn:b}); return; } } if(c.door){ this.delveDoorDraw(L,c,x,y,w,CH); zones.push({x,y,w,h:CH}); return; } if(!c.thumbs?.length){ const b=this.candyCard?.(L,c,x,y,w,c.ch||CH,i); if(b){ (btn.length?toggles:zones).push({x,y,w,h:c.ch||CH,btn:b,flip:()=>{ c.q.on=!c.q.on; b.sync?.(); }}); return; } } const pl=[0,1].map(n=>this.popPlate?.(L,n,x,y,w,CH)),ix=x+(pl[0]?58:30),tx=x+(pl[0]?87:58),tr=pl[0]?36:10,ty=pl[0]?5:0; const cg=this.add.graphics(),draw=()=>{ const on=c.q?.on; if(pl[0]&&pl[1]){ pl[0].setVisible(!on); pl[1].setVisible(!!on); return; } cg.clear().fillStyle(on?0x42744f:0x3a2618,1).fillRoundedRect(x,y,w,CH,12).lineStyle(on?3:2,on?0x99ffc3:c.col,1).strokeRoundedRect(x,y,w,CH,12); }; draw(); L.add(cg); L.add(c.art&&this.realTex?.(c.art[0])?this.add.image(ix,y+CH/2,c.art[0],c.art[1]).setDisplaySize(50,50):this.add.text(ix,y+CH/2,c.em,{fontSize:'28px'}).setOrigin(.5)); const n=this.add.text(tx,y+12+ty,c.name,{fontFamily:F,fontStyle:'bold',fontSize:'15px',color:'#fff4dc'}),s=this.add.text(tx,y+34+ty/2,c.txt,{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#e8d8c8'}); for(const q of [n,s])if(q.width>w-(tx-x)-tr)q.setScale((w-(tx-x)-tr)/q.width); L.add([n,s]); if(c.thumbs?.length){ const tw=(w-(tx-x)-tr)/c.thumbs.length; c.thumbs.forEach((q,k)=>{ const qx=tx+k*tw,qy=y+CH-(pl[0]?21:15); L.add(q.art&&this.realTex?.(q.art[0])?this.add.image(qx+11,qy,q.art[0],q.art[1]).setDisplaySize(22,22):this.add.text(qx+11,qy,q.em,{fontSize:'15px'}).setOrigin(.5)); const m=this.add.text(qx+25,qy,q.name,{fontFamily:F,fontStyle:'bold',fontSize:'11px',color:'#ffe9a8'}).setOrigin(0,.5); if(m.width>tw-30)m.setScale((tw-30)/m.width); L.add(m); }); } (btn.length?toggles:zones).push({x,y,w,h:CH,flip:()=>{ c.q.on=!c.q.on; draw(); }}); });
    btn.forEach((c,i)=>{ const gap=10,w=(pw-28-gap*(btn.length-1))/btn.length,x=px+14+i*(w+gap),y=top+fr+yc+CY[cards.length],b=this.candyBtn?.(L,c,x,y,w,48,cards.length+i); if(b){ zones.push({x,y,w,h:48,btn:b,fig:i===0&&FG}); return; } bg.fillStyle(c.col,1).fillRoundedRect(x,y,w,46,13).lineStyle(2,0xfff0c8,.55).strokeRoundedRect(x,y,w,46,13); L.add(this.add.text(x+w/2,y+23,c.name,{fontFamily:F,fontStyle:'bold',fontSize:(c.sz||17)+'px',color:'#ffffff'}).setOrigin(.5)); zones.push({x,y,w,h:46}); });
    const t0=this.time?.now||0,C={rnd:!!P.rnd}; let done=false,busy=false;
    const cancel=()=>{ if(done)return; done=true; this.input?.off?.('pointerdown',onTap); this.events?.off?.('shutdown',cancel); if(L.active!==false)L.destroy(); if(this._msnChoice===C)this._msnChoice=null; this.candyFree?.(); if(this.state==='cinematic'){ this.state='play'; this.physics?.resume?.(); } };
    C.cancel=cancel; C.n=zones.length; C.pick=i=>{ if(done)return; cancel(); if(this.state!=='play')return; P.onPick(i); if(this.pendingLvl>0&&this.state==='play')(this.queueLevelUp?this.queueLevelUp():this.openLevelUp?.()); };
    const onTap=p=>{ if(done||busy||!p||this.state!=='cinematic'||(this.time?.now||0)-t0<(P.guard||400))return; const k=(typeof RENDER_DPR!=='undefined'&&RENDER_DPR)||1,x=p.x/k,y=p.y/k,hit=z=>x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h,tg=toggles.find(hit); if(tg){ Sfx.select?.(); tg.flip(); tg.btn?.press(x,y); return; } const i=zones.findIndex(hit); if(i<0)return; Sfx.select?.(); const b=zones[i].btn; if(b&&this.time?.delayedCall){ busy=true; const ms=Math.max(b.press(x,y),zones[i].fig?.go?.()||0); for(const z of [...zones,...toggles])if(z!==zones[i])z.btn?.dim(); this.time.delayedCall(ms*(this.gameSpeed||1),()=>C.pick(i)); return; } C.pick(i); };
    this._msnChoice=C; this.input.on('pointerdown',onTap); this.events?.once?.('shutdown',cancel); this.a12?.('a16_side_mission',.35,.5); return true; }
  chapterSideObjectStart(d,o){ try{ if(!o._found){ o._found=true; Sfx.playFile?.('sfx_a25_side_found',.4,1); } }catch(e){}   /* v8.3.57 A25 */ if(o.def.g2){ this.g2OvenOpen(o); return; }   /* v8.3.27 */
    if(o.def.mission==='cleanAir'&&!this._stack&&!this._v83Mission&&!(typeof CLEANAIR_V3!=='undefined'&&CLEANAIR_V3))this.fogWispIntro();   /* v8.3.29 ใบ 96: Wisp ดำบินเข้าจอ → มืด */
    if(o.def.mission==='creepingRoots'&&!this._stack&&!this._v83Mission)this.rootGrowFx(o.x,o.y);   /* v8.3.29 รากงอก */
    if(o.def.mission){ if(this._stack||this._v83Mission)return; this._sideStartPos={x:o.x,y:o.y}; const sig=typeof SIG_MISSIONS!=='undefined'&&SIG_MISSIONS.includes(o.def.mission); if(!(sig?this.stackStart?.(o.def.mission,o.def.half&&!this._storyReplay?{half:true}:undefined):this.v83MissionStart(o.def.mission)))return; this._sideStartPos=null;   /* v8.3.28 ภารกิจพื้นฐานเป็นภารกิจหลัก · sig เป็น side stack */ o.done=true; for(const v of o.visuals)v.destroy(); o.visuals=[]; return; }   /* v8.3.24 ภารกิจเต็มแบบ side mission */
    o.done=true;for(const v of o.visuals)v.destroy();o.visuals=[];this.startChapterSideEvent(d,o.def,o);}
  tickChapterSideObjects(d){
    if(!d.objects)this.placeChapterSideObjects(d);
    const P=this.player;if(!P)return;
    { const now=this.elapsed||0; if(!(d._pingT>now-2)&&!this._stack&&!this._v83Mission){ d._pingT=now; for(const o of d.objects)if(!o.done&&!o._in&&o.visuals.length)this.spawnFxAnim?.('so100_ping',o.x,o.y+38,{normal:true,depth:-990,scaleX:200/256,scaleY:110/256,tint:0x7fd8ff}); const t=this.c1SideObjTarget?.(),wv=this.cameras?.main?.worldView; if(t&&wv&&!wv.contains(t.x,t.y)&&!(d._pingSnd>now-4)){ d._pingSnd=now; try{ Sfx.playFile?.('sfx_a25_side_ping',.25,1); }catch(e){} } } }   /* v8.3.57 ใบ 100 + A25 คลื่นวงแหวนทุก 2 วิ · เสียง ping ทุก 4 วิ เมื่อวัตถุอยู่นอกจอ */
    /* v8.3.189 เจ้าของ: เตาโกเลมไม่อยู่ในแมพแล้ว · มีชิ้นส่วนครบ G2_ASK = แผงอบขึ้นเอง 1 ครั้งต่อด่าน (Later = เก็บชิ้นไว้ด่านหน้า) */
    { const now=this.elapsed||0,o=d.objects.find(q=>q.def.g2&&!q.done); if(o&&!(o._askAt>now)&&now>=SIDE_AUTO_FIRST&&this.mode==='wave'&&this.state==='play'&&!this._stack&&!this._v83Mission&&this._g2&&!this._g2.golem&&this.g2Ready?.()){ const q=this.objectivePosition(0,1,160,240); o.x=q.x; o.y=q.y; this.chapterSideObjectStart(d,o); if(this._g2.popup){ o._askAt=Infinity; return; } } }
    if(this._stack||this._v83Mission){ d._sideIdleAt=null; return; }   /* v8.3.24 ทำได้ทีละอัน */
    if(typeof SIDE_AUTO!=='undefined'&&SIDE_AUTO){ if(this.mode!=='wave'||((this.waveTimer||0)<SIDE_AUTO_MIN_LEFT&&!(this._v83Run&&!d._autoN))){ d._sideIdleAt=null; return; } const now=this.elapsed||0,o=d.objects.find(q=>!q.done&&!q.def.g2); if(!o)return; if(typeof SIDE_ONE_PER_WAVE!=='undefined'&&SIDE_ONE_PER_WAVE&&d._sideWave===this.waveIndex){ d._sideIdleAt=null; return; }   /* v8.3.159 เจ้าของ: ภารกิจรอง 1 อันต่อเวฟ (ไม่นับเวฟบอส/มินิบอส) */ { const pw=this.sidePlanWave?.(d); if(pw!=null&&this.waveIndex<pw){ d._sideIdleAt=null; return; } }   /* v8.3.171 เจ้าของ: เกลี่ยภารกิจรองทั่วด่าน */ if(now<(typeof SIDE_AUTO_FIRST!=='undefined'?SIDE_AUTO_FIRST:0)){ d._sideIdleAt=null; return; } if(d._sideIdleAt==null){ d._sideIdleAt=now; return; } if(now-d._sideIdleAt<SIDE_AUTO_DELAY)return; d._sideIdleAt=null; d._autoN=(d._autoN|0)+1; d._sideWave=this.waveIndex; o.x=P.x; o.y=P.y; if(!this.sideDeal?.(d,o))this.sideAsk(d,o); return; }   /* v8.3.123 ภารกิจแรก (story ข้ามเวฟได้) ไม่ต้องรอเวลาเวฟเหลือ 25 วิ */   /* v8.3.106 เริ่มเองรอบตัวผู้เล่น */
    if(typeof SIDE_ONE_PER_WAVE!=='undefined'&&SIDE_ONE_PER_WAVE&&d._sideWave===this.waveIndex)return;
    for(const o of d.objects){if(o.done||o.def.g2)continue;if(this.dist(P.x,P.y,o.x,o.y)<60){d._sideWave=this.waveIndex;this.chapterSideObjectStart(d,o);return;}}
  }
  clearChapterSideObjects(d){ this._msnChoice?.cancel?.(); this.g2Clear?.();for(const o of d?.objects||[])for(const v of o.visuals)v.destroy();if(d)d.objects=null;if(this._c1SideTap){this.input?.off?.('pointerdown',this._c1SideTap);this._c1SideTap=null;}}
  startChapterSideEvent(d,def,pos){
    const {x,y}=pos||this.objectivePosition(0,1,95,132),active=d.event={
      def,x,y,left:20,hold:0,spawned:0,spawnDelay:.25,progress:0,targets:new Map(),visuals:[]
    };
    if(def.hold){ active.visuals.push(this.camWorld(this.add.circle(x,y,C1_POT_R,def.color,.10).setStrokeStyle(3,def.color,.85).setDepth(-989)));
      /* v8.3.25 เจ้าของ: วงใหญ่ขึ้น + พายุฝุ่น/ควันหมุนในวง */
      if(this.realTex?.('fx96_pot_dust')){ const ds=this.camWorld(this.add.sprite(x,y,'fx96_pot_dust',0).setDepth(y+5).setAlpha(.85)); ds.setDisplaySize(C1_POT_R*2,C1_POT_R*2); if(this.bpAnim?.('fx96_pot_dust'))ds.play({key:'fx96_pot_dust',repeat:-1}); active.visuals.push(ds); } else   /* v8.3.29 ใบ 96 */
      for(let k=0;k<12;k++){ const a=k*TAU/12,r=C1_POT_R*(.35+.55*((k*37)%10)/10),puff=this.camWorld(this.add.circle(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,10+(k%3)*5,k%2?0xd8c0a0:0xf0e0c8,.32).setDepth(y+5)),host={a,r};
        active.visuals.push(puff); this.tweens.add({targets:host,a:a+TAU,duration:2600+(k%4)*500,repeat:-1,onUpdate:()=>{ if(puff.active)puff.setPosition(x+Math.cos(host.a)*host.r,y+Math.sin(host.a)*host.r*.7); }}); this.tweens.add({targets:puff,alpha:{from:.15,to:.45},scale:{from:.8,to:1.3},duration:900+(k%3)*300,yoyo:true,repeat:-1}); puff.once?.('destroy',()=>{ this.tweens?.killTweensOf?.(host); this.tweens?.killTweensOf?.(puff); }); } }   /* v8.3.19 วงกลมเหลือเฉพาะภารกิจยืนเฝ้า (บอกพื้นที่) */
    const art=this.artSpr(def.key,x,y+22,72,0,{sig:false,depth:y+3});
    active.visuals.push(art||this.camWorld(this.add.text(x,y-12,def.icon,{fontSize:'27px',stroke:'#171321',strokeThickness:3}).setOrigin(.5).setDepth(y+4)));
    this.vfxHitRing?.(x,y,def.color,true);
    if(!this.chapterEventAudio?.(def,'open'))Sfx.orderCue?.('wave_start',.32,.25);
    if(typeof VoiceActing!=='undefined')VoiceActing.reaction?.(this,3,Math.random()<.5?'ruby':undefined);
  }
  tickChapterSideEvent(d,dt){
    const e=d.event,{def}=e;
    e.left-=dt;e.spawnDelay-=dt;
    if(e.left<=0){this.endChapterSideEvent(d,false);return;}
    if(e.spawnDelay<=0&&e.spawned<def.types.length){
      const a=e.spawned*TAU/def.types.length+.7;
      const dx=e.x+Math.cos(a)*76-this.player.x,dy=e.y+Math.sin(a)*76-this.player.y;
      const foe=this.spawnEnemy(def.types[e.spawned],Math.atan2(dy,dx),Math.max(86,Math.hypot(dx,dy)));
      if(foe){
        e.spawned++;
        if(!def.hold){
          const marker=this.camWorld(this.add.circle(foe.x,foe.y-35,4,def.color,1)
            .setStrokeStyle(2,0x171321,1).setDepth(90020));
          e.targets.set(foe,{id:foe._c1SpawnId,marker});
        }
      }
      e.spawnDelay=.45;
    }
    if(def.hold&&this.dist(this.player.x,this.player.y,e.x,e.y)<C1_POT_R)e.hold=Math.min(def.hold,e.hold+dt);
    if(def.hold&&e.hold>=def.hold){this.endChapterSideEvent(d,true);return;}
    for(const [foe,mark] of e.targets){
      if(foe.active&&foe._c1SpawnId===mark.id)mark.marker.setPosition(foe.x,foe.y-foe.displayHeight*.6);
      else{mark.marker.destroy();e.targets.delete(foe);}
    }
    const goal=def.hold||def.types.length,progress=def.hold?e.hold:e.progress;
    const count=def.hold?'Hold '+Math.floor(progress)+'/'+goal+'s':'Defeat '+progress+'/'+goal;
    this.waveObjTxt.setText(def.name+' · '+count+' · '+Math.ceil(e.left)+'s').setVisible(true).setColor('#ffe9bd');
    this.waveObjBg.setVisible(true);
    this.waveObjBar.setVisible(true).setFillStyle(def.color);
    this.waveObjBar.width=Math.max(2,Math.min(230,this.W-84)*progress/goal);
  }
  chapterCombatKill(enemy){
    const d=this._c1Combat;
    if(!d)return;
    this.chapterNewPatternKill(d,enemy);   /* v8.3.23 Splitters / Spore Bloom */
    if(d.loot.has(enemy)){
      const id=d.loot.get(enemy);d.loot.delete(enemy);
      if(id===enemy._c1SpawnId)this.spawnSugarCoins(3,enemy);
    }
    const e=d.event,mark=e?.targets.get(enemy);
    if(!mark||mark.id!==enemy._c1SpawnId)return;
    e.targets.delete(enemy);mark.marker.destroy();
    this.chapterEventAudio?.(e.def,'progress');if(Math.random()<.25&&typeof VoiceActing!=='undefined')VoiceActing.reaction?.(this,4,'ruby');
    if(++e.progress>=e.def.types.length)this.endChapterSideEvent(d,true);
  }
  endChapterSideEvent(d,success,silent=false){
    const e=d.event;
    if(!e)return;
    d.event=null;
    if(!silent){this.chapterEventAudio?.(e.def,success?'complete':'close');if(success&&typeof VoiceActing!=='undefined')VoiceActing.reaction?.(this,5,Math.random()<.5?'ruby':undefined);}
    for(const o of e.visuals)o.destroy();
    for(const {marker} of e.targets.values())marker.destroy();
    for(const o of [this.waveObjTxt,this.waveObjBg,this.waveObjBar])o?.setVisible(false);
    if(success){
      this.spawnSugarCoins(e.def.reward);
      this.floatText?.(this.player.x,this.player.y-55,'+'+e.def.reward+' Sugar',0xffe08a);
    }
  }
  clearChapterCombatWave(all){
    if(all)this.missionEndRun?.();
    const d=this._c1Combat;
    if(!d)return;
    if(all)this.endChapterSideEvent(d,false,true);   /* v8.3.19 เจ้าของ: วัตถุโผล่แล้วหายไปเอง = เวฟจบตัดภารกิจรองทิ้ง → ทำต่อข้ามเวฟได้ จบเมื่อหมดเวลา/ออกด่าน */
    if(d.sit&&d.sit.state!=='won'){this.clearSituationMechanics?.(d,d.sit);d.sit.state='lost';if(!this._v83Mission)for(const o of [this.waveObjTxt,this.waveObjBg,this.waveObjBar])o?.setVisible(false);}
    d.sitMarkG?.clear?.();if(all){d.sitMarkG?.destroy?.();d.sitMarkG=null;d.sitPill?.destroy?.();d.sitPill=null;}else d.sitPill?.setVisible?.(false);
    d.sit=null;
    if(all)this.clearChapterSideObjects(d);   /* v8.3.12 วัตถุภารกิจรองอยู่ข้ามเวฟ · ลบเมื่อจบ/ออกด่าน */
    this.clearChapterCombatRoute(d);
    this.clearChapterCombatCommand(d);
    this.clearChapterCombatHazard(d);
    this.clearChapterNewPatterns(d);
    d.loot.clear();
  }
  tickA23Audio(){
    if(!STAGE_AMBIENT_ON){ if(this._a23AmbientKey){ Sfx.eventLoopStop?.(this._a23AmbientKey); this._a23AmbientKey=null; } return; }
    if(this.state!=='play'||!this.player?.active||this._inTutorial||typeof A23_STAGE_FAMILY==='undefined')return;
    const stage=this.stageIndex;if(!Number.isInteger(stage)||stage<0||stage>=15||this.recipeMode||this.riftMode)return;
    const boss=this.mode==='boss'||this.mode==='mini',key=boss?'a23_boss_ambience_s'+String(Math.floor(stage/5)*5+5).padStart(2,'0'):'a23_ambience_s'+String(stage+1).padStart(2,'0')+'_1';
    if((this._a23AudioAt||0)>(this.elapsed||0))return;this._a23AudioAt=(this.elapsed||0)+1;
    if(this._a23AmbientKey&&this._a23AmbientKey!==key)Sfx.eventLoopStop?.(this._a23AmbientKey);this._a23AmbientKey=key;
    Sfx.eventLoopStart?.(key,boss?.1:.24);
  }
  enemyAudio(e,action){
    if(!e?.active||e.isBoss||e.isMini||e.isDummy||this.state!=='play'||typeof A23_STAGE_FAMILY==='undefined')return false;
    const p=this.player;if(!p||Math.hypot(e.x-p.x,e.y-p.y)>430)return false;
    const family=A23_STAGE_FAMILY[this.stageIndex]||'shadow';
    return this.a23Cue?.('monster_'+family+'_'+action,action==='hurt'?.1:action==='death'?.14:.17,action==='spawn'?.8:action==='hurt'?.5:.3);
  }
  chapterEventAudio(def,action){
    const type={hm_hand:'breach',fp_jar:'frozen_pantry',gp_pot:'ritual'}[def?.key];
    return type&&this.a23Cue?.('event_'+type+'_'+action,action==='progress'?.2:.32,.4);
  }
  sideMissionPaused(){ if(this.smapWalking?.())return true; if(typeof SIDE_PAUSE_TIMER==='undefined'||!SIDE_PAUSE_TIMER)return false; const o=this.waveObjective; return !!((this._v83Mission&&o&&!o.done)||(this._stack&&!this._stack.o?.done)||this._c1Combat?.event); }
  /* ภารกิจรอง Story: เวลาหยุดช่วงมินิบอสและตอนเดินไปห้องถัดไป (ป้ายหยุดแต่เส้นตายเคยเดินต่อ) */
  missionClock(dt){ const VM=this._v83Mission; if(VM&&VM.until!=null&&(this.mode!=='wave'||this.smapWalking?.()))VM.until+=dt; }
  tickStage(dt){ this.missionClock?.(dt); if(this._smap)this.smapTick(dt); this.partPickTick?.(dt); this.crackTail?.(dt);
    if(this._mouthRed){this.hmRedTick(dt);return;}
    if(this._dream){this.dreamTick(dt);return;}
    if(this._inTutorial)return; this.tickA23Audio?.();this.goldShimTick?.();   // freeze เวลาระหว่างสอน — ไม่สปอน ไม่นับเวลา ไม่ขึ้นWave (สนามควบคุมโดย coach)
    if((this.mode==='miniWarning'||this.mode==='mini')&&(this._cleanAir?.v2||this._cleanAir?.v3)&&this.waveObjective?.type==='cleanAir'&&!this.waveObjective.done){ this.tickCleanAir(dt); }
    if(this.mode!=='wave'){ if(this._srEv)this.seedRiftEventEnd?.(false); if(this._lure)this.clearCrownRoot?.(); if(this._sticky)this.stickyEnd?.(); this.harvestEventClear?.(); }   /* v8.3.200 เข้ามินิบอส/บอสกลางเหตุการณ์ = เก็บทันที ไม่ค้างบนจอ */
    if(this.mode==='wave'){
      if(this.smapWalkTick?.())return;   /* v8.3.265 เจ้าของ: จบเวฟแล้วมอนไม่เกิดในห้องเดิม · เวลา/ภารกิจ/มอนรอจนเข้าห้องถัดไป */
      this.sitCardTick?.();
      if(!this._v83Run&&this.tickJackpotEvent(dt))return;
      const _obj=this.waveObjective, _timed=!this._replayMeter&&(this._v83Run||!_obj||_obj.type==='survive'||!!this._waveTimed);   /* v8.3.28 โหมดต่อเนื่อง: เวลาเวฟเดินเสมอ แม้มีภารกิจรองแบบหลักอยู่ */   // v8.2.20 เวฟภารกิจ Story นับเวลาด้วย (_waveTimed)   // นับถอยหลังเฉพาะเวฟ survive · เวฟภารกิจอื่นต้องเคลียร์ให้จบ (ไม่หมดเวลา)
      if(_timed&&!this.sideMissionPaused?.())this.waveTimer-=dt;   /* v8.3.107 เจ้าของ: เวลาเวฟหยุดระหว่างภารกิจรองทุกแบบ (กลับกฎ v8.3.28) */
      if(this._waveTimed&&!this._hurrySaid&&this.waveTimer>0&&this.waveTimer<=10&&this.waveObjective&&!this.waveObjective.done){ this._hurrySaid=true; this.rubyVoiceReact?.('hurry'); }   // v8.2.24 A16
      if(!this._replayMeter){if(this.stageIndex===8)this.tickSeasonArena(dt);if(this.stageIndex===9)this.tickRootThrone(dt);}this.tickWaveObjective(dt);this.tickSitu?.(dt);this.stackTick?.(dt);this.tickSeasonEnv?.(dt);this.seedRiftEventTick?.(dt);this.crownRootEventTick?.(dt);this.harvestEventTick?.(dt);this.stickyTick?.(dt);
      this.tickGoldMochi?.(dt);
      if(this.mode!=='wave')return;
      this.tickThief?.(dt);   /* v8.3.86 👾 Invasion */
      if(this.recipeMode)this.tickRecipeHunger(dt);else if(this.checkEndgameCurse(this.bossRush?(this._rushPos||0)/Math.max(1,this._rushList.length):this.waveIndex/Math.max(1,STAGES[this.stageIndex].waves)))return;if(this.state!=='play')return;if(this._replayMeter)this.tickReplayProgress(dt);else this.tickStoryReplayEvent?.(dt); if(this.mode!=='wave')return;
      if(this._v83Run||this._c1Combat?.delve)this.tickChapterCombat(dt);
      if(this.state!=='play')return;
      this.buildPickRush?.();
      this.spawnAcc-=dt*(this.rpMul?.('spawn')||1)*(this.hungerMul?.('spawn')||1);
      if(this.spawnAcc<=0){const idleP=this._idleP||0,pressure=Math.min(1,this.wavePressure()+idleP),dynamicInterval=this.spawnInterval*(1-pressure*0.32);this.spawnAcc=dynamicInterval;
        const live=this.enemies.countActive(true);
        const dynamicMax=Math.min(74+Math.round(idleP*26),this.maxLive+Math.round(pressure*10)),dynamicBatch=this.spawnBatch+(pressure>=0.50?1:0)+(idleP>=0.45?1:0);
        if(this.usesStoryBudget?.()){const cap=Math.min(this.maxLive,this.storyLiveCap())-(this._c1Combat?.event?4:0),pace=this.storySpawnPace();this.spawnAcc=pace.interval;if(live<Math.ceil(cap*pace.refill))this.spawnWaveRing(Math.min(pace.batch,cap-live));}
        else if(live<dynamicMax){const n=Math.min(dynamicBatch,dynamicMax-live);this.spawnWaveRing(n);} }
      if(this.waveAllowsElite){ this.eliteAcc-=dt*(this.rpMul?.('eliteRate')||1); if(this.eliteAcc<=0){ this.eliteAcc=this.eliteEvery; if(this.enemies.countActive(true)<this.maxLive){ this.eliteAffixRoll?.(this.spawnElite()); if(this._delveRun?.twin)this.eliteAffixRoll?.(this.spawnElite()); } } }
      if(this.swarmAcc!=null&&(!this.usesStoryBudget?.()||this.storyTimedSwarm()||(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))){ this.swarmAcc-=dt; if(this.swarmAcc<=0){ this.swarmAcc=this.usesStoryBudget?.()?14:Phaser.Math.FloatBetween(14,22); this.spawnSwarm(); } }
      const st=STAGES[this.stageIndex]; if(this.recipeMode||this._replayMeter)return;
      if(st&&this._v83Run)this.timeTxt.setText(this.continuousCombatWaveText());
      else if(st){ if(_timed)this.timeTxt.setText('Wave '+(this.waveIndex+1)+'/'+st.waves+' · '+Math.max(0,Math.ceil(this.waveTimer))+'s');
        else this.timeTxt.setText('Wave '+(this.waveIndex+1)+'/'+st.waves);
        if(!(typeof STORY_WAVE_QUOTA_OFF!=='undefined'&&STORY_WAVE_QUOTA_OFF)&&this.usesStoryBudget?.()&&this._storyBudget&&!this.storyTimedSwarm())this.timeTxt.setText(this.timeTxt.text+' · Left '+Math.max(0,this._storyBudget.quota-this._storyBudget.spawned)); }
      if(_timed&&this.waveTimer<=0&&!(this._crack&&!this._v83Run)){
        const _o=this.waveObjective;
        if(_o&&!(this._v83Mission&&this._v83Mission.o===_o)&&(_o.type==='survive'||!this._waveTimed))this.completeWaveObjective();   /* v8.3.28 ภารกิจรองแบบหลักไม่จบตามเวลาเวฟ */   // survive ครบเวลา = สำเร็จ
        else if(_o&&_o._timedGoal&&_o.type==='hungerHerald')this.hhFinish?.(_o,this._sig);   // v8.2.20 Herald จบเมื่อหมดเวลา
        else if(_o&&!(this._v83Mission&&this._v83Mission.o===_o))this.expireWaveObjective();   // v8.2.20 หมดเวลา: ≥50% ได้ครึ่ง
        else if(this._v83Run)this.onWaveCleared(true,false);
        else if(this.usesStoryBudget?.()&&!this._replayMeter){ this.clearFoes?.(); this.clearEnemies?.(); this.settleStoryBudget?.(true); this.mode='waveclear'; this.showBanner('🌊 Wave complete','Collect your EXP — next wave soon',1400); }
        else{this.mode='waveclear';this.showBanner('⏳ Time’s Up!','Clear all remaining enemies to advance',1800);}
      }   // เวฟภารกิจ (hunt/purge/capture) = ไม่หมดเวลา ต้องเคลียร์ภารกิจให้จบ
    } else if(this.mode==='waveclear'){
      if(this._stack)this.stackEnd?.(true);   // v8.2.21 เวฟจบ = ภารกิจเสริมหมดเวลาไปด้วย
      // หยุดเกิดมอนใหม่ · Waitผู้เล่นกำจัดที่เหลือให้หมดจึงไปเวฟถัดไป
      const st=STAGES[this.stageIndex], live=this.enemies.countActive(true);
      // v4.59: มอนธรรมดาที่เหลือหนีหายไปหลัง 4 วิ (ไม่ต้องไล่เก็บ 90 ตัว) · Elite/ของซุ่มโจมตียังต้องฆ่าเอง
      this._clearT=(this._clearT||0)+dt; if(this._clearT>=4&&!this._clearFled){ this._clearFled=true; this.fleeRemainingEnemies(); }
      if(st)this.timeTxt.setText('Wave '+(this.waveIndex+1)+'/'+st.waves+' · '+(this._clearFled?'🏃 Swarm retreating · '+live+' left':'🧹 Clear remaining '+live));
      if(live<=0) this.onWaveCleared(false);
    } else if(this.mode==='mini'){
      // ระหว่างสู้มินิ = ยังมีลูกน้องไหลมาเรื่อย ๆ (กดดันต่อเนื่อง แต่เบากว่า)
      this.spawnAcc-=dt;
      if(this.spawnAcc<=0){ this.spawnAcc=this.spawnInterval*1.7;
        const live=this.enemies.countActive(true);
        if(live<this.maxLive*0.7){ const n=Math.max(1,Math.floor(this.spawnBatch*0.5)); for(let i=0;i<n;i++) this.spawnWaveEnemy(); } }
    } else if(this.mode==='boss'){ this.bossMissionTick?.(dt); }
    else if(this.mode==='bossWarning'&&this._stack)this.stackTick?.(dt);
    if(this.mode!=='boss'){ this._bossMsnTried=false; this._twistN=0; if(this._twist)this.bossTwistEnd?.(false); if(this._stack&&this._stack.boss)this.stackEnd?.(true); }
  }
  // HP บอสไต่ตามเลเวลในรันและ Power Guide แบบอ่อน ๆ เท่านั้น ไม่สเกลตาม rank Fullจน progression ไร้ความหมาย
  bossHpMul(){const pg=this._powerGuide||this.getPowerGuide(this.stageIndex);if(this._v83Run)return Math.min(3.0,pg.enemyHp);   /* v8.3.12 เจ้าของ: C1 ไม่เพิ่มเลือดบอสตามเลเวล/บิลด์ผู้เล่น */
    return Math.min(3.0,(1+Math.max(0,(this.level||1)-1)*(this.usesStoryBudget?.()?0.025:0.055))*pg.enemyHp); }
  // ยิ่งฆ่ามอนในด่านเยอะ ศัตรู/บอสยิ่งถึกขึ้น (ทวีคูณ) — ทำให้เกมยากขึ้นเรื่อย ๆ ระหว่างด่าน
  killPowerMul(){ if(this.usesStoryBudget?.())return 1;return (1 + Math.min(1.8, (this.stageKills||0)*0.005)); }
  // ผ่อนความยากให้ผู้เล่นใหม่: Stage 1 + ช่วงต้นStage (ฆ่ายังน้อย) + ยังไม่จบ tutorial → มอนเลือดน้อยลง (แก้ feedback "~4 hits per enemy")
  newbieEase(){ let m=1; if(this.stageIndex===0)m*=0.60; if((this.stageKills||0)<25)m*=0.85; if(!Save.data.tutorialDone)m*=0.8; return m; }
  zoneModMul(){ let hp=1,dmg=1,reward=1; if(Save.zoneModsUnlocked()){ for(const id of (this._activeZoneMods||[])){ const m=ZONE_MODIFIERS.find(x=>x.id===id); if(m){ hp*=m.hp; dmg*=m.dmg; reward*=m.reward; } } } return {hp,dmg,reward}; }
  diffMul(){ const d=DIFFS[Math.max(0,Math.min(DIFFS.length-1,(this.stageDiff||1)-1))],z=this._zoneMul||{hp:1,dmg:1,reward:1},r=this.riftMul(),c=this._challengeRun||[]; return {...d,hp:d.hp*z.hp*r.hp*(c.includes('iron')?1.35:1)*(c.includes('crowd')?1.15:1),dmg:d.dmg*z.dmg*r.dmg*(c.includes('fang')?1.25:1),reward:d.reward*z.reward*r.reward}; }
  riftMul(){ if(!this.riftMode)return {hp:1,dmg:1,reward:1}; const m=(this.recipeMode&&this._amapNode)?delveMul(this._amapNode.d):riftTierMul(this._riftTier); for(const id of this._riftMods||[]){const x=recipeModDef(id);if(x){m.hp*=x.hp;m.dmg*=x.dmg;m.reward*=x.reward;}} if(this.recipeMode){ m.reward*=1+atlasLv('fortune')*0.08; const pl=this._pact||{}; m.hp*=1+0.15*(pl.hp||0); m.dmg*=1+0.15*(pl.dmg||0); m.reward*=1+PACT_REWARD_PER_HEAT*(this._pactHeat||0); const fi=this._amapInf||{},L=amapInfLayers(fi); if(L){ m.hp*=1+0.1*L+0.06*(fi.frosty||0); m.dmg*=1+0.1*L+0.08*(fi.fermented||0); m.reward*=1+0.15*L; } } return m; }   // ตัวคูณความยาก × Zone Modifiers
  zoneLevel(){ return stageZoneLevel(this.stageIndex||0,this.stageDiff||1); }   // Zone Level ของด่านที่กำลังเล่น
  // แนะนำระดับความยากจาก Power Rating เทียบค่าพลังแนะนำของด่าน
  bossRageInfo(kills){
    const n=kills==null?(this.stageKills||0):kills,tiers=[
      {min:0,name:'Normal',emoji:'😐',color:0xb8b0c4,hp:1,dmg:1,spd:1,cd:1,reward:1,gear:0.45,minTier:'common'},
      {min:60,name:'Getting Angry',emoji:'💢',color:0xffb35c,hp:1.22,dmg:1.10,spd:1.04,cd:0.93,reward:1.20,gear:0.52,minTier:'common'},
      {min:140,name:'Furious',emoji:'🔥',color:0xff7a4d,hp:1.5,dmg:1.22,spd:1.09,cd:0.86,reward:1.45,gear:0.62,minTier:'rare'},
      {min:240,name:'Enraged',emoji:'👹',color:0xff405c,hp:1.9,dmg:1.38,spd:1.14,cd:0.78,reward:1.80,gear:0.74,minTier:'rare'},
      {min:360,name:'Berserk',emoji:'👑',color:0xd95cff,hp:2.4,dmg:1.58,spd:1.20,cd:0.70,reward:2.30,gear:0.88,minTier:'epic'},
    ];let tier=0;if(typeof BOSS_RAGE_ON==='undefined'||BOSS_RAGE_ON)for(let i=1;i<tiers.length;i++)if(n>=tiers[i].min)tier=i;return Object.assign({tier,kills:n},tiers[tier]);
  }
  applyBossRage(b,announce){
    if(!b||!b.active)return;const r=this.bossRageInfo(),old=b.rage||this.bossRageInfo(0);if(b.rage&&r.tier<=b.rage.tier)return;
    if(!b._rageBaseHp){b._rageBaseHp=b.maxhp;b._rageBaseDmg=b.dmg;b._rageBaseSpd=b.spd;}
    const hpPct=b.maxhp>0?b.hp/b.maxhp:1,spdRatio=r.spd/(old.spd||1);b.maxhp=b._rageBaseHp*r.hp;b.hp=Math.max(1,b.maxhp*hpPct);b.dmg=Math.round((b.dmg||b._rageBaseDmg)*(r.dmg/(old.dmg||1)));b.spd=(b.spd||b._rageBaseSpd)*spdRatio;b.rage=r;b.rageCdMul=r.cd;
    const st=STAGES[this.stageIndex];this.bossName.setText((b.isBoss?'👹 ':'💢 ')+(b.isBoss?(b.delveBoss?(b.delveBoss==='warden'?'The Jelly Warden':'Madame Candlewick'):b._gateBoss&&typeof hrDef==='function'?hrDef(b._gateBoss).boss:b._delveGuard?'Hollow Guardian':this._pinnacleRun?'The Hunger Beneath':this._dream?.def?.kit?this._dream.def.boss:st.boss):st.mini)+(BOSS_RAGE_ON?' · '+r.emoji+' '+r.name:'')).setColor('#'+r.color.toString(16).padStart(6,'0'));
    if(announce&&r.tier>old.tier){this.showBanner(r.emoji+' Boss '+r.name,'Minions killed '+r.kills+' · reward x'+r.reward.toFixed(2),1500);this.screenFlash(r.color,0.14,300);Sfx.bossWarn();}
  }
  spawnMiniBoss(){ if(this.smapWait?.('mini',()=>this.spawnMiniBoss()))return; if(!this.recipeMode&&!this.bossRush)this.rubyTip?.('mini',3200);
    if(this.state==='levelup'){this._queuedBossIntro='mini';return;}
    if(this.state!=='play')return;
    this._miniFight={t0:this.elapsed||0,hits:0}; Sfx.ev?.('miniboss_arrival',.6,2);   // v5.13 วัดผลงานสู้มินิบอส → ระดับกล่อง
    const st=STAGES[this.stageIndex];
    this.showBanner('💢 Miniboss!', st.mini, 2000); Sfx.bossWarn(); Sfx.playMiniBgm(this.stageIndex+1); this.screenShake(200,0.008);
    const adds=2+this.stageIndex;
    for(let i=0;i<adds;i++) this.spawnEnemy(Math.random()<0.5?'fast':'basic');
    const ang=Math.random()*Math.PI*2, rad=Math.max(this.W,this.H)/this.viewZoom*0.55;
    const mkey=this.stageIndex>=10?'c3_mini'+(this.stageIndex-9):this.stageIndex===4?'mb5_banquet_executioner':this.stageIndex===5?'mb6_sporewarden':this.stageIndex===6?'mb7_fungal_juggernaut':this.stageIndex===7?'mb8_royal_stinger':this.stageIndex===8?'mb9_season_keeper':this.stageIndex===9?'mb10_ancient_root_knight':'mb'+(this.stageIndex+1), mArt=this.textures.exists(mkey);
    const [mx0,my0]=this.smapBossAt?.('mini')||(typeof inMapPt==='function'?inMapPt:(x,y)=>[x,y])(this.player.x+Math.cos(ang)*rad,this.player.y+Math.sin(ang)*rad),b=this.enemies.create(mx0,my0, mArt?mkey:'e_brute');
    this.tagTaroEnemy?.(b);
    let mScale=this.stageIndex===4?0.78:(this.stageIndex===5?0.72:(this.stageIndex===6?0.82:(this.stageIndex===7?0.78:(this.stageIndex===1?0.88:(mArt?1.15:1.7)))));if(this.stageIndex===8)mScale=.82;if(this.stageIndex===9)mScale=1.19; b.baseScale=mScale; b._sqX=1; b._sqY=1;
    let mRadius=this.stageIndex===4?57:(this.stageIndex===5?54:(this.stageIndex===6?58:(this.stageIndex===7?55:(this.stageIndex===1?48:(mArt?52:26))))),mOff=this.stageIndex===4?71:(this.stageIndex===5?74:(this.stageIndex===6?70:(this.stageIndex===7?73:(this.stageIndex===1?48:(mArt?18:5)))));
    if(this.stageIndex===8){mRadius=57;mOff=71;}if(this.stageIndex===9){mRadius=42.64;mOff=85.36;}
    if(this.stageIndex>=10&&ASSET_SHEETS[mkey]){mScale=.62;mRadius=70;mOff=58;}
    if(!mArt){b.baseScale=mScale=1.7;mRadius=26;mOff=5;}   /* v8.3.194 ภาพสำรอง 62px ใช้กรอบชนของตัวเอง (เดิมใช้ของอาร์ตจริง = กรอบเลื่อนออกนอกตัว) */
    b.setScale(mScale).setCircle(mRadius,mOff,mArt&&this.stageIndex>=10&&ASSET_SHEETS[mkey]?82:mOff); b.isMini=true; b.isBoss=false;
    const _mdI=Math.max(0,Math.min(DIFFS.length-1,(this.stageDiff||1)-1)),_mStoryC=[1,1.45,2.11,3.07,4.47,6.49,9.44,13.73,19.96,29.02,37.7,49,63.8,82.9,107.8],_mStory=!this.recipeMode,_mScale=_mdI===0?1.0:(_mdI===1?this.bossHpMul()*this.diffMul().hp:this.bossHpMul()*this.diffMul().hp*1.6);b.hp=_mStory?STAGES[0].bossHp*2*1.75/0.9*(_mStoryC[this.stageIndex]??_mStoryC[14]*Math.pow(1.578,this.stageIndex-14))*0.25*_mScale*(typeof STORY_HP_MUL==="number"?STORY_HP_MUL:1):st.bossHp*1.0/0.9*realStageBossMul(this.stageIndex,this.recipeMode)*this.bossHpMul()*this.diffMul().hp; b.maxhp=b.hp;   /* v7.8.66 เจ้าของ A+B+C: Story มินิ = 25% ของบอสด่านเดียวกัน · สเกลเลเวล/ความยากแบบเดียวกับบอส · Recipe คงสูตรเดิม */ b.spd=this.stageIndex===6?104:96;   // มินิบอส C2-2 เดินเร็วขึ้นเล็กน้อย แต่ทุกท่าหนักมี telegraph
    b.dmg=Math.round(st.bossDmg*1.1*0.75/*v6.55.66 boss dmg*/*(this._powerGuide||this.getPowerGuide(this.stageIndex)).enemyDmg*this.diffMul().dmg);if(!this.recipeMode){const _sd=[1,1.082,1.171,1.267,1.371,1.483,1.605,1.736,1.879,2.033,2.199,2.38,2.689,3.038,3.433],_tk=18*1.3*(_sd[this.stageIndex]??_sd[14]*Math.pow(1.13,this.stageIndex-14))*(this._powerGuide||this.getPowerGuide(this.stageIndex)).enemyDmg*this.diffMul().dmg;b.dmg=Math.max(b.dmg,Math.round(_tk*1.2));}   /* v7.8.66 D: มินิชน ≥ 1.2× Tank */ b.xp=15; b.frozen=0; b._glacierLifeToken=(b._glacierLifeToken||0)+1;b._frostBurnStacks=0;b._frostBurnUntil=0;b._frostBurnPower=0;b._frostBurnTick=0; b._glacierFrost=0; b._glacierFrostAt=0; b._glacierBrittleUntil=0;b._mintImpale=0;b._mintImpaleAt=-Infinity;b._mintRuptureAt=-Infinity; b._glacierBurstAt=-Infinity; b._chill=0; b._chillAt=null; b.knock=0; b.phase3=false;   // ต้องอยู่นอก comment: ป้องกันมินิบอสไร้ดาเมจ/ค่า combat undefined
    if(mArt){ b.tintColor=null; b.clearTint(); } else { b.tintColor=st.tint; b.setTint(st.tint); }
    b.shooter=false; b.bomber=false; b.acid=false; b.dasher=false; b.siege=false; b.dashState=null; b.juggernaut=this.stageIndex===6;b.royalStinger=this.stageIndex===7;b.seasonKeeper=this.stageIndex===8;b.rootKnight=this.stageIndex===9;b._rootKnightPoseUntil=0;b._rootKnightPoseToken=(b._rootKnightPoseToken||0)+1;
    b.atkCd=0.85; b.phase2=false;b._enraged=false;b._comboLock=false;b._phaseInvuln=0;b._phaseGateLocked=false;b._phaseShieldFx=null;b._phaseImmunePopAt=0;b.rage=null;b._rageBaseHp=0;b.rageCdMul=1; b.royalGuard=this.stageIndex===0; b.atks=['slam','aimed','radial','nova']; if(this.stageIndex>=1)b.atks.push('charge'); if(this.stageIndex>=2)b.atks.push('spiral'); if(this.stageIndex>=3)b.atks.push('summon');   // Minibossมีลูกเล่นมากขึ้น + โจมตีถี่ขึ้น (buff จาก feedback)
    b._drainMotion=this.stageIndex===1; b._drainMotionKind='mini'; b._breathe=0; b._baseScale=mScale;
    if(this.anims.exists(mkey+'_idle'))b.play(mkey+'_idle',true);else if(this.anims.exists(mkey+'_walk'))b.play(mkey+'_walk',true);
    this.boss=b;this._bossEpoch=(this._bossEpoch||0)+1;b._big=null;b._bigHold=false;b._bigT=0;b._hq=null;b._hqBig=false;b._hqWait=0;b._tired=false;b._sq2=null;b._hqTold=0;b._said=false;b._sayAt=0;b._sayI=-1; this.camWorld(b);this.applyBossRage(b,false);this.bossUI.forEach(o=>o.setVisible(true));this.resetBossObjective();this._weakAcc=9;
    this.waveAlive=adds+1;
    this.mode='mini';this.updateWaveText();
    this.applyBossInk?.(b);this.miniIntro(b);this.storyCardBossHp?.(b);this.hardBossAffix?.(b);
  }
  // บอสเรียกลูกน้อง "Miniboss" ออกมาช่วยตอนปรากฏตัว (flag เป็น elite เพื่อไม่ให้ตายแล้วจบเวฟ)
  spawnBossEscorts(n){
    const st=STAGES[this.stageIndex]; if(!st)return;
    const mkey=this.stageIndex>=10?'c3_mini'+(this.stageIndex-9):this.stageIndex===4?'mb5_banquet_executioner':this.stageIndex===5?'mb6_sporewarden':this.stageIndex===6?'mb7_fungal_juggernaut':this.stageIndex===7?'mb8_royal_stinger':this.stageIndex===8?'mb9_season_keeper':this.stageIndex===9?'mb10_ancient_root_knight':'mb'+(this.stageIndex+1), mArt=this.textures.exists(mkey);
    const cx=this.boss?this.boss.x:this.player.x, cy=this.boss?this.boss.y:this.player.y;
    for(let i=0;i<n;i++){
      if(this.storyCanSpawn?.()===false)break;
      const ang=(i/n)*Math.PI*2+Phaser.Math.FloatBetween(-0.4,0.4), rad=190+Phaser.Math.Between(0,90);
      const ex=cx+Math.cos(ang)*rad, ey=cy+Math.sin(ang)*rad;
      let e=this.enemies.getFirstDead(false);
      if(!e) e=this.enemies.create(ex,ey,mArt?mkey:'e_brute');
      else { e.setTexture(mArt?mkey:'e_brute'); e.setActive(true).setVisible(true); if(e.body)e.body.enable=true; e.setPosition(ex,ey); }
      if(!e)continue;
      this.tagTaroEnemy?.(e);const c3Raster=mArt&&this.stageIndex>=10&&!!ASSET_SHEETS[mkey];
      const sc=!mArt?1.25:c3Raster?0.48:this.stageIndex===4?0.5:(this.stageIndex===5?0.46:(this.stageIndex===1?0.62:(mArt?0.8:1.25))); e.baseScale=sc; e._sqX=1; e._sqY=1; e.setScale(sc);
      const rr=!mArt?22:c3Raster?58:this.stageIndex===4?46:(this.stageIndex===5?42:(mArt?40:22)), off=!mArt?5:c3Raster?70:this.stageIndex===4?74:(this.stageIndex===5?78:(mArt?16:5)); e.setCircle(rr,off,c3Raster?90:off);
      e.isBoss=false; e.isMini=false; e.isElite=true;   // elite = ตายแล้วไม่ทริกเกอร์จบเวฟ
      e.hp=st.bossHp*0.6*this.bossHpMul(); e.maxhp=e.hp; e.spd=68; e.dmg=Math.round(st.bossDmg); e.xp=12; e.frozen=0; e._glacierLifeToken=(e._glacierLifeToken||0)+1;e._frostBurnStacks=0;e._trem=0;e._shock=0;e._frostBurnUntil=0;e._frostBurnPower=0;e._frostBurnTick=0; e._glacierFrost=0; e._glacierFrostAt=0; e._glacierBrittleUntil=0;e._mintImpale=0;e._mintImpaleAt=-Infinity;e._mintRuptureAt=-Infinity; e._glacierBurstAt=-Infinity; e._chill=0; e._chillAt=null; e.knock=0; e.phase3=false;
      e.shooter=false; e.bomber=false; e.acid=false; e.dasher=false; e.siege=false; e.dashState=null; e.bloomStacks=0; e.bloomUntil=0;
      if(mArt){ e.tintColor=null; e.clearTint(); } else { e.tintColor=st.tint; e.setTint(st.tint); }
      if(mkey==='mb10_ancient_root_knight'&&this.anims.exists(mkey+'_walk'))e.play(mkey+'_walk',true);else if(this.anims.exists(mkey+'_idle'))e.play(mkey+'_idle',true);else if(this.anims.exists((mArt?mkey:'e_brute')+'_walk')) e.play((mArt?mkey:'e_brute')+'_walk',true); else if(e.anims){ e.anims.stop(); e.setFrame(0); }
      this.applyBossInk?.(e);this.camWorld(e); this.vfxSpawnPoof(ex,ey);this.storySpawned?.();
    }
    this.screenShake(180,0.006);
  }
  tickDelveMods(dt){ const p=this.player; if(!p||!p.active)return; const now=this.elapsed||0;
    if(this.recipeHas('restless')){ const v=p.body?Math.hypot(p.body.velocity.x,p.body.velocity.y):0; this._stillT=v<25?(this._stillT||0)+dt:0;
      if(this._stillT>1){ this._rlAcc=(this._rlAcc||0)+dt; if(this._rlAcc>=0.25){ this._rlAcc=0; if(!(p.iframe>0)){ p.hp=Math.max(1,p.hp-p.maxhp*0.01); this.drawBars&&this.drawBars(); } p.setTint&&p.setTint(0xff7a5a); this.time.delayedCall(90,()=>p.active&&p.clearTint&&p.clearTint()); if(now-(this._rlMsgAt||0)>4){ this._rlMsgAt=now; this.floatText?.(p.x,p.y-60,'🏃 Keep moving!',0xff9b7a); } } } }
    if(this.recipeHas('shrink')){ if(!this._shz){ this._shz={x:p.x,y:p.y,t0:now}; this._shzG=this.camWorld(this.add.graphics().setDepth(-90000)); }
      const z=this._shz,r=Math.max(360,950-(now-z.t0)*6.5); z.r=r; const g=this._shzG; g.clear(); g.lineStyle(6,0xff4d6d,0.75); g.strokeCircle(z.x,z.y,r); g.lineStyle(2,0xffffff,0.35); g.strokeCircle(z.x,z.y,r-8);
      if(this.dist(p.x,p.y,z.x,z.y)>r){ this._shAcc=(this._shAcc||0)+dt; if(this._shAcc>=0.25){ this._shAcc=0; if(!(p.iframe>0)){ p.hp=Math.max(1,p.hp-p.maxhp*0.015); this.drawBars&&this.drawBars(); } if(now-(this._shMsgAt||0)>3){ this._shMsgAt=now; this.floatText?.(p.x,p.y-60,'⭕ Back inside!',0xff4d6d); } } } } }
  clearDelveMods(){ if(this._shzG){ this._shzG.destroy(); this._shzG=null; } this._shz=null; this._stillT=0; }
  spawnFinalBoss(){ if(this.texBossGate?.(()=>this.spawnFinalBoss()))return; if(this.smapWait?.('boss',()=>this.spawnFinalBoss()))return; if(this._dream&&(this.boss||this._dream.boss||this._dream.finished))return;   /* v8.3.167 รออาร์ตบอสที่โหลดตอนใกล้ใช้ */
    if(this.state==='play'&&this.stageIndex===12&&this.mcStory?.()&&this.mcGate?.('s15',()=>this.spawnFinalBoss()))return;if(this.state==='play')this.voiceBark?.('boss');   // v8.0.2 กระจกความทรงจำก่อนบอส C3-3
    if(!this.bossRush)this.rubyTip?.('boss',4200);
    if(this.state==='levelup'){this._queuedBossIntro='final';return;}
    if(this.state!=='play')return;
    if(this.usesStoryBudget?.()&&this._storyBudget&&!this._storyBudget.bossAdds){this._storyBudget.bossAdds=true;this._storyBudget.done=false;this._storyBudget.quota=this._storyBudget.spawned+[8,12,16][Math.min(2,Math.floor(this.stageIndex/5))];}
    if(this.stageIndex===4&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('story_final_hunger','FINAL ENCOUNTER','HUNGER’S MOUTH','The Crown Oven opens into a mouth — the Hunger’s root tip drinks the whole kitchen’s flavor',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===5&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('chapter2_cover','CHAPTER 2 · FIRST BLOOM',"ROOTMOTHER'S BUD",'The root tears open a first avatar of the Rootmother — only a fragment of the body growing deeper in the garden',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===6&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg7','CHAPTER 2 · HEART OF THE MARSH','MYCELIUM BEHEMOTH','Every fungal thread pulls tight — the whole marsh rises around one ancient heart',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===7&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg8','CHAPTER 2 · ROYAL FERMENT','FERMENT HORNET QUEEN','The protected flowers ring one final warning as violet crystal reaches the royal honey',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===8&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg9','CHAPTER 2 · BROKEN EQUINOX','CHRONOBLOOM ORCHID','The greenhouse clock strikes every season at once — the Orchid opens where time should have ended',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===9&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg10','CHAPTER 2 · THE ROOT THRONE','THE TRUE ROOTMOTHER','Every stolen memory returns to the living cathedral — the crown opens its heart for one final judgment',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===10&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg11','CHAPTER 3 · ASHEN SEEDFIELDS','THE HARVEST COLOSSUS','Every burned row rises at once — the harvest has become a single giant body',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===11&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg12','CHAPTER 3 · HOLLOW ORCHARD','THE HOLLOW BLOOM','Every flavor carved from the orchard blooms together into one hungry flower',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===12&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg13','CHAPTER 3 · GLASS GREENHOUSE','THE GLASS GARDENER','A thousand reflections turn toward you — the gardener chooses which future grows',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===13&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg14','CHAPTER 3 · THE SEED VAULT','THE SEEDWARDEN','The vault shakes as its last guardian lights every jar of crown seeds',()=>this.spawnFinalBoss());return;}
    if(this.stageIndex===14&&!this._finalStoryShown){this._finalStoryShown=true;this.playStoryPanel('bg15','FINAL CHAPTER · THE FIRST SEED','THE FIRST PLANTER','The throne turns. The one who wears the Crown finally looks at the Heart Seed',()=>this.spawnFinalBoss());return;}
    const st=STAGES[this.stageIndex]; this.mode='boss'; this.smapSeal?.();
    const ang=Math.random()*Math.PI*2, rad=Math.max(this.W,this.H)/this.viewZoom*0.55;
    const [bx,by]=this.smapBossAt?.('boss')||(typeof inMapPt==='function'?inMapPt:(x,y)=>[x,y])(this.player.x+Math.cos(ang)*rad,this.player.y+Math.sin(ang)*rad);
    const bkey=this.stageIndex>=10?'c3_boss'+(this.stageIndex-9):this.stageIndex===4?'boss5_sovereign':this.stageIndex===5?'boss6_rootmother':this.stageIndex===6?'boss7_mycelium_behemoth':this.stageIndex===7?'boss8_hornet_queen':this.stageIndex===8?'boss9_chronobloom_orchid':this.stageIndex===9?'boss10_true_rootmother':'boss'+(this.stageIndex+1);
    let b=this.enemies.create(bx,by,this.textures.exists(bkey)?bkey:'e_brute');
    if(!b){ b=this.enemies.getFirstAlive(); if(!b){ this.clearEnemies(); b=this.enemies.create(bx,by,this.textures.exists(bkey)?bkey:'e_brute'); } if(b){ b.setTexture(this.textures.exists(bkey)?bkey:'e_brute'); b.setActive(true).setVisible(true); if(b.body)b.body.enable=true; b.setPosition(bx,by); } }   // pool Full → รีไซเคิล/Cleared กันบอสเป็น null
    this.tagTaroEnemy?.(b);const isArt=this.textures.exists(bkey);
    const _fit=this.bossBodyFit(this.stageIndex,isArt,bkey),fScale=_fit.s; b.baseScale=fScale; b._sqX=1; b._sqY=1;
    this._bossLate=isArt||!this._texLateOn?null:{b,key:bkey,i:this.stageIndex,tint:st.tint,ep:this._artEpoch};   /* sheet still on its way → swapped in when it lands */
    b.setScale(fScale).setCircle(_fit.r,_fit.o,_fit.oy); b.isBoss=true; b.isMini=false;
    const _dIdx=Math.max(0,Math.min(DIFFS.length-1,(this.stageDiff||1)-1));   // 0=Normal 1=ยาก 2=นรก
    // Normal (ง่าย) = เลือด Fix ตายตัว Noneตัวคูณ (ไม่สเกลตามเลเวล/ความยาก) · ยาก = เริ่มคูณ · นรก = คูณโหดมาก
    const _bossScale=_dIdx===0?1.0:(_dIdx===1?this.bossHpMul()*this.diffMul().hp:this.bossHpMul()*this.diffMul().hp*1.6);
    const _bStoryC=[1,1.45,2.11,3.07,4.47,6.49,9.44,13.73,19.96,29.02,37.7,49,63.8,82.9,107.8];b.hp=(this.recipeMode?st.bossHp*(2.0+this.stageIndex*0.13)*1.75/0.9*realStageBossMul(this.stageIndex,this.recipeMode):STAGES[0].bossHp*2*1.75/0.9*(typeof STORY_HP_MUL==="number"?STORY_HP_MUL:1)*(this._pinnacleRun?159:_bStoryC[this.stageIndex]??_bStoryC[14]*Math.pow(1.578,this.stageIndex-14)))*_bossScale*(this.recipeMode?(this._amapNode?(this._amapNode.type==='boss'?2:this._amapNode.type==='elite'?1.5:1):1)*this.riftMul().hp*RECIPE_BOSS_HP*(1+0.25*((this._pact&&this._pact.boss)||0)):1);
    if(this.recipeMode&&this._amapNode&&!this._pinnacleRun){ const L=STAGES.length-1,ref=STAGES[L].bossHp*(2.0+L*0.13)*1.75/0.9*realStageBossMul(L,false),nm=this._amapNode.type==='boss'?2:this._amapNode.type==='elite'?1.5:1; b.hp=Math.max(b.hp,ref*DELVE_BOSS_FLOOR*nm*delveMul(this._amapNode.d||1).hp*(1+0.25*((this._pact&&this._pact.boss)||0))); }   /* v6.98 Delve boss ≥ C3-5 boss (owner: continuity) */ b.maxhp=b.hp;   // R10: เดิม diff1 ไม่คูณ diffMul → บอส Recipe/Rift ไม่สเกลตาม Tier เลย   // บอสใหญ่ HP: easy fix · hard/hell คูณ
    b.spd=94;   // เดิม 46 ช้าเกิน → บอสตามผู้เล่นไม่ทัน ลากออกนอกจอ = "Boss vanished" · เร่งให้เกาะติด
    b.dmg=Math.round(st.bossDmg*1.3*0.75/*v6.55.66 boss dmg*/*(this._powerGuide||this.getPowerGuide(this.stageIndex)).enemyDmg*this.diffMul().dmg);if(!this.recipeMode){const _sd=[1,1.082,1.171,1.267,1.371,1.483,1.605,1.736,1.879,2.033,2.199,2.38,2.689,3.038,3.433],_tk=18*1.3*(_sd[this.stageIndex]??_sd[14]*Math.pow(1.13,this.stageIndex-14))*(this._powerGuide||this.getPowerGuide(this.stageIndex)).enemyDmg*this.diffMul().dmg;b.dmg=Math.max(b.dmg,Math.round(_tk*1.5));} if(this._greed){ const gh=this.greedSum?.('bossHp')||0,gd=this.greedSum?.('bossDmg')||0; if(gh){ b.hp*=1+gh; b.maxhp=b.hp; } if(gd)b.dmg=Math.round(b.dmg*(1+gd)); }   /* v8.3.161 การ์ดโลภ Hungry Boss */   /* v7.8.66 D: บอสชน ≥ 1.5× Tank */ b.xp=30; b.frozen=0; b._glacierLifeToken=(b._glacierLifeToken||0)+1;b._frostBurnStacks=0;b._frostBurnUntil=0;b._frostBurnPower=0;b._frostBurnTick=0; b._glacierFrost=0; b._glacierFrostAt=0; b._glacierBrittleUntil=0;b._mintImpale=0;b._mintImpaleAt=-Infinity;b._mintRuptureAt=-Infinity; b._glacierBurstAt=-Infinity; b._chill=0; b._chillAt=null; b.knock=0; b.phase3=false; b.phase4=false;
    if(isArt){ b.tintColor=null; b.clearTint(); } else { b.tintColor=st.tint; b.setTint(st.tint); }
    b.shooter=false; b.bomber=false; b.acid=false; b.dasher=false; b.siege=false; b.dashState=null; b.myceliumBehemoth=this.stageIndex===6;b.hornetQueen=this.stageIndex===7;b.chronobloom=this.stageIndex===8;b.trueRootmother=this.stageIndex===9;
    b.atkCd=0.8; b.phase2=false;b._enraged=false;b._comboLock=false;b._phaseInvuln=0;b._phaseGateLocked=false;b._phaseShieldFx=null;b._phaseImmunePopAt=0;b.rage=null;b._rageBaseHp=0;b.rageCdMul=1; b.atks=this.stageIndex===0?['queen']:['slam','radial','aimed','charge','spiral','trap']; if(this.stageIndex>=1)b.atks.push('summon');
    b._drainMotion=this.stageIndex===1; b._drainMotionKind='boss'; b._breathe=0; b._baseScale=fScale;
    if(this.anims.exists(bkey+'_idle'))b.play(bkey+'_idle',true);else if(this.anims.exists(bkey+'_walk')){ b.play(bkey+'_walk',true); }else if(bkey==='boss6_rootmother'&&this.anims.exists('boss6_rootmother_idle'))(this.bossInkIdle?.(b)||b.play('boss6_rootmother_idle',true)); else if(b.anims){ b.anims.stop(); b.setFrame(0); }
    this.boss=b;this._bossEpoch=(this._bossEpoch||0)+1;b._big=null;b._bigHold=false;b._bigT=0;b._hq=null;b._hqBig=false;b._hqWait=0;b._tired=false;b._sq2=null;b._hqTold=0;b._said=false;b._sayAt=0;b._sayI=-1; this.camWorld(b);this.applyBossRage(b,false);if(this.recipeHas('twinboss'))this.time.delayedCall(900,()=>{if(this.state!=='play'||!this.boss)return;const g=this.spawnElite();if(g){g.hp*=6;g.maxhp=g.hp;g.setPosition(this.boss.x+120,this.boss.y);g.setScale((g.baseScale||1)*1.4);g.tintColor=0xb07aff;g.setTint(0xb07aff);this.showBanner('👥 Bodyguard','The boss brought a giant elite!',1600);}});this.bossUI.forEach(o=>o.setVisible(true));this.resetBossObjective();this._weakAcc=11;
    this.waveAlive=1; this.updateWaveText();
    if(this._pinnacleRun){ b.hp*=2; b.maxhp=b.hp; b.dmg=Math.round(b.dmg*1.4); b.spd=104; if(this.textures.exists('boss_pinnacle')){ if(b.anims)b.anims.stop(); b.setTexture('boss_pinnacle',0); b._pinnacleArt=true; b.tintColor=null; b.clearTint(); } else { b.tintColor=0x8a4dff; b.setTint(0x8a4dff); } b.setScale((b.baseScale||1.55)*1.25); b.baseScale=(b.baseScale||1.55)*1.25; b._baseScale=b.baseScale; }
    if(this._gateRun&&this.recipeMode&&this.gateBossSetup?.(b))return;   /* v8.3.132 Hunger Rift บอสยูนีค */
    if(this.delveGuardianBoss?.(b))return;   /* v8.3.81 Pinnacle Guardian ทุก 5 ชั้น */
    const _dvb=this.setupDelveBoss(b); if(_dvb){ if(this.bossName)this.bossName.setText('👹 '+(b.delveBoss==='warden'?'The Jelly Warden':'Madame Candlewick')+' · Floor '+this._amapNode.d); this.bossIntro(b,_dvb); return; }
    if(this._dream)this.dreamBossSetup(b);
    this.applyBossInk?.(b);this.bossIntro(b, this._pinnacleRun?'✦ THE LAST BITE · The Hunger Beneath':this._dream?.def?.kit?this._dream.def.boss:st.boss);this.storyCardBossHp?.(b);this.hardBossAffix?.(b);this.smapTorchBoss?.(b);
  }
