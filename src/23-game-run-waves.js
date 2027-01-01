  _busy(){ return this.state==='play'||this.state==='levelup'; }  // ยังเล่นอยู่ (levelup แค่พักชั่วคราว)

  /* ---------- STAGES / WAVES (Archero-style) ---------- */
  getPowerGuide(stageIndex){
    const st=STAGES[stageIndex]||STAGES[0],rating=Save.power(this.character),recommended=stageRecommendedPower(STAGES.indexOf(st),this.recipeMode?1:this.stageDiff),ratio=rating/recommended;
    // v6.55.17: ช่วยเฉพาะด่าน 1-2 · ด่าน 3+ = ของจริง ไม่ผ่อน และพลังเกินแนะนำ → ศัตรูถึกขึ้น (มีเพดาน)
    const gap=stageIndex<2?Phaser.Math.Clamp(1-rating/(stageIndex?160:130),0,0.60):0/* v8.3.255 โบนัสน้ำตาลช่วยผู้เล่นใหม่คิดจากค่าเดิม 130/160 */,assist=gap*0.32,over=stageIndex>=2&&!this._v83Run?Math.max(0,ratio-1):0;   /* v8.3.12 เจ้าของ: C1 ต่อเนื่อง ไม่เพิ่มเลือด/ดาเมจศัตรูเพราะพลังผู้เล่นเกินแนะนำ */
    /* v8.3.114 เจ้าของ: พลังผู้เล่นไม่มีผลกับความยากอีก (เลิกทั้งผ่อนมอน C1-1/C1-2 และมอนถึกเมื่อพลังเกิน) · POWER_SCALES_ENEMY=false */
    const k=typeof POWER_SCALES_ENEMY!=='undefined'&&POWER_SCALES_ENEMY;
    return{rating,recommended,ratio,enemyHp:k?(1-assist)*(1+Math.min(0.35,over*0.25)):1,enemyDmg:k?(1-assist*0.78)*(1+Math.min(0.20,over*0.15)):1,reward:1+gap*0.50,label:ratio>=1.15?'Above recommended':ratio>=0.90?'Ready':ratio>=0.70?'Challenging':'Underpowered'};
  }
  clearChapterDepth(){
    for(const o of this._chapterDepthObjs||[]){if(!o)continue;this.tweens.killTweensOf(o);if(o.active)o.destroy();}this._chapterDepthObjs=[];
  }
  buildChapterDepth(i){
    this.clearChapterDepth();this._chapter25D=i===5||i===6||i===7;if(!this._chapter25D||!this.textures.exists('ch2_prop_atlas'))return;
    const add=(x,y,frame,scale,depth,scroll,alpha,drift)=>{const o=this.camWorld(this.add.image(x,y,'ch2_prop_atlas',frame).setScale(scale).setDepth(depth).setScrollFactor(scroll).setAlpha(alpha));this._chapterDepthObjs.push(o);if(drift)this.tweens.add({targets:o,y:y+drift,x:x+drift*.25,duration:4200+Math.abs(x)%1700,yoyo:true,repeat:-1,ease:'Sine.inOut'});return o;};
    // back terraces → mid canopy → foreground leaves: parallax ต่างกันแต่None physics จึงเบาสำหรับมือถือ
    add(-720,-520,6,.92,-100001,.46,.24,18);add(680,-610,6,.82,-100001,.52,.20,-15);
    add(-900,120,1,.62,-400,.82,.34,22);add(920,-90,2,.56,-350,.86,.30,-18);
    add(-980,760,4,.92,1900,1.08,.48,-24);add(1030,720,4,.86,1880,1.06,.44,20);
    for(let k=0;k<5;k++){const fog=this.camWorld(this.add.image(-880+k*430,-620+k%2*760,'vfx_cloud_field').setTint(0x56e5bd).setScale(1.7+k*.12,.72).setAlpha(.055).setDepth(-200).setScrollFactor(.72+k*.045));this._chapterDepthObjs.push(fog);this.tweens.add({targets:fog,x:fog.x+180,y:fog.y-35,duration:7200+k*820,yoyo:true,repeat:-1,ease:'Sine.inOut'});}
  }
  // v5.51: placeholder ของตกแต่ง (วาดด้วย canvas ถ้ายังไม่มีอาร์ตจริง)
  makeDecorTexture(it){
    if(this.textures.exists(it.key))return; const S=128,ct=this.textures.createCanvas(it.key,S,S),c=ct.getContext();
    if(it.draw==='puddle'){ const g=c.createRadialGradient(64,70,6,64,70,60),col='#'+it.col.toString(16).padStart(6,'0'); g.addColorStop(0,col+'aa');g.addColorStop(0.7,col+'44');g.addColorStop(1,col+'00'); c.fillStyle=g; c.save();c.translate(64,70);c.scale(1,0.55);c.beginPath();c.arc(0,0,60,0,Math.PI*2);c.fill();c.restore(); c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(50,62,14,4,0,0,Math.PI*2);c.fill(); }
    else if(it.draw==='root'){ c.strokeStyle='#'+it.col.toString(16).padStart(6,'0');c.lineCap='round'; for(let k=0;k<3;k++){c.lineWidth=10-k*3;c.beginPath();c.moveTo(10+k*8,90-k*10);c.bezierCurveTo(40,60+k*12,80,110-k*14,120-k*6,70+k*12);c.stroke();} }
    else { if(it.base!=null){c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(64,104,40,12,0,0,Math.PI*2);c.fill();}
      if(it.glow){const g=c.createRadialGradient(64,64,4,64,64,56);g.addColorStop(0,'rgba(140,255,215,.55)');g.addColorStop(1,'rgba(140,255,215,0)');c.fillStyle=g;c.fillRect(0,0,S,S);}
      c.font='84px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(it.emoji,64,62); }
    ct.refresh();
  }
  buildDecor(i){
    this.clearDecor();this.buildStageLife?.(i); const cfg=STAGE_DECOR[i]; if(!cfg)return;
    cfg.items.forEach(it=>this.makeDecorTexture(it)); const tw=cfg.items.reduce((a,b)=>a+b.w,0);
    this._decor={cfg,tw,chunks:new Map(),pool:[],acc:1};
  }
  clearDecor(){this.clearStageLife?.(); const d=this._decor; if(!d)return; for(const arr of d.chunks.values())arr.forEach(o=>o.destroy()); d.pool.forEach(o=>o.destroy()); this._decor=null; }
  stageLifeNoise(n){const v=Math.sin(n*12.9898+78.233)*43758.5453;return v-Math.floor(v);} // Local visual seed never consumes gameplay RNG.
  stageLifeBudget(){
    const st=typeof Save==='undefined'?{}:Save.data?.settings||{},perf=typeof PERF==='undefined'?0:PERF.lvl;
    if(st.vfx===0||st.quality===1||perf>=2||this.hubMotionAllowed?.()===false)return 0;
    return this.mode==='boss'||this.boss?.active?2:perf>=1?3:6;
  }
  buildStageLife(i){
    this.clearStageLife();if(this._inTutorial||this.recipeMode||!Number.isInteger(i)||i<0||i>14)return;
    const profiles=this._stageLifeProfiles||(this._stageLifeProfiles=[
      ['dust',0xcdb588],['drip',0x8ababa],['ember',0xeeb16f],['snow',0xc8dce4],['dust',0xbca7c0],
      ['leaf',0xb4cfab,'dec_c21_leaf'],['spore',0xb9c9ae,'dec_c22_spore_puff'],['pollen',0xd3bd83,'dec_c23_pollen'],['leaf',0xc0bcac,'dec_c24_spring_petals'],['spore',0xb4a2bd],
      ['ash',0xaaa39c],['leaf',0xb1ab8a,'dec_c32_fallen_leaves'],['dust',0xb8cec2],['dust',0xd1c395],['spore',0xb8a6cb]
    ]);
    this._stageLife={stage:i,player:this.player,epoch:this._artEpoch||0,profile:profiles[i],clock:0,slots:[],props:[],scan:0};
    if(!this._stageLifeHook&&this.events?.once){this._stageLifeHook=true;this.events.once('shutdown',()=>{this.clearStageLife();this._stageLifeHook=false;});}
  }
  restoreStageLifeProps(u){for(const q of u?.props||[])if(q.o.active&&q.o._stageLifeBase===q.base)q.o.setRotation(q.base.rotation).setAlpha(q.base.alpha);if(u)u.props=[];}
  clearStageLife(){const u=this._stageLife;if(!u)return;this.restoreStageLifeProps(u);for(const q of u.slots)q.o.destroy();this._stageLife=null;}
  tickStageLife(dt){
    if(this.state!=='play'||!this.player?.active)return;
    let u=this._stageLife;if(u&&(u.player!==this.player||u.stage!==this.stageIndex||u.epoch!==(this._artEpoch||0))){this.clearStageLife();u=null;}
    if(!u){this.buildStageLife(this.stageIndex);u=this._stageLife;}if(!u)return;
    const budget=this.stageLifeBudget();if(!budget){for(const q of u.slots)q.o.setVisible(false);this.restoreStageLifeProps(u);u.scan=0;return;}
    if(u.budget!==budget){u.budget=budget;u.scan=0;}
    const span=Math.max(0,Math.min(.1,dt));u.clock+=span;u.scan-=span;
    const p=this.player,v=this.cameras?.main?.worldView,w=v?.width||this.W/(this.viewZoom||1)||400,h=v?.height||this.H/(this.viewZoom||1)||700,rect={x:v?.x??p.x-w/2,y:v?.y??p.y-h/2,w,h},profile=u.profile;
    const tex=profile[2]&&this.textures.exists(profile[2])?profile[2]:'vfx_glow';
    if(this.textures.exists(tex))while(u.slots.length<budget){const id=u.slots.length,o=this.camWorld(this.add.image(0,0,tex).setDepth(-99400).setVisible(false));if(tex==='vfx_glow')o.setTint(profile[1]);u.slots.push({o,id,phase:-1,cycle:0});}
    for(const q of u.slots){if(q.id>=budget){q.o.setVisible(false);continue;}
      if(q.o.texture.key!==tex){q.o.setTexture(tex);if(tex==='vfx_glow')q.o.setTint(profile[1]);else q.o.clearTint?.();}
      const phase=(u.clock+q.id*1.37)%8,alive=phase<4.5;
      if(q.phase<0||phase<q.phase||q.x==null||Math.abs(q.x-(rect.x+w/2))>w*.8||Math.abs(q.y-(rect.y+h/2))>h*.8){
        const seed=u.stage*97+q.id*19+(q.cycle++)*7;q.x=rect.x+w*(q.id%2?.84+.1*this.stageLifeNoise(seed):.06+.1*this.stageLifeNoise(seed));q.y=rect.y+h*(.08+.8*this.stageLifeNoise(seed+3));
      }q.phase=phase;
      const kind=profile[0],fall=kind==='drip'?18:kind==='snow'?7:kind==='leaf'?5:kind==='ash'?3:-4,x=q.x+Math.sin(phase*.8+q.id)*5,y=q.y+phase*fall;
      const clear=(x-p.x)**2+(y-p.y)**2<165**2||this.boss?.active&&(x-this.boss.x)**2+(y-this.boss.y)**2<220**2||this._wisp?.active&&(x-this._wisp.x)**2+(y-this._wisp.y)**2<120**2;
      if(!alive||clear||x<rect.x||x>rect.x+w||y<rect.y||y>rect.y+h){q.o.setVisible(false);continue;}
      const painted=tex!=='vfx_glow',size=painted?12:kind==='snow'?4:3,alpha=(painted?.18:.22)*Math.min(1,phase/.7,(4.5-phase)/.9);
      q.o.setPosition(x,y).setDisplaySize(size,painted?size:kind==='drip'?9:kind==='ember'?5:size).setRotation(painted?Math.sin(phase*.5+q.id)*.35:0).setAlpha(Math.max(0,alpha)).setVisible(true);
    }
    if(u.scan<=0){this.restoreStageLifeProps(u);u.scan=.5;const cap=budget===2?3:8;
      for(const arr of this._decor?.chunks?.values()||[]){for(const o of arr){const b=o._stageLifeBase;if(!o.active||o.visible===false||!b||o.x<rect.x||o.x>rect.x+w||o.y<rect.y||o.y>rect.y+h||!/(leaf|leaves|reed|grass|flower|petal|vine|root|lamp|glow|crystal|drip|puddle|spore)/.test(b.key))continue;u.props.push({o,base:b,phase:this.stageLifeNoise(o.x+o.y)*6.28});if(u.props.length>=cap)break;}if(u.props.length>=cap)break;}
    }
    for(const q of u.props){const o=q.o,b=q.base;if(!o.active||o.visible===false||o._stageLifeBase!==b)continue;
      const t=u.clock*.7+q.phase,pulse=/(lamp|glow|crystal|puddle|drip|spore)/.test(b.key),light=typeof Save==='undefined'||Save.data?.settings?.flash!==false;o.setRotation(b.rotation+(pulse?0:Math.sin(t)*(/root/.test(b.key)?.006:.025))).setAlpha(b.alpha*(pulse&&light?.94+.06*Math.sin(t):1));
    }
  }
  tickDecor(dt){
    this.tickStageLife?.(dt);
    const d=this._decor; if(!d)return; d.acc+=dt; if(d.acc<0.2)return; d.acc=0;
    const C=DECOR_CHUNK,px=this.player.x,py=this.player.y,view=Math.max(this.W,this.H)/(this.viewZoom||1),R=Math.ceil(view/C/2)+1,pcx=Math.floor(px/C),pcy=Math.floor(py/C),want=new Set(),half=WORLD/2;
    for(let cx=pcx-R;cx<=pcx+R;cx++)for(let cy=pcy-R;cy<=pcy+R;cy++){ if(cx*C>=half||(cx+1)*C<=-half||cy*C>=half||(cy+1)*C<=-half)continue; const k=cx+','+cy; want.add(k); if(d.chunks.has(k))continue;
      const rng=mulberry32((d.cfg.seed*73856093)^(cx*19349663)^(cy*83492791)),n=d.cfg.per[0]+Math.floor(rng()*(d.cfg.per[1]-d.cfg.per[0]+1)),arr=[];
      for(let j=0;j<n;j++){ let r=rng()*d.tw,it=d.cfg.items[0]; for(const q of d.cfg.items){r-=q.w;if(r<=0){it=q;break;}}
        const x=cx*C+rng()*C,y=cy*C+rng()*C,sc=(it.size/128)*(0.8+rng()*0.5),flip=rng()<0.5,rot=it.rot?rng()*6.28:(rng()-0.5)*0.2,al=0.78+rng()*0.2;
        if(Math.abs(x)>half-30||Math.abs(y)>half-30||Math.hypot(x,y)<(d.cfg.clearR||0))continue;
        let o=d.pool.pop(); if(!o)o=this.camWorld(this.add.image(0,0,it.key)); o.setTexture(it.key).setPosition(x,y).setScale(sc).setFlipX(flip).setRotation(rot).setAlpha(al).setDepth(-99500).setVisible(true);o._stageLifeBase={key:it.key,rotation:rot,alpha:al}; arr.push(o); }
      d.chunks.set(k,arr); }
    for(const [k,arr] of d.chunks){ if(want.has(k))continue; arr.forEach(o=>{o.setVisible(false);d.pool.push(o);}); d.chunks.delete(k); }
    const V=this.cameras?.main?.worldView;   /* v8.3.199 ของตกแต่งนอกจอไม่ต้องวาด (C2-4 ~210 ชิ้น) · ขอบ 220 px เผื่อเดิน/Dash ระหว่างรอบตรวจ 0.2 วิ */
    if(V&&V.width)for(const arr of d.chunks.values())for(const o of arr){ const off=o.x<V.x-220||o.x>V.right+220||o.y<V.y-220||o.y>V.bottom+220; if(o.visible===off)o.setVisible(!off); }
  }
  clearStageProps(){ this.smapEnd?.(); this.clearBiome&&this.clearBiome(); this.floorClear?.(); this.mwShadowClear?.(); this.clearDecor(); this.clearChapterDepth();if(this.decoProps)this.decoProps.clear(true,true); if(this.solidProps)this.solidProps.clear(true,true); }
  // จัดวาง props เป็น "Room" Waitบจุดเกิด (0,0) — เดินเรื่องด้วยเลย์เอาต์ที่ตั้งใจ ไม่ใช่พื้นลอย ๆ
  buildStageProps(i){
    this.clearStageProps();
    const add=(key,x,y,solid,sc,frame=0,depthOffset=0)=>{ if(!this.textures.exists(key))return; sc=sc||1;
      const physical=i===0&&key!=='nest_acid'&&key!=='nest_hole';
      if(solid||physical){ const s=this.solidProps.create(x,y,key,frame); this.camWorld(s); s.setScale(sc).setDepth(y+depthOffset).refreshBody();   /* v6.84.1 กันโผล่ค้างบน uiCam (แท็บเล็ต) */
        if(s.body){
          if(key==='nest_hole'){ // หลุมกลม → กล่องชนอยู่ตรงกลางคลุมเกือบทั้งปาก กันเดินทะลุทุกมุม
            const d=Math.max(24,Math.min(s.displayWidth,s.displayHeight)*0.72);
            s.body.setSize(d,d);s.body.setOffset((s.displayWidth-d)/2,(s.displayHeight-d)/2);
          }else{const bw=Math.max(24,s.displayWidth*0.72),bh=Math.max(18,s.displayHeight*0.34);s.body.setSize(bw,bh);s.body.setOffset((s.displayWidth-bw)/2,s.displayHeight-bh);}
        }
      }else{ const im=this.add.image(x,y,key,frame).setScale(sc).setDepth(y+depthOffset); this.camWorld(im); this.decoProps.add(im); }
    };
    const L=STAGE_PROPS[i]; if(!L)return;
    for(const p of L)add(p[0],p[1],p[2],p[3],p[4],p[5],p[6]);
  }
  startStage(i){this._rubyOnce=null;this._rubyEpoch=(this._rubyEpoch|0)+1;this.rubyHide?.(true);this._rubyQ=[];this._qfRun={};this._tipNew={};this.clearJewels?.();this._rawStones=0;this._seedLoot=null;this._gateSpd=1;if(this._gateRun?.seed)this.gateTele?.(false);this._gateRun?.aisles?.destroy?.();if(!this.recipeMode)this._gateRun=null;this._firstMoveAt=null;this._lastBanner=null;this._bnSeen=null;this._bnMoveT=-1;this._a23AudioAt=0;this._holdFire=false;this.time?.delayedCall?.(0,()=>this.stageMood?.(this.recipeMode||this.riftMode?null:i));this.voiceStop?.();this._popN=0;this._huntUsed=false;this.time?.delayedCall?.(0,()=>{this.skinSwap?.(true);this.cosSetup?.();});if(typeof VoiceActing!=='undefined')VoiceActing.preloadUnique?.(this);this.storyMusicStop?.();this._voiceSlipSeen=false;this._voiceLowHp=false;this._rubyLowHp=false;this._voiceLevelPending=this._voiceEvolvePending=false;this.time?.delayedCall?.(1600,()=>{if(this.state==='play'&&this.stageIndex===i)this.voiceBark?.('start');});this.stopHubMotion?.(); this._pathTeach=null; this._newSpecies=[]; try{ this._bestW=new Set(BESTIARY.filter(m=>bestiaryLv(m.id)>=BEST_MAX_TIER).map(m=>m.id)); }catch(e){ this._bestW=null; } if(!this._dreamRequested)this.rubyStoryAt?.(i);this._bossSayObj?.destroy();this._bossSayObj=null;this._lvlQueued=false;this._minHpPct=1;this._starRes=null;
    this.clearChapterCombatWave(true);
    this._c1Combat=null;this._situ=null;this.hungerHeraldClear?.();this._hgr=null;this.floorClear?.();this.mwShadowClear?.();if(this._rushOn){this._rushEnd=0;this.tickSugarRush();}
    this._feelRun=(this._feelRun||0)+1;this._wavePopAt=-1e9;this._koNow=0;this._v83Run=false;this._storyReplay=false;this._replayEvT=0;this._v83Mission=null;this.seasonEnvEnd?.();this._seasonEnv=null;this.smapEnd?.();
    this._a22Said={};
    this._forgeState=null;this._forgeLoot=Object.assign({},this.player&&this.player.forgeMods||{});this.clearCocoaCombat();const st=STAGES[i]; this.clearCrossroads(); this._xrNext=null; this._xrDuel=false; this.clearExitPortal(); this.clearBossObjects();this.clearWaveObjective(); this.clearPickups(true); this.clearOrbs(); this.stageIndex=i; this._fieldDrops=null;this._storyKillHeal=null;this._lifeOnKillCd=0;this._storyBudget=null;this._replayMeter=null;this._leadUsed=false;this._bountyLead=false;if(this.pipG)this.pipG.setVisible(true); this._seasonState=null; this._rootThrone=null; this.stageElapsed=0; this.boss=null; this.mode='breather'; this.waveIndex=0; this.waveAlive=0;this.moveSlowT=0;this.drainPull=null;
    this._runBoxes=[]; this._legendN=0; this._lootUp=0; this.greedClear?.(); this._greed=null; this._greedSeen=false; this._oath=null; this._oathDone=false; this._oathWant=false; this._runCurrency={}; this._preOpened=[]; this._gpLootMul=1; this._gpTeaT=0; this._charm=null; this._finEp=(this._finEp||0)+1; this.fieldItemClear?.();   // เคลียร์ไอเทม/กล่องค้างจากรอบก่อน + รีเซ็ตสะสมกล่อง/currency ของด่านนี้
    if(typeof Save!=='undefined')Save._threadMul=1;this.eliteAffixClear?.();this._bossZoom=1;this._uqZoom=1;this._uqNudgeAt=null;this._uqPunchAt=null;this.applyMainZoom();
    this.bossUI.forEach(o=>o.setVisible(false));
    // 🎓 Training Ground — พื้นที่เปล่าสำหรับสอนเล่น (ไม่มี props / ไม่มีเวฟ / พื้นหลังโล่ง) coach คุมการสปอนเอง
    if(this._inTutorial){ this.clearStageProps(); this.gridBg.fillColor=0x2e2740;
      if(this.bgTile&&this.textures.exists('train_floor')){ this.bgTile.setTexture('train_floor'); if(this.bgTile.setTileScale)this.bgTile.setTileScale(0.9); this.bgTile.setAlpha(1); }
      this._waveObjectiveBag=[]; this._powerGuide=this.getPowerGuide(0);
      this.player.setPosition(0,0).setVelocity(0,0);
      this.stageTxt.setText('🎓 Training Ground'); this.updateWaveText();
      this.showBanner('🎓 Training Ground','A safe empty space — Berry will teach you step by step',2600);
      Sfx.playStageBgm(1);   // v6.49.7: เดิม return ก่อนเล่นเพลง → tutorial เงียบ
      return;   // ไม่ตั้งเวฟ (coach เป็นคนสปอนมอนให้ลอง)
    }
    if(this._mouthRedRequest){this.hmRedStart();return;}
    if(this._dreamRequested){this.dreamStart();return;}
    this.bgTile?.setVisible?.(true);
    let objectivePool=Array.isArray(st.objectives)&&st.objectives.length?st.objectives:['survive','hunt','purge','capture'];objectivePool=this.c1FirstPool(objectivePool);this._waveObjectiveBag=Phaser.Utils.Array.Shuffle(objectivePool.slice());if(st.lead){ const b=this._waveObjectiveBag,k=b.indexOf(st.lead); if(k>=0){ b.splice(k,1); b.push(st.lead); this._leadUsed=true; } }   /* v8.1.82 ภารกิจ League ประจำด่านมาก่อน */
    Sfx.playStageBgm(i+1);
    this.gridBg.fillColor=st.grid;
    if(this.bgTile){ const bgKey='bg'+(i+1); if(this.bgTile.clearTint)this.bgTile.clearTint(); if(this.textures.exists(bgKey))this.bgTile.setTexture(bgKey);
      // v4.50: Chapter 2 bg (bg6-10) เป็นภาพฉากเต็มใบ ไม่ใช่ texture ต่อได้ (seamless) → ปูซ้ำแล้วเห็นลายนางฟ้าเรียงเต็มจอ
      //         แก้: ด่าน 1-5 (bg1-5) คงปูซ้ำ 1.12 เหมือนเดิม · Chapter 2 = ยืดภาพเดียวคลุมทั้งโลก (cover, ไม่ซ้ำ)
      if(i>=5&&i<10&&this.textures.exists(bgKey)){ const src=this.textures.get(bgKey).getSourceImage(),cover=Math.min(2,Math.max(WORLD/(src.width||WORLD),WORLD/(src.height||WORLD))); this.bgTile.tileScaleX=this.bgTile.tileScaleY=cover; }
      else this.bgTile.tileScaleX=this.bgTile.tileScaleY=1.12;
      const fk=FLOOR_KEYS[i]; if(fk&&this.textures.exists(fk)){ this.bgTile.setTexture(fk); this.bgTile.tileScaleX=this.bgTile.tileScaleY=0.8; } }   // v5.54 พื้น seamless จริงแทน bg (bg ยังใช้เป็นภาพ story panel)   // พื้นหลังโซนตามด่าน + คืน tileScale (เผื่อมาจาก Training Ground)
    this.buildStageProps(i);this.buildChapterDepth(i);this.smapStart?.(i);this.buildDecor(i);   // props หลัก + parallax 2.5D เฉพาะ Chapter 2
    this._powerGuide=this.getPowerGuide(i);const pg=this._powerGuide;
    const stageNo=st.chapterStage?('C'+(st.chapter+1)+'-'+st.chapterStage):(i+1),_d=this.diffMul();this._stageTxtAt=this.elapsed||0;this.stageTxt.setText(`Stage ${stageNo} · ${st.name} · ${_d.emoji}${_d.name} · Zone ${this.zoneLevel()}`);
    this.showBanner(`${st.emoji} Stage ${stageNo}: ${st.name}`, st.lore+' · ⚡ '+pg.rating+'/'+pg.recommended+' '+pg.label, 3000);
    this.updateWaveText();
    this.expSupplyApply?.();   /* v8.2.32 Expedition Supplies */
    this.charmApply?.();   /* v8.3.213 */
    if(this.bossRush){ this._finalStoryShown=true; this.stageTxt.setText(this._pinnacleRun?'✦ The Last Bite · The Hunger Beneath':'👑 Boss Rush '+(this._rushPos+1)+'/'+this._rushList.length+' · '+st.name);
      if(this._rushPos===0){ this._rushT0=this.elapsed||0; this.pendingLvl=(this.pendingLvl||0)+6; }
      if(this.pendingLvl>0)this.time.delayedCall(600,()=>{ if(this.state==='play'&&this.pendingLvl>0)this.openLevelUp(); });
      this.time.delayedCall(1400,()=>{ if(!this._busy())return; this.mode='bossWarning'; this.updateWaveText(); Sfx.bossWarn(); this.scheduleStageEvent(1600,'bossWarning',()=>this.spawnFinalBoss()); }); return; }
    if(this.recipeMode){ this.startRecipeRun(st); return; }
    if(this.usesReplaySurvival()){this.startReplayRun(st);return;}
    this._v83Run=i>=0&&i<15&&!this.riftMode&&!this._inTutorial&&!this.recipeMode&&!this.bossRush
      &&(typeof window==='undefined'||new URLSearchParams(window.location.search).get('combat83')!=='0');
    if(this._v83Run){
      /* v8.3.82 เจ้าของ 3 ธ.ค.: เล่นซ้ำด่าน Story = เล่นเหมือนครั้งแรก (เลิกหลอด+Bounty) · ภารกิจรองฉบับเต็ม · อีเวนต์สุ่ม 60–90 วิ · ข้ามฉากเล่าเรื่องก่อนบอส */
      this._storyReplay=!!(Save.data.stageMastery||{})[i]; if(this._storyReplay){ this._finalStoryShown=true; this._replayEvT=REPLAY_EV_MIN+Math.floor(Math.random()*(REPLAY_EV_MAX-REPLAY_EV_MIN+1)); }
      this._powerGuide=this.getPowerGuide(i);   /* v8.3.12 คิดใหม่หลังรู้ว่าเป็น C1 ต่อเนื่อง (ไม่สเกลตามพลังผู้เล่น) */
      this._c1Combat={deck:this.c1SideDeck(i),offered:new Set(),loot:new Map()};
      this._missionDeal=this.c1PreviewDeal?.(i)||null;this.updateWaveText();this.seasonEnvPick?.(i);
    }
    else this._missionDeal=MISSION_DECK&&!this.riftMode&&!this._inTutorial?this.missionDeckDeal?.():null;   /* v8.2.6 สำรับภารกิจ + แจกไพ่ */
    this.texMissionFree?.(false);   /* v8.3.167 คืนอาร์ตภารกิจที่ด่านนี้ไม่มีทางเจอ */
    if(this._missionDeal?.preview)this.time.delayedCall(700,()=>{ if(!this._busy())return; const go=()=>{ if(this._busy())this.startWave(0); }; if(this.prepareStageEncounter)this.prepareStageEncounter(go);else go(); });   /* v8.3.290 เจ้าของ: เลิกแจกการ์ดพร้อมกันต้นด่าน → เปิดทีละใบเมื่อเข้าห้อง (sitCardTick) */
    else if(this._missionDeal){ const deal=this._missionDeal; this.time.delayedCall(700,()=>{ const show=()=>{ if(this._busy())this.missionDealShow(deal,()=>{ this.sitCardFree?.(deal); if(this._busy())this.startWave(0); }); }; if(!this.sitCardPrep?.(deal,show))show(); }); }   /* v8.3.169 ใบ 117 */
    else this.time.delayedCall(1400,()=>{ if(this._busy()) this.startWave(0); });
  }
  // 📜 Recipe run (R2): ไม่มีเวฟ/มินิ · ฆ่าเติม Hunger Meter เต็ม → บอสโผล่ทันที · เคลียร์เร็ว=จบเร็ว · กันค้าง: ครบ RECIPE_HUNGER_CAP วิ บอสมาเอง
  warmStageTextures(idx,done){
    const list=this.stageRequiredKeys(idx).filter(k=>this.realTex(k)),token=this._runWatchN;
    if(!list.length){done();return;}window.GameLoader?.show?.('Preparing battle…',.9);
    const cam=this.cameras.main,c=this.add.container(cam.midPoint.x,cam.midPoint.y).setDepth(-1e6);let i=0;
    const step=()=>{if(token!==this._runWatchN){c.destroy(true);return;}c.removeAll(true);for(let n=0;n<12&&i<list.length;n++,i++)c.add(this.add.image(0,0,list[i]).setAlpha(.01).setScale(.05));if(i<list.length)setTimeout(step,16);else setTimeout(()=>{c.destroy(true);if(token===this._runWatchN)done();},32);};step();
  }

  usesReplaySurvival(){return !!(Save.data.stageMastery||{})[this.stageIndex]&&!this.storyReplayContinuous?.(this.stageIndex)&&!this._inTutorial&&!this.recipeMode&&!this.riftMode&&!this.bossRush;}
  storyReplayContinuous(i){ return i>=0&&i<15&&(typeof window==='undefined'||new URLSearchParams(window.location.search).get('combat83')!=='0'); }   /* v8.3.82 ด่าน C1–C3 เล่นซ้ำแบบต่อเนื่อง · หลอดเดิมเหลือไว้เฉพาะ ?combat83=0 */
  tickStoryReplayEvent(dt){ if(!this._storyReplay||this.mode!=='wave'||this.state!=='play')return; this._replayEvT-=dt; if(this._replayEvT>0)return; this._replayEvT=REPLAY_EV_MIN+Math.floor(Math.random()*(REPLAY_EV_MAX-REPLAY_EV_MIN+1)); this.triggerRecipeEvent?.(true); }
  startReplayRun(st){
    this.clearWaveObjective();this._finalStoryShown=true;if(this.pipG)this.pipG.setVisible(false);
    this._replayMeter={kills:0,goal:REPLAY_GOAL,time:0,miniTriggered:false,miniDone:false,done:false,nextEv:60+Math.floor(Math.random()*31),nextBounty:22,bounties:0};this._replayMission=null;
    this.waveIndex=0;this.scheduleStageEvent(1200,'breather',()=>this.beginReplaySwarm());
    this.showBanner('Replay · Survival rules','Defeat monsters to fill the meter · ⭐ Bounty missions pop up for extra loot · Miniboss at half, boss when full',3600);   // v7.8.91 บอกกฎ replay
  }
  beginReplaySwarm(){
    this.clearWaveObjective();this.mode='wave';this.startSurvivalWave(Math.max(1,this.waveIndex),false);this.updateWaveText();this.renderReplayProgress();
  }
  replayOnKill(e){const m=this._replayMeter;if(!m||m.done||this.mode!=='wave'||e.isBoss||e.isMini)return;m.kills=Math.min(m.goal,m.kills+(e.isElite?6:0.75));}
  renderReplayProgress(){
    const m=this._replayMeter;if(!m||m.done)return;const frac=Math.min(1,m.kills/m.goal),bw=Math.min(230,this.W-84);
    this.timeTxt.setText('Survival replay');this.waveObjTxt.setText('Stage progress · '+Math.floor(frac*100)+'%').setColor('#ffe08a').setVisible(true);
    this.waveObjBg.setVisible(false);this.waveObjBar.setVisible(false);this.replayProgressFrame.setVisible(true);this._pbTarget=frac;this.replayProgressFill.setVisible(frac>0);
  }
  /* v8.1.75 เจ้าของ: เล่นซ้ำไม่มีภารกิจ ไม่ตื่นเต้น → ภารกิจ Bounty สุ่มจากภารกิจของด่าน (ไม่เอา Survive/Fill) ทุก ~50–70 วิ · 45 วิ · สำเร็จ = น้ำพุของ + หลอด +8% · พลาด = ไม่เสียอะไร */
  replayBountyPool(){ const st=STAGES[this.stageIndex]||{},sm=(Save.data||{}).stageMastery||{},pool=(Array.isArray(st.objectives)&&st.objectives.length?st.objectives:['survive','hunt','purge','capture']).filter(t=>t!=='survive'&&t!=='fill'&&WAVE_OBJECTIVES[t]&&(t!=='grandmasPot'||sm[3])); return pool.length?pool:['hunt','capture']; }
  replayBountyTick(m){ const B=this._replayMission;
    if(B){ const o=this.waveObjective; if(!o||o!==B.o){ this._replayMission=null; m.nextBounty=m.time+50+Math.random()*20; return; }
      if(!o.done&&m.time>=B.until&&!this._crack){ this.clearWaveObjective(false,'timeout'); this._replayMission=null; m.nextBounty=m.time+50+Math.random()*20; this.showBanner?.('⭐ Bounty escaped','Another one will turn up soon',1400); } return; }
    if(this.state!=='play'||this.mode!=='wave'||this.waveObjective||(m.miniTriggered&&!m.miniDone)||m.kills>=m.goal*.94||m.time<(m.nextBounty||22))return;
    const pool=this.replayBountyPool(); let type=pool[Math.floor(Math.random()*pool.length)]; const stL=(STAGES[this.stageIndex]||{}).lead; if(stL&&!this._bountyLead&&pool.includes(stL)){ type=stL; this._bountyLead=true; } else if(MISSION_DECK){ const dk=this.missionDeckDraw(1,new Set(['survive','fill',stL]))[0]; if(dk){ type=dk; this.missionRoamArt?.([dk]); } } else if(type!=='hunt'&&Math.random()<MISSION_ROAM_CHANCE){ const rp=this.missionRoamPool?.()||[]; if(rp.length){ type=rp[Math.floor(Math.random()*rp.length)]; this.missionRoamArt?.([type]); } } m.bounties++;   /* v8.1.164 Bounty สุ่มจาก pool กลางด้วย */   /* v8.1.83 ภารกิจ League ของด่านเป็น Bounty แรก */
    const bt=(typeof LEAGUE_MISSIONS!=='undefined'&&LEAGUE_MISSIONS.includes(type))?70:45,go=()=>this.replayBountyStart(m,type,bt);   /* v8.3.187 ถามก่อนเริ่ม · Skip = รอ Bounty อันถัดไป */
    if(!this.missionAsk?.(type,{kind:'⭐ Bounty · loot fountain',sec:bt,src:'bounty'},()=>{ if(!this.waveObjective&&this.mode==='wave')go(); },()=>{ m.nextBounty=m.time+50+Math.random()*20; }))go(); }
  replayBountyStart(m,type,bt){
    this.setupWaveObjective(Math.max(1,this.waveIndex||1),{dur:40,forceType:type}); const o=this.waveObjective; if(!o){ m.nextBounty=m.time+30; return; }
    o._teleSrc='bounty'; o._telePath='bounty'; o.name='Bounty · '+o.name; this._replayMission={o,type,until:m.time+bt}; this.renderWaveObjectiveHUD?.(); Sfx.orderCue?.('wave_start',.4,.6); { const d0=o.desc; o.desc=bt+'s · finish it for a loot fountain'; const ok=this.missionIntro?.(o,!!o._armPad); o.desc=d0; if(!ok)this.showBanner?.('⭐ Bounty! '+WAVE_OBJECTIVES[type].emoji+' '+WAVE_OBJECTIVES[type].name,bt+'s · finish it for a loot fountain',2200); } }
  tickReplayProgress(dt){
    const m=this._replayMeter;if(!m||m.done)return;m.time+=dt;this.replayBountyTick?.(m); if(!this._replayMission)this.renderReplayProgress();
    if(this.mode==='wave'&&m.nextEv&&m.time>=m.nextEv&&this.state==='play'){ m.nextEv=m.time+60+Math.floor(Math.random()*31); this.triggerRecipeEvent?.(true); }   // v7.8.100 Lens of Interest Curve: เหตุการณ์สุ่มระหว่าง Replay
    if(!m.miniTriggered&&m.kills>=m.goal*0.5){
      m.miniTriggered=true;this.waveIndex=STAGES[this.stageIndex].miniAt;this.mode='miniWarning';this.updateWaveText();
      this.showBanner('Miniboss incoming','Defeat it, then continue filling the meter',2200);Sfx.bossWarn();this.scheduleStageEvent(2200,'miniWarning',()=>this.spawnMiniBoss());return;
    }
    if(m.miniDone&&m.kills>=m.goal){
      m.done=true;this.rubyVoiceReact?.('objdone',200);this.clearWaveObjective();this.mode='bossWarning';this.settleStoryBudget?.(true);this.updateWaveText();Sfx.bossWarn();
      this.showBanner('Progress complete','The boss is coming',1800);this.scheduleStageEvent(1600,'bossWarning',()=>this.spawnFinalBoss());
    }
  }
  recipeHungerGoal(){ return Math.round((260+((this._recipe&&this._recipe.tier)||1)*10)*(1+0.2*((this._pact&&this._pact.hunger)||0))*(this._gateRun?(typeof GATE_LEN==='number'?GATE_LEN:3):1)); }
  pactHealMul(){ return (this._dream&&this.recipeHas('pantry')?.5:1)*(this._oath==='restless'?0:1)*(this.ultActive?.()?.tier?.heal??1)*(this.recipeMode&&this._pact?Math.max(0,1-0.5*(this._pact.heal||0)):1); }   // R10: T16=246 (เดิม 310) เพราะมอนอึดขึ้นตาม tier อยู่แล้ว
  startRecipeRun(st){ this._domainRun=!!this._domainRequested; this._domainRequested=false; if(this._domainRun){ if(typeof domainSpendStone==='function'?domainSpendStone():((Save.data.hungerStones|0)>0&&Save.data.hungerStones--+1)){ Save.save(); } else this._domainRun=false; }   /* v8.3.132 Domain รับหินสีได้ */
    this.gateBegin?.();   /* v8.1.92 เจ้าของ: Hunger Stone = ห้องพิเศษ Hunger's Domain */
    const r=this._recipe; this._rushOn=false; const nd=r&&r.node!=null?amapNode(r.node):null; this.delveFloorSetup(nd);
    this.delveRunSetup(nd);
    this.delveFrail();
    this.stageTxt.setText((nd?'⛏ Floor '+nd.d:'📜 Recipe T'+r.tier)+this.delveRoomTag()+(this._pactHeat?' · 🔥'+this._pactHeat:'')+' · '+(nd?nd.emoji+' '+nd.name:st.name)); this.gateSetupRun?.();   /* v8.3.132 Hunger Rift: ป้ายด่าน + node สังเคราะห์ (หลังป้าย Delve) */
    this.time.delayedCall(1200,()=>{ if(!this._busy())return; const room=this.delveRoomOpen(nd);
      // v6.14 (B9): Starting Relic — เลือก relic 1 ชิ้นตอนเริ่มรัน Endgame
      const run=this._delveRun,relic=(n=0)=>this.time.delayedCall(n?500:900,()=>{ if(room&&(this._delveRun!==run||this.mode!=='wave'))return; if(room&&this.state!=='play'){ if(n<30)relic(n+1); return; } if(this._busy()&&this.state==='play'&&!(this.relics&&this.relics.length)){ if(this.offerRelic()&&!room)this.showBanner('🔮 Starting Relic','Choose one to shape this run',1800); } }); if(room)this.delveRoomIntro(nd,()=>relic()); else relic(); }); }
  /* v8.3.81 เจ้าของ 3 ธ.ค.: Delve สนุกเท่า Story — Streak (เคลียร์ node +1 ขั้น · +15%/ขั้น สูงสุด 5 · ตาย/ออกกลางทาง = 0) · Risk 0–3 · Shrine 1 ใน 3 · Situation · Gold Wave · node พิเศษ 4 แบบ · Guardian ทุก 5 ชั้น */
  /* ตั้งพื้น รส และตัวนับของห้อง (ห้องแรก + ห้องถัดไปในการดำเดียวกัน) */
  delveFloorSetup(nd){ this.clearDelveMods(); this._recipeMission=null; this._feastT=null; this._feastOn=null; this._waitMsgAt=0;
    this._amapNode=nd; this._amapInf=nd?amapInfluence(nd.id):{}; { const L=amapInfLayers(this._amapInf); if(L)this.time.delayedCall(2600,()=>this.showBanner('🍽 Flavor Boost '+amapInfText(this._amapInf),AMAP_FLAVORS.filter(f=>this._amapInf[f.id]).map(f=>f.eff).join(' · ')+' · rewards +'+Math.round(15*L)+'%',2600)); } if(nd){ this.clearStageProps&&this.clearStageProps(); if(this.bgTile&&this.textures.exists('train_floor')){ this.bgTile.setTexture('train_floor'); if(this.bgTile.setTileScale)this.bgTile.setTileScale(0.9); this.bgTile.setAlpha(1); this.bgTile.setTint(Phaser.Display.Color.HSLToColor(nd.hue/360,0.45,0.74).color); } if(this.stageTxt)this.stageTxt.setText(nd.emoji+' '+nd.name+' · Floor '+nd.d); } this.setupBiome(nd); this._finalStoryShown=true; this._hunger=0; this._hungerT=0; this._hungerDone=false; this._recipeEventDone=false; this._recipeEventN=0; this._recipeFillT=0; }
  delveRoomOpen(nd){ this.waveIndex=1; this.waveObjective=null; this.mode='wave'; this.startSurvivalWave(1);
      this.recipeSpawnMods(); this.waveTimer=99999; const room=this.delveRoomSetup(nd);   /* v8.3.237 */
      if(!room){ const ms=this._domainRun?'hungerDomain':nd&&nd.mission; this._recipeMission=ms?{type:ms,done:false}:null; if(ms){ this.setupWaveObjective(1,{dur:52,forceType:ms}); const d=WAVE_OBJECTIVES[ms]; this.showBanner('🎯 '+d.name+' + 🍽 Hunger','Fill the meter to call the boss · mission = bonus Sugar',2600); } else this.showBanner('🍽 Feed the Hunger Meter','Kill to fill it — the boss appears when it’s full',2400); }
      this.delveRunStart(nd);   /* v8.3.81 Situation · Gold · Shrine · node พิเศษ */
    return room; }
  delveRunSetup(nd){ this._delveRun=null; this._delveShrine=null; this._diveHome=false; this._bagLost=0; if(typeof Save!=='undefined'){ Save._threadMul=1; if(Save.data?.delveBag)this.delveBagClaim?.(); } if(!nd||this._pinnacleRun||!this.recipeMode||typeof Save==='undefined'||!Save.data)return null; const d=Save.data;
    delete d.delveStreak; delete d.delveRisk; delete d.delveLive;   /* v8.3.242 ยุบ Streak + Risk → ประตู */
    const run=this._delveRun={depth:(nd&&nd.d)|0,...delveRunBonus(1),hp:nd.type==='glaze'?DELVE_GLAZE_HP:1,deal:null,sugarAt:0}; if(!this._domainRun&&!this._gateRun)run.dive={n:1,path:[]};
    Save.save?.(); return run; }
  delveRunStart(nd){ const run=this._delveRun; if(!run||!nd)return;
    if(nd.type==='gauntlet'){ this.spawnInterval*=4; this.spawnBatch=1; this._feastT=1e9; run.gauntlet={n:0,live:null,t:3}; this.time.delayedCall(2600,()=>{ if(this._delveRun===run)this.showBanner('⚔️ Boss Gauntlet','No swarms — beat '+DELVE_GAUNTLET_N+' champions to call the boss',2200); }); }
    else this._c1Combat={deck:[],offered:new Set(),loot:new Map(),delve:true,delay:0,recent:[],sitK:0};
    this._goldWave=nd.type==='goldvault'||Math.random()<(typeof Events!=='undefined'?Events.goldChance(GOLD_WAVE_CHANCE):GOLD_WAVE_CHANCE); if(this._goldWave)this.goldWaveCue();
    if(nd.type==='delirium')this.time.delayedCall(4200,()=>{ if(this._delveRun===run)this.showBanner('🌫️ Deep Fog','The fog rolls in again · hunt marked Fog Wraiths for bonus loot',2200); });
    this.time.delayedCall(2400,()=>this.delveOfferShrine(run,0)); }
  delveOfferShrine(run,tries){ if(!run||run!==this._delveRun||run.shrineAsked||this.mode!=='wave')return; if(this.state!=='play'||this._forcedOpts){ if(tries<40)this.time.delayedCall(700,()=>this.delveOfferShrine(run,tries+1)); return; }
    run.shrineAsked=true; this._forcedOpts=DELVE_SHRINE.map(s=>({type:'shrine',key:'shrine_'+s.id,lvl:1,max:1,kind:'Hollow Shrine',color:0x7fe3d0,emoji:s.emoji,iconKey:'dv_shrine_'+s.id,title:s.name,desc:s.desc+'\n⛩️ Lasts for this dive',short:s.desc,apply:()=>this.delveShrinePick(s.id)}));
    this._relicPick=true; this.pendingLvl=(this.pendingLvl||0)+1; this.openLevelUp(); }
  delveShrinePick(id){ this._delveShrine=id; const p=this.player,s=DELVE_SHRINE.find(q=>q.id===id); if(id==='reach'&&p){ p.atkRangeMul=(p.atkRangeMul||1)*1.45; p.baseSpeed=(p.baseSpeed||200)*1.2; } if(s)this.showBanner?.('⛩️ '+s.emoji+' '+s.name,s.desc,1700); }
  delveChainBurst(e){ const now=this.elapsed||0; if(!e||this._dvChainBusy||now-(this._dvChainAt??-9)<0.15)return; this._dvChainAt=now; this._dvChainBusy=true; try{ this.explodeAt?.(e.x,e.y,95,Math.max(1,Math.round((e.maxhp||20)*0.35))); }finally{ this._dvChainBusy=false; } }
  delveGauntletTick(dt){ const G=this._delveRun?.gauntlet; if(!G)return; if(G.live&&G.live.active&&G.live._gauntlet)return; G.live=null; if(G.n>=DELVE_GAUNTLET_N)return; G.t-=dt; if(G.t>0)return; G.t=2.5;
    const e=this.spawnElite?.(); if(!e){ G.t=1; return; } G.n++; if(this.eliteBig)this.eliteBig(e,8); else { e.hp*=8; e.maxhp=e.hp; } e._gauntlet=true; e.tintColor=0xff7a6a; e.setTint?.(0xff7a6a); e.setScale?.((e.baseScale||1)*1.5); G.live=e;
    this.showBanner('⚔️ Champion '+G.n+'/'+DELVE_GAUNTLET_N,'Defeat it to call the next one',1600); this.screenShake?.(160,.006); }
  delveDeliriumTick(dt){ if(this._amapNode?.type!=='delirium'||this.waveObjective||typeof WAVE_OBJECTIVES==='undefined'||!WAVE_OBJECTIVES.cleanAir){ this._dlrT=0; return; } this._dlrT=(this._dlrT||0)+dt; if(this._dlrT<6)return; this._dlrT=0;
    this._recipeMission={type:'cleanAir',done:false}; this.setupWaveObjective(1,{dur:52,forceType:'cleanAir'}); }
  delveSitSchedule(d){ const nd=this._amapNode; if(!nd||this._hungerDone||this.mode!=='wave')return; const S=d.sit; if(S&&(S.state==='pending'||S.state==='active'))return;
    const room=this.delveRoom(),at=room?DELVE_ROOM.sitAt:nd.type==='goldvault'?DELVE_VAULT_SIT_AT:DELVE_SIT_AT,k=d.sitK|0; if(k>=at.length||this._hunger<this.recipeHungerGoal()*at[k])return; d.sitK=k+1;
    const def=room&&room.sits[k]||this.delveSitPick(d); this._situ=null; if(def&&def.sp){ d.sit=null; this._situ={id:def.sp.id,w:this.waveIndex,t:0,left:0,warned:false,acc:0}; this.showBanner?.(def.sp.emoji+' '+def.name,def.hint,1500); return; }   /* v8.3.240 การ์ดพิเศษ 4 ใบเหมือน Story */
    if(def)d.sit={def,wave:this.waveIndex,state:'pending',delay:1.5,id:(d.sitN=(d.sitN||0)+1),marks:new Map(),left:C1_SIT_SEC,hit:false}; }
  delveSitPick(d){ if(typeof SIT_POOL==='undefined'||!SIT_POOL.length)return null; const nd=this._amapNode,vault=!d.special&&nd&&nd.type==='goldvault',seen=d.sitSeen||[],ok=s=>(!vault||s.pattern==='Pinata Parade'||s.pattern==='Golden Caravan');
    /* v8.3.240 เจ้าของ: กองและเรทรายใบเดียวกับ Story (แต้มอัปการ์ดมีผล · การ์ดพิเศษ 4 ใบออกในห้องภารกิจ/Feast) · คง Legend/Mythic ×2 ตั้งแต่ชั้น 10 */
    let avail=SIT_POOL.filter(s=>ok(s)&&!seen.includes(s.id)); if(!avail.length)avail=SIT_POOL.filter(ok); if(!avail.length)return null;
    const deep=((d.depth??(nd&&nd.d))||0)>=DELVE_MYTHIC_DEPTH,mul=k=>typeof cardRankMul==='function'?cardRankMul(k):1,w=avail.map(s=>{ const r=s.rarity||'common'; return (CARD_RATE[r]||1)*((r==='mythic'||r==='legend')&&deep?2:1)*(typeof Events!=='undefined'?Events.luckyMul(r):1)*mul('sit:'+s.id); });
    if(d.special&&typeof SITU_SPECIAL!=='undefined')for(const s of SITU_SPECIAL)if(!seen.includes(s.id)){ avail.push({id:s.id,name:s.name,hint:s.hint,rarity:'epic',sp:s}); w.push(situRate(s.id)*100); }
    let roll=Math.random()*w.reduce((a,b)=>a+b,0),i=0; for(;i<avail.length-1;i++){ roll-=w[i]; if(roll<=0)break; } const c=avail[i]; d.sitSeen=[c.id,...seen].slice(0,6); return c; }
  delveNodeRewards(nd,dr,mid=false){ const d=Save.data,run=this._delveRun,got=[]; this.streakClearCue?.();   /* v8.3.85 🔥 Daily Streak */
    if(nd.type==='glaze'){ Save.addCurrency('glaze',2); Save.addCurrency('crown',1); got.push('🔷 💎×2 👑×1'); }
    if(nd.type==='gauntlet'){ this.grantGear('rare'); this.grantGear('epic'); got.push('⚔️ Rare + Epic gear'); }
    if(nd.type==='goldvault'){ const n=Math.round((150+nd.d*20)*dr); this.sugarStage+=n; for(const t of ['rare','rare','epic'])this.grantGear(t); got.push('🎰 🍬 +'+n+' · 3 gear'); }
    if(delveGuardianFloor(nd.d)){ Save.addCurrency('crown',1); this.grantGear(nd.d>=10?'legend':'epic'); const gd=d.delveGuard||(d.delveGuard={}),nb=!gd[nd.d]; gd[nd.d]=1; got.push('✦ Guardian 👑×1 · '+(nd.d>=10?'Legend':'Epic')+' gear'+(nb?' · 🏅 Floor '+nd.d+' badge':'')); }
    if(!mid){ const add=this.delveDealSugar(); if(add>0)got.push(run.deal.emoji+' 🍬 +'+add+' bonus'); }
    if(typeof Save!=='undefined'&&!mid)Save._threadMul=1;
    Save.save(); if(got.length&&!mid)this.time.delayedCall(6600,()=>this.showBanner('⛏ Root Hollow rewards',got.join(' · '),2800)); }
  /* ===== v8.3.237 Delve เฟส 1: ตัวคุมห้อง =====
     ห้อง (DELVE_ROOM.types) เท่านั้น · Trial/Siege/Gauntlet/Delirium/ห้องสมบัติ/บอส/Rift/Pinnacle/Domain ใช้กติกาเดิม
     _hunger ในห้องภารกิจ = ความคืบหน้าห้อง (0–99%) ให้การ์ดสถานการณ์/เหตุการณ์/คำสาปทำงานตามเดิม · ถึง 100% เมื่อภารกิจจบหรือหมดเวลา */
  delveRoom(){ return this.recipeMode&&!this._pinnacleRun&&!this._gateRun&&!this._domainRun&&this._delveRun?.room||null; }
  delveRoomSetup(nd){ const run=this._delveRun; if(!run||!delveRoomKind(nd)||this._domainRun||this._gateRun||this._pinnacleRun)return null; const type=nd.mission||null;
    run.room={type,t:0,limit:DELVE_ROOM.limit+DELVE_ROOM.appetite*atlasLv('appetite')-DELVE_ROOM.ravenous*(this._pact?.hunger||0),round:1,rounds:DELVE_ROOM.rounds[type]||1,next:DELVE_ROOM.open,I:0,mini:false,done:false,late:false,sits:[]};
    if(type)this.missionTexNeed?.([type]); return run.room; }
  /* แถบเปิดห้องเดียวแทนแบนเนอร์ที่ซ้อนกัน + การ์ดสถานการณ์ 2 ใบ */
  delveRoomIntro(nd,done){ const run=this._delveRun,R=run?.room; if(!R){ done(); return; } const seen={sitSeen:this._c1Combat?.sitSeen||[],special:true};
    for(let i=0;i<DELVE_ROOM.sitAt.length;i++){ const q=this.delveSitPick(seen); if(q)R.sits.push(q); } if(this._c1Combat)this._c1Combat.sitSeen=seen.sitSeen;
    this.delveSitShow(R.sits,()=>{ if(this._delveRun!==run)return; this.delveRoomBanner(nd,R); done(); }); }
  delveRoomBanner(nd,R){ const run=this._delveRun; { const d=R.type&&WAVE_OBJECTIVES[R.type],k=nd.flavor?.id,bits=[delveDeep(nd)?DELVE_DEEP.hint[k]:DELVE_TRICK.hint[k]].filter(Boolean); if(run.deal)bits.unshift(run.deal.emoji+' '+run.deal.bad);
      this.showBanner(d?d.emoji+' '+d.name:'🍖 Feast room',bits.join(' · '),2600); } }
  delveSitShow(defs,done){ if(!defs.length||!this.add?.container||!this.camUI||!this.W){ done(); return; } defs=defs.map(s=>({...s,art:s.art||(typeof sitCardArt==='function'?sitCardArt(s.id):null)})); const deal={labels:Object.assign({},defs)},run=this._delveRun;
    const go=()=>{ if(this._delveRun!==run||this.state==='menu'||this.state==='over')return; if(this.state!=='play'){ this.time.delayedCall(300,go); return; }
      const W=this.W,H=this.H,cw=Math.min(116,(W-52)/2),ch=Math.round(cw*1.35),cy=Math.round(H*.42),L=this.camUI(this.add.container(0,0).setDepth(119)); L.setScrollFactor?.(1); this._dealL=L; this.physics.pause(); this.state='cinematic';
      L.add(this.add.rectangle(0,0,W,H,0x0b0612,.78).setOrigin(0)); L.add(this.add.text(W/2,cy-ch/2-26,'Coming up in this room',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'15px',color:'#ffe08a',stroke:'#24172c',strokeThickness:4,backgroundColor:'#241a33',padding:{x:14,y:6}}).setOrigin(.5));
      const cards=defs.map((s,i)=>{ const c=this.add.container(W/2+(i-(defs.length-1)/2)*(cw+14),cy).setScale(0,1),rm=(typeof SIT_RARITY_META!=='undefined'&&SIT_RARITY_META[s.rarity||'common'])||{bar:0x8fd9ff},g=this.add.graphics();
        g.fillStyle(0x241a33,1).fillRoundedRect(-cw/2,-ch/2,cw,ch,10); g.lineStyle(3,rm.bar||0x8fd9ff,1).strokeRoundedRect(-cw/2,-ch/2,cw,ch,10);
        const a=s.art&&this.realTex?.(s.art[0])?this.add.image(0,-ch*.16,s.art[0],s.art[1]).setDisplaySize(cw*.7,cw*.7):this.add.text(0,-ch*.16,s.sp?.emoji||(typeof C1_SIT_EMOJI!=='undefined'&&C1_SIT_EMOJI[s.pattern])||'⚔️',{fontSize:Math.round(cw*.4)+'px'}).setOrigin(.5);
        const nm=this.add.text(0,ch*.18,s.name||'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#ffffff',align:'center',stroke:'#1a1224',strokeThickness:2,wordWrap:{width:cw-10},lineSpacing:-2}).setOrigin(.5,0); this.dealNameFit?.(nm,cw-8,ch*.29);
        c.add([g,a,nm]); L.add(c); this.tweens.add({targets:c,scaleX:1,duration:260,delay:120+i*220,ease:'Back.out'}); this.time.delayedCall(120+i*220,()=>{ try{ Sfx.playFile?.('sfx_a25_card_flip_'+(i+1),.6,1); }catch(e){} }); return c; });
      let fin=false; const t0=this.time.now,finish=()=>{ if(fin)return; fin=true; this._finishDeal=null; this.input?.off?.('pointerdown',tap); this.tweens.add({targets:L,alpha:0,duration:220,onComplete:()=>{ L.destroy(); if(this._dealL===L)this._dealL=null; this.sitCardFree?.(deal); }}); if(this.state==='cinematic'){ this.state='play'; this.physics.resume(); } done(); },tap=()=>{ if(this.time.now-t0>700)finish(); };
      this._finishDeal=finish; this.input?.on?.('pointerdown',tap); this.time.delayedCall(2400,()=>{ if(this._dealL===L)finish(); }); };
    if(!this.sitCardPrep?.(deal,go))go(); }
  /* ระดับมอนตามความคืบหน้า: เบา → ผสม → ครบทุกชนิด + Elite (ใช้ทุกโหมด Delve ยกเว้น Gauntlet) */
  delvePhaseAt(f){ return f<DELVE_ROOM.phase[0]?0:f<DELVE_ROOM.phase[1]?1:2; }
  delvePhaseTick(f){ const run=this._delveRun; if(!run||run.gauntlet||this._gateRun||this._domainRun||this._pinnacleRun)return; const k=this.delvePhaseAt(f); if(k<=(run.phase|0))return; run.phase=k; const sw=this.swarmAcc,run0=this.spawnAcc;
    this.setupSpawnRates([1,3,4][k]); this.recipeSpawnMods(); this.waveAllowsElite=k===2; this.swarmAcc=sw; this.spawnAcc=run0; if(k===2)this.eliteAcc=Math.min(this.eliteAcc,3); }
  recipeSpawnMods(){ const horde=this.recipeHas('horde'),fi=this._amapInf||{}; this.spawnInterval*=(horde?0.5:0.7)*(1-0.15*((this._pact&&this._pact.horde)||0)); this.spawnBatch+=horde?2:1; if(fi.sweet){this.spawnInterval*=1-0.08*fi.sweet; this.spawnBatch+=fi.sweet>=2?1:0;} if(fi.sour&&this.eliteEvery)this.eliteEvery*=1-0.15*fi.sour;
    this.maxLive=Math.min(this.maxLive+10,110); if(this.recipeHas('elitepack')&&this.eliteEvery){this.eliteEvery*=0.4;this.eliteAcc=Math.min(this.eliteAcc||0,this.eliteEvery);} }
  delveRoomMissionStart(R){ const was=this._sigForceFull; this._sigForceFull=true; this._recipeMission={type:R.type,done:false}; try{ this.setupWaveObjective(1,{dur:52,forceType:R.type}); }finally{ this._sigForceFull=was; }
    const o=this.waveObjective; if(o){ if(DELVE_ROOM.sec[R.type])o.target=DELVE_ROOM.sec[R.type]; if(R.type==='cleanAir')o.desc='Survive '+o.target+'s · step on mirror shards — each hides a Fog Wraith (+'+Math.round(FOG_WRAITH_PCT*100)+'% reward)'; this.renderWaveObjectiveHUD?.(); } R.on=true; R.gap=0; }
  delveRoomFrac(R){ const o=this.waveObjective,p=R.type==='hungersMouth'||!o||o.done?0:Math.min(1,(o.progress||0)/Math.max(1,o.target||1))*(R.type==='grandmasGolem'?.6:1); return Math.max(R.t/DELVE_ROOM.span,(R.round-1+p*.95)/R.rounds); }
  /* คืน true = ห้องภารกิจคุมเวลาเอง (ไม่ใช้หลอดจากการฆ่า) */
  delveRoomTick(dt){ const R=this.delveRoom(); if(!R)return false; const goal=this.recipeHungerGoal();
    if(R.type&&!R.done){
      if(!R.on){ R.next-=dt; if(R.next<=0)this.delveRoomMissionStart(R); }
      else { R.t+=dt; if(!this.waveObjective)R.gap+=dt; if((R.t>=R.limit&&!this._crack)||R.gap>1){ R.late=true; R.done=true; this._recipeMission=null; this.clearWaveObjective?.(true,'timeout'); this.showBanner('⏳ Time’s up!','The boss is here · boss loot halved',1900); } }
      if(R.t>0||R.round>1)R.I=Math.max(R.I,Math.min(.999,this.delveRoomFrac(R))); }
    if(R.type)this._hunger=goal*(R.done?1:R.I); const f=Math.min(1,this._hunger/goal);
    if(!R.mini&&!R.done&&f>=DELVE_ROOM.mini&&f<1&&this._hungerT>=DELVE_ROOM.miniMin&&this.state==='play'&&!(this.boss&&this.boss.active)){ R.mini=true; this.delveRoomMini(R); }
    return !!R.type; }
  /* มินิบอสเดินเข้ามากลางภารกิจ · โหมดยังเป็น wave ภารกิจและฝูงไม่หยุด · เลือด = 25% ของบอสชั้นนั้น */
  delveRoomMini(R){ this.spawnMiniBoss(); this.mode='wave'; const b=this.boss; if(!b||!b.active||!b.isMini)return; const L=STAGES.length-1,ref=STAGES[L].bossHp*(2.0+L*0.13)*1.75/0.9*realStageBossMul(L,false),hp=ref*DELVE_BOSS_FLOOR*delveMul(this._amapNode?.d||1).hp*DELVE_ROOM.miniHp;
    const to=Math.max(b.maxhp,hp)*this.delveDiveMul('hp'); if(to>b.maxhp){ if(b._rageBaseHp)b._rageBaseHp*=to/b.maxhp; b.maxhp=b.hp=to; } b.dmg=Math.round((b.dmg||0)*this.delveDiveMul('dmg')); this.updateWaveText?.(); }
  delveRoomMiniDown(){ if(!(this.delveRoom()?.mini||this.delveDive()?.mini)||this.mode!=='wave')return false; this.boss=null; this.bossUI?.forEach?.(o=>o.setVisible(false)); Sfx.bgmIntense?.(false); Sfx.playStageBgm?.(this.stageIndex+1); return true; }
  /* ถ้ามินิบอสยังอยู่ รอล้มก่อน (ไม่ให้มีสองหลอดเลือด) · v8.3.240 เจ้าของ: ห้องยาวอย่างน้อย 75 วิ (นับจากเริ่มห้อง) และมินิบอสมาก่อนบอสเสมอ */
  delveRoomWait(){ const R=this.delveRoom()||(this._delveRun?.gauntlet?null:this.delveDive()); return R&&!R.late?Math.max(0,DELVE_ROOM.min-(this._hungerT||0)):0; }
  delveRoomBossHold(){ const R=this.delveRoom(),D=R?null:this.delveDive(); if(D&&!D.mini&&this.delveRoomWait()>0){ if(D.said!==D.n){ D.said=D.n; this.showBanner('🍽 Hunger Meter full!','Level up — the next fight starts in '+Math.ceil(this.delveRoomWait())+'s',2000); } return true; } if(!R)return false; const mini=!!(this.boss&&this.boss.active&&this.boss.isMini),left=this.delveRoomWait();
    if(!R.mini&&!mini&&this.state==='play'&&this._hungerT>=DELVE_ROOM.miniMin){ R.mini=true; this.delveRoomMini(R); if(this.boss&&this.boss.active)return true; }
    if(left>0){ if(!R.waitSaid){ R.waitSaid=true; if(left>3)this.showBanner(R.type?'✅ Mission complete':'🍽 Hunger Meter full!','Level up — '+(this.delveDiveLast?.()??true?'the boss comes':'the doors open')+' in '+Math.ceil(left)+'s',2000); } return true; }
    if(!mini)return false; if(!R.said){ R.said=true; this.showBanner('💢 Finish the miniboss',''+(this.delveDiveLast?.()??true?'The boss comes right after':'Then the doors open'),1500); } return true; }
  delveRoomMissionDone(o,outcome){ const R=this.delveRoom(); if(!R||!R.type||R.done)return false; o.done=true;
    if(R.round<R.rounds){ this.clearWaveObjective(false,outcome); R.round++; R.on=false; R.next=DELVE_ROOM.gap[R.type]||2; this.showBanner('✅ Part '+(R.round-1)+'/'+R.rounds+' done','The next one opens in a moment',1500); return true; }
    const bn=Math.round((20+((this._amapNode&&this._amapNode.d)||1)*4)*this.diffMul().reward*(this._goldWave?2:1)*(o._fogMul||1)); this.sugarStage+=bn; this.sugarRun+=bn; o._teleSugar=(o._teleSugar||0)+bn; this.missionLootBurst?.(o,bn); this.clearWaveObjective(false,outcome);
    if(this._recipeMission)this._recipeMission.done=true; R.done=true; this.runSugarTxt?.setText?.('🍬 '+this.sugarRun); this.screenFlash?.(0xffe08a,.25,240); this.screenShake?.(220,.008); if(!['capture','hunt','purge'].includes(o.type))Sfx.clear?.(); return true; }
  /* ของระเบิดตอนล้มบอส Delve: ตารางเดียวกับ Story ง่าย/กลาง/ยาก ตามชั้น 1–9 / 10–19 / 20+ · หมดเวลา = ครึ่งเดียว */
  delveBossLoot(){ const nd=this._amapNode,run=this._delveRun; if(!nd||!run||this._pinnacleRun||this._gateRun||this._domainRun)return null; const d=nd.d||1,T=BOSS_BOMB[d<10?1:d<20?2:3],late=!!run.room?.late,X=run.dive&&run.dive.n>=DELVE_DIVE.rooms?DELVE_DIVE.boss:1,half=n=>late?Math.floor(n/2+Math.random()*.999):n,n=half(T.gear)*X,si=this.stageIndex||0,ch=Math.min(2,Math.floor(si/5));
    if(!this._runBoxes)this._runBoxes=[]; const epic=Math.min(.6,.12+d*.02); for(let k=0;k<n;k++)this._runBoxes.push((Math.random()<epic?'epic':'rare')+'+3'); const sugar=Math.max(1,Math.round([8+si*2,15+si*4,25+si*6][ch]*(this.diffMul?.().reward||1)*(late?.5:1)*X)); this.sugarStage+=sugar; this.sugarRun+=sugar;
    this.delveBagSave?.(true);   /* v8.3.284 บอสล้มแล้ว = จดถุงเต็มทันที (ปิดแอปช่วงฉากชนะเคยได้ครึ่งเก่าและกล่องหาย) */
    return this._bossLoot={boxes:n,sugar,piles:Math.min(30,(late?Math.round(T.piles/2):T.piles)*X),thread:0,bag:run.dive&&run.dive.n>1?this.sugarStage:0}; }
  /* ===== v8.3.240 Delve เฟส 2A: ดำ 3 ห้อง =====
     run.dive={n:ห้องที่, mini, doors} · ถุงรางวัล = Sugar ของรอบ (sugarStage) + กล่อง (_runBoxes) · ตาย = เสียครึ่ง Sugar ในถุง · แอปปิด = กลับบ้าน (Save.data.delveBag) */
  delveDive(){ return this.recipeMode&&this._delveRun?.dive||null; }
  delveDiveLast(){ const D=this.delveDive(),nd=this._amapNode; return !D||!nd||D.n>=DELVE_DIVE.rooms||delveOwnBoss(nd)||!delveDoors(nd.id).length; }
  delveDiveMul(k){ const D=this.delveDive(); return D?DELVE_DIVE[k][Math.min(DELVE_DIVE.rooms,D.n)-1]:1; }
  delveRoomTag(){ const D=this.delveDive(); return D&&!(D.n===1&&this.delveDiveLast())?' · 🚪 '+D.n+'/'+DELVE_DIVE.rooms+(this._delveRun.deal?' '+this._delveRun.deal.emoji:''):''; }
  delveFrail(){ const p=this.player,run=this._delveRun,f=(1-0.1*((this._pact&&this._pact.frail)||0))*(run?.deal?.hpMul||1),was=run?.frail||1; if(!p||f===was)return; p.maxhp=Math.max(1,Math.round(p.maxhp/was*f)); p.hp=Math.min(p.hp,p.maxhp); if(run)run.frail=f; }
  /* v8.3.242 ข้อแลกเปลี่ยนของห้อง: ใส่ตอนเข้าประตู ถอดของห้องก่อนออกครบ (เลือดคิดใน delveFrail) · Sugar +30% คิดจาก Sugar ที่ได้ในห้องนั้น */
  delveDealSet(q){ const run=this._delveRun,p=this.player,D=this.delveDive(); if(!run||!D)return; if(run.dmgAdd)p.dmgMul-=run.dmgAdd; if(run.xpOn)p.xpMul/=run.xpOn;
    run.deal=q||null; Object.assign(run,delveRunBonus(D.n,q)); run.dmgAdd=q?.dmg?(p.dmgMul||1)*q.dmg:0; if(run.dmgAdd)p.dmgMul=(p.dmgMul||1)+run.dmgAdd; run.xpOn=run.xp?1+run.xp:0; if(run.xpOn)p.xpMul=(p.xpMul||1)*run.xpOn; Save._threadMul=1+run.thread; run.sugarAt=this.sugarStage||0; if(q)(D.path||(D.path=[])).push(q.id); }
  delveDealSugar(){ const run=this._delveRun; if(!run||!(run.sugar>0))return 0; const add=Math.max(0,Math.round(((this.sugarStage||0)-(run.sugarAt||0))*run.sugar)); this.sugarStage+=add; this.sugarRun+=add; run.sugarAt=this.sugarStage; if(add)this.runSugarTxt?.setText?.('🍬 '+this.sugarRun); return add; }
  /* ห้อง 1–2 จบแล้ว: แทนบอสด้วยประตู · ห้องพิเศษ (ไม่มีตัวคุมห้อง) เรียกมินิบอสตรงนี้ */
  delveDoorsDue(){ if(this.delveDiveLast())return false; const D=this.delveDive(),mini=()=>!!(this.boss&&this.boss.active);
    if(!this.delveRoom()&&!D.mini){ if(this.state!=='play')return true; D.mini=true; this.delveRoomMini(D); } if(mini())return true; this.delveRoomClear(); return true; }
  delveRoomClear(){ const D=this.delveDive(); this._hungerDone=true; this._recipeFillT=this._hungerT; if(this._recipeMission||this.waveObjective){ this._recipeMission=null; this.clearWaveObjective?.(true); }
    const C=this._c1Combat; this.clearChapterCombatWave?.(); C?.sitMarkG?.destroy?.(); C?.sitPill?.destroy?.(); this._c1Combat=null; this._situ=null; if(this._feastOn){ this._feastOn._feast=false; this._feastOn=null; }
    this.mode='doors'; this.clearFoes(); this.clearEnemies(); this.clearDelveMods(); this.updateWaveText?.(); this.timeTxt?.setText?.('🚪 The doors open'); Sfx.clear?.(); this.screenFlash?.(0xffe08a,.3,300);
    this.showBanner('✅ Room '+D.n+'/'+DELVE_DIVE.rooms+' cleared','The next doors are opening',1500); this.claimPactMilestones(); this.delveNodeClear(this._recipe,true); this.delveDealSugar(); this.delveBagSave(); this.scheduleStageEvent(1500,'doors',()=>this.delveDoorsShow()); }
  delveDoorList(){ const D=this.delveDive(); if(D.doors)return D.doors; const ids=delveDoors(this._amapNode.id),deals=delveDeals(ids.map(id=>amapNode(id).type)); return (D.doors=ids.map((id,j)=>{ const nd=amapNode(id),sits=[]; if(delveRoomKind(nd)){ const seen={sitSeen:[],special:true,depth:nd.d}; for(let i=0;i<DELVE_ROOM.sitAt.length;i++){ const q=this.delveSitPick(seen); if(q)sits.push(q); } } return {nd,sits,deal:deals[j]}; })); }
  /* v8.3.242 เจ้าของ: หน้าประตูเดิมอ่านยาก → ภาพถ้ำของรสนั้น + แถบแดง (ข้อเสีย) แถบเขียว (โบนัส) แยกบรรทัด */
  delveDoorCard({nd,sits,deal}){ const md=nd.mission&&WAVE_OBJECTIVES[nd.mission],ty=AMAP_TYPES[nd.type],own=delveOwnBoss(nd),last=own||!delveDoors(nd.id).length||this.delveDive().n+1>=DELVE_DIVE.rooms,mods=(nd.mods||[]).map(recipeModDef).filter(Boolean);
    return {door:true,node:!md&&nd.type!=='normal'?'delve_node_'+nd.type:'',em:md?md.emoji:nd.type==='normal'?'🍖':ty.emoji||'🍖',name:md?md.name:nd.type==='normal'?'Feast':ty.name,sub:nd.flavor.name+' · Floor '+nd.d+(nd.type!=='normal'&&md?' · '+ty.name:''),col:nd.flavor.color,cave:'delve_bossfloor_'+nd.flavor.id,tag:own?(nd.type==='boss'?'👑 Boss Floor':'✦ Guardian'):last?'👹 Big boss':'',
      bad:[deal?.bad,...mods.map(m=>m.name)].filter(Boolean),good:deal?.good||'',
      thumbs:sits.map(s=>({art:typeof sitCardArt==='function'?sitCardArt(s.id):null,em:s.sp?.emoji||(typeof C1_SIT_EMOJI!=='undefined'&&C1_SIT_EMOJI[s.pattern])||'⚔️',name:s.name}))}; }
  delveDoorDraw(L,c,x,y,w,h){ const F='NunitoUI, sans-serif',g=this.add.graphics(),aw=Math.min(98,h),low=h<96,T=(tx,ty,t,sz,col,mw,o)=>{ const q=this.add.text(tx,ty,t,{fontFamily:F,fontStyle:'bold',fontSize:sz+'px',color:col}).setOrigin(o||0,.5); if(q.width>mw)q.setScale(mw/q.width); L.add(q); return q; };
    L.add(g); g.fillStyle(0x24160f,1).fillRoundedRect(x,y,w,h,12);
    if(this.realTex?.(c.cave)){ const k=Math.max((aw-4)/752,(h-4)/416),cw=(aw-4)/k,ch=(h-4)/k,im=this.add.image(x+2+(aw-4)/2,y+h/2,c.cave).setScale(k); im.setCrop((752-cw)/2,(416-ch)/2,cw,ch); L.add(im); } else g.fillStyle(c.col,.35).fillRoundedRect(x+2,y+2,aw-4,h-4,10);
    { const nx=x+aw/2,ny=y+h/2-(c.tag?7:0),ns=low?40:54; L.add(c.node&&this.realTex?.(c.node)?this.add.image(nx,ny,c.node).setDisplaySize(ns,ns):this.add.text(nx,ny,c.em,{fontSize:(low?24:34)+'px'}).setOrigin(.5)); } if(c.tag){ const b=this.add.graphics(); b.fillStyle(0x140a08,.86).fillRect(x+2,y+h-23,aw-4,20); L.add(b); T(x+aw/2,y+h-13,c.tag,12,'#ffd9a0',aw-10,.5); }
    const fr=this.add.graphics(); fr.lineStyle(3,c.col,1).strokeRoundedRect(x,y,w,h,12); L.add(fr);
    const tx=x+aw+8,tw=w-aw-16,bar=(bx,by,bw,t,fill,col)=>{ const b=this.add.graphics(); b.fillStyle(fill,1).fillRoundedRect(bx,by,bw,21,7); L.add(b); T(bx+8,by+10.5,t,13,col,bw-14); };
    T(tx,y+16,c.name,18,'#ffffff',tw); if(!low)T(tx,y+35,c.sub,12,'#d9c8b8',tw);
    const bad='▼ '+(c.bad.length>2?c.bad.slice(0,2).join(' · ')+' +'+(c.bad.length-2):c.bad.join(' · ')),by=y+(low?30:46),half=(tw-6)/2; if(c.bad.length)bar(tx,by,low?half:tw,bad,0x64222c,'#ffd3d3'); if(c.good)bar(low?tx+half+6:tx,low?by:by+24,low?half:tw,'▲ '+c.good,0x1f5a39,'#c9ffd6');
    if(c.thumbs?.length&&h>=114){ const sw=tw/c.thumbs.length; c.thumbs.forEach((q,k)=>{ const qx=tx+k*sw,qy=y+h-13; L.add(q.art&&this.realTex?.(q.art[0])?this.add.image(qx+10,qy,q.art[0],q.art[1]).setDisplaySize(20,20):this.add.text(qx+10,qy,q.em,{fontSize:'14px'}).setOrigin(.5)); T(qx+24,qy,q.name,12,'#ffe9a8',sw-28); }); } }
  delveBagText(){ const n=(this._runBoxes||[]).length; return '🍬 '+Math.max(0,Math.round(this.sugarStage||0))+(n?' · 🎁 '+n:''); }
  delveDoorsShow(){ const D=this.delveDive(),run=this._delveRun; if(!D||this.mode!=='doors')return; const L=this.delveDoorList(),deal={labels:{}},n=D.n; L.forEach((q,i)=>{ deal.labels['cave'+i]={art:['delve_bossfloor_'+q.nd.flavor.id,0]}; if(typeof ASSET_IMAGES!=='undefined'&&ASSET_IMAGES['delve_node_'+q.nd.type])deal.labels['node'+i]={art:['delve_node_'+q.nd.type,0]}; q.sits.forEach((s,k)=>{ deal.labels[i+'_'+k]={art:typeof sitCardArt==='function'?sitCardArt(s.id):null}; }); });
    const show=()=>{ if(this._delveRun!==run||D.n!==n||this.mode!=='doors')return; const ok=this.msnChoice({title:'🚪 Choose a door',ch:Math.max(62,Math.min(L.some(q=>q.sits.length)?122:102,Math.floor((this.H-190)/L.length)-8)),guard:700,lines:[{t:'🎒 '+this.delveBagText()+' · go on +'+Math.round(this.delveBagRate()*100)+'% · fall −50%',sz:14,c:'#ffe9a8'},{t:'Room '+(n+1)+': foes HP ×'+DELVE_DIVE.hp[n]+' · damage ×'+DELVE_DIVE.dmg[n]+'\n❤️ Heal '+Math.round(DELVE_DIVE.heal*100)+'% · 🎁 Glaze, better gear +'+Math.round(DELVE_DIVE.loot[n]*100)+'%',sz:13,c:'#e8d8c8'}],cards:L.map(q=>this.delveDoorCard(q)),buttons:[{name:'🏠 Go home with the bag',col:0x2f7d5b,sz:16}],
        onPick:i=>{ this.sitCardFree?.(deal); if(i<L.length)this.delveNextRoom(L[i]); else this.delveGoHome(); }}); if(!ok)this.scheduleStageEvent(300,'doors',show); };
    if(!this.sitCardPrep?.(deal,show))show(); }
  delveBagRate(){ return typeof Events!=='undefined'?Events.delveBag():DELVE_DIVE.bag; }
  delveNextRoom({nd,sits,deal}){ const D=this.delveDive(),run=this._delveRun,p=this.player,old=this._recipe||{}; if(!D||!nd||this.mode!=='doors')return; D.n++; D.mini=false; D.doors=null;
    const add=Math.round((this.sugarStage||0)*this.delveBagRate()); this.sugarStage+=add; this.sugarRun+=add; this.runSugarTxt?.setText?.('🍬 '+this.sugarRun);
    const mods=(nd.mods||[]).slice(); this._recipe={...old,node:nd.id,theme:nd.eng,tier:nd.tier,rarity:mods.length>=3?'rare':mods.length?'magic':'normal',mods}; this._riftTier=nd.tier; this._riftMods=mods.slice(); this._pact=recipePact(mods);
    Object.assign(run,{depth:nd.d,hp:nd.type==='glaze'?DELVE_GLAZE_HP:1,gauntlet:null,phase:0,room:null}); if(this._rushOn){ this._rushEnd=0; this.tickSugarRush(); }
    this.screenFlash?.(0x1a1020,.8,420); this.delveFloorSetup(nd); this.delveDealSet(deal); this.delveFrail(); this.stageTxt?.setText?.('⛏ Floor '+nd.d+this.delveRoomTag()+' · '+nd.emoji+' '+nd.name);
    const heal=Math.min(p.maxhp-p.hp,p.maxhp*DELVE_DIVE.heal); if(heal>0){ p.hp+=heal; this.popHeal?.(p.x,p.y,Math.round(heal)); this.drawBars?.(); } if(add>0)this.floatText?.(p.x,p.y-80,'🎒 +'+add+' Sugar','#ffd166');
    if(nd.mission)this.missionTexNeed?.([nd.mission]); const R=this.delveRoomOpen(nd); if(R){ R.sits=sits; this.delveRoomBanner(nd,R); } this.delveBagSave(); }
  delveGoHome(){ if(!this._delveRun||this.mode!=='doors')return; this.mode='reward'; this._diveHome=true; Save._threadMul=1; this._stageReward=null; this.onStageClear(); }
  /* ถุงในเซฟ: เขียนตอนผ่านห้องและตอนแอปถูกพับ · รอบจบแบบใดก็ตาม = ลบ · เปิดเกมใหม่แล้วยังเจอ = แอปถูกปิดกลางทาง → ปิดหน้าประตู = เต็ม · ปิดกลางห้อง = ครึ่ง Sugar เท่ากับกด Quit (v8.3.282 เดิมเต็มเสมอ = ใช้หนีโทษตายได้) */
  delveBagSave(now){ if(!this.delveDive()||this._sugarDeposited||this.mode==='clear'||['menu','dead','summary'].includes(this.state)||typeof Save==='undefined'||!Save.data)return false; const half=!!this.delveQuitCost?.(),s=Math.max(0,Math.round(this.sugarStage||0)); Save.data.delveBag={s:half?Math.ceil(s/2):s,...(half?{half:1}:{}),b:(this._runBoxes||[]).slice(0,40),...(this.areaLevel?{a:this.areaLevel()}:{})}; Save.save?.(now===true); return true; }
  /* v8.3.284 ถุงของรอบ Story (เครื่องดับกลางด่านเคยเสีย Sugar + EXP ทั้งรอบ): จดทุกต้นเวฟ ตอนบอสล้ม และตอนพับแอป · รอบจบแบบใดก็ตาม = ลบ · เปิดเกมแล้วยังเจอ = จ่ายเท่ากด Quit */
  runBagSave(now){ if(this.recipeMode||this.riftMode||this.bossRush||this._gateRun||this._dream||this._mouthRed||this._inTutorial||this._sugarDeposited||['clear','transition'].includes(this.mode)||['menu','loading','dead','win','summary'].includes(this.state)||typeof Save==='undefined'||!Save.data)return false; const s=Math.max(0,Math.round(this.sugarStage||0)),x=Math.max(0,Math.floor((this.kills||0)*.4)-(this._adRevived?this._runExpPaid||0:0)),b=(this._runBoxes||[]).slice(0,40); if(!s&&!x&&!b.length)return false; Save.data.runBag={s,x,b,c:this.character,...(this.areaLevel?{a:this.areaLevel()}:{})}; Save.save?.(now===true);   /* v8.3.284 บอสล้ม = เขียนลงเครื่องทันที ไม่รอ 2 วิ */ return true; }
  /* v8.3.284 แท็บที่พักถุงไว้ (_bagOff) จะเริ่มด่านใหม่ → จ่ายถุงค้างก่อน ไม่งั้นถูกรอบใหม่เขียนทับ (แท็บเจ้าของถุงเขียนเซฟทับไม่ได้แล้ว จึงไม่จ่ายซ้ำ) */
  bagSettle(){ if(typeof Save==='undefined'||!Save._bagOff)return null; Save._bagOff=false; const a=this.runBagClaim?.(),b=this.delveBagClaim?.(); if(!a&&!b)return null; const R={sugar:(a?.sugar||0)+(b?.sugar||0),exp:a?.exp||0,gear:(a?.gear||0)+(b?.gear||0)}; this.menuToast?.('🎒 Your last run was cut short · 🍬 +'+R.sugar+(R.exp?' · EXP +'+R.exp:'')+(R.gear?' · 🎁 '+R.gear+' gear':''),'#ffe9a8'); return R; }
  runBagClear(){ if(typeof Save!=='undefined'&&Save.data?.runBag){ delete Save.data.runBag; Save.save?.(); } }
  runBagClaim(){ const d=typeof Save!=='undefined'&&Save.data,B=d&&d.runBag; if(!B)return null; delete d.runBag; const N=v=>Number.isFinite(+v)?Math.max(0,Math.floor(+v)):0,s=N(B.s),x=N(B.x),a=N(B.a); if(s)Save.addSugar(s);
    if(x){ const c0=this.character; this.character=CHARACTERS[B.c]?B.c:d.character; try{ this.gainCharExp(x); }finally{ this.character=c0; this._charExpGain=null; this._supExpGain=null; } }
    let n=0; for(const t of (Array.isArray(B.b)?B.b:[]).filter(t=>['common','rare','epic','legend'].includes(String(t).split('+')[0])).slice(0,40)){ const [g,up]=String(t).split('+'); if(this.grantGear(g,a?{tradeLv:rollAreaItem(a,+up||0)}:undefined))n++; } Save.save?.(); return {sugar:s,exp:x,gear:n}; }
  delveBagClear(){ if(typeof Save!=='undefined'&&Save.data?.delveBag){ delete Save.data.delveBag; Save.save?.(); } }
  delveBagClaim(){ const d=typeof Save!=='undefined'&&Save.data,B=d&&d.delveBag; if(!B)return null; delete d.delveBag; const s=Number.isFinite(+B.s)?Math.max(0,Math.floor(+B.s)):0,b=Array.isArray(B.b)?B.b.filter(t=>['common','rare','epic','legend'].includes(String(t).split('+')[0])).slice(0,40):[]; if(s)Save.addSugar(s); let n=0; for(const t of b){ const [g,up]=String(t).split('+'),a=+B.a||0; if(this.grantGear(g,a?{tradeLv:rollAreaItem(a,+up||0)}:undefined))n++; } Save.save?.(); return {sugar:s,gear:n,...(B.half?{half:true}:{})}; }
  /* ตายหรือกด Quit กลางห้อง = เสียครึ่ง Sugar · Deep Delve Week: ตายครั้งแรกของวันไม่เสีย (Quit ไม่ใช้สิทธิ์นี้) */
  delveQuitCost(){ return !!this.delveDive()&&!['doors','reward','clear'].includes(this.mode); }
  delveQuitLabel(){ return this.delveQuitCost()?'Quit · −50%':'Quit stage'; }
  /* v8.3.284 Quit ต้องแตะสองครั้ง · ปุ่มอื่นหรือเล่นต่อ = ยกเลิก */
  quitLabel(){ const t=this.delveQuitLabel(); return !this._quitArm?t:this.delveQuitCost()?'Tap again · −50%':'Tap again to quit'; }
  quitAsk(){ const n=Date.now(); if(this._quitArm){ if(n-this._quitArm<350)return; this._quitArm=0; this.quitStage(); return; } this._quitArm=n; Sfx.select?.(); this.buildPause(); }
  delveBagDeath(n,quit){ this._bagLost=0; this._bagSafe=false; if(!this.delveDive())return n; if(!quit&&n>0&&typeof Events!=='undefined'&&Events.delveSave()){ this._bagSafe=true; return n; } const keep=Math.ceil(n/2); this._bagLost=n-keep; return keep; }
  /* ===== มอนมีลูกเล่นตามรสของชั้น (~30% ของฝูงธรรมดา) ===== */
  delveTrickOn(){ return this.recipeMode&&!!this._delveRun&&!this._gateRun&&!this._pinnacleRun&&!this._domainRun?this._amapNode?.flavor?.id||null:null; }
  delveTrick(e,type){ const k=this.delveTrickOn(); if(!k||!e||e.isElite||e.isBoss||e.isMini||this._hordeSpawn||this._dvSplitting||!DELVE_TRICK.types.includes(type)||e._gold)return null; e._bloat=false; if(!(Math.random()<DELVE_TRICK.rate))return null;
    e._dvT=k; e._ember=false; e.tintColor=DELVE_TRICK.tint[k]; e.setTint?.(e.tintColor);
    if(k==='spicy'){ e.dasher=true; e.dashState='chase'; e.dashT=.6+Math.random(); } else if(k==='frosty')e._dvA=Math.atan2(this.player.y-e.y,this.player.x-e.x); else if(k==='sour')e._dvHop=1+Math.random()*3; else if(k==='fermented')e._bloat=true;
    e._dvDeep=null; if(delveDeep(this._amapNode)&&(this.enemies?.getChildren?.()||[]).filter(o=>o?.active&&o._dvT&&o._dvDeep).length<DELVE_DEEP.max&&Math.random()<DELVE_DEEP.rate)e._dvDeep={n:0,cd:1.5+Math.random()*1.5}; return k; }
  /* จบการพุ่ง · true = จัดการสถานะต่อเองแล้ว (พุ่งซ้ำ / มึน) */
  delveDashEnd(e){ const D=e._dvT==='spicy'&&e._dvDeep; if(!D)return false; if(++D.n<2){ e.dashState='chase'; e.dashT=0; D.again=true; return true; } D.n=0; D.open=DELVE_DEEP.dizzy; e.dashState='dizzy'; e.dashT=DELVE_DEEP.dizzy; this.floatText?.(e.x,e.y-44,'💫 Dizzy',0xffe08a); return true; }
  delveOpenMul(e){ return e._dvT&&e._dvDeep?.open>0?DELVE_DEEP.openMul:1; }
  /* โล่ทุบ: วงเตือนใต้ตัว .9 วิ (หยุดเดิน โล่ลง) → ทุบ → เปิดช่องต่ออีก 1.4 วิ */
  delveBash(e,D,dt,dd){ if(D.bash>0){ e.setVelocity(0,0); D.bash-=dt; if(D.bash<=0){ D.open=DELVE_DEEP.openSec; D.cd=DELVE_DEEP.bashCd[0]+Math.random()*(DELVE_DEEP.bashCd[1]-DELVE_DEEP.bashCd[0]); this.codeShock?.(e.x,e.y,DELVE_DEEP.bashR,0x9fe0ff,{depth:4,flat:.9,rings:1,dur:320}); if(dd<DELVE_DEEP.bashR&&this.state==='play'){ this.hurtPlayer(Math.max(2,e.dmg||8),.5); this.moveSlowT=Math.max(this.moveSlowT||0,.8); } } return true; }
    if(D.open>0){ e.setVelocity(0,0); return true; } D.cd-=dt; if(D.cd>0||dd>DELVE_DEEP.bashAt)return false; D.bash=DELVE_DEEP.bashWarn/1000; this.bzWarn?.(e.x,e.y,DELVE_DEEP.bashR,0x9fe0ff,DELVE_DEEP.bashWarn,()=>{}); e.setVelocity(0,0); return true; }
  /* ครึ่งตัวของ Honey ที่รอดครบ 5 วิ โตกลับเป็นตัวเต็ม (แยกอีกไม่ได้) */
  delveRegrow(e,dt){ if(!(e._dvGrow>0))return; e._dvGrow-=dt; if(e._dvGrow>0)return; e._dvGrow=0; e.maxhp=e._dvFull||e.maxhp; e.hp=e.maxhp; e.baseScale=(e.baseScale||1)/.7; e.setScale?.(e.baseScale); this.vfxHitRing?.(e.x,e.y,0xffd36b,true); this.floatText?.(e.x,e.y-40,'Grew back!',0xffd36b); }
  delveSpores(x,y){ const dmg=Math.max(2,Math.round(7*this.diffMul().dmg*DELVE_DEEP.sporeDmg)); for(let i=0;i<DELVE_DEEP.spores;i++)this.foeShot(x,y,Math.PI/4+i*Math.PI/2,DELVE_DEEP.sporeSpd,dmg,0xb07cff,1); }
  delveShieldMul(e){ const p=this.player; if(!p||e._dvT!=='frosty'||e._dvDeep&&(e._dvDeep.bash>0||e._dvDeep.open>0))return 1; const a=Math.atan2(p.y-e.y,p.x-e.x)-(e._dvA||0),d=Math.abs(Math.atan2(Math.sin(a),Math.cos(a))); return d<=DELVE_TRICK.shieldArc?DELVE_TRICK.shieldMul:1; }
  /* เรียกทุกเฟรมจากลูปมอน · คืน true = กำลังกระโดด (ไม่ต้องเดิน) */
  delveTrickMove(e,dt,ang,dd){ if(e._dvT==='frosty'){ if(e._dvDeep&&this.delveBash(e,e._dvDeep,dt,dd))return true; const a=ang-(e._dvA||0),q=Math.atan2(Math.sin(a),Math.cos(a)),m=DELVE_TRICK.shieldTurn*dt; e._dvA=(e._dvA||0)+Math.max(-m,Math.min(m,q)); return false; }
    if(e._dvT!=='sour')return false; const J=e._dvJ;
    if(J){ J.t+=dt; const w=Math.min(1,J.t/DELVE_TRICK.hopSec); e.setVelocity(0,0); e.setPosition(J.x+(J.tx-J.x)*w,J.y+(J.ty-J.y)*w-Math.sin(w*Math.PI)*46); if(w>=1){ e._dvJ=null; this.delvePool(J.tx,J.ty,Math.max(2,Math.round((e.dmg||8)*.35)),!!e._dvDeep); } return true; }
    e._dvHop=(e._dvHop??2)-dt; if(e._dvHop>0||dd>DELVE_TRICK.hopR||dd<50)return false; e._dvHop=DELVE_TRICK.hopCd[0]+Math.random()*(DELVE_TRICK.hopCd[1]-DELVE_TRICK.hopCd[0]); const r=Math.min(dd,170),q=typeof inMapPt==='function'?inMapPt(e.x+Math.cos(ang)*r,e.y+Math.sin(ang)*r):[e.x+Math.cos(ang)*r,e.y+Math.sin(ang)*r];
    e._dvJ={t:0,x:e.x,y:e.y,tx:q[0],ty:q[1]}; this.bzWarn?.(q[0],q[1],DELVE_TRICK.poolR,0xc8f26b,DELVE_TRICK.hopSec*1000,()=>{}); return true; }
  delvePool(x,y,dmg,deep){ const P=this._dvPools||(this._dvPools=[]); if(P.length>=DELVE_TRICK.poolMax)P.shift().img.destroy(); const r=DELVE_TRICK.poolR,sp=this.textures.exists('biome_sour_pool');
    P.push({x,y,r,dmg,deep,life:deep?DELVE_DEEP.pool:DELVE_TRICK.poolSec,img:this.camWorld((sp?this.add.image(x,y,'biome_sour_pool').setDisplaySize(r*2.2,r*2.2):this.add.image(x,y,'vfx_glow').setTint(0xc8f26b).setScale(r*2/256)).setDepth(-99345).setAlpha(.75))}); }
  delveTrickTick(dt){ const k=this.delveTrickOn(); if(!k)return; const p=this.player;
    /* วงสีใต้เท้า = ตัวที่มีลูกเล่น · โล่ Frosty มีขอบเข้มให้อ่านออกบนพื้นน้ำแข็ง */
    const u=this._dvU?.active?this._dvU:(this._dvU=this.camWorld(this.add.graphics().setDepth(-99200))),g=k!=='frosty'?null:this._dvG?.active?this._dvG:(this._dvG=this.camWorld(this.add.graphics().setDepth(90005))),col=DELVE_TRICK.tint[k]; u.clear(); g?.clear();
    this.enemies.children.iterate(e=>{ if(!e||!e.active)return; if(e._dvKid)this.delveRegrow(e,dt); if(e._dvGrow>0){ u.lineStyle(4,0xffe9a8,.95); u.beginPath(); u.arc(e.x,e.y,(e.displayWidth||40)*.7,-Math.PI/2,-Math.PI/2+Math.PI*2*(e._dvGrow/DELVE_DEEP.regrow),false); u.strokePath(); } if(e._dvT!==k)return; if(e._dvDeep?.open>0)e._dvDeep.open-=dt; const w=(e.displayWidth||50)*.62,fy=e.y+(e.displayHeight||50)*.34; if(e._dvDeep){ u.lineStyle(4,e._dvDeep.open>0?0xffe08a:0xffffff,.95); u.strokeEllipse(e.x,fy,w*1.4,w*.6); } u.fillStyle(col,.38); u.fillEllipse(e.x,fy,w,w*.42); u.lineStyle(3,col,.95); u.strokeEllipse(e.x,fy,w,w*.42);
      if(g&&!(e._dvDeep?.bash>0||e._dvDeep?.open>0))for(const [lw,c] of [[11,0x164a7c],[6,0xe6fbff]]){ g.lineStyle(lw,c,.95); g.beginPath(); g.arc(e.x,e.y,(e.displayWidth||50)*.42,e._dvA-DELVE_TRICK.shieldArc,e._dvA+DELVE_TRICK.shieldArc,false); g.strokePath(); } });
    const P=this._dvPools; if(P)for(let i=P.length-1;i>=0;i--){ const f=P[i]; f.life-=dt; f.img.setAlpha(Math.min(.75,f.life)); if(f.deep&&(f.bt=(f.bt||0)-dt)<=0){ f.bt=.6; this.enemies.children.iterate(e=>{ if(e?.active&&!e._dvT&&!e.isBoss&&!e.isMini&&!e.isElite&&this.dist(e.x,e.y,f.x,f.y)<f.r+10)this.pctHit(e,(e.maxhp||20)*DELVE_DEEP.poolPct); }); } if(f.life<=0){ f.img.destroy(); P.splice(i,1); } else if(this.dist(p.x,p.y,f.x,f.y)<f.r&&(this._dvPoolAt||0)<(this.elapsed||0)-.6){ this._dvPoolAt=this.elapsed; this.hurtPlayer(f.dmg,.3); } } }
  delveTrickKill(e){ const k=e._dvT,deep=e._dvDeep; e._dvT=null; e._dvJ=null; e._dvDeep=null; e._dvGrow=0; if(deep){ this.sugarStage=(this.sugarStage||0)+DELVE_DEEP.sugar; this.sugarRun=(this.sugarRun||0)+DELVE_DEEP.sugar; if(k==='fermented')this._dvSpore={x:e.x,y:e.y}; } if(k!=='sweet'||e._dvKid)return; const full=(e.maxhp||20)*DELVE_DEEP.regrowHp; const x=e.x,y=e.y,hp=(e.maxhp||20)*DELVE_TRICK.splitHp; this.time?.delayedCall?.(0,()=>{ if(this.state!=='play'||this.mode==='reward')return; this._dvSplitting=true;
      try{ for(let i=0;i<2;i++){ if(this.enemies.countActive(true)>=this.maxLive)break; const m=this.spawnEnemy('basic',i*Math.PI,60); if(!m)continue; m.setPosition(x+(i?22:-22),y); m.hp=m.maxhp=hp; m._xpMul=DELVE_TRICK.splitXp; m._dvKid=true; m._dvGrow=deep?DELVE_DEEP.regrow:0; m._dvFull=full; m._splitKid=true; m.tintColor=DELVE_TRICK.tint.sweet; m.setTint?.(m.tintColor); m.baseScale=(m.baseScale||m.scaleX||1)*.7; m.setScale?.(m.baseScale); m.spd=(m.spd||60)*1.25; } }finally{ this._dvSplitting=false; } }); }
  /* เส้นบอกทางของสปอร์ตอนนับถอยหลัง */
  delveSporeWarn(x,y){ const g=this.camWorld(this.add.graphics().setDepth(-99200)); g.lineStyle(7,0xd9a6ff,.5); for(const s of [1,-1])g.lineBetween(x-150,y-150*s,x+150,y+150*s); this.tweens.add({targets:g,alpha:{from:.3,to:1},duration:DELVE_TRICK.burstMs,onComplete:()=>g.destroy()}); }
  delveTrickClear(){ this._dvG?.destroy?.(); this._dvG=null; this._dvU?.destroy?.(); this._dvU=null; for(const f of this._dvPools||[])f.img?.destroy?.(); this._dvPools=null; }
  delveRunFail(){ this.delveBagClear(); }
  tickSugarRush(){ if(this._rushOn&&(this.elapsed||0)>=this._rushEnd){ this._rushOn=false; this.player.cdMul/=0.6; this.player.dmgMul-=0.25; } }
  tickRecipeHunger(dt){ this._hungerT+=dt; const goal=this.recipeHungerGoal(),t=Math.floor(this._hungerT);
    this.drawWavePips();
    const _R=this.delveRoom(),_w=_R?this.delveRoomWait():0; if(_R&&(_R.type||_w>0&&this._hunger>=goal))this.timeTxt.setText(_R.done||!_R.type?(_w>0?(this.delveDiveLast()?'💪 Boss in ':'🚪 Doors in ')+Math.ceil(_w)+'s':'💢 '+(this.boss?.active?'Finish the miniboss':'Boss incoming')):!_R.on?(_R.round>1?'Part '+_R.round+'/'+_R.rounds:WAVE_OBJECTIVES[_R.type].name)+' in '+Math.max(1,Math.ceil(_R.next))+'s':(_R.rounds>1?'Part '+_R.round+'/'+_R.rounds+' · ':'')+'⏳ '+Math.max(0,Math.ceil(_R.limit-_R.t))+'s'); else this.timeTxt.setText('🍽 Hunger '+Math.min(goal,Math.floor(this._hunger))+'/'+goal+(this._recipeMission?(this._recipeMission.done?' · 🎯✓':' · 🎯'):'')+' · '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0'));
    this.tickBiome(dt);
    if(this._hungerDone)return;
    this.delveGauntletTick(dt); this.delveDeliriumTick(dt); this.gateTick?.(dt,this._hunger/goal);
    if(!this.delveRoomTick(dt))this.tickFeast(dt); this.delvePhaseTick(this._hunger/goal); this.delveTrickTick(dt);
    if(this.checkEndgameCurse(this._hunger/goal))return;
    const evAt=atlasLv('eventful')>=1?[0.3]:[0.4]; if(atlasLv('eventful')>=2)evAt.push(0.7); const en=this._recipeEventN|0; if(en<evAt.length&&this._hunger>=goal*evAt[en]){ this._recipeEventN=en+1; this.triggerRecipeEvent(); }
    const missionOk=true;   /* v6.80 E1: boss needs Hunger only — mission is optional bonus Sugar */ if(this._hunger>=goal&&!missionOk){ this._hunger=goal; if(!this._waitMsgAt||this._hungerT-this._waitMsgAt>10){ this._waitMsgAt=this._hungerT; this.showBanner('🍽 Meter full','Finish the 🎯 mission to call the boss',1600); } }
    const full=this._hunger>=goal&&missionOk, late=false;   // v6.2.3: บอสมาเมื่อหลอดเต็มเท่านั้น
    if((full||late)&&!this.delveRoomBossHold()&&!this.delveDoorsDue()){ if(this._recipeMission&&!this._recipeMission.done){ this._recipeMission=null; this.clearWaveObjective?.(); }   // v6.80 E1: unfinished mission ends with the meter
      this._hungerDone=true; this._recipeFillT=this._hungerT; if(this._c1Combat?.delve)this.clearChapterCombatWave?.(); this._recipeFast=full&&!_R?.late&&this._hungerT<=(_R?DELVE_ROOM.par+atlasLv('speedster')*10:recipePar());
      if(!_R?.late)this.showBanner(full?(this._recipeFast?'⚡ Fast clear!':_R&&_R.type?'✅ Mission complete':'🍽 Hunger Meter full!'):'⏳ The boss grows impatient','The boss is coming',1800);
      this.mode='bossWarning'; this.updateWaveText(); Sfx.bossWarn(); this.scheduleStageEvent(1600,'bossWarning',()=>this.spawnFinalBoss()); } }
  // R5: เหตุการณ์สุ่มกลางรัน (1 ครั้ง/รัน ที่ Hunger 40%)
  triggerRecipeEvent(replay){ if(!replay)this._recipeEventDone=true; const ev=Phaser.Utils.Array.GetRandom(replay&&!((this.relicSlotsLeft?.()??0)>0)?['treasure','rare']:['treasure','merchant','rare']);this._recipeEvent=ev; const p=this.player;
    if(ev==='treasure'){ for(let i=0;i<6;i++)this.spawnCrate(); this.spawnVac(p.x+Phaser.Math.Between(-120,120),p.y+Phaser.Math.Between(-120,120)); this.showBanner('💰 Treasure Room','Jam jars spilled everywhere — smash them for loot',2200); }
    else if(ev==='merchant'){ this.showBanner('🧺 Wandering Merchant','A traveller offers you a relic',1800); this.time.delayedCall(900,()=>{ if(this.state==='play'&&!this.offerRelic())this.grantCurrencyReward(2,this.currencyTierFor(),'🧺 The merchant pays in currency'); }); }
    else { const e=this.spawnElite(); if(e){ const up=(e._dmgUp||1)>1; if(this.eliteBig)this.eliteBig(e,up?ELITE_UP.rareHp:4); else { e.hp*=4; e.maxhp=e.hp; } if(up)e.dmg=Math.round(e.dmg/e._dmgUp*ELITE_UP.rareDmg); e._rareElite=true; e.tintColor=0xffd166; e.setTint(0xffd166); e.setScale((e.baseScale||1)*1.25); } this.showBanner('✨ Rare Elite',replay?(this._replayMeter?'A golden elite appeared — worth a big chunk of the meter':'A golden elite appeared — a tough one, take it down'):this.delveRoom?.()?.type?'A golden elite appeared — it drops currency':'A golden elite appeared — worth big Hunger and currency',2200); } }
  // v6.33: Biome ต่อรส (เริ่มที่ 🌶️ Spicy) · พื้นของตัวเอง + กลไกฉาก + มอนประจำรส
  makeSpicyFloor(){ if(this.textures.exists('biome_spicy_floor'))return; const S=512,c=this.textures.createCanvas('biome_spicy_floor',S,S),x=c.getContext(),R=mulberry32(7331);
    x.fillStyle='#3a1a17'; x.fillRect(0,0,S,S);
    for(let i=0;i<160;i++){ const px=R()*S,py=R()*S,r=6+R()*26; x.fillStyle=`rgba(${70+R()*40|0},${28+R()*20|0},${22+R()*14|0},0.55)`; x.beginPath(); x.ellipse(px,py,r,r*0.7,R()*3,0,TAU); x.fill(); }
    x.lineCap='round'; for(let k=0;k<14;k++){ let px=R()*S,py=R()*S; x.strokeStyle='rgba(255,110,40,0.55)'; x.lineWidth=2+R()*2.5; x.shadowColor='#ff5a1e'; x.shadowBlur=8; x.beginPath(); x.moveTo(px,py); for(let j=0;j<5;j++){ px+=(R()-0.5)*90; py+=(R()-0.5)*90; x.lineTo(px,py); } x.stroke(); }
    x.shadowBlur=0; for(let i=0;i<40;i++){ x.fillStyle='rgba(255,190,90,0.35)'; x.beginPath(); x.arc(R()*S,R()*S,1+R()*2,0,TAU); x.fill(); }
    c.refresh(); }
  setupBiome(nd){ this.clearBiome(); const fl=nd&&nd.flavor; if(!fl||nd.type==='home')return; this._biome=fl.id; const fk='biome_'+fl.id+'_floor'; if(fl.id!=='spicy'){ if(this.bgTile&&this.textures.exists(fk)){ this.bgTile.setTexture(fk); if(this.bgTile.setTileScale)this.bgTile.setTileScale(0.8); this.bgTile.clearTint(); this.bgTile.setAlpha(1); } this.setupBiome2(fl.id); return; }
    this.makeSpicyFloor(); if(this.bgTile){ this.bgTile.setTexture('biome_spicy_floor'); if(this.bgTile.setTileScale)this.bgTile.setTileScale(this.textures.get('biome_spicy_floor').getSourceImage().width>600?0.8:1); this.bgTile.clearTint(); this.bgTile.setAlpha(1); }
    this._vents=[]; for(let i=0;i<7;i++)this._vents.push(this.makeVent(i));
    if(!delveRoomKind(nd))this.time.delayedCall(1800,()=>this.showBanner('🌶️ Spicy Depths','Lava vents erupt in rhythm — lure monsters onto them! · Ember monsters leave fire trails',3000)); }
  makeVent(i){ const p=this.player,a=Math.random()*TAU,d=180+Math.random()*420,v={x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d,t:-(1.2+i*0.75+Math.random()),per:4.6+Math.random()*1.6,r:78};
    v.g=this.camWorld(this.add.image(v.x,v.y,'vfx_glow').setDepth(-99400).setTint(0xff4a1a).setScale(v.r*1.6/256).setAlpha(0.35));
    v.core=this.camWorld((this.textures.exists('biome_spicy_vent')?this.add.image(v.x,v.y,'biome_spicy_vent').setDisplaySize(110,110):this.add.text(v.x,v.y,'🌋',{fontSize:'26px'}).setOrigin(0.5)).setDepth(-99300)); return v; }
  placeVent(v){ const p=this.player,mv=this.moveDir||{x:0,y:-1},a=Math.atan2(mv.y,mv.x)+(Math.random()-0.5)*2.2,d=360+Math.random()*260; v.x=p.x+Math.cos(a)*d; v.y=p.y+Math.sin(a)*d; v.g.setPosition(v.x,v.y); v.core.setPosition(v.x,v.y); }
  tickBiome(dt){ if(this.state!=='play')return; if(this._biome&&this._biome!=='spicy'){ this.tickBiome2(dt); return; } if(this._biome!=='spicy')return; const p=this.player,dmgB=Math.max(6,Math.round(8*this.diffMul().dmg));
    for(const v of this._vents||[]){ if(this.dist(p.x,p.y,v.x,v.y)>1000){ this.placeVent(v); v.t=-1.5; } v.t+=dt;
      const warn=v.per-1.1; if(v.t>0&&v.t<warn){ v.g.setAlpha(0.3+0.08*Math.sin(v.t*3)); v.g.setScale(v.r*1.6/256); }
      else if(v.t>=warn&&v.t<v.per){ const k=(v.t-warn)/1.1; v.g.setAlpha(0.45+0.5*k*(0.6+0.4*Math.sin(v.t*30))); v.g.setScale(v.r*(1.6+0.6*k)/256); }
      if(v.t>=v.per){ v.t=0; this.ventErupt(v,dmgB); } }
    this._emberAcc=(this._emberAcc||0)+dt; if(this._emberAcc>=0.3){ const step=this._emberAcc; this._emberAcc=0;
      this.enemies.getChildren().forEach(e=>{ if(!e.active||!e._ember||e.frozen)return; e._emberT+=step; if(e._emberT>=1.3){ e._emberT=0; this.dropEmber(e.x,e.y,Math.max(3,Math.round((e.dmg||8)*0.35))); } }); }
    const P=this._embers; if(P&&P.length){ for(let i=P.length-1;i>=0;i--){ const f=P[i]; f.life-=dt; f.img.setAlpha(Math.min(0.75,f.life*0.5)); if(f.life<=0){ f.img.destroy(); P.splice(i,1); continue; } if(this.dist(p.x,p.y,f.x,f.y)<f.r+14&&(this._emberHitAt||0)<this.elapsed-0.6){ this._emberHitAt=this.elapsed; this.hurtPlayer(f.dmg,0.3); } } } }
  ventErupt(v,dmg){ const p=this.player; v.g.setScale(v.r*1.6/256).setAlpha(0.35);
    if(this.anims.exists('fx_chilinova'))this.spawnFxAnim('fx_chilinova',v.x,v.y,{scale:(v.r*2.2)/ASSET_FX.fx_chilinova.fw,depth:4,anchor:'center'});
    else { const b=this.camWorld(this.fxImg(v.x,v.y,'vfx_ring').setDepth(4).setTint(0xff5a1e).setScale(v.r*2/256)); this.tweens.add({targets:b,alpha:0,scale:b.scale*1.3,duration:320,onComplete:()=>this.fxFree(b)}); }
    let n=0; this.enemies.getChildren().forEach(e=>{ if(e.active&&this.dist(e.x,e.y,v.x,v.y)<v.r+16){ this.pctHit(e,e.isBoss?Math.round(e.maxhp*0.012):e.isMini?Math.round(e.maxhp*0.04):Math.max(25,Math.round(e.maxhp*0.6))); n++; } });
    if(n>=3)this.floatText(v.x,v.y-60,'🔥 Roasted ×'+n,0xff8a3d);
    if(this.dist(p.x,p.y,v.x,v.y)<v.r+8)this.hurtPlayer(dmg,0.5);
    if(this.dist(p.x,p.y,v.x,v.y)<520)Sfx.boom(); }
  dropEmber(x,y,dmg){ const P=this._embers||(this._embers=[]); if(P.length>=26){ const o=P.shift(); o.img.destroy(); }
    P.push({x,y,r:26,dmg,life:2.4,img:this.camWorld((this.textures.exists('biome_spicy_ember')?this.add.image(x,y,'biome_spicy_ember').setDisplaySize(56,56):this.add.image(x,y,'vfx_glow').setTint(0xff6a20).setScale(60/256)).setDepth(-99350).setAlpha(0.75))}); }
  clearBiome(){ this.delveTrickClear?.(); this._bloatN=0; (this._vents||[]).forEach(v=>{v.g.destroy();v.core.destroy();}); this._vents=null; (this._embers||[]).forEach(f=>f.img.destroy()); this._embers=null; (this._bzones||[]).forEach(z=>{z.img.destroy();if(z.g)z.g.destroy();}); this._bzones=null; this._biome=null; }
  // v6.36 กลไก biome อีก 4 รส: frosty แผ่นน้ำแข็งแช่มอน · sweet ดาวตกน้ำตาล = Sugar Rush · sour ฝนกรด · fermented มอนบวมระเบิดลูกโซ่
  setupBiome2(id){ this._bzones=[]; this._bzT=0;
    const B={frosty:['❄️ Frosty Depths','Ice patches freeze monsters that cross them — but they slow you too'],sweet:['🍯 Sweet Depths','Sugar comets fall nearby — stand in one when it lands for a Sugar Rush'],sour:['🍋 Sour Depths','Acid rain! Dodge the drops — monsters caught take extra damage'],fermented:['🍄 Fermented Depths','Bloated monsters burst when they die — chain them, but keep your distance']}[id];
    if(id==='frosty')for(let i=0;i<6;i++){ const z=this.bzMake('biome_frosty_slick',0x9fe6ff,90,0.5); this.bzPlace(z,true); this._bzones.push(z); }
    if(B&&!delveRoomKind(this._amapNode))this.time.delayedCall(1800,()=>this.showBanner(B[0],B[1],3000)); }
  bzMake(key,tint,r,alpha){ const z={x:0,y:0,r,t:0}; z.img=this.camWorld((this.textures.exists(key)?this.add.image(0,0,key).setDisplaySize(r*2.2,r*2.2):this.add.image(0,0,'vfx_glow').setTint(tint).setScale(r*2/256)).setDepth(-99350).setAlpha(alpha)); return z; }
  bzPlace(z,any){ const p=this.player,mv=this.moveDir||{x:0,y:-1},a=any?Math.random()*TAU:Math.atan2(mv.y,mv.x)+(Math.random()-0.5)*2.2,d=any?160+Math.random()*420:360+Math.random()*260; z.x=p.x+Math.cos(a)*d; z.y=p.y+Math.sin(a)*d; z.img.setPosition(z.x,z.y); }
  bzWarn(x,y,r,col,ms,fn){ const g=this.camWorld(this.add.image(x,y,'vfx_ring').setDepth(-99300).setTint(col).setScale(r*2/256).setAlpha(0.25)); this.tweens.add({targets:g,alpha:0.85,duration:ms,onComplete:()=>{ g.destroy(); if(this.state==='play'&&this._biome)fn(); }}); return g; }
  tickBiome2(dt){ const p=this.player,id=this._biome,dmgB=Math.max(5,Math.round(7*this.diffMul().dmg)); this._bzT+=dt;
    if(id==='frosty'){ if((this._bzAcc=(this._bzAcc||0)+dt)<0.2)return; this._bzAcc=0;
      for(const z of this._bzones){ if(this.dist(p.x,p.y,z.x,z.y)>1000)this.bzPlace(z,false);
        if(this.dist(p.x,p.y,z.x,z.y)<z.r)this.moveSlowT=Math.max(this.moveSlowT||0,0.3);
        this.enemies.getChildren().forEach(e=>{ if(!e.active||e.isBoss||e.isMini||this.dist(e.x,e.y,z.x,z.y)>z.r)return; if((e._iceAt||0)>this.elapsed-3)return; e._iceAt=this.elapsed; e.frozen=Math.max(e.frozen||0,1.6); this.burst&&this.burst(e.x,e.y,0x9fe6ff); }); } return; }
    if(id==='sweet'){ if(this._bzT<(this._bzNext||4))return; this._bzT=0; this._bzNext=8+Math.random()*3;
      const a=Math.random()*TAU,d=130+Math.random()*150,x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d,r=95;
      const ic=this.camWorld((this.textures.exists('biome_sweet_bomb')?this.add.image(x,y-260,'biome_sweet_bomb').setDisplaySize(70,70):this.add.text(x,y-260,'☄️',{fontSize:'34px'}).setOrigin(0.5)).setDepth(9000));
      this.tweens.add({targets:ic,y,duration:1400,ease:'Quad.easeIn'});
      this.bzWarn(x,y,r,0xffd166,1400,()=>{ ic.destroy(); this.burst&&this.burst(x,y,0xffd166); this.vfxHitRing&&this.vfxHitRing(x,y,0xffd166,true);
        this.enemies.getChildren().forEach(e=>{ if(e.active&&this.dist(e.x,e.y,x,y)<r+14)this.pctHit(e,e.isBoss?Math.round(e.maxhp*0.015):e.isMini?Math.round(e.maxhp*0.05):Math.max(20,Math.round(e.maxhp*0.5))); });
        if(this.dist(p.x,p.y,x,y)<r){ this.sugarRush(); this.sugarStage=(this.sugarStage||0)+3; this.floatText(p.x,p.y-60,'🍯 Sugar Rush!',0xffd166); } }); return; }
    if(id==='sour'){ if(this._bzT<(this._bzNext||3))return; this._bzT=0; this._bzNext=2.2+Math.random()*0.8;
      for(let i=0;i<2;i++){ const a=Math.random()*TAU,d=i?Math.random()*60:80+Math.random()*180,x=p.x+Math.cos(a)*d,y=p.y+Math.sin(a)*d,r=72;
        this.bzWarn(x,y,r,0xd8ff4a,1200,()=>{ const pd=this.camWorld((this.textures.exists('biome_sour_pool')?this.add.image(x,y,'biome_sour_pool').setDisplaySize(r*2.2,r*2.2):this.add.image(x,y,'vfx_glow').setTint(0xd8ff4a).setScale(r*2/256)).setDepth(-99340).setAlpha(0.7)); this.tweens.add({targets:pd,alpha:0,delay:500,duration:700,onComplete:()=>pd.destroy()});
          this.enemies.getChildren().forEach(e=>{ if(!e.active||this.dist(e.x,e.y,x,y)>r+14)return; e._sourT=Math.max(e._sourT||0,4); this.pctHit(e,e.isBoss?Math.round(e.maxhp*0.008):e.isMini?Math.round(e.maxhp*0.03):Math.max(12,Math.round(e.maxhp*0.3))); });
          if(this.dist(p.x,p.y,x,y)<r)this.hurtPlayer(dmgB,0.4); }); } return; } }
  bloatBurst(x,y){ const r=95,p=this.player,deep=this._dvSpore?.x===x&&this._dvSpore.y===y; this._dvSpore=null; if((this._bloatN=(this._bloatN||0))>24)return; this._bloatN++;
    if(deep)this.delveSporeWarn(x,y); this.bzWarn(x,y,r,0xb07cff,this.delveTrickOn?.()?DELVE_TRICK.burstMs:450,()=>{ this._bloatN--; if(deep)this.delveSpores(x,y); this.burst&&this.burst(x,y,0xb07cff); if(this.textures.exists('biome_fermented_patch')){ const c=this.camWorld(this.add.image(x,y,'biome_fermented_patch').setDisplaySize(r*2,r*2).setDepth(-99340).setAlpha(0.7)); this.tweens.add({targets:c,alpha:0,duration:900,onComplete:()=>c.destroy()}); }
      this.enemies.getChildren().forEach(e=>{ if(e.active&&this.dist(e.x,e.y,x,y)<r+14)this.pctHit(e,e.isBoss?Math.round(e.maxhp*0.01):e.isMini?Math.round(e.maxhp*0.04):Math.max(20,Math.round(e.maxhp*0.7))); });
      if(this.dist(p.x,p.y,x,y)<r)this.hurtPlayer(Math.max(5,Math.round(7*this.diffMul().dmg)),0.4); }); }
  recipeHas(id){ if(id==='noheal'&&this.recipeMode&&this._gateRun?.seed?.count.Onyx)return true; return this._dream?this._dream.cards.includes(id):!!(this.recipeMode&&this._recipe&&(this._recipe.mods||[]).includes(id)); }
  recipeOnKill(e){ if(!this.recipeMode||this.mode!=='wave'||this._hungerDone)return; if(e._gauntlet){ e._gauntlet=false; const g=this.recipeHungerGoal(),G=this._delveRun?.gauntlet; this._hunger=G&&G.n>=DELVE_GAUNTLET_N?g:Math.min(g,this._hunger+g/DELVE_GAUNTLET_N); this.floatText?.(e.x,e.y-40,'⚔️ Champion down!','#ffd166'); return; } if(e._rareElite){ e._rareElite=false; this._hunger+=20; this.grantCurrencyReward(2,this.currencyTierFor(),'✨ Rare Elite down!'); } if(e._feast){ e._feast=false; this._feastOn=null; const g=this.recipeHungerGoal(),add=g*FEAST_SHARE; this._hunger+=add; this.floatText&&this.floatText(e.x,e.y-40,'🍖 +'+Math.round(add)+' Hunger','#ffd166'); this.screenShake&&this.screenShake(120,0.004); Sfx.chestWin&&Sfx.chestWin(); this._feastT=Math.min(this._feastT,FEAST_EVERY*0.5); return; } this._hunger+=(e.isElite?6:HUNGER_PER_KILL)*(this.recipeHas('horde')?1.15:1)*(1+atlasLv('appetite')*0.06); }
  // v6.42 Feast Targets (เจ้าของเลือกข้อ 1: เติมหลอดด้วยเป้าหมาย) · มอนธรรมดาเติมนิดเดียว · เป้า 🍖 โผล่เป็นระยะ ฆ่าทัน = +15% หลอด · ไม่ทัน = หนีหาย
  tickFeast(dt){ if(this._feastOn){ const e=this._feastOn; if(!e.active||!e._feast){ this._feastOn=null; } else { e._feastLife-=dt; e._huntFlee=this.dist(this.player.x,this.player.y,e.x,e.y)<320; if(e._feastLife<=0){ e._huntFlee=false; e._feast=false; e._fleeing=true; this._feastOn=null; this.showBanner('💨 The Feast escaped','Catch the next one faster',1400); this.tweens.add({targets:e,alpha:0,duration:1200,onComplete:()=>{ if(e.active&&e._fleeing){ e.setAlpha(1); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false; } }}); } } return; }
    this._feastT=(this._feastT==null?FEAST_FIRST:this._feastT)-dt; if(this._feastT>0)return; this._feastT=FEAST_EVERY;
    const e=this.spawnElite(); if(!e)return; if(this.eliteBig)this.eliteBig(e,2.2); else { e.hp*=2.2; e.maxhp=e.hp; } e._feast=true; e._feastLife=FEAST_LIFE; e.tintColor=0xffb04d; e.setTint(0xffb04d); e.setScale((e.baseScale||1)*1.2);this.applySpecialEnemyArt(e,'feast_target_animated'); this._feastOn=e;
    this.showBanner('🍖 Feast Target!','Hunt it down within '+FEAST_LIFE+'s — worth '+Math.round(FEAST_SHARE*100)+'% of the Hunger Meter',2000); }
  claimPactMilestones(){ const ch=egCharKey(),heat=this._amapNode?Math.floor(this._amapNode.d/5):0,pb=pactBestChar(ch); if(heat<=pb)return; Save.data.pactBestChar=Save.data.pactBestChar||{}; Save.data.pactBestChar[ch]=heat;Sfx.menuCue?.('ui_pact_claim',.45);
    const got=[]; PACT_MILESTONES.forEach(m=>{ if(m.heat>pb&&m.heat<=heat){ got.push(m.emoji+' '+m.name);
      if(m.heat===2)this.sugarStage+=500; else if(m.heat===4)this.grantCurrencyReward(5,'epic','⛏ Floor reward'); else if(m.heat===6)Save.data.riftKeys=(Save.data.riftKeys||0)+1; else if(m.heat===8)this.grantGear('legend');
      else { const u=GEAR_ALL.filter(g=>g.unique); const it=Phaser.Utils.Array.GetRandom(u); if(it)Save.receiveGearInstance(it.id,{isNew:true,itemLevel:85,chapter:5}); } } });
    if(ch==='cocoa'&&pb<TITAN_RAGE4_HEAT&&heat>=TITAN_RAGE4_HEAT)got.push('🗿 Titan Rage IV unlocked');
    Save.save(); if(got.length)this.time.delayedCall(5000,()=>this.showBanner('⛏ Floor reward · '+(heat*5),got.join(' · '),2600)); }
  /* ชั้นที่ผ่าน + รางวัลของชั้น · mid = ห้อง 1–2 ของการดำ (ไม่ขึ้นแบนเนอร์ค้างไปห้องถัดไป) */
  delveNodeClear(r,mid=false){ const later=(ms,f)=>mid?null:this.time.delayedCall(ms,f);
    if(r.node!=null&&amapNode(r.node)){ const dv=delveSave(),am=dv.clears,nd=amapNode(r.node),first=!am[r.node]; am[r.node]=(am[r.node]|0)+1; const newBest=nd.d>(dv.best||0); if(newBest)dv.best=nd.d;
      { const fi=this._amapInf||{},dr=this.diffMul().reward,got=[];
        if(fi.spicy){ this.grantCurrencyReward(fi.spicy,this.currencyTierFor(),'🌶️ Spicy influence'); }
        if(fi.frosty){ const n=Math.round(6*fi.frosty*dr); Save.addThreads(n); got.push('❄️ +'+n+' Thread'); }
        if(fi.sweet){ const n=Math.round((40+r.tier*15)*fi.sweet*dr); this.sugarStage+=n; got.push('🍯 +'+n+' Sugar'); }
        if(fi.sour){ let n=0; for(let i=0;i<fi.sour;i++)if(Math.random()<0.5&&this.grantGear(Math.random()<0.25?'epic':'rare'))n++; if(n)got.push('🍋 +'+n+' gear'); }
        if(got.length)later(3800,()=>this.showBanner('🍽 Flavor rewards',got.join(' · '),2200)); }
      if(first)later(5200,()=>this.showBanner('⛏ '+nd.name+' · Floor '+nd.d,(amapNodePts(nd)?'+'+amapNodePts(nd)+' Hollow point'+(amapNodePts(nd)>1?'s':'')+' · ':'')+'new paths revealed'+(newBest?' · new record!':''),2600));
      const dr=this.diffMul().reward;
      if(nd.type==='vault'){ const vb=Math.round((80+nd.d*12)*dr); this.sugarStage+=vb; this.grantGear('rare'); later(1200,()=>this.showBanner('💎 Treasure Pocket','🍬 +'+vb+' Sugar · bonus gear',1800)); }
      if(nd.type==='elite'){ this.grantGear('epic'); later(1200,()=>this.showBanner('💀 Elite Den','Epic gear secured',1800)); }
      if(nd.type==='city'&&first){ const cb=Math.round((300+nd.d*25)*dr); this.sugarStage+=cb; Save.data.riftKeys=(Save.data.riftKeys||0)+1; this.grantCurrencyReward(3,this.currencyTierFor(),'🏰 Candy City'); later(1200,()=>this.showBanner('🏰 Candy City','🍬 +'+cb+' Sugar · 🗝 +1 Hunger Key',2200)); }
      this.delveNodeRewards(nd,dr,mid);   /* v8.3.81 */
      if(nd.type==='boss'&&first){ this.grantCurrencyReward(4,this.currencyTierFor(),'👑 Floor '+nd.d); later(1200,()=>this.showBanner('👑 Floor '+nd.d+' conquered','Checkpoint saved'+(nd.d===30?' · ✦ The Hunger Beneath is open':''),2400)); } } }
  finishRecipeBoss(){ const r=this._recipe; if(!r)return; this.claimPactMilestones(); this.gatePayout?.();
    if(this._sugarRewardMap){ this._sugarRewardMap=false; this.sugarStage=Math.round((this.sugarStage||0)*1.5); } if((this._pactHeat||0)>(Save.data.pactBest||0)){ Save.data.pactBest=this._pactHeat; Save.save(); this.time.delayedCall(2600,()=>this.showBanner('🔥 New Pact record: Heat '+this._pactHeat,'',2000)); }
    const at=atlasData(); at[r.theme]=Math.max(at[r.theme]||0,r.tier);
    this.delveNodeClear(r);
    if(!Save.data.recipeBest)Save.data.recipeBest={}; const k=r.theme,prev=Save.data.recipeBest[k],fill=Math.round(this._recipeFillT);
    let best=false; if(this._hungerDone&&this._recipeFillT<RECIPE_TIME_CAP&&(!prev||fill<prev)){Save.data.recipeBest[k]=fill;best=true;}
    let bonus=0; if(this._recipeFast){ bonus=Math.round((60+r.tier*25)*this.diffMul().reward); this.sugarStage+=bonus; }
    const got=[],lost=0; const capBefore=mapTierCap(); Save.data.recipeMaxClear=Math.max(Save.data.recipeMaxClear||0,r.tier); const newCap=mapTierCap();
    const frag=1+Math.floor(r.tier/4)+(this._recipeFast?1:0); Save.data.pinnacleFrags=(Save.data.pinnacleFrags||0)+frag; let keys=0;
    while(Save.data.pinnacleFrags>=RECIPE_FRAGS_PER_KEY){Save.data.pinnacleFrags-=RECIPE_FRAGS_PER_KEY;Save.data.riftKeys=(Save.data.riftKeys||0)+1;keys++;}
    const uqPool=uniqueForTheme(r.theme),uqChance=0.05+r.tier*0.01+(r.rarity==='rare'?0.05:0)+(this._recipeFast?0.03:0)+0.03*((this._amapInf&&this._amapInf.fermented)||0); let uqGot=null;
    if(uqPool.length&&Math.random()<uqChance){ const u=Phaser.Utils.Array.GetRandom(uqPool),d=Save.receiveGearInstance(u.id,{isNew:true,itemLevel:Math.min(100,70+r.tier*2),chapter:5}); if(d)uqGot=u; }
    if(uqGot){ Save.data.uniqueFound=Save.data.uniqueFound||{}; Save.data.uniqueFound[uqGot.id]=(Save.data.uniqueFound[uqGot.id]||0)+1; this.time.delayedCall(7800,()=>{ this.screenFlash(0xc9a3ff,0.6,500); this.showBanner('🟣 HEIRLOOM: '+uqGot.emoji+' '+uqGot.name,uqGot.desc.replace('HEIRLOOM · ',''),3000); }); }
    Save.data.recipeMaxTier=Math.max(Save.data.recipeMaxTier||1,...got.map(d=>d.tier),r.tier);
    Save.save(); this._recipeLoot={got,lost,frag,keys};
    this.showBanner((this._amapNode?'⛏ Floor '+this._amapNode.d:'📜 Recipe T'+r.tier)+' cleared!',(this._recipeFast?'⚡ Speed bonus 🍬'+bonus+' · ':'')+'Fill '+fill+'s'+(best?' · NEW BEST':''),2400);
    const line=got.map(d=>STAGES[d.theme].emoji+' T'+d.tier+(d.rarity!=='normal'?' '+RECIPE_RARITY[d.rarity].label:'')).join(', ');
    this.time.delayedCall(2500,()=>this.showBanner(newCap>capBefore?'🗺 Tier '+newCap+' unlocked!':'🗺 Room cleared','🧩 +'+frag+' Hunger Key shard'+(frag>1?'s':'')+(keys?' · 🗝️ +'+keys+' Key':'')+' ('+(Save.data.pinnacleFrags||0)+'/'+RECIPE_FRAGS_PER_KEY+')',2600)); }
  // R3: ดรอป recipe ถัดไป — การันตี 1 ใบ (Tier เท่าเดิม; 35% +1, เร็ว +20%) · ใบที่ 2 ลุ้น 25% (+ตาม mod) · rarity ดีขึ้นตาม Tier (กฎเหล็ก)
  drawContinuousCombatStrip(g,w){
    const width=Math.min(182,w-32),x=Math.round((w-width)/2),y=45;
    g.fillStyle(0x111c2a,.93).fillRoundedRect(x,y,width,32,8);
    g.lineStyle(1,0x9ed5ea,.36).strokeRoundedRect(x+.5,y+.5,width-1,31,8);
    const remaining=Math.max(0,this.waveTimer||0);
    const step=this.mode==='bossWarning'||this.mode==='bossIntro'?6:
      this.waveIndex===(this.chapterRestWave?.()??3)?(remaining>C1_WAVE_SEC[3]-C1_RECOVERY_SEC?3:4):this.waveIndex>(this.chapterRestWave?.()??3)?5:Math.min(3,this.waveIndex);
    const gap=4,segment=(width-28-gap*6)/7;
    for(let i=0;i<7;i++){
      const tone=i<step?0x7dbea9:i===step?0xbfeaff:0x3f556b;
      g.fillStyle(tone,1).fillRoundedRect(x+14+i*(segment+gap),y+23,segment,3,1.5);
    }
  }
  continuousCombatWaveText(){
    if(this.smapWalking?.())return 'Next: '+this._smap.names[this._smap.ph];
    const remaining=Math.max(0,this.waveTimer||0);
    const rest=this.chapterRestWave?.()??3,recovering=this.waveIndex===rest&&remaining>C1_WAVE_SEC[3]-C1_RECOVERY_SEC;
    const phase=recovering?'Recovery':(this.waveIndex===0?'Warm-up':this.waveIndex<rest-1?'Pressure':this.waveIndex===rest-1?'Miniboss':this.waveIndex===rest?'Escalation':'Swarm');
    return phase+' · '+Math.ceil(remaining-(recovering?C1_WAVE_SEC[3]-C1_RECOVERY_SEC:0))+'s';
  }
  updateWaveText(){
    if(this._dream){this.dreamHud(true);return;}
    const st=STAGES[this.stageIndex]; if(!st)return;
    if(this.mode==='boss') this.timeTxt.setText('👹 Boss');
    else if(this.mode==='bossWarning') this.timeTxt.setText('Boss incoming');
    else if(this.mode==='miniWarning') this.timeTxt.setText('Miniboss incoming');
    else if(this.mode==='portal') this.timeTxt.setText('Enter the portal');
    else if(this.mode==='mini') this.timeTxt.setText('Miniboss encounter');
    else if(this.mode==='breather') this.timeTxt.setText(this._v83Run?'Get ready':'Next wave…');
    else if(this._v83Run&&this.mode==='wave')this.timeTxt.setText(this.continuousCombatWaveText());
    else this.timeTxt.setText('Wave '+(this.waveIndex+1)+'/'+st.waves+' · '+Math.max(0,Math.ceil(this.waveTimer||0))+'s');
    this.drawWavePips();
  }
  drawWavePips(){
    const g=this.pipG; if(!g)return; g.clear(); const pips=null; this.hudPipsArt?.(pips); this._bossPipImg?.setVisible(false);
    if(this.recipeMode){ this.renderRecipeProgress(g); return; }
    if(this._v83Run)return;
    const st=STAGES[this.stageIndex]; if(!st||this.mode==='boss'||this.bossName?.visible)return;
    const n=st.waves, seg=this._pipX0!=null?10:Math.min(12,(this.W*.28)/n), w=seg-4, h=this._pipX0!=null?6:4;
    const x0=this._pipX0!=null?this._pipX0:this.W-28-n*seg, y=this._pipX0!=null?Math.round(this._pipY-h/2):49;   // ย้ายลงใต้แถบ stat (กันจุดเวฟทับเลข atk/def/crit)
    for(let i=0;i<n;i++){ const x=x0+i*seg;
      let col=0x4a4059, a=0.7;                       // ยังไม่ถึง
      if(i<this.waveIndex){ col=0x8bd3a0; a=0.9; }    // ผ่านแล้ว
      else if(i===this.waveIndex){ col=0xffd166; a=1; }// เวฟปัจจุบัน
      if(pips)pips.push([x+w/2,y+h/2,i<this.waveIndex?0:i===this.waveIndex?1:2,Math.min(13,seg-1)]); else{ g.fillStyle(col,a); g.fillRoundedRect(x,y,w,h,3); }
      if(i===st.miniAt){ g.fillStyle(0xff7ac0,1); g.fillCircle(x+w/2,y-3,1.5); } // pointsชมพู=Miniboss
    }
    // ปลายแถว = บอสใหญ่
    const bx=x0+n*seg+5,by=y+h/2;   // v8.0.14 ท้ายแถว = หัวกะโหลกบอส
    let sk=this._bossPipImg; if(!sk||!sk.active){ sk=this._bossPipImg=this.textures?.exists?.('hud_ic_kill')?this.add.image(0,0,'hud_ic_kill').setDisplaySize(12,12):this.add.text(0,0,'💀',{fontSize:'10px'}).setOrigin(.5); sk.setScrollFactor?.(1); sk.setDepth?.(52); this.camUI?.(sk); this.hudList?.push(sk); }
    if(sk.type==='Image')sk.setTint(0xff8fb0); sk.setPosition(bx,by).setVisible(!!g.visible);
    if(pips)this.hudPipsArt(pips);
  }
  // Endgame: หลอดความคืบหน้า Recipe แบบเดียวกับจุดเวฟของด่าน (event / boss เป็นหมุดบนหลอด)
  // v6.2.3: ใช้อาร์ตหลอด replay (ย่อ ~70%) · หมุด event วาดใน pipG ทับหลอด
  // v6.98 หลอด progress มีชีวิต: เติมแบบลื่น + แสงวิ่ง + หัวหลอดเรือง + เด้งเมื่อเพิ่ม
  animateProgressBar(dt){ const L=this.replayProgressFill; if(!L)return; if(!this.pbFx||!this.pbFx.scene){ this.pbFx=this.camUI(this.add.graphics().setDepth(56)); }
    const g=this.pbFx; g.clear(); if(!L.visible||this._pbTarget==null){ this._pbShow=this._pbTarget||0; return; }
    const tgt=this._pbTarget; if(this._pbShow==null||tgt<this._pbShow-0.2)this._pbShow=tgt;
    if(tgt>(this._pbLast??tgt)+0.004)this._pbPop=1; this._pbLast=tgt;
    this._pbShow+=(tgt-this._pbShow)*Math.min(1,dt*6); const f=Math.max(0,Math.min(1,this._pbShow));
    L.setCrop(0,0,Math.max(1,L.frame.width*f),L.frame.height); const x0=L.x,w=L.displayWidth*f,h=L.displayHeight,y=L.y; if(w<3)return;
    const t=(this.time.now||0)/1000,sx=x0+((t*0.55)%1.4-0.2)*Math.max(w,40);
    if(sx>x0&&sx<x0+w){ g.fillStyle(0xffffff,0.28); g.fillRect(Math.max(x0,sx-7),y-h/2+1,Math.min(14,x0+w-Math.max(x0,sx-7)),h-2); g.fillStyle(0xffffff,0.5); g.fillRect(Math.max(x0,sx-1.5),y-h/2+1,3,h-2); }
    this._pbPop=Math.max(0,(this._pbPop||0)-dt*3); const pul=0.5+0.5*Math.sin(t*6),hx=x0+w;
    g.fillStyle(0xfff2b0,0.22+0.18*pul+0.3*this._pbPop); g.fillCircle(hx,y,h*0.9+3*this._pbPop+2*pul);
    g.fillStyle(0xffffff,0.85); g.fillCircle(hx,y,Math.max(2,h*0.32)); }
  renderRecipeProgress(g){ const F=this.replayProgressFrame,L=this.replayProgressFill; if(!F||!L)return;
    if(this.mode==='boss'||this._hungerDone||this.state!=='play'&&this.state!=='levelup'){ F.setVisible(false); L.setVisible(false); return; }
    const goal=this.recipeHungerGoal(),f=Math.max(0,Math.min(1,(this._hunger||0)/goal)),mw=Math.min(250,(this.W-34)*0.72),y=this._progY??(this._pad||0)+HUD_ROWS.progress;
    F.setPosition(this.W/2,y).setDisplaySize(mw,24).setVisible(true);
    L.setPosition(this.W/2-mw*.435,y).setDisplaySize(mw*.87,11).setVisible(f>0); this._pbTarget=f;
    const marks=atlasLv('eventful')>=1?[0.3]:[0.4]; if(atlasLv('eventful')>=2)marks.push(0.7);
    marks.forEach((m,i)=>{ const mx=this.W/2-mw*.435+mw*.87*m; g.fillStyle((this._recipeEventN||0)>i?0x8bd3a0:0xb98cff,1); g.fillCircle(mx,y-9,3); }); }
  waveProfile(w){
    const si=this.stageIndex;
    if(si===9){const root=[
      {name:'Crown Roots Stir',desc:'Rootlings teach the throne pulse while Thorn Chargers close open lanes',dur:52,interval:1.14,batch:2,max:30,pressureCap:.32,types:['basic','basic','fast','basic']},
      {name:'Bramble Oath',desc:'Bramble Assassins and Sap Oracles punish straight retreat',dur:55,interval:.88,batch:3,max:40,pressureCap:.47,types:['fast','dasher','shooter','basic','basic']},
      {name:'Knight of the First Root',desc:'The Ancient Root Knight rises with shielded retainers',dur:0,interval:1.00,batch:3,max:34,pressureCap:.52,types:['tank','fast','shooter','basic']},
      {name:'Memory Siege',desc:'Bark Bulwarks cover Seed Bombs and Root Choir Leeches',dur:58,interval:.84,batch:4,max:46,pressureCap:.68,types:['tank','siege','shooter','bomber','fast','basic']},
      {name:'The Crown Remembers',desc:'Every root caste answers before the True Rootmother awakens',dur:64,interval:.66,batch:5,max:54,pressureCap:.82,types:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];return root[w]||root[root.length-1];}
    if(si===8){const seasons=[
      {name:'Spring Unsealed',desc:'Budlings regenerate the garden while Sunscarabs test the outer lanes',dur:52,interval:1.18,batch:2,max:32,pressureCap:.30,types:['basic','basic','fast','basic']},
      {name:'Solstice Crossfire',desc:'Frostbells predict movement while Leafblades cut across the arena',dur:55,interval:.90,batch:3,max:42,pressureCap:.45,types:['fast','dasher','shooter','basic','basic']},
      {name:'Keeper of the Dial',desc:'The Season Keeper locks all four crests into combat formation',dur:0,interval:1.02,batch:3,max:36,pressureCap:.50,types:['tank','fast','shooter','basic']},
      {name:'Equinox Storm',desc:'Gardeners shield Thunder Husks and Four-Faced Wisps',dur:58,interval:.88,batch:4,max:48,pressureCap:.66,types:['tank','siege','shooter','bomber','fast','basic']},
      {name:'Chronobloom Paradox',desc:'Every season overlaps before the Orchid rewinds the greenhouse',dur:62,interval:.68,batch:5,max:56,pressureCap:.80,types:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];return seasons[w]||seasons[seasons.length-1];}
    if(si===7){const hive=[
      {name:'Nectar Bell',desc:'Hive Husk Drones teach that the flowers are now part of the battlefield',dur:52,interval:1.22,batch:2,max:34,pressureCap:.30,types:['basic','basic','basic','fast']},
      {name:'Crosswind Hunt',desc:'Needle Wasps and Stinger Marksmen enter from fast aerial lanes',dur:55,interval:.92,batch:3,max:44,pressureCap:.44,types:['fast','dasher','shooter','basic','basic']},
      {name:'Royal Intercept',desc:'Royal Stinger descends with a guard of Needle Wasps',dur:0,interval:1.10,batch:3,max:38,pressureCap:.50,types:['fast','dasher','basic','shooter']},
      {name:'Flower Siege',desc:'Comb Knights and Dirge Moths protect Boiling Honey Sac assaults',dur:58,interval:.94,batch:4,max:50,pressureCap:.64,types:['tank','siege','shooter','bomber','basic','fast']},
      {name:'Crown Fermentation',desc:'Every hive caste attacks before the Queen opens her crystal crown',dur:62,interval:.70,batch:5,max:58,pressureCap:.78,types:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];return hive[w]||hive[hive.length-1];}
    if(si===6){const marsh=[
      {name:'Marsh Awakening',desc:'Mycelium Drifters teach that every kill can leave dangerous ground behind',dur:52,interval:1.30,batch:2,max:34,pressureCap:0.28,types:['basic','basic','basic','fast']},
      {name:'Predictive Hunt',desc:'Cap Hoppers and Puffcap Snipers punish straight-line retreat',dur:54,interval:0.98,batch:3,max:46,pressureCap:0.42,types:['fast','dasher','shooter','basic','basic']},
      {name:'Colony Gate',desc:'The Fungal Juggernaut arrives with Drifters and Hoppers',dur:0,interval:1.20,batch:3,max:40,pressureCap:0.48,types:['basic','fast','dasher','shooter']},
      {name:'Living Network',desc:'Bulwarks protect the line while Oracles and Mold Sacs close the safe routes',dur:57,interval:1.02,batch:4,max:54,pressureCap:0.62,types:['tank','tank','siege','shooter','bomber','basic']},
      {name:'Heart Under the Mire',desc:'Every fungal role attacks together before the Behemoth wakes',dur:61,interval:0.76,batch:5,max:68,pressureCap:0.76,types:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];return marsh[w]||marsh[marsh.length-1];}
    if(si===5){const canopy=[
      {name:'Ferment Sprout',desc:'Ferment Sprouts grow from memories forced through the seasons',dur:50,interval:1.42,batch:2,max:30,pressureCap:0.22,types:['basic','basic','basic','basic','fast']},
      {name:'Hunting Vines',desc:'Vine Skippers leap across roots while sprouts cut off retreat',dur:52,interval:1.04,batch:3,max:42,pressureCap:0.36,types:['fast','fast','dasher','basic','basic']},
      {name:'Spore Warden',desc:'The Sporewarden Mantis seals the canopy and calls sprouts from the fermented floor',dur:0,interval:1.34,batch:3,max:36,pressureCap:0.42,types:['basic','fast','fast','shooter']},
      {name:'Toxic Fruit Rain',desc:'Spore Lanterns fire from afar while Rotfruit Pods explode to squeeze the field',dur:55,interval:1.14,batch:3,max:46,pressureCap:0.56,types:['tank','siege','shooter','shooter','bomber','basic']},
      {name:'Season Collapse',desc:'Mutated plants of every kind bloom before the Rootmother wakes',dur:59,interval:0.82,batch:4,max:62,pressureCap:0.70,types:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];return canopy[w]||canopy[canopy.length-1];}
    if(si===4){const crown=[
      {name:'Void Shard',desc:'Void Crumbs drift from the banquet table and start devouring scraps of flavor',dur:50,interval:1.48,batch:2,max:28,pressureCap:0.20,types:['basic','basic','basic','basic','basic','fast']},
      {name:'Crown Shredder',desc:'Crown Rippers dash through the ranks amid swarms of Void Crumbs',dur:52,interval:1.08,batch:3,max:40,pressureCap:0.34,types:['fast','fast','dasher','basic','basic']},
      {name:'Banquet Executioner',desc:'The Banquet Executioner leads the crown army to seal the oven doors',dur:0,interval:1.40,batch:2,max:32,pressureCap:0.40,types:['basic','basic','fast','fast']},
      {name:'Banquet Eye',desc:'Banquet Eyes fire from the rear while Maw Truffles squeeze the field',dur:54,interval:1.24,batch:3,max:42,pressureCap:0.52,types:['tank','siege','shooter','shooter','bomber','basic']},
      {name:'Tasteless Banquet',desc:'An army of every kind pours in before the Sovereign who devours flavor arrives',dur:58,interval:0.88,batch:4,max:58,pressureCap:0.66,types:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];return crown[w]||crown[crown.length-1];}
    if(si===1){const drain=[
      {name:'Loose Pipe Bubble',desc:'Basic rot-bubbles lead the way — learn their movement slowly',dur:46,interval:1.55,batch:2,max:24,pressureCap:0.20,types:['basic','basic','basic','basic','basic','basic','basic','basic']},
      {name:'Backflow Current',desc:'Swoopers ride the current, forcing you to change your path',dur:48,interval:1.15,batch:3,max:34,pressureCap:0.32,types:['fast','fast','dasher','basic','basic']},
      {name:'Boiling Valve',desc:'Boiling valve-keepers lead a fast reinforcement wave',dur:0,interval:1.50,batch:2,max:28,pressureCap:0.38,types:['basic','basic','basic','basic','fast','fast','fast']},
      {name:'Clogged Grate',desc:'Heavy-armored bubbles squeeze the field while spitters fire from behind',dur:50,interval:1.32,batch:2,max:34,pressureCap:0.48,types:['tank','tank','basic','basic','basic','shooter','bomber']},
      {name:'Sewer Overflow',desc:'Every kind pours in together before the sponge-demon’s chamber',dur:54,interval:0.98,batch:3,max:46,pressureCap:0.62,types:['fast','fast','dasher','shooter','bomber','tank','basic','basic']}
    ];return drain[w]||drain[drain.length-1];}
    const profiles=[
      {name:'Opening Move',desc:'A basic melee swarm eases in — read their movement first',dur:48,interval:1.60,batch:2,max:25,pressureCap:0.18,types:si===0?['basic']:['basic','basic','basic','fast']},
      {name:'Lightning Swarm',desc:'Fast enemies charge in groups — don’t stand still',dur:50,interval:1.10,batch:3,max:38,pressureCap:0.30,types:['fast','fast','dasher','basic','basic']},
      {name:'Stage Warden',desc:'A miniboss with a melee support wave',dur:0,interval:1.50,batch:2,max:30,pressureCap:0.36,types:si===0?['basic']:['basic','basic','basic','basic','fast','fast']},
      {name:'Iron Wall',desc:'Tanks and ranged lines squeeze the field',dur:52,interval:1.35,batch:2,max:36,pressureCap:0.48,types:si===0?C11_WALL:si<2?['tank','tank','basic','basic','basic','basic','acid','shooter']:['tank','siege','shooter','basic','basic']},
      {name:'Final Trial',desc:'A mixed wave before the boss confrontation',dur:56,interval:0.92,batch:4,max:52,pressureCap:0.62,types:si===0?C11_FINAL:['fast','dasher','shooter','bomber','tank','siege','basic','basic']}
    ];
    return profiles[w]||profiles[profiles.length-1];
  }
  // v5.7: บทพูดคั่นเวฟ = บับเบิลเหนือหัวตัวละคร ไม่หยุดเกม (เดิมหยุดเกม 3.6-7 วิทุกเวฟ) · ชื่อเวฟยังขึ้นเป็นแบนเนอร์ใน beginWave
  playWaveCutscene(w,beat,done){
    if(this._inTutorial){done();return;}
    const reactions=STORY_REACTIONS[this.character]||STORY_REACTIONS.momo,quote=reactions[w%reactions.length];
    this.showSpeechBubble(quote,Phaser.Math.Clamp(1800+quote.length*45,2600,4200));
    done();
  }
  /* v7.9.60 Ruby: กรอบดำขอบขาว + รูปมาสคอต (ภาพ mascot_ruby ถ้ามี ไม่งั้นวาดโมจิชั่วคราว) + ป้ายชื่อ · [คำ] = สีทอง/เขียวสลับ · คิวทีละข้อความ */
  /* v8.0.2 ใบ 45 Motion Comic: เล่นฉากเรื่องราวแบบเลเยอร์ (ฉาก far/mid/fg ขยับ zoom/pan + หุ่น + FX) บน storyLayer · โหลดภาพทีละฉาก เล่นจบลบ texture cs_ · ภาพไม่มา = คืน false ให้ใช้ของเดิม */
  mcScene(id){const m=/^b(\d{2})$/.exec(id||'');const Q=typeof mcPlain==='function'?mcPlain:x=>x,P=m&&this._bossSpoke===Number(m[1])&&this.state!=='menu'&&typeof bossSpokeTrim==='function'?x=>Q(bossSpokeTrim(x)):Q;return P(m?bossMotionScene(Number(m[1]),!!(this._mc61Off&&this._mc61Off[id])):(typeof MOTION_COMICS!=='undefined'?MOTION_COMICS[id]||null:null));}
  mcKeys(sc,o={}){ if(sc.scroll&&sc.scrollLayers&&!o.noLayers){ const s=new Set(['sb_paper']); for(const p of sc.scroll){ (p.ly||[]).forEach(l=>s.add(l[0])); (p.fx||[]).forEach(f=>s.add(f[0])); } return [...s]; }   // v8.3.50 ใบ 99: ปัดอ่านแบบแยกชั้น โหลดเฉพาะชั้น (ไม่มา = โหลดชุดหนังสือ/cine)
    const s=new Set(); for(const sh of sc.shots){ (sh.bg||[]).forEach(k=>s.add(k)); (sh.L||[]).forEach(l=>s.add(l[0])); if(sh.page)s.add(sh.page); if(sh.pageB)s.add(sh.pageB); } if(sc.book)['sb_paper','sb_frame','sb_divider','sb_dropcap_bg'].forEach(k=>s.add(k)); return [...s]; }   // v8.3.46 + หน้าหนังสือ (ใบ 98)
  mcSeen(id){ return !!((Save.data||{}).mcSeen||{})[id]; }
  mcStory(){ return !this.recipeMode&&!this.riftMode&&!this.bossRush&&!this._inTutorial&&!this._pinnacleRun; }
  mcGate(id,cont){ const d=Save.data||{}; if(!id||!this.mcScene(id)||!this.add||!this.storyLayer||d.settings?.noRuby||this.mcSeen(id)||(this._mcFail||{})[id])return false;
    if(this._mc&&!this._mc.done)return true; this.playMotionComic(id,ok=>cont&&cont(ok)); return true; }
  mcGateList(ids,cont){ let ok=true,started=false; const step=i=>{ for(;i<(ids||[]).length;i++){ if(this.mcGate(ids[i],r=>{ ok=ok&&r; step(i+1); })){ started=true; return; } } if(started&&cont)cont(ok); }; step(0); return started; }
  playMotionComic(id,done){ const sc=this.mcScene(id),layer=this.storyLayer; if(!sc||!layer){ done&&done(false); return; }
    const prev=this.state,wasPlay=prev==='play',W=this.W,H=this.H,owner=this._bossComicOwner,prevMusic=Sfx._currentBgmKey; const mood=/^(s16|s17)$/.test(id)?'finale':/^(s11|s13|s06|s07|s08|s09)$/.test(id)?'hope':/^(s01|s12|s14|s15|b)/.test(id)?'tension':'calm'; if(wasPlay)this.physics.pause(); this.state='cinematic';
    layer.removeAll(true); layer.setVisible(true);
    const menuHid=!!this.menu?.visible; if(menuHid)this.menu.setVisible(false);   // v8.1.21 ฉากเรื่องทึบเต็มจอ: ไม่ต้องวาดฉากเมนูหลักซ้อนข้างหลัง (GPU)
    const mc={id,sc,layer,i:-1,objs:[],tw:[],ev:[],done:false,ready:false,shotAt:0,t0:Date.now(),red:!(this.hubMotionAllowed?this.hubMotionAllowed():true)}; this._mc=mc;
    const veil=this.add.rectangle(0,0,W,H,0x07040b,1).setOrigin(0),lt=this.add.text(W/2,H/2,'✦ Loading story…\nTap to skip',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'14px',color:'#ffd166',align:'center',lineSpacing:6}).setOrigin(.5).setAlpha(0);
    layer.add([veil,lt]); this.tweens.add({targets:lt,alpha:.85,duration:500,delay:700});
    let keys=this.mcKeys(sc);const drop=()=>keys.filter(k=>/^(cs_|cs61_|cs106_|vfx_cs61_|sb_|ss_|ssfx_|cf_|cfx_)/.test(k)&&this.textures.exists(k)).forEach(k=>{ if(this.anims.exists(k))this.anims.remove(k); this.textures.remove(k); });
    let to=null; const finish=seen=>{ if(mc.done)return;const owned=!owner||this.bossComicValid(owner);if(!owned)seen=false; mc.done=true; to&&to.remove(false); this.mcClearShot(mc); this._finishStoryCutscene=null; layer.removeAll(true); layer.setVisible(false); if(menuHid&&this.menu)this.menu.setVisible(true);
      const d=Save.data; if(seen){ (d.mcSeen||(d.mcSeen={}))[id]=1; if(id==='s00'||id==='s01'){ d.storyIntroSeen=true; (d.rubyStorybook||(d.rubyStorybook={}))[0]=3; (d.rubyStory||(d.rubyStory={}))[0]=1; } Save.save(); } else (this._mcFail||(this._mcFail={}))[id]=1;
      this.voiceStop?.(mc);this.storyMusicStop?.();if((Sfx._currentBgmKey||'').startsWith('bgm_a04_bgm_story_')){let pm=prevMusic;if(pm&&this.mode==='reward'&&!this.boss&&typeof bgmKeyFor==='function'&&/_boss|^bgm_boss|^bgm_[mb]\d/.test(pm)){pm=bgmKeyFor('stage',(this.stageIndex||0)+1)||pm;Sfx._bgmIntense=false;}   /* v8.3.124 ออดิทเสียง: จบฉากหลังบอส ไม่กลับไปเล่นเพลงสู้บอส → เพลงด่าน */
      if(!pm||!Sfx._playTrack(pm,pm.startsWith('bgm_boss')?.34:.28))Sfx.playMainBgm();}drop(); if(this._mc===mc)this._mc=null; if(owned){if(this.state==='cinematic')this.state=prev;if(wasPlay)this.physics.resume();done&&done(!!seen);} };
    mc.finish=finish; this._finishStoryCutscene=p=>this.mcTap(mc,p);
    to=this.time.delayedCall(12000,()=>{ if(!mc.ready)finish(false); });
    const go=()=>this.ensureGroup(k=>keys.includes(k),()=>{ if(mc.done){ drop(); return; } if(keys.some(k=>!this.realTex(k))){ if(mc.sc.scrollLayers&&!mc._noLayers){ mc._noLayers=true; drop(); keys=this.mcKeys(mc.sc,{noLayers:true}); go(); return; } if(mc.sc.v61){ const lg=bossMotionScene(Number(String(id).slice(1)),true); if(lg){ drop(); (this._mc61Off||(this._mc61Off={}))[id]=1; mc.sc=lg; keys=this.mcKeys(lg); go(); return; } } finish(false); return; } to.remove(false); mc.ready=true;this.storyMusicPlay?.('bgm_a04_bgm_story_'+mood,()=>this._mc===mc&&!mc.done,.22); if(mc.sc.cineFull&&!mc.red&&this.scrollLayersReady?.(mc.sc))this.cineStory(mc); else if(mc.sc.scroll&&!mc.sc.cineFull&&!mc.red&&(this.scrollLayersReady?.(mc.sc)||this.scrollStoryReady?.(mc.sc)))this.scrollStory(mc); else this.mcTitle(mc); },{all:true,quiet:true,fx:true});   // v8.0.84 ใบ 61 โหลดไม่ได้ → ฉาก 2 ช็อตเดิม
    go();
  }
  mcTap(mc,p){ if(mc.done)return; if(!mc.ready){ if(Date.now()-(mc.t0||0)<2500)return; mc.finish(false); return; }   /* v8.2.1 owner 🐞: a tap right as the story opened (still loading) skipped the hero rescue scene → loading ignores taps for 2.5 s */ const s=mc.skip;
    if(p&&s&&p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h){ Sfx.select&&Sfx.select(); mc.finish(true); return; }
    if(mc.typing){ mc.typing(); return; }   // แตะครั้งแรก = พิมพ์ข้อความให้ครบก่อน
    if(Date.now()-mc.shotAt<350)return; this.mcNext(mc); }
  mcNext(mc){ if(mc.done)return; if(mc.i+1>=mc.sc.shots.length){ mc.finish(true); return; } this.mcShot(mc,mc.i+1); }
  mcClearShot(mc){ this.voiceStop?.(mc); mc.tw.forEach(t=>t&&t.remove&&t.remove()); mc.ev.forEach(e=>e&&e.remove&&e.remove(false)); mc.objs.forEach(o=>o&&o.active&&o.destroy()); mc.tw=[]; mc.ev=[]; mc.objs=[]; mc.typing=null; mc.layer.removeAll(true); }
  mcOpen(id){ const d=Save.data||{},g=MC_GALLERY.find(x=>x[0]===id); if(!g||!this.mcScene(id))return false; if((d.mcSeen||{})[id])return true; return g[3]<0?!!d.tutorialDone:!!(d.stageMastery||{})[g[3]]; }
  buildStoryBook(){ this.menu.removeAll(true); this.tapZones=[]; this._screenBg('Story','screen_chapter','hub'); this.drawCodexTabs?.('story');
    const w=this.W,h=this.H,hs=this._hdrShift(),list=MC_GALLERY.filter(g=>this.mcScene(g[0])),open=list.filter(g=>this.mcOpen(g[0])).length,F='NunitoUI, sans-serif';
    this.menu.add(this.add.text(w/2,93+hs,'📖 Story so far · '+open+' / '+list.length+' scenes',{fontFamily:F,fontStyle:'bold',fontSize:'13px',color:'#ffe08a'}).setOrigin(.5));
    const top=106+hs,gap=8,cols=2,cw=(w-28-gap)/cols,rows=Math.ceil(list.length/cols),th=Math.max(52,Math.min(66,(h-top-12)/rows-gap));
    list.forEach(([id,em,name],i)=>{ const x=14+(i%cols)*(cw+gap),y=top+Math.floor(i/cols)*(th+gap),ok=this.mcOpen(id),sc=this.mcScene(id),g=this.add.graphics();
      g.fillStyle(0x000000,.35).fillRoundedRect(x+2,y+3,cw,th,12).fillStyle(ok?0x2c1f3c:0x1d1726,.95).fillRoundedRect(x,y,cw,th,12).lineStyle(1.5,ok?0xe0b981:0x463c55,ok?.9:.8).strokeRoundedRect(x,y,cw,th,12);
      const r=Math.min(18,th*.32),cx=x+10+r,cy=y+th/2; g.fillStyle(ok?0x4a2f5e:0x2a2334,1).fillCircle(cx,cy,r); this.menu.add(g);
      this.menu.add(this.add.text(cx,cy,ok?em:'🔒',{fontSize:Math.round(r*1.05)+'px'}).setOrigin(.5).setAlpha(ok?1:.6));
      const tx=cx+r+8,tw=x+cw-8-tx,nm=this.add.text(tx,y+th*.3,ok?name:'???',{fontFamily:F,fontStyle:'bold',fontSize:'13px',color:ok?'#fff1df':'#7d728c'}).setOrigin(0,.5); let f=13; while(nm.width>tw&&f>11)nm.setFontSize(--f+'px'); if(nm.width>tw){ nm.setWordWrapWidth(tw); nm.setLineSpacing?.(-2); nm.setMaxLines?.(2); nm.setY(y+th*.34); } this.menu.add(nm);
      const sub=this.add.text(tx,y+th*.68,ok?(sc.tag||''):'Keep playing to unlock',{fontFamily:F,fontStyle:'italic',fontSize:'10px',color:ok?'#cbb8dc':'#5f566c'}).setOrigin(0,.5); let st=sub.text; while(sub.width>tw&&st.length>2){ st=st.slice(0,-1); sub.setText(st.trimEnd()+'…'); } this.menu.add(sub);
      this._zone(x,y,cw,th,()=>{ if(!ok){ this.menuToast?.('🔒 Keep playing to unlock this scene'); return; } this.storyReplay(id); }); this.tapZones[this.tapZones.length-1].tag='story_'+id; });
    this.menu.setVisible(true); }
  storyReplay(id){ if(this._mc&&!this._mc.done)return; if(this._mcFail)delete this._mcFail[id];
    this.playMotionComic(id,ok=>{ if(!ok)this.menuToast?.('Story art could not load — try again'); if(this.state==='menu'){ this.menuScreen='story'; this.buildMenuScreen(); } }); }
  /* v8.0.3 การ์ดชื่อแบบหนัง: ตัวหนังสือค่อย ๆ ลอยขึ้น + เส้นทอง + คำโปรย + ฝุ่นลอย · ใช้ทั้งตอนเข้าด่านและก่อนฉากเรื่อง · คืน {objs,dur,out(ms,cb)} */
  cineTitle(parent,o={},reg){ const W=this.W,H=this.H,red=!(this.hubMotionAllowed?this.hubMotionAllowed():true),sp=o.speed||1,y0=o.y??H*.42,F='NunitoUI, sans-serif',objs=[],motes=[];
    Sfx.orderCue?.(o.kicker?.includes('STORY')?'story_title':'stage_title',.35,1);const T=c=>{ const t=this.tweens.add(c); reg&&reg(t); return t; },add=x=>{ parent.add(x); objs.push(x); return x; };
    if(!red)for(let j=0;j<16;j++){ const x=Math.random()*W,y=H*(.3+Math.random()*.6),m=this.add.circle(x,y,.8+Math.random()*1.6,j%3?0xffe7c2:0xffc36b,1).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD); parent.add(m); motes.push(m); const d=3800+Math.random()*3200;
      T({targets:m,y:y-(70+Math.random()*120),x:x+(Math.random()*40-20),duration:d,delay:Math.random()*1500,repeat:-1}); T({targets:m,alpha:.25+Math.random()*.45,duration:d/2,delay:Math.random()*1500,yoyo:true,repeat:-1}); }
    const kick=add(this.add.text(W/2,y0-30,o.kicker||'',{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#e0b981',letterSpacing:4}).setOrigin(.5));
    const title=add(this.add.text(W/2,y0,o.title||'',{fontFamily:F,fontStyle:'bold',fontSize:Math.round(Math.min(30,W*.078))+'px',color:'#fff1df',align:'center',wordWrap:{width:W-80},padding:{x:22,y:14}}).setOrigin(.5,0)); title.setShadow(0,0,'#ff9e5e',14,true,true);
    const ly=y0+title.height-6,line=add(this.add.graphics({x:W/2,y:ly})); line.lineStyle(2,0xe0b981,.85); line.lineBetween(-Math.min(120,W*.3),0,Math.min(120,W*.3),0); line.fillStyle(0xffd98a,1); line.fillCircle(0,0,3);
    const tag=add(this.add.text(W/2,ly+16,o.tag||'',{fontFamily:F,fontStyle:'italic',fontSize:'15px',color:'#dccbe8',align:'center',wordWrap:{width:W-60},lineSpacing:4}).setOrigin(.5,0));
    const dur=Math.round((o.tag?3900:2700)*sp);
    if(red){ objs.forEach(x=>x.setAlpha(1)); }
    else { [kick,title,tag].forEach(x=>x.setAlpha(0)); line.setScale(0,1);
      T({targets:kick,alpha:1,y:kick.y,duration:900*sp,delay:300*sp,ease:'Sine.easeOut'}); kick.y+=8;
      title.y+=18; title.setScale(.95); T({targets:title,alpha:1,y:y0,scale:1,duration:1500*sp,delay:800*sp,ease:'Sine.easeOut'});
      T({targets:line,scaleX:1,duration:900*sp,delay:1900*sp,ease:'Cubic.easeOut'});
      tag.y+=10; T({targets:tag,alpha:1,y:ly+16,duration:1400*sp,delay:2500*sp,ease:'Sine.easeOut'}); }
    const out=(ms,cb)=>{ const all=[...objs,...motes]; if(red||!all.length){ cb&&cb(); return; } T({targets:objs,alpha:0,y:'-=10',duration:ms,ease:'Sine.easeIn'}); T({targets:motes,alpha:0,duration:ms,onComplete:()=>cb&&cb()}); };
    return {objs:[...objs,...motes],dur,out};
  }
  mcTitle(mc){ if(mc.sc.noTitle){ mc.i=-1; this.mcNext(mc); return; } this.mcClearShot(mc); mc.i=-1; mc.shotAt=Date.now(); const L=mc.layer,W=this.W,H=this.H,bg=this.add.rectangle(0,0,W,H,0x07040b,1).setOrigin(0); L.add(bg); mc.objs.push(bg);
    const ct=this.cineTitle(L,{kicker:'MOCHITOPIA · STORY',title:mc.sc.title,tag:mc.sc.tag,speed:.72},t=>mc.tw.push(t)); mc.objs.push(...ct.objs);
    mc.ev.push(this.time.delayedCall(ct.dur+800,()=>{ if(mc.done||mc.i!==-1)return; ct.out(650,()=>{ if(!mc.done&&mc.i===-1)this.mcNext(mc); }); })); }
  mcMotes(mc,kind,n){ const W=this.W,H=this.H,C={dust:[0xfff1d6,.45],ember:[0xff8a3d,.9],snow:[0xffffff,.85],spark:[0xffe27a,.9]}[kind]||[0xfff1d6,.45],fall=kind==='snow';
    for(let j=0;j<n;j++){ const x=Math.random()*W,y=Math.random()*H*.7,m=this.add.circle(x,y,fall?1.4+Math.random()*1.8:.8+Math.random()*1.5,C[0],1).setAlpha(0); if(kind==='ember'||kind==='spark')m.setBlendMode(Phaser.BlendModes.ADD);
      mc.layer.add(m); mc.objs.push(m); const d=kind==='ember'?1800+Math.random()*1600:3200+Math.random()*3200,dl=Math.random()*1400;
      mc.tw.push(this.tweens.add({targets:m,y:y+(fall?1:-1)*(90+Math.random()*160),x:x+(Math.random()*50-25),duration:d,delay:dl,repeat:-1}));
      mc.tw.push(this.tweens.add({targets:m,alpha:C[1]*(.5+Math.random()*.5),duration:d/2,delay:dl,yoyo:true,repeat:-1})); } }
  mcLines(mc,at,dur,cx,cy){ const W=this.W,H=this.H,R=Math.hypot(W,H)*.62,g=this.add.graphics().setAlpha(0); mc.layer.add(g); mc.objs.push(g);
    const draw=()=>{ g.clear(); g.fillStyle(0xffffff,.9); for(let j=0;j<34;j++){ const a=Math.random()*Math.PI*2,w=.01+Math.random()*.018,r0=R*(.4+Math.random()*.24); g.beginPath(); g.moveTo(cx+Math.cos(a-w)*R,cy+Math.sin(a-w)*R); g.lineTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0); g.lineTo(cx+Math.cos(a+w)*R,cy+Math.sin(a+w)*R); g.closePath(); g.fillPath(); } };
    const go=()=>{ if(!g.active)return; g.setAlpha(.7); draw(); mc.ev.push(this.time.addEvent({delay:60,repeat:Math.ceil(dur/60),callback:()=>{ if(g.active)draw(); }})); mc.tw.push(this.tweens.add({targets:g,alpha:0,delay:dur*.55,duration:dur*.45})); };
    if(at)mc.ev.push(this.time.delayedCall(at,go)); else go(); }
  /* v8.3.46 ใบ 98: วาดหน้าหนังสือนิทาน (กระดาษ + ภาพเต็ม + ภาพคู่จางทับ + เส้นคั่น + drop cap + กรอบ) · คืนตำแหน่งข้อความ */
  mcBookPage(mc,sh,i,{W,H,add,tw,at,red,dur}){
    const wide=W>H,m=Math.round(Math.min(W,H)*.045),paper=add(this.add.tileSprite(0,0,W,H,'sb_paper').setOrigin(0));
    let ix,iy,iw,ih; if(wide){ ih=H-m*2-12; iw=Math.min(ih*.75,W*.5); ix=m+10; iy=m+6; } else { iw=W-m*2-12; ih=Math.min(iw*4/3,H*.6); ix=(W-iw)/2; iy=m+Math.round(H*.035); }
    const fit=(k)=>{ const im=add(this.add.image(ix+iw/2,iy+ih/2,k)); const s=Math.max(iw/im.width,ih/im.height); im.setScale(s); return [im,s]; };
    const soft=this.mcSoftMask?.(Math.round(iw),Math.round(ih)); let mask;   /* v8.3.47 เจ้าของ: ขอบภาพไม่กลืนกับหนังสือ → ขอบนุ่มแบบสีน้ำ จางลงเนื้อกระดาษจริงทั้ง 4 ด้าน (WebGL bitmap mask) */
    if(soft){ const mi=this.make.image({x:ix+iw/2,y:iy+ih/2,key:soft,add:false}); mask=new Phaser.Display.Masks.BitmapMask(this,mi); mc.objs.push(mi); }
    else { const msk=this.make.graphics({x:0,y:0,add:false}); msk.fillStyle(0xffffff).fillRect(ix,iy,iw,ih); mask=msk.createGeometryMask(); mc.objs.push(msk); }
    const [a,sa]=fit(sh.page); a.setMask(mask); if(!red)tw({targets:a,scale:sa*1.045,duration:dur,ease:'Sine.inOut'});
    if(sh.pageB&&this.realTex?.(sh.pageB)){ const [b,sb]=fit(sh.pageB); b.setMask(mask).setAlpha(0); if(red)b.setAlpha(1); else { tw({targets:b,scale:sb*1.045,duration:dur,ease:'Sine.inOut'}); at(sh.pageAt||1500,()=>{ if(b.active)tw({targets:b,alpha:1,duration:2200,ease:'Sine.inOut'}); }); } }
    if(!soft){ const pc=0xf6e7c8,fd=add(this.add.graphics()); fd.fillGradientStyle(pc,pc,pc,pc,0,0,1,1); fd.fillRect(ix,iy+ih*.8,iw,ih*.2+1); }   // Canvas: ขอบล่างภาพจางลงกระดาษ (สำรอง)
    let ty; if(wide){ ty=iy+ih*.3; } else { ty=iy+ih+8; if(this.realTex?.('sb_divider')){ const dv=add(this.add.image(W/2,ty+8,'sb_divider')); dv.setScale(Math.min(1,(W*.62)/dv.width)); } ty+=26; }
    const tx0=wide?ix+iw+28:m+18,tw0=wide?W-tx0-m-18:W-tx0*2,cap=String(sh.cap||''),q=cap.match(/^[“"']?/)[0],first=cap.slice(q.length,q.length+1),rest=cap.slice(q.length+1),fs=wide?14:W<380?15:16,ds=Math.round(fs*3.1);
    if(first&&this.realTex?.('sb_dropcap_bg')){ const db=add(this.add.image(tx0+ds/2,ty+ds/2,'sb_dropcap_bg').setDisplaySize(ds,ds)); const dl=add(this.add.text(tx0+ds/2,ty+ds/2,first,{fontFamily:'Georgia, "Times New Roman", serif',fontStyle:'bold',fontSize:Math.round(ds*.52)+'px',color:'#8a3a3a'}).setOrigin(.5)); if(!red){ [db,dl].forEach(o=>o.setAlpha(0)); tw({targets:[db,dl],alpha:1,duration:500,delay:200}); } }
    if(this.realTex?.('sb_frame')){ if(this.add.nineslice&&this.game?.renderer?.type===Phaser.WEBGL)add(this.add.nineslice(W/2,H/2,'sb_frame',null,W*2,H*2,136,136,98,98).setScale(.5)); else add(this.add.image(W/2,H/2,'sb_frame').setDisplaySize(W,H)); }
    return {x:tx0+ds+10,y:ty+2,w:tw0-ds-10,fs,kx:wide?tx0+tw0/2:W/2,ky:H-m-26,rest:(q?q:'')+rest};   // ป้ายหน้าไปล่างสุด (ไม่ทับเส้นคั่น)
  }
  /* v8.3.47 หน้ากากขอบนุ่มสีน้ำ (สร้างครั้งเดียวต่อขนาด) · กลางทึบ ขอบจาง 9–12% · ล่างจาง 26% · ขอบหยักนุ่มแบบสีน้ำซึม */
  mcSoftMask(w,h){ if(this.game?.renderer?.type!==Phaser.WEBGL||!(w>8&&h>8))return null; const key='_sbmask_'+w+'x'+h; if(this.textures.exists(key))return key;
    const t=this.textures.createCanvas(key,w,h); if(!t)return null; const c=t.getContext(); c.fillStyle='#fff'; c.fillRect(0,0,w,h); c.globalCompositeOperation='destination-out';
    const edge=(x0,y0,x1,y1,rx,ry,rw,rh)=>{ const g=c.createLinearGradient(x0,y0,x1,y1); g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(.35,'rgba(0,0,0,.55)'); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.fillRect(rx,ry,rw,rh); };
    const fx=Math.round(w*.11),ft=Math.round(h*.09),fb=Math.round(h*.26);
    edge(0,0,fx,0,0,0,fx,h); edge(w,0,w-fx,0,w-fx,0,fx,h); edge(0,0,0,ft,0,0,w,ft); edge(0,h,0,h-fb,0,h-fb,w,fb);
    let sd=7; const rnd=()=>{ sd=(sd*9301+49297)%233280; return sd/233280; };
    for(let k=0;k<70;k++){ const side=k%4,r=(side<2?fx:side===2?ft:fb)*(.35+rnd()*.55),px=side===0?rnd()*fx*.5:side===1?w-rnd()*fx*.5:rnd()*w,py=side===2?rnd()*ft*.5:side===3?h-rnd()*fb*.4:rnd()*h,g=c.createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,'rgba(0,0,0,.5)'); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.fillRect(px-r,py-r,r*2,r*2); }
    c.globalCompositeOperation='source-over'; t.refresh(); return key; }
  mcPageTurn(mc,i,{W,H,add,tw}){ if(i>0)try{ Sfx.playFile?.('sfx_ui_page_flip',.45); }catch(e){}   // พลิกหน้า: แผ่นกระดาษเก่าพับจากขวาไปซ้าย + เงา
    const sh=add(this.add.rectangle(0,0,W,H,0x2a1a10,.35).setOrigin(0)); tw({targets:sh,alpha:0,duration:700,ease:'Sine.out'});
    if(i>0){ const pg=add(this.add.tileSprite(W,0,W,H,'sb_paper').setOrigin(1,0)); tw({targets:pg,scaleX:0,duration:620,ease:'Sine.in',onComplete:()=>{ if(pg.active)pg.setVisible(false); }}); }
  }
  /* v8.3.49 เจ้าของ: ต้นแบบ scrollytelling (เว็บตูน + immersive web) · ปัดเลื่อนแนวตั้ง ภาพขยับตามนิ้ว · ช่องโผล่ · พารัลแลกซ์ · ภาพคู่ A→B ตามตำแหน่งเลื่อน · บอลลูน/คำเสียง · กดค้าง/ปัดขึ้น 2 จังหวะ · สั่น · เลื่อนอัตโนมัติ · Skip */
  scrollLayersReady(sc){ return !!sc.scrollLayers&&(sc.scroll||[]).every(p=>(p.ly||[]).length&&p.ly.every(l=>this.realTex?.(l[0]))&&(p.fx||[]).every(f=>this.textures.exists(f[0]))); }
  scrollStoryReady(sc){ return (sc.scroll||[]).every(p=>this.realTex?.(p.img)&&(!p.imgB||this.realTex?.(p.imgB))); }
  scrollBuzz(ms){ try{ if(Save.data.settings?.haptics!==false)globalThis.navigator?.vibrate?.(ms); }catch(e){} }
  scrollStory(mc){ this.mcClearShot(mc); const W=this.W,H=this.H,L=mc.layer,list=mc.sc.scroll,F='NunitoUI, sans-serif',SF='Georgia, "Times New Roman", serif';
    const bg=this.add.tileSprite(0,0,W,H,this.realTex?.('sb_paper')?'sb_paper':'__WHITE').setOrigin(0); if(!this.realTex?.('sb_paper'))bg.setTint(0xf6e7c8); L.add(bg);
    const root=this.add.container(0,0); L.add(root); const pw=Math.min(W-24,560),px=(W-pw)/2,gap=26; let y=Math.round(H*.18);
    const ss={mc,root,panels:[],y:0,v:0,max:0,drag:null,auto:false,lock:null,done:false,end:false,last:Date.now(),motes:[]}; mc.scrollS=ss;
    const intro=this.add.text(W/2,Math.round(H*.09),'LONG AGO',{fontFamily:SF,fontStyle:'bold',fontSize:'22px',color:'#7a4a2a',letterSpacing:6}).setOrigin(.5); root.add(intro);
    root.add(this.add.text(W/2,Math.round(H*.09)+28,'Swipe up to read  ↑',{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#9a6a3a'}).setOrigin(.5));
    for(const d of list){ const ph=Math.round(pw*(d.r||1)),P={d,y,ph,objs:[],shown:false,popped:false,sfx:false,done:!d.act};
      const sh=this.add.rectangle(px+4,y+6,pw,ph,0x3a2416,.18).setOrigin(0); const mk=(k)=>{ const im=this.add.image(px,y,k).setOrigin(0); const s=Math.max(pw/im.width,(ph*1.18)/im.height); im.setScale(s); im._s=s; return im; };
      const lay=ss.lay=ss.lay??this.scrollLayersReady(mc.sc); let a=null,b=null;
      if(lay){ const s=pw/720,mg=this.make.graphics({x:0,y:0,add:false}); mg.fillStyle(0xffffff).fillRect(px,y,pw,ph); const mask=mg.createGeometryMask(); P.mg=mg; P.s=s; P.L=[]; mc.objs.push(mg);
        const by=k=>(typeof SS99_BOX!=='undefined'&&SS99_BOX[k])||[0,0,720,960];
        d.ly.forEach((l,i)=>{ const [k,par,mode]=l,bx=by(k),im=this.add.image(0,0,k).setOrigin(0).setScale(s).setMask(mask).setAlpha(0); root.add(im); P.L.push({im,k,par,mode:mode||'base',bx,a:i?0:1,dx:0,dy:0,sc:1,pairK:0,i}); });
        P.L.forEach((q,i)=>{ if(/^(swap|over|hold|timed|bub2)$/.test(q.mode)){ q.pair=true; q.base=P.L[i-1]; } }); P.FX=[]; P.mask=mask; }
      else { a=mk(d.img); b=d.imgB?mk(d.imgB):null; if(b)b.setAlpha(0); }
      const fr=this.add.graphics(); fr.lineStyle(3,0x3a2416,.9).strokeRect(px,y,pw,ph); fr.lineStyle(1,0xfff3dc,.5).strokeRect(px+3,y+3,pw-6,ph-6);
      root.add([sh,...(a?[a]:[]),...(b?[b]:[]),fr]); P.a=a; P.b=b; P.fr=fr; P.sh=sh; if(lay)root.moveDown?.(sh);
      if(d.cap){ const t=this.add.text(0,0,d.cap,{fontFamily:SF,fontSize:(W<380?14:15)+'px',color:'#3b2a1e',wordWrap:{width:pw*.62},lineSpacing:3}); const bx=d.capB?px+pw-t.width-26:px+10,by=d.capB?y+ph-t.height-26:y+10,box=this.add.graphics(); box.fillStyle(0xfff4dc,.95).fillRect(bx,by,t.width+16,t.height+12); box.lineStyle(2,0x3a2416,.9).strokeRect(bx,by,t.width+16,t.height+12); t.setPosition(bx+8,by+6); root.add([box,t]); P.cap=[box,t]; }
      if(d.bub){ P.bub=d.bub.map((q,k)=>{ const t=this.add.text(0,0,q[1],{fontFamily:F,fontStyle:'bold',fontSize:(W<380?14:15)+'px',color:'#2a1a12',align:'center',wordWrap:{width:pw*.56}}),bw=t.width+24,bh=t.height+(q[0]?30:18),cx=q[2]==='r'?px+pw-bw/2-14:q[2]==='c'?px+pw/2:px+bw/2+14,cy=y+ph*(q[3]??(.18+k*.22)),g=this.add.graphics();
          g.fillStyle(0xffffff,1).fillRoundedRect(-bw/2,-bh/2,bw,bh,16); g.lineStyle(2.5,0x2a1a12,1).strokeRoundedRect(-bw/2,-bh/2,bw,bh,16); g.fillStyle(0xffffff,1).fillTriangle(-10,bh/2-2,10,bh/2-2,q[2]==='r'?14:-14,bh/2+16); g.lineStyle(2.5,0x2a1a12,1).lineBetween(-10,bh/2,q[2]==='r'?14:-14,bh/2+16).lineBetween(10,bh/2,q[2]==='r'?14:-14,bh/2+16);
          const c=this.add.container(cx,cy,[g]); if(q[0]){ const n=this.add.text(0,-bh/2+12,q[0],{fontFamily:F,fontStyle:'bold',fontSize:'11px',color:'#b0436a'}).setOrigin(.5); c.add(n); t.setPosition(-t.width/2,-bh/2+22); } else t.setPosition(-t.width/2,-t.height/2); c.add(t); c.setScale(0); root.add(c); return c; }); }
      if(d.sfx){ const t=this.add.text(px+pw*(d.sfx[1]??.7),y+ph*(d.sfx[2]??.3),d.sfx[0],{fontFamily:F,fontStyle:'bold',fontSize:Math.round(Math.min(44,W*.12))+'px',color:d.sfx[3]||'#ffd34d',stroke:'#2a0f1c',strokeThickness:7}).setOrigin(.5).setAngle(-8).setScale(0); root.add(t); P.sfxT=t; }
      ss.panels.push(P); y+=ph+gap; }
    const endY=y+30,endT=this.add.text(W/2,endY,'Tap to continue  ▶',{fontFamily:F,fontStyle:'bold',fontSize:'16px',color:'#7a4a2a'}).setOrigin(.5); root.add(endT); ss.endY=endY; ss.max=Math.max(0,endY+80-H);
    // overlay UI (fixed): motes, prompt, skip, auto
    const ov=this.add.container(0,0); L.add(ov); ss.ov=ov;
    for(let j=0;j<18;j++){ const m=this.add.circle(Math.random()*W,Math.random()*H,1+Math.random()*1.8,j%3?0xfff1c8:0xffc6e0,1).setAlpha(.2+Math.random()*.4).setBlendMode(Phaser.BlendModes.ADD); m._v=.2+Math.random()*.6; ov.add(m); ss.motes.push(m); }
    const pad=this._pad||14,btn=(x,label,fn)=>{ const g=this.add.graphics(); g.fillStyle(0x2a1a12,.55).fillRoundedRect(x,pad+8,74,30,15); g.lineStyle(2,0xfff1df,.75).strokeRoundedRect(x,pad+8,74,30,15); const t=this.add.text(x+37,pad+23,label,{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#ffffff'}).setOrigin(.5); ov.add([g,t]); return {x,y:pad+8,w:74,h:30,fn,t}; };
    ss.btns=[btn(W-86,'Skip ⏭',()=>{ Sfx.select?.(); this.scrollStoryEnd(mc,true); })]; ss.btns[1]={t:{setText(){}}};   // v8.3.51 เจ้าของ: เล่นเองอัตโนมัติ (ไม่มีปุ่ม Auto)
    ss.prompt=this.add.container(W/2,H*.82).setAlpha(0); { const g=this.add.graphics(),t=this.add.text(0,0,'',{fontFamily:F,fontStyle:'bold',fontSize:'15px',color:'#ffffff',stroke:'#2a1a12',strokeThickness:5}).setOrigin(.5); ss.ring=this.add.graphics(); ss.prompt.add([g,ss.ring,t]); ss.promptT=t; ov.add(ss.prompt); }
    // input
    const down=p=>{ if(ss.done)return; for(const b of ss.btns)if(p.x>=b.x-6&&p.x<=b.x+b.w+6&&p.y>=b.y-6&&p.y<=b.y+b.h+6){ ss.btnHit=b; return; } ss.drag={y:p.y,sy:ss.y,t:Date.now(),y0:p.y}; ss.v=0; if(ss.lock&&ss.lock.d.act==='hold')ss.hold=Date.now(); };
    const move=p=>{ if(ss.done||!ss.drag||!p.isDown)return; const dy=ss.drag.y-p.y; ss.drag.y=p.y; if(ss.lock){ if(ss.lock.d.act==='swipe'&&ss.drag.y0-p.y>70)this.scrollStoryAct(mc,ss.lock); return; } if(ss.cam)return; ss.y=Phaser.Math.Clamp(ss.y+dy,0,ss.max); ss.v=dy*60; };
    const up=p=>{ if(ss.done)return; if(ss.btnHit){ const b=ss.btnHit; ss.btnHit=null; b.fn(); return; } const tap=ss.drag&&Math.abs(ss.drag.y0-p.y)<8&&Date.now()-ss.drag.t<300; ss.drag=null; ss.hold=0; if(tap&&ss.end)this.scrollStoryEnd(mc,true); else if(tap&&ss.cam&&!ss.lock)ss.skipBeat?.(); };
    this.input.on('pointerdown',down); this.input.on('pointermove',move); this.input.on('pointerup',up); ss.off=()=>{ this.input.off('pointerdown',down); this.input.off('pointermove',move); this.input.off('pointerup',up); };
    this._finishStoryCutscene=()=>{};   // แตะจัดการเองด้านบน
    const ev=this.time.addEvent({delay:16,loop:true,callback:()=>this.scrollStoryTick(mc)}); mc.ev.push(ev);
    const fin=mc.finish; mc.finish=seen=>{ ss.done=true; ss.off?.(); fin(seen); };
    if(mc.sc.directed){ intro.setText(''); ss.cam={fx:W/2,fy:H*.46,z:1}; this.scrollDirect(mc,0); }
  }
  scrollStoryTick(mc){ const ss=mc.scrollS; if(!ss||ss.done||mc.done)return; const W=this.W,H=this.H,now=Date.now(),dt=Math.min(.05,(now-ss.last)/1000); ss.last=now; const px=(W-Math.min(W-24,560))/2;
    if(!ss.drag&&!ss.lock){ if(ss.auto)ss.v=Math.max(ss.v,110); ss.y=Phaser.Math.Clamp(ss.y+ss.v*dt,0,ss.max); ss.v*=ss.auto?1:Math.pow(.05,dt); if(Math.abs(ss.v)<4&&!ss.auto)ss.v=0; }
    const z=ss.cam?ss.cam.z:1; if(ss.cam){ ss.root.setScale(z); ss.root.x=W/2-ss.cam.fx*z; ss.root.y=H*.46-ss.cam.fy*z; } else ss.root.y=-ss.y;
    for(const P of ss.panels){ const top=ss.cam?ss.root.y+P.y*z:P.y-ss.y,mid=top+P.ph*z/2,vis=Phaser.Math.Clamp((H*.98-top)/(H*.32),0,1);
      const al=vis; [P.a,P.fr,P.sh].forEach(o=>o&&o.setAlpha(o===P.sh?al*.18:al)); if(P.cap)P.cap.forEach(o=>o.setAlpha(al));
      if(P.L){ const near=top<H+40&&top+P.ph>-40; if(ss.cam)P.mg.setPosition(ss.root.x,ss.root.y).setScale(z); else P.mg.y=-ss.y; if(!P.rev&&vis>.35)this.scrollLayersReveal(mc,P);
        for(const q of P.L){ q.im.setVisible(near); if(!near)continue; const s=P.s,ct=P.y+(P.ph-960*s)/2,off=(mid-H/2)*-q.par,sc=q.sc;
          q.im.setScale(s*sc).setPosition(Math.round(px+q.bx[0]*s+q.dx+(1-sc)*q.bx[2]*s/2),Math.round(ct+q.bx[1]*s+off+q.dy+(1-sc)*q.bx[3]*s/2));
          if(q.pair){ if((q.mode==='swap'||q.mode==='over')&&!ss.cam)q.pairK=Phaser.Math.Clamp((H*.6-top)/(P.ph*.7),0,1); q.im.setAlpha(q.pairK*al); if(q.base&&q.mode!=='over'&&q.mode!=='hold')q.base._hide=q.pairK; }
          else q.im.setAlpha(q.a*al*(1-(q._hide||0))); }
        for(const f of P.FX){ if(!f.sp.active)continue; const s=P.s,ct=P.y+(P.ph-960*s)/2; f.sp.setVisible(near).setPosition(px+f.x*s,ct+f.y*s+(mid-H/2)*-.16+(f.dy||0)); f.sp.setAlpha((f.a??1)*al); }
        if(P.fxQ&&!P.fxPair){ const sw=P.L.find(q=>q.mode==='swap'); if(sw&&sw.pairK>.25){ P.fxPair=true; P.fxQ.filter(f=>f[4]==='pair').forEach(f=>this.scrollFx(mc,P,f)); } }
        }
      if(P.a){ const par=(mid-H/2)*.12,s=P.a._s,cropH=P.ph/s,base=(P.a.height-cropH)/2,cy=Phaser.Math.Clamp(base+par/s,0,P.a.height-cropH),cw=Math.min(P.a.width,(this.W>0?(Math.min(W-24,560))/s:P.a.width)),cx=(P.a.width-cw)/2;
      for(const im of [P.a,P.b]){ if(!im)continue; im.setCrop(cx,cy,cw,cropH); im.setPosition(Math.round((W-Math.min(W-24,560))/2-cx*s),Math.round(P.y-cy*s)); } }
      if(P.b&&!P.d.act){ const k=Phaser.Math.Clamp((H*.62-top)/(P.ph*.7),0,1); P.b.setAlpha(k*al); }
      if(!P.popped&&mid<H*.72&&vis>.6){ P.popped=true; (P.bub||[]).forEach((c,k)=>this.tweens.add({targets:c,scale:1,duration:320,delay:(P.L?900:180)+k*(P.L?1400:650),ease:'Back.easeOut',onStart:()=>{ if(k===1&&P.L){ const q=P.L.find(z=>z.mode==='bub2'); if(q)this.tweens.add({targets:q,pairK:1,duration:500}); } }})); }
      if(P.sfxT&&!P.sfx&&mid<H*.6){ P.sfx=true; this.tweens.add({targets:P.sfxT,scale:1.15,duration:160,ease:'Back.easeOut',onComplete:()=>this.tweens.add({targets:P.sfxT,scale:1,duration:120})}); this.uiCam?.shake?.(260,.006); this.scrollBuzz(P.d.buzz||30); try{ Sfx.orderCue?.('pow_'+String(P.sfxT.text).toLowerCase().replace(/[^a-z]/g,''),.35,.12); }catch(e){} }
      if(P.d.act&&!P.done&&!ss.lock&&!ss.cam&&mid<H*.52)this.scrollLock(mc,P); }

    if(ss.lock&&ss.lock.d.act==='hold'){ const P=ss.lock; ss.holdK=Phaser.Math.Clamp((ss.holdK||0)+(ss.hold?dt/1.2:-dt*.8),0,1); if(P.b)P.b.setAlpha(ss.holdK); if(P.L){ const q=P.L.find(z=>z.mode==='hold'); if(q)q.pairK=ss.holdK; } ss.ring.clear(); ss.ring.lineStyle(5,0xffd6e8,1).beginPath(); ss.ring.arc(0,-46,22,-Math.PI/2,-Math.PI/2+Math.PI*2*ss.holdK); ss.ring.strokePath(); if(ss.hold&&Math.random()<.15)this.scrollBuzz(8); if(ss.holdK>=1)this.scrollStoryAct(mc,P); }
    else if(ss.ring)ss.ring.clear();
    const sp=1+Math.min(6,Math.abs(ss.v)/120); for(const m of ss.motes){ m.y-=m._v*sp*60*dt*(ss.v>=0?1:-1); if(m.y<-4)m.y=H+4; if(m.y>H+4)m.y=-4; }
    ss.end=ss.cam?!!ss.dirEnd:(ss.y>=ss.max-4&&!ss.lock); }
  scrollLock(mc,P){ const ss=mc.scrollS,H=this.H; if(!ss||P.done||ss.lock)return; ss.lock=P; ss.v=0; ss.auto=false; if(!ss.cam)ss.y=Phaser.Math.Clamp(P.y+P.ph/2-H*.5,0,ss.max); ss.promptT.setText(P.d.act==='hold'?'Hold to wake the Seed':'Swipe up to send the sprouts ↑'); this.tweens.add({targets:ss.prompt,alpha:1,duration:300}); ss.holdK=0; }
  scrollStoryAct(mc,P){ const ss=mc.scrollS; if(!ss||P.done)return; P.done=true; ss.lock=null; ss.hold=0; ss.drag=null; this.tweens.add({targets:ss.prompt,alpha:0,duration:250}); const W=this.W,H=this.H;
    if(P.b)this.tweens.add({targets:P.b,alpha:1,duration:300}); if(P.L){ const q=P.L.find(z=>z.mode==='hold'); if(q)q.pairK=1; (P.fxQ||[]).filter(f=>f[4]==='act').forEach(f=>this.scrollFx(mc,P,f)); } const fl=this.add.rectangle(0,0,W,H,0xfff0f6,.7).setOrigin(0); ss.ov.add(fl); this.tweens.add({targets:fl,alpha:0,duration:700,onComplete:()=>fl.destroy()}); this.scrollBuzz(P.d.act==='hold'?[20,40,60]:50); Sfx.orderCue?.('story_title',.3,1);
    if(P.d.act==='swipe')for(let j=0;j<16;j++){ const s=this.add.circle(W/2,H*.5,3+Math.random()*3,j%2?0xffd27a:0xffb6d5,1).setBlendMode(Phaser.BlendModes.ADD); ss.ov.add(s); const a=-Math.PI/2+(Math.random()-.5)*2.2,r=H*(.4+Math.random()*.4); this.tweens.add({targets:s,x:W/2+Math.cos(a)*r,y:H*.5+Math.sin(a)*r,alpha:0,duration:900+Math.random()*500,ease:'Quad.easeOut',onComplete:()=>s.destroy()}); }
    ss.v=260; }
  /* v8.3.50 ใบ 99: ชั้นภาพค่อย ๆ ปรากฏทีละชั้น (ฉากหลัง → กลาง → ตัวละคร → หน้า) แล้ว VFX ค่อย ๆ ก่อตัว */
  scrollLayersReveal(mc,P){ P.rev=true; let n=0; for(const q of P.L){ if(q.pair)continue; const i=n++; if(!i){ q.a=1; continue; }
      const m=q.mode; if(m==='rise')q.dy=34; else if(m==='slide-r')q.dx=60; else if(m==='slide-l')q.dx=-60; else if(m==='grow')q.sc=.86; else if(m==='creep')q.dy=110;
      this.tweens.add({targets:q,a:1,dx:0,dy:0,sc:1,duration:m==='creep'?2600:760,delay:220+i*340,ease:m==='grow'?'Back.easeOut':'Sine.easeOut'}); }
    const t=P.L.find(z=>z.mode==='timed'); if(t)this.tweens.add({targets:t,pairK:1,duration:1300,delay:1500,ease:'Sine.inOut'});
    P.fxQ=P.d.fx||[]; P.fxQ.filter(f=>f[4]==='show').forEach(f=>mc.ev.push(this.time.delayedCall(f[5]||0,()=>{ if(!mc.done)this.scrollFx(mc,P,f); }))); }
  scrollFx(mc,P,f){ const [k,x,y,sc,,,loop,count]=f,fx=ASSET_FX[k]; if(!fx||!this.textures.exists(k)||mc.done)return; const s=P.s,ss=mc.scrollS,n=count||1;
    for(let j=0;j<n;j++){ const sp=this.add.sprite(0,0,k,0).setMask(P.mask).setAlpha(0); if(fx.add)sp.setBlendMode(Phaser.BlendModes.ADD);   /* v8.3.51 🐞 เจ้าของ: cs_fx_seed_glow เป็นสี่เหลี่ยมดำ (ต้อง ADD) */ const half=/^ssfx_/.test(k)?2:1; sp.setScale(sc*s*half); ss.root.add(sp); const rec={sp,x,y,a:0,dy:0}; P.FX.push(rec);
      this.tweens.add({targets:rec,a:1,duration:450});
      if(n>1){ const ang=(Math.random()-.5)*1.6; rec.x=x+(Math.random()-.5)*60; sp.setAngle(ang*40); this.tweens.add({targets:rec,dy:-260-Math.random()*160,x:x+Math.sin(ang)*260,duration:1300+Math.random()*500,delay:j*90,ease:'Quad.easeOut'}); }
      let fr=0; const ev=this.time.addEvent({delay:1000/(fx.rate||14),loop:true,callback:()=>{ if(!sp.active||mc.done){ ev.remove(false); return; } fr++; if(fr>=fx.frames){ if(loop)fr=0; else { ev.remove(false); this.tweens.add({targets:rec,a:0,duration:500,onComplete:()=>sp.destroy()}); return; } } sp.setFrame(fr); }}); mc.ev.push(ev); } }
  /* v8.3.51 เจ้าของ: เล่นเองแบบกำกับกล้อง · กล้องเลื่อนไปช่องถัดไป → ซูมเข้าจุดสำคัญ (focus) → ค้างตามความยาวข้อความ → ไปต่อ · แตะ = ข้ามจังหวะ · ช่อง act รอผู้เล่นกดค้าง/ปัด */
  scrollDirect(mc,i){ const ss=mc.scrollS; if(!ss||ss.done||mc.done)return; const W=this.W,H=this.H,list=ss.panels;
    (ss.beatEv||[]).forEach(e=>e.remove(false)); ss.beatEv=[]; ss.beatTw?.forEach(t=>t.stop()); ss.beatTw=[]; const after=(ms,fn)=>{ const e=this.time.delayedCall(ms,fn); ss.beatEv.push(e); mc.ev.push(e); },tw=c=>{ const t=this.tweens.add(c); ss.beatTw.push(t); return t; };
    if(i>=list.length){ ss.dirEnd=true; tw({targets:ss.cam,fy:ss.endY,z:1,duration:900,ease:'Sine.inOut'}); after(2600,()=>this.scrollStoryEnd(mc,true)); return; }
    const P=list[i],d=P.d,pw=Math.min(W-24,560),px=(W-pw)/2,s=P.s||pw/720,ct=P.y+(P.ph-960*s)/2,f=d.focus||[360,480,1.15],cx=px+f[0]*s,cy=ct+f[1]*s,fit=Math.min(1,(H*.78)/P.ph);
    ss.skipBeat=()=>{ if(P.d.act&&!P.done)return; this.scrollDirect(mc,i+1); };
    tw({targets:ss.cam,fx:W/2,fy:P.y+P.ph/2,z:fit,duration:i?800:600,ease:'Sine.inOut'});
    after(650,()=>{ tw({targets:ss.cam,fx:Phaser.Math.Linear(W/2,cx,.75),fy:Phaser.Math.Linear(P.y+P.ph/2,cy,.75),z:fit*(f[2]||1.15),duration:2400,ease:'Sine.inOut'});
      (P.L||[]).filter(q=>q.mode==='swap'||q.mode==='over').forEach(q=>tw({targets:q,pairK:1,duration:1300,delay:700,ease:'Sine.inOut'})); });
    const txt=(d.cap||'').length+(d.bub||[]).reduce((a,b)=>a+b[1].length,0),hold=Math.max(2300,1100+txt*32+(d.bub||[]).length*700);
    if(d.act){ after(800,()=>this.scrollLock(mc,P)); const wait=()=>{ if(ss.done)return; if(P.done){ after(1300,()=>this.scrollDirect(mc,i+1)); return; } after(200,wait); }; after(900,wait); }
    else after(650+hold,()=>this.scrollDirect(mc,i+1)); }
  /* v8.3.51 เจ้าของ: ไม่เอาเว็บตูน → ฉากเต็มจอแบบหนัง · ทีละฉากจากชั้นภาพใบ 99 · ชั้นค่อย ๆ ปรากฏ · กล้องดันเข้าจุดสำคัญช้า ๆ (ชั้นใกล้ขยับมากกว่า) · VFX ก่อตัว · คำบรรยายสั้นล่างจอ · เปลี่ยนฉากด้วยการซูมทะลุ + จาง · เล่นเอง แตะ = ไปฉากถัดไป · กดค้าง/ปัดขึ้นเดิม */
  cineStory(mc){ this.mcClearShot(mc); const W=this.W,H=this.H,L=mc.layer,F='NunitoUI, sans-serif',SF='Georgia, "Times New Roman", serif';
    L.add(this.add.rectangle(0,0,W,H,0x07040b,1).setOrigin(0)); const stage=this.add.container(0,0); L.add(stage);
    const cs={mc,stage,i:-1,cur:null,done:false,lock:null,hold:0,holdK:0,ev:[],motes:[]}; mc.cineS=cs;
    const ov=this.add.container(0,0); L.add(ov); cs.ov=ov;
    const band=this.add.graphics(); band.fillGradientStyle(0x07040b,0x07040b,0x07040b,0x07040b,0,0,.88,.88).fillRect(0,H*.66,W,H*.12); band.fillStyle(0x07040b,.88).fillRect(0,H*.78,W,H*.22); ov.add(band);
    const bar=Math.round(H*.05); ov.add(this.add.rectangle(0,0,W,bar,0x000000,1).setOrigin(0));
    cs.cap=this.add.text(W/2,H*.86,'',{fontFamily:SF,fontSize:(W<380?17:18)+'px',color:'#fff3e0',align:'center',wordWrap:{width:W-48},lineSpacing:6}).setOrigin(.5).setAlpha(0); ov.add(cs.cap);
    for(let j=0;j<16;j++){ const m=this.add.circle(Math.random()*W,Math.random()*H*.75,1+Math.random()*1.8,j%3?0xfff1c8:0xffc6e0,1).setAlpha(.15+Math.random()*.35).setBlendMode(Phaser.BlendModes.ADD); m._v=.15+Math.random()*.4; ov.add(m); cs.motes.push(m); }
    const pad=this._pad||14,sg=this.add.graphics(); sg.fillStyle(0x000000,.45).fillRoundedRect(W-86,pad+8,74,30,15); sg.lineStyle(2,0xffffff,.7).strokeRoundedRect(W-86,pad+8,74,30,15); ov.add([sg,this.add.text(W-49,pad+23,'Skip ⏭',{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#ffffff'}).setOrigin(.5)]); cs.skip={x:W-92,y:pad+2,w:86,h:42};
    cs.hint=this.add.text(W-18,H-16,'Tap ▶',{fontFamily:F,fontStyle:'bold',fontSize:'12px',color:'#ffe08a'}).setOrigin(1,1).setAlpha(.6); ov.add(cs.hint); this.tweens.add({targets:cs.hint,alpha:.25,duration:800,yoyo:true,repeat:-1});
    cs.prompt=this.add.container(W/2,H*.58).setAlpha(0); cs.ring=this.add.graphics(); cs.promptT=this.add.text(0,0,'',{fontFamily:F,fontStyle:'bold',fontSize:'16px',color:'#ffffff',stroke:'#2a1a12',strokeThickness:5}).setOrigin(.5); cs.prompt.add([cs.ring,cs.promptT]); ov.add(cs.prompt);
    const down=p=>{ if(cs.done)return; const s=cs.skip; if(p.x>=s.x&&p.x<=s.x+s.w&&p.y>=s.y&&p.y<=s.y+s.h){ cs.skipHit=true; return; } cs.drag={y0:p.y,t:Date.now()}; if(cs.lock&&cs.lock.act==='hold')cs.hold=Date.now(); };
    const move=p=>{ if(cs.done||!cs.drag||!p.isDown)return; if(cs.lock&&cs.lock.act==='swipe'){ const dy=Math.max(0,cs.drag.y0-p.y); cs.swipeK=Math.min(1,dy/130);   /* v8.3.53 เจ้าของ: ปัดแล้วต้องรู้สึก · เมล็ดยืดตามนิ้ว + ประกายตามนิ้ว · ถึงระยะ = พุ่ง */
        if(Math.random()<.6){ const sp=this.add.circle(p.x+(Math.random()-.5)*14,p.y,2+Math.random()*3,Math.random()<.5?0xffd27a:0xffb6d5,1).setBlendMode(Phaser.BlendModes.ADD); cs.ov.add(sp); this.tweens.add({targets:sp,y:sp.y+30+Math.random()*30,alpha:0,scale:.3,duration:500,onComplete:()=>sp.destroy()}); }
        if(Math.random()<.2)this.scrollBuzz?.(6); if(dy>130)this.cineAct(mc); } };
    const up=p=>{ if(cs.done)return; if(cs.skipHit){ cs.skipHit=false; Sfx.select?.(); this.cineEnd(mc,true); return; } const tap=cs.drag&&Math.abs(cs.drag.y0-p.y)<10&&Date.now()-cs.drag.t<350; cs.drag=null; cs.hold=0; if(cs.lock&&cs.lock.act==='swipe'&&cs.swipeK>0)this.tweens.add({targets:cs,swipeK:0,duration:380,ease:'Back.out'}); if(tap&&!cs.lock&&Date.now()-(cs.shownAt||0)>=CINE_TAP_MIN_MS)this.cineNext(mc); };   /* v8.3.100 🐞 เจ้าของ: กดรัว = ข้ามทุกฉากไปถึงหน้าเลือกตัว → หน้าต้องค้าง ≥1.2 วิ ก่อนแตะข้ามได้ (ปุ่ม Skip เหมือนเดิม) */
    this.input.on('pointerdown',down); this.input.on('pointermove',move); this.input.on('pointerup',up); cs.off=()=>{ this.input.off('pointerdown',down); this.input.off('pointermove',move); this.input.off('pointerup',up); };
    this._finishStoryCutscene=()=>{}; const fin=mc.finish; mc.finish=seen=>{ cs.done=true; cs.off?.(); fin(seen); };
    { const vk=(mc.sc.scroll||[]).map((d,j)=>this.cineVo(mc,d,j)).filter(k=>k&&A07_CATALOG[k]&&!this.cache.audio.exists(k)); try{ vk.forEach(k=>this.load.audio(k,verUrl(A07_CATALOG[k].url))); if(vk.length&&!this.load.isLoading())this.load.start(); }catch(e){} }   /* v8.3.61 🐞 เจ้าของ: เสียงโดนตัด/บางฉากเงียบ → โหลดเสียงทั้งฉากไว้ก่อน (เดิมโหลดตอนถึงช่อง = เริ่มช้า แล้วช่องถัดไปตัดทิ้ง) */
    this.a27Ensure?.('sfx_a27_cine_');   /* v8.3.59 A27 เสียงฉากเปิด (โหลดตอนเริ่ม · ยังไม่มา = เงียบ/เสียงเดิม) */
    const tick=this.time.addEvent({delay:16,loop:true,callback:()=>this.cineTick(mc)}); mc.ev.push(tick); cs.last=Date.now(); this.cineNext(mc); }
  cineVo(mc,d,i){ if(d.vo)return d.vo; const k='vo_story_'+mc.id+'_'+(i+1); return A07_CATALOG[k]&&A07_CATALOG[k].text===d.cap?k:(d.cap&&this.voiceCaption?.('ruby',d.cap))||null; }
  /* v8.3.61 🐞 เจ้าของ: ไปช่องถัดไปเมื่อเสียงพูดของช่องนี้จบแล้วเท่านั้น (รอสูงสุด 12 วิ) · แตะเองยังข้ามได้ */
  cineNextQuiet(mc,i,t0){ const cs=mc.cineS; if(!cs||cs.done||cs.i!==i)return; const V=typeof VoiceActing!=='undefined'?VoiceActing:null,busy=!!(V&&((V.pending&&V.pending.owner===mc)||(V.active&&V.active.owner===mc&&V.active.sound?.isPlaying))),now=Date.now(); t0=t0||now;
    if(busy&&now-t0<12000){ const e=this.time.delayedCall(200,()=>this.cineNextQuiet(mc,i,t0)); cs.ev.push(e); mc.ev.push(e); return; } if(t0!==now&&!busy){ const e=this.time.delayedCall(450,()=>{ if(cs.i===i)this.cineNext(mc); }); cs.ev.push(e); mc.ev.push(e); return; } this.cineNext(mc); }
  /* v8.3.124 ออดิทเสียง: เสียงฉากเปิด/ม่านเข้าด่าน/ปฏิทินล็อกอิน (19 ไฟล์ ~200 KB) โหลดล่วงหน้าตอนหน้า title · เดิมโหลดตอนเล่นจริง → เครื่องช้าเงียบ 3–4 วิแรก */
  warmEntryAudio(){ if(this._entryAudioWarm)return; try{ const ks=Object.keys(ASSET_AUDIO).filter(k=>(/^sfx_a20_|^sfx_a27_cine_/.test(k)||k==='sfx_story_title'||k==='sfx_stage_title'||k==='sfx_login_open')&&!this.cache.audio.exists(k)); this._entryAudioWarm=true; if(!ks.length||!this.load?.audio)return; ks.forEach(k=>this.load.audio(k,verUrl(ASSET_AUDIO[k]))); if(!this.load.isLoading())this.load.start(); }catch(e){} }
  a27Ensure(pre){ try{ const ks=Object.keys(ASSET_AUDIO).filter(k=>k.startsWith(pre)&&!this.cache.audio.exists(k)); if(!ks.length||!this.load?.audio)return; ks.forEach(k=>this.load.audio(k,verUrl(ASSET_AUDIO[k]))); if(!this.load.isLoading())this.load.start(); }catch(e){} }
  cineHoldSnd(cs,on){ try{ if(on){ if(!cs.holdSnd&&this.cache.audio.exists('sfx_a27_cine_hold_loop')){ cs.holdSnd=this.sound.add('sfx_a27_cine_hold_loop',{loop:true,volume:.4*(Sfx.sv??1)}); if(!Sfx.muted)cs.holdSnd.play(); } cs.holdSnd?.setRate?.(.9+.45*(cs.holdK||0)); } else if(cs.holdSnd){ cs.holdSnd.stop(); cs.holdSnd.destroy(); cs.holdSnd=null; } }catch(e){} }
  cineNext(mc){ const cs=mc.cineS; if(!cs||cs.done)return; cs.shownAt=Date.now(); cs.ev.forEach(e=>e.remove(false)); cs.ev=[]; const list=mc.sc.scroll,i=++cs.i; if(i>=list.length){ this.cineEnd(mc,true); return; }
    const W=this.W,H=this.H,F='NunitoUI, sans-serif',d=list[i],box=k=>(typeof SS99_BOX!=='undefined'&&SS99_BOX[k])||(typeof CF_BOX!=='undefined'&&CF_BOX[k])||[0,0,720,960],after=(ms,fn)=>{ const e=this.time.delayedCall(ms,fn); cs.ev.push(e); mc.ev.push(e); };
    const old=cs.cur,tint=d.tone||0xfff1e0; if(old){ this.tweens.add({targets:old.cam,z:old.cam.z*1.45,duration:520,ease:'Quad.in'}); this.tweens.add({targets:old.C,alpha:0,duration:480,delay:120,ease:'Quad.in',onComplete:()=>{ old.C.destroy(); }});   /* v8.3.52 เจ้าของ: transition แรงขึ้น · พุ่งซูมเข้า + แฟลชสีฉาก + ฉากใหม่ถอยเข้าที่ + เสียงวูบ */
      const fl=this.add.rectangle(0,0,W,H,tint,0).setOrigin(0); cs.ov.addAt(fl,0); this.tweens.add({targets:fl,fillAlpha:.75,duration:300,delay:260,yoyo:true,hold:80,ease:'Quad.out',onComplete:()=>fl.destroy()}); try{ Sfx.playFile?.('sfx_a27_cine_whoosh_'+(1+i%2),.55,1)||Sfx.orderCue?.('story_title',.25,.5); }catch(e){} }
    const s=Math.max(W/720,H*.8/960)*1.02,C=this.add.container(0,0).setAlpha(0); cs.stage.add(C); const S={d,C,s,L:[],FX:[],cam:{fx:360,fy:480,z:1},i}; cs.cur=S;
    d.ly.forEach((l,j)=>{ const [k,par,mode]=l,b=box(k),im=this.add.image(b[0],b[1],k).setOrigin(0).setAlpha(0); C.add(im); S.L.push({im,k,par,mode:mode||'base',b,a:j?0:1,dx:0,dy:0,sc:1,pairK:0}); });
    S.L.forEach((q,j)=>{ if(/^(swap|over|hold|timed|bub2)$/.test(q.mode)){ q.pair=true; q.base=S.L[j-1]; } });
    S.cam.z=old?1.25:1.06; this.tweens.add({targets:C,alpha:1,duration:old?420:700,delay:old?380:0,ease:'Sine.out'});
    let n=0; for(const q of S.L){ if(q.pair)continue; const j=n++; if(!j)continue; const m=q.mode; if(m==='rise')q.dy=50; else if(m==='slide-r')q.dx=90; else if(m==='slide-l')q.dx=-90; else if(m==='grow')q.sc=.86; else if(m==='creep')q.dy=160;
      this.tweens.add({targets:q,a:1,dx:0,dy:0,sc:1,duration:m==='creep'?2600:800,delay:350+j*380,ease:m==='grow'?'Back.easeOut':'Sine.easeOut'}); }
    const f=d.focus||[360,480,1.15],fz=f[2]||1.15; this.tweens.add({targets:S.cam,z:1,duration:old?700:400,delay:old?380:0,ease:'Cubic.out'});   // ถอยออกให้เห็นภาพกว้างสั้น ๆ
    this.tweens.add({targets:S.cam,fx:f[0],fy:f[1],z:fz,duration:1700,delay:old?1300:1000,ease:'Cubic.inOut',onComplete:()=>{ if(S.C.active)this.tweens.add({targets:S.cam,z:fz*1.05,duration:4000,ease:'Sine.inOut'}); }});
    if(!cs.vig){ cs.vig=this.add.graphics(); cs.ov.addAt(cs.vig,0); } cs.vigK=0; this.tweens.add({targets:cs,vigK:1,duration:1400,delay:old?1300:1000});
    S.L.filter(q=>q.mode==='swap'||q.mode==='over').forEach(q=>{ this.tweens.add({targets:q,pairK:1,duration:900,delay:3200,ease:'Sine.inOut'}); after(3200,()=>this.cinePunch(mc,S,d.tone)); });   // เหตุการณ์หลัก = ซูมกระแทก + แฟลช
    const t=S.L.find(q=>q.mode==='timed'); if(t)this.tweens.add({targets:t,pairK:1,duration:1300,delay:1600,ease:'Sine.inOut'});
    (d.fx||[]).forEach(x=>{ if(x[4]==='show')after(x[5]||0,()=>this.cineFx(mc,S,x)); if(x[4]==='pair')after(2000,()=>this.cineFx(mc,S,x)); });
    after(old?750:400,()=>{ try{ Sfx.playFile?.('sfx_a27_cine_reveal',.32,1); }catch(e){} });
    let voMs=0; const vo=this.cineVo(mc,d,i);   /* v8.3.59 ฉาก s02–s17: เสียงตามข้อความ */
    if(vo&&A07_CATALOG[vo]){ voMs=A07_CATALOG[vo].duration||0; after(old?1100:700,()=>{ this.voiceStop?.(); this.voicePlay?.(vo,()=>this._mc===mc&&!mc.done&&cs.i===i,mc); }); }   /* v8.3.59 A24 Ruby เล่าทุกช่อง · ช่องรอจนเสียงจบ */
    cs.cap.setAlpha(0).setText(d.cap||''); cs.cap.y=H*.86+8; this.tweens.add({targets:cs.cap,alpha:1,y:H*.86,duration:700,delay:old?2600:2200});   // คำบรรยายขึ้นหลังกล้องหยุด
    (cs.bubs||[]).forEach(o=>o.destroy()); cs.bubs=[]; (d.bub||[]).forEach((q,k)=>{ const tx=this.add.text(0,0,q[1],{fontFamily:F,fontStyle:'bold',fontSize:(W<380?15:16)+'px',color:'#2a1a12',align:'center',wordWrap:{width:W*.62}}),bw=tx.width+26,bh=tx.height+(q[0]?32:20),g=this.add.graphics();
        g.fillStyle(0xffffff,1).fillRoundedRect(-bw/2,-bh/2,bw,bh,16).lineStyle(2.5,0x2a1a12,1).strokeRoundedRect(-bw/2,-bh/2,bw,bh,16); const c=this.add.container(q[2]==='r'?W-bw/2-16:q[2]==='c'?W/2:bw/2+16,H*(.14+k*.14+(q[3]>.5?.32:0)),[g]);
        if(q[0]){ c.add(this.add.text(0,-bh/2+12,q[0],{fontFamily:F,fontStyle:'bold',fontSize:'11px',color:'#b0436a'}).setOrigin(.5)); tx.setPosition(-tx.width/2,-bh/2+23); } else tx.setPosition(-tx.width/2,-tx.height/2); c.add(tx); c.setScale(0); cs.ov.add(c); cs.bubs.push(c);
        this.tweens.add({targets:c,scale:1,duration:320,delay:2700+k*1500,ease:'Back.easeOut',onStart:()=>{ if(k===1){ const z=S.L.find(v=>v.mode==='bub2'); if(z)this.tweens.add({targets:z,pairK:1,duration:500}); } }}); });
    if(d.sfx)after(d.act?3000:3200,()=>{ this.cinePunch(mc,S,d.tone); const tx=this.add.text(W*(d.sfx[1]??.7),H*(.12+(d.sfx[2]??.3)*.5),d.sfx[0],{fontFamily:F,fontStyle:'bold',fontSize:Math.round(Math.min(48,W*.13))+'px',color:d.sfx[3]||'#ffd34d',stroke:'#2a0f1c',strokeThickness:7}).setOrigin(.5).setAngle(-8).setScale(0); cs.ov.add(tx); cs.bubs.push(tx); this.tweens.add({targets:tx,scale:1.15,duration:170,ease:'Back.easeOut',onComplete:()=>this.tweens.add({targets:tx,scale:1,duration:120})}); this.uiCam?.shake?.(300,.006); this.scrollBuzz?.(d.buzz||30); });
    const txt=(d.cap||'').length+(d.bub||[]).reduce((a,b)=>a+b[1].length,0),hold=Math.max(4500,3000+txt*28+(d.bub||[]).length*900,voMs?(old?1100:700)+voMs+700:0);
    if(d.act){ after(2900,()=>this.cineAskAct(mc,S,d)); }
    else after(hold,()=>this.cineNextQuiet(mc,i)); }
  /* v8.3.52 เจ้าของ: ให้เห็นชัดว่าต้องทำอะไร · หรี่จอ + ไฟส่องจุดเป้า + วงเป้าเต้น + นิ้ว + ตัวหนังสือใหญ่ · ปัด = ลูกศรวิ่งขึ้นซ้ำ */
  cineAskAct(mc,S,d){ const cs=mc.cineS; if(!cs||cs.done)return; const W=this.W,H=this.H,F='NunitoUI, sans-serif'; this.tweens.killTweensOf(S.cam); this.cineTick(mc);   /* v8.3.53 🐞 เจ้าของ: เมล็ดไม่อยู่กลางวง → หยุดกล้องก่อน แล้ววางวงที่กึ่งกลางภาพเมล็ดจริง */
    const seed=(d.target&&S.L.find(q=>q.k===d.target))||S.L.find(q=>/seed/.test(q.k||'')&&!q.pair)||S.L[S.L.length-1],bb=seed.im.getBounds(),tx=bb.centerX,ty=bb.centerY; cs.seedQ=seed;
    cs.lock={act:d.act,S}; cs.holdK=0; const g=this.add.container(0,0); cs.ov.add(g); cs.askG=g; const dim=this.add.graphics(); dim.fillStyle(0x07040b,.55).fillRect(0,0,W,H); const szz=S.s*S.cam.z,r=Math.min(Math.min(W,H)*.36,Math.max(Math.min(W,H)*.2,Math.max(seed.b[2],seed.b[3])*szz*.6));   // วงไฟใหญ่พอครอบเมล็ดจริง
    const hole=this.make.graphics({add:false}); hole.fillStyle(0xffffff).fillCircle(tx,ty,r); const m=hole.createGeometryMask(); m.invertAlpha=true; dim.setMask(m); cs.hole=hole; g.add(dim); mc.objs.push(hole); dim.setAlpha(0); this.tweens.add({targets:dim,alpha:1,duration:400});
    const ring=this.add.circle(tx,ty,r*.92,0xffd6e8,0).setStrokeStyle(3,0xffd6e8,.8); g.add(ring); this.tweens.add({targets:ring,scale:1.18,alpha:.15,duration:1000,repeat:-1,ease:'Sine.out'});
    const track=this.add.circle(tx,ty,r,0xffffff,0).setStrokeStyle(8,0xffffff,.22); g.add(track); cs.arc=this.add.graphics(); g.add(cs.arc); cs.arcR=r; cs.follow=[ring,track];   // วงความคืบหน้ารอบขอบวงไฟ
    const big=this.add.text(W/2,ty+r+46,d.actT?.[0]||(d.act==='hold'?'HOLD':'SWIPE UP'),{fontFamily:F,fontStyle:'bold',fontSize:'34px',color:'#ffffff',stroke:'#b0436a',strokeThickness:8}).setOrigin(.5); const sub=this.add.text(W/2,ty+r+84,d.actT?.[1]||(d.act==='hold'?'Press and hold to wake the Seed':'Swipe up to send the sprouts'),{fontFamily:F,fontStyle:'bold',fontSize:'15px',color:'#ffe9f2',stroke:'#2a1a12',strokeThickness:4}).setOrigin(.5); g.add([big,sub]); this.tweens.add({targets:big,scale:1.08,duration:520,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    const hand=this.add.text(tx+r*.35,ty+r*.35,'👆',{fontSize:'44px'}).setOrigin(.5); g.add(hand);
    if(d.act==='hold')this.tweens.add({targets:hand,scale:.82,duration:450,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    else { this.tweens.add({targets:hand,y:ty-r*.9,alpha:{from:1,to:0},duration:900,repeat:-1,ease:'Quad.in'}); for(let j=0;j<3;j++){ const a=this.add.text(tx,ty+r*.5,'▲',{fontFamily:F,fontSize:'26px',color:'#ffd27a'}).setOrigin(.5).setAlpha(0); g.add(a); this.tweens.add({targets:a,y:ty-r*1.1,alpha:{from:.9,to:0},duration:900,delay:j*300,repeat:-1,ease:'Sine.in'}); } }
    cs.ringPos=[tx,ty]; cs.swipeK=0; this.scrollBuzz?.(15); }
  cinePunch(mc,S,tone){ const cs=mc.cineS; if(!cs||cs.done||!S.C.active)return; const W=this.W,H=this.H; this.tweens.add({targets:S.cam,z:S.cam.z*1.1,duration:160,yoyo:true,hold:120,ease:'Quad.out'});
    const fl=this.add.rectangle(0,0,W,H,tone||0xffffff,.55).setOrigin(0); cs.ov.addAt(fl,0); this.tweens.add({targets:fl,alpha:0,duration:600,onComplete:()=>fl.destroy()}); this.uiCam?.shake?.(240,.005); }
  cineFx(mc,S,f){ const [k,x,y,sc,,,loop,count]=f,fx=ASSET_FX[k],cs=mc.cineS; if(!fx||!this.textures.exists(k)||!cs||cs.done||!S.C.active)return; const n=count||1,half=/^(?:ssfx|cfx)_/.test(k)?2:1;
    for(let j=0;j<n;j++){ const sp=this.add.sprite(x,y,k,0).setScale(sc*half).setAlpha(0); if(fx.add)sp.setBlendMode(Phaser.BlendModes.ADD); S.C.add(sp); this.tweens.add({targets:sp,alpha:1,duration:500});
      if(n>1){ const a=(Math.random()-.5)*1.6; sp.x+=(Math.random()-.5)*80; sp.setAngle(a*40); this.tweens.add({targets:sp,y:y-380-Math.random()*220,x:x+Math.sin(a)*380,duration:1400+Math.random()*500,delay:j*90,ease:'Quad.easeOut'}); }
      let fr=0; const ev=this.time.addEvent({delay:1000/(fx.rate||14),loop:true,callback:()=>{ if(!sp.active||mc.done){ ev.remove(false); return; } fr++; if(fr>=fx.frames){ if(loop)fr=0; else { ev.remove(false); this.tweens.add({targets:sp,alpha:0,duration:500,onComplete:()=>sp.destroy()}); return; } } sp.setFrame(fr); }}); mc.ev.push(ev); } }
  cineTick(mc){ const cs=mc.cineS; if(!cs||cs.done||mc.done)return; const W=this.W,H=this.H,now=Date.now(),dt=Math.min(.05,(now-cs.last)/1000); cs.last=now;
    for(const S of [cs.cur]){ if(!S||!S.C.active)continue; const z=S.cam.z,sz=S.s*z,hw=W/2/sz,hh=H*.45/sz,fx=Phaser.Math.Clamp(S.cam.fx,hw,720-hw),fy=Phaser.Math.Clamp(S.cam.fy,Math.min(hh,480),Math.max(960-H*.55/sz,480));
      S.C.setScale(sz); S.C.x=W/2-fx*sz; S.C.y=H*.45-fy*sz;
      for(const q of S.L){ const px=(fx-360)*q.par*1.6,py=(fy-480)*q.par*1.6,sc=q.sc; q.im.setScale(sc).setPosition(q.b[0]-px+q.dx+(1-sc)*q.b[2]/2,q.b[1]-py+q.dy+(1-sc)*q.b[3]/2);
        if(q===cs.seedQ&&cs.lock&&cs.lock.act==='swipe'){ const k=cs.swipeK||0; if(k>0){ const fx=1-k*.08,fy=1+k*.18; q.im.setScale(fx,fy); q.im.x+=q.b[2]*(1-fx)/2; q.im.y-=k*110+q.b[3]*(fy-1)/2; } /* ยืดรอบกึ่งกลางเมล็ด ให้อยู่ในวงไฟ */ const oy=-k*110*sz; if(cs.hole)cs.hole.y=oy; (cs.follow||[]).forEach(o=>{ o.y=(o._y0??(o._y0=o.y))+oy; }); }
        if(q.pair){ q.im.setAlpha(q.pairK); if(q.base&&q.mode!=='over'&&q.mode!=='hold')q.base._hide=q.pairK; } else q.im.setAlpha(q.a*(1-(q._hide||0))); } }
    if(cs.lock&&cs.lock.act==='hold'){ cs.holdK=Phaser.Math.Clamp(cs.holdK+(cs.hold?dt/1.2:-dt*.8),0,1); const q=cs.lock.S.L.find(z=>z.mode==='hold'); if(q)q.pairK=cs.holdK; cs.ring.clear(); if(cs.arc&&cs.ringPos){ const [ax,ay]=cs.ringPos,ar=cs.arcR,e=-Math.PI/2+Math.PI*2*cs.holdK; cs.arc.clear(); cs.arc.lineStyle(14,0xffb6d5,.35).beginPath(); cs.arc.arc(ax,ay,ar,-Math.PI/2,e); cs.arc.strokePath(); cs.arc.lineStyle(8,0xffffff,1).beginPath(); cs.arc.arc(ax,ay,ar,-Math.PI/2,e); cs.arc.strokePath(); if(cs.holdK>0)cs.arc.fillStyle(0xffffff,1).fillCircle(ax+Math.cos(e)*ar,ay+Math.sin(e)*ar,7); } if(cs.hold&&Math.random()<.15)this.scrollBuzz?.(8); this.cineHoldSnd(cs,!!cs.hold&&cs.holdK<1); if(cs.holdK>=1)this.cineAct(mc); } else { cs.ring.clear(); if(cs.holdSnd)this.cineHoldSnd(cs,false); }
    for(const m of cs.motes){ m.y-=m._v*30*dt; if(m.y<-4)m.y=H*.75; }
    if(cs.vig){ const k=cs.vigK||0; cs.vig.clear(); cs.vig.fillGradientStyle(0,0,0,0,.55*k,.55*k,0,0).fillRect(0,0,W,H*.22); cs.vig.fillGradientStyle(0,0,0,0,.18*k,0,.18*k,0).fillRect(0,0,W*.12,H); cs.vig.fillGradientStyle(0,0,0,0,0,.18*k,0,.18*k).fillRect(W*.88,0,W*.12,H);   /* v8.3.53 เจ้าของ: ขอบซ้ายขวาดูเป็นแถบดำ → เบาลง */ } }
  cineAct(mc){ const cs=mc.cineS; if(!cs||!cs.lock)return; const S=cs.lock.S,a=cs.lock.act; cs.lock=null; cs.hold=0; this.tweens.add({targets:cs.prompt,alpha:0,duration:250}); const W=this.W,H=this.H;
    if(a==='swipe'&&cs.seedQ){ const q=cs.seedQ; this.tweens.add({targets:q,dy:-260,sc:1.15,duration:520,ease:'Quad.out'}); cs.swipeK=0; } cs.arc=null;
    if(cs.askG){ const g=cs.askG; cs.askG=null; this.tweens.add({targets:g,alpha:0,duration:300,onComplete:()=>g.destroy()}); } cs.ringPos=null; cs.hole=null; cs.follow=null; this.cinePunch(mc,S,0xfff0f6);
    const q=S.L.find(z=>z.mode==='hold'); if(q)q.pairK=1; (S.d.fx||[]).filter(f=>f[4]==='act').forEach(f=>this.cineFx(mc,S,f));
    const fl=this.add.rectangle(0,0,W,H,0xfff0f6,.65).setOrigin(0); cs.ov.add(fl); this.tweens.add({targets:fl,alpha:0,duration:700,onComplete:()=>fl.destroy()}); this.scrollBuzz?.(a==='hold'?[20,40,60]:50); this.cineHoldSnd(cs,false); try{ const two=a==='hold'?['sfx_a27_cine_hold_done','sfx_a27_cine_seed_wake']:['sfx_a27_cine_swipe','sfx_a27_cine_sprouts']; if(Sfx.playFile?.(two[0],.55,1)&&(a!=='hold'||mc.id==='s00')){ const e2=this.time.delayedCall(220,()=>Sfx.playFile?.(two[1],.5,1)); mc.ev.push(e2); } else Sfx.orderCue?.('story_title',.3,1); }catch(e){}   /* v8.3.59 A27 */
    this.tweens.add({targets:S.cam,z:S.cam.z*1.08,duration:900,ease:'Sine.out'}); const ii=cs.i,e=this.time.delayedCall(1900,()=>this.cineNextQuiet(mc,ii)); cs.ev.push(e); mc.ev.push(e); }
  cineEnd(mc,seen){ const cs=mc.cineS; if(cs){ cs.done=true; cs.off?.(); cs.ev.forEach(e=>e.remove(false)); this.cineHoldSnd(cs,false); try{ this.voiceStop?.(); Sfx.playFile?.('sfx_a27_cine_end',.5,1); }catch(e){} } mc.finish(seen); }
  scrollStoryEnd(mc,seen){ const ss=mc.scrollS; if(ss){ ss.done=true; ss.off?.(); } mc.finish(seen); }
  mcGodRays(mc,color){ const W=this.W,H=this.H,g=this.add.graphics({x:W*.18,y:-H*.08}).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD); g.fillStyle(color,1);   // v8.3.44 แสงลำเฉียงจากมุมบน ค่อย ๆ หายใจ (โหมด cine)
    for(let j=0;j<5;j++){ const a=.55+j*.16,w=.035+Math.random()*.03,R=Math.hypot(W,H)*1.1; g.fillTriangle(0,0,Math.cos(a-w)*R,Math.sin(a-w)*R,Math.cos(a+w)*R,Math.sin(a+w)*R); } mc.layer.add(g); mc.objs.push(g);
    mc.tw.push(this.tweens.add({targets:g,alpha:.11,duration:1400,ease:'Sine.inOut'})); mc.tw.push(this.tweens.add({targets:g,rotation:.06,duration:5200,yoyo:true,repeat:-1,ease:'Sine.inOut'})); }
  mcRays(mc,at,cx,cy,color){ const R=Math.hypot(this.W,this.H)*.7,g=this.add.graphics({x:cx,y:cy}).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD); g.fillStyle(color||0xfff1c8,1);
    for(let j=0;j<14;j++){ const a=j/14*Math.PI*2,w=.065; g.fillTriangle(0,0,Math.cos(a-w)*R,Math.sin(a-w)*R,Math.cos(a+w)*R,Math.sin(a+w)*R); } mc.layer.add(g); mc.objs.push(g);
    mc.ev.push(this.time.delayedCall(Math.max(0,at-150),()=>{ if(!g.active)return; mc.tw.push(this.tweens.add({targets:g,alpha:.3,duration:420,yoyo:true,hold:700,ease:'Sine.inOut'})); mc.tw.push(this.tweens.add({targets:g,rotation:.45,duration:2000})); })); }
  mcPow(mc,at,text,red){ const W=this.W,H=this.H,left=(mc.i%2)===0,t=this.add.text(left?W*.3:W*.7,H*.2,text,{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:Math.round(Math.min(46,W*.12))+'px',color:'#ffd34d',stroke:'#2a0f1c',strokeThickness:8}).setOrigin(.5).setAngle(left?-10:9).setScale(0);
    t.setShadow(3,4,'#000000',0,true,true); mc.layer.add(t); mc.objs.push(t);
    mc.ev.push(this.time.delayedCall(at||0,()=>{ if(!t.active)return; const cue=String(text).toLowerCase().replace(/[^a-z]/g,'');Sfx.orderCue?.('pow_'+({poof:'pop'}[cue]||cue),.45,.12)||Sfx.boom?.();if(red){ t.setScale(1); return; } mc.tw.push(this.tweens.add({targets:t,scale:1.22,duration:140,ease:'Back.easeOut',onComplete:()=>{ if(t.active)mc.tw.push(this.tweens.add({targets:t,scale:1,duration:120})); }})); mc.tw.push(this.tweens.add({targets:t,alpha:0,y:t.y-14,delay:1100,duration:420})); })); }
  mcShot(mc,i){ this.mcClearShot(mc); const sc=mc.sc,sh=sc.shots[i],n=sc.shots.length,W=this.W,H=this.H,L=mc.layer,red=mc.red,cine=!!sc.cine,ms=sh.ms||(cine?4200:3200);   /* v8.3.44 เจ้าของ: โหมด cine = หนังสือภาพแบบหนัง (กล้องช้า ไม่เด้ง แสงลำ โทนสี) แทนคอมิกตลก */
    mc.i=i; mc.shotAt=Date.now(); const bossWide=!!sc.boss&&W>H,viewW=bossWide?W*.58:W,k=Math.min(viewW/360,H/780),X=x=>viewW/2+(x-180)*k,Y=y=>H/2+(y-390)*k;
    const add=o=>{ L.add(o); mc.objs.push(o); return o; },at=(t,fn)=>{ if(!t){ fn(); return; } mc.ev.push(this.time.delayedCall(t,fn)); };
    const tw=(c,loop)=>{ if(red){ if(loop)return null; for(const p in c)if(!['targets','duration','delay','ease','yoyo','repeat','onComplete','onUpdate'].includes(p))[].concat(c.targets).forEach(t=>{ t[p]=c[p]; }); c.onComplete&&c.onComplete(); return null; } const t=this.tweens.add(c); mc.tw.push(t); return t; };
    add(this.add.rectangle(0,0,W,H,0x07040b,1).setOrigin(0));
    const book=!!(sc.book&&sh.page&&this.realTex?.(sh.page)&&this.realTex?.('sb_paper'));   /* v8.3.46 ใบ 98 หน้าหนังสือนิทาน (ภาพไม่มา = ช็อต cine เดิม) */
    let bookTxt=null; if(book)bookTxt=this.mcBookPage(mc,sh,i,{W,H,add,tw,at,red,dur:ms+(cine?2600:1200)});
    const z=sh.zoom||[1,1],pan=sh.pan||[0,0],bgs=book?[]:(sh.bg||[]),par=[.35,.7,1.15],dur=ms+(cine?2600:1200);
    let bg0=null;bgs.forEach((key,j)=>{ const im=add(this.add.image(W/2,H/2,key)),p=bgs.length>1?(par[j]??1):1;if(!j)bg0=im;
      if(sh.fit==='portrait'&&W>H&&im.width<im.height){ im.setScale(Math.max(W/im.width,H/im.height)).setAlpha(.28);const c=add(this.add.image(viewW/2,H/2,key)),f=H/c.height;c.setScale(f*z[0]);tw({targets:c,scale:f*z[1],duration:dur,ease:'Sine.inOut'});bg0=c;return; }   // v8.0.84 ภาพแนวตั้งบนจอแนวนอน: วางทั้งภาพ (ไม่ตัดมงกุฎ) + ภาพเดียวกันจางด้านหลัง
      if(sh.scroll){ im.setOrigin(.5,0).setScale(Math.max(W/im.width,H/im.height)); im.y=0; tw({targets:im,y:Math.min(0,H-im.displayHeight),duration:ms,ease:'Sine.easeIn'}); return; }
      const mp=Math.max(Math.abs(pan[0]),Math.abs(pan[1]))*k*p,f=Math.max((W+mp*2+4)/im.width,(H+4)/im.height),zs=a=>f*(1+(a-1)*p);
      if(sh.tint)im.setTint(sh.tint); im.setScale(zs(z[0])); im.x=W/2+pan[0]*k*p; tw({targets:im,scale:zs(z[1]),x:W/2+pan[1]*k*p,duration:dur,ease:'Sine.inOut'}); });
    if(sh.night)add(this.add.rectangle(0,0,W,H,0x0a0822,sh.night).setOrigin(0));
    if(cine&&sh.tone){ const tn=add(this.add.rectangle(0,0,W,H,sh.tone[0],0).setOrigin(0)); tw({targets:tn,alpha:sh.tone[1]??.18,duration:900}); }   // โทนสีตามอารมณ์ของช็อต   // v8.0.6 โทนกลางคืนชั่วคราว (ใบ 46 จะมีฉากกลางคืนจริง)
    for(const l of (book?[]:sh.L||[])){ const [key,x,y,w,h,o={}]=l,fx=ASSET_FX[key],sheet=ASSET_SHEETS[key]; if(!this.textures.exists(key))continue;
      const pt=o.bgPt&&bg0?[bg0.x+(o.bgPt[0]-.5)*bg0.displayWidth,bg0.y+(o.bgPt[1]-.5)*bg0.displayHeight]:null,im=add(fx||sheet?this.add.sprite(pt?pt[0]:X(x),pt?pt[1]:Y(y),key,o.fr||0):this.add.image(pt?pt[0]:X(x),pt?pt[1]:Y(y),key)),s=pt?(o.bgW||.4)*bg0.displayWidth/im.width:Math.min(w*k/im.width,h*k/im.height),a=o.a??1;   /* bgPt = จุดบนภาพพื้นหลัง (สัดส่วน) */ im.setScale(s).setAlpha(0); if(fx&&fx.add)im.setBlendMode(Phaser.BlendModes.ADD);
      const show=()=>{ if(!im.active)return; tw({targets:im,alpha:a,duration:o.fade||(cine?700:(o.at?160:260))});
        if(cine&&!o.to&&!fx){ tw({targets:im,y:im.y-6*k,duration:dur,ease:'Sine.inOut'}); }   // ลอยขึ้นช้า ๆ แทนการเด้ง
        if(fx){ const nf=fx.frames,loop=o.loop!==false; let f=o.fr||0; if(red){ if(!loop)im.setFrame(nf-1); if(!loop&&!o.hold)im.setAlpha(0); }
          else { const ev=this.time.addEvent({delay:1000/(o.fps||fx.rate||12),loop:true,callback:()=>{ if(!im.active){ ev.remove(false); return; } f++; if(f>=nf){ if(loop)f=0; else { ev.remove(false); if(!o.hold)tw({targets:im,alpha:0,duration:240}); return; } } im.setFrame(f); }}); mc.ev.push(ev); } }
        if(sheet&&o.frames&&!red){let f=0;mc.ev.push(this.time.addEvent({delay:1000/(o.fps||3),loop:true,callback:()=>{if(im.active)im.setFrame(o.frames[(++f)%o.frames.length]);}}));}
        if(o.to)tw({targets:im,x:X(o.to[0]),y:Y(o.to[1]),duration:o.ms||ms,ease:o.ease||'Sine.inOut'});
        if(o.bob&&!cine)tw({targets:im,y:im.y-o.bob*k,duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'},true);
        if(o.glow)tw({targets:im,scale:s*(cine?1.025:1.05),duration:cine?1800:850,yoyo:true,repeat:-1,ease:'Sine.inOut'},true);
        if(o.rot&&!cine){ if(Math.abs(o.rot)<=15){ im.angle=-o.rot/2; tw({targets:im,angle:o.rot/2,duration:1600,yoyo:true,repeat:-1,ease:'Sine.inOut'},true); } else tw({targets:im,angle:o.rot,duration:dur,ease:'Linear'}); } };
      at(o.at||0,show);
      if(o.sq!=null&&!cine)at(o.sq,()=>{ if(im.active)tw({targets:im,scaleX:s*1.14,scaleY:s*.82,duration:90,yoyo:true,ease:'Quad.easeOut',onComplete:()=>{ if(im.active)im.setScale(s); }},true); });
      if(o.out)at(o.out,()=>{ if(im.active)tw({targets:im,alpha:0,duration:cine?600:200}); }); }
    if(sh.shake&&!red)at(sh.shake[0],()=>this.uiCam?.shake(sh.shake[1]*(cine?1.3:1),sh.shake[2]*(cine?.35:1)));
    if(sh.flash&&!book)at(sh.flash[0],()=>{ const r=add(this.add.rectangle(0,0,W,H,sh.flash[1],red?.35:(cine?.5:.85)).setOrigin(0)); tw({targets:r,alpha:0,duration:cine?1100:520}); });
    if(!red&&cine){ this.mcMotes(mc,sh.mote||sc.mote||'dust',book?Math.round((sh.motes??22)*.6):(sh.motes??22)); if(!book)this.mcGodRays(mc,sh.rays||sc.rays||0xfff1c8); if(sh.flash&&!book)this.mcRays(mc,sh.flash[0],W/2,H*.36,sh.flash[1]); }
    else if(!red&&!sc.plain){ this.mcMotes(mc,sh.mote||sc.mote||'dust',sh.motes??14);   // v8.0.3 ลูกเล่นการ์ตูน: ฝุ่น/ถ่านไฟ/หิมะลอย · เส้นโฟกัสตอนสั่น · แสงแฉกตอนวาบ · คำเสียง
      if(sh.shake)this.mcLines(mc,sh.shake[0],Math.max(450,sh.shake[1]+250),W/2,H*.4);
      if(sh.flash)this.mcRays(mc,sh.flash[0],W/2,H*.36,sh.flash[1]);
      if(sh.lines)this.mcLines(mc,sh.lines[0]||0,sh.lines[1]||900,W/2,H*.4); }
    if(sh.pow&&!cine)this.mcPow(mc,sh.powAt??(sh.shake?sh.shake[0]:300),sh.pow,red);
    if(!book){ const vg=add(this.add.graphics()); vg.fillGradientStyle(0,0,0,0,.6,.6,0,0); vg.fillRect(0,0,W,H*.2); vg.fillGradientStyle(0,0,0,0,.45,0,.45,0); vg.fillRect(0,0,W*.14,H); vg.fillGradientStyle(0,0,0,0,0,.45,0,.45); vg.fillRect(W*.86,0,W*.14,H);
      const bh=Math.round(H*(cine?.075:.045)),bar=add(this.add.rectangle(0,0,W,bh,0x000000,1).setOrigin(0)); if(i===0&&!red){ bar.y=-bh; tw({targets:bar,y:0,duration:500,ease:'Quad.easeOut'}); } }
    const by=sc.boss?H*.68:H*.7,panelX=bossWide?viewW:0,panelW=bossWide?W-viewW:W,bodyY=bossWide?116:by+44,band=add(this.add.graphics());
    if(book){}else if(bossWide){band.fillStyle(0x07040b,.97).fillRect(panelX,0,panelW,H);band.lineStyle(1,0xffd166,.65).lineBetween(panelX,0,panelX,H);}
    else{band.fillGradientStyle(0x07040b,0x07040b,0x07040b,0x07040b,0,0,.94,.94);band.fillRect(0,by-40,W,40);band.fillStyle(0x07040b,.96).fillRect(0,by,W,H-by);band.lineStyle(2,0xffd166,.7).lineBetween(22,by+8,W-22,by+8);}
    const fs=bossWide?14:W<380?16:17,kick=add(this.add.text(panelX+panelW/2,bossWide?74:by+24,sc.title+'  ·  '+(i+1)+' / '+n,{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'11px',color:'#ffd166',align:'center',wordWrap:{width:panelW-32}}).setOrigin(.5));
    const cap=add(this.add.text(panelX+22,bodyY,sh.cap||'',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:fs+'px',color:'#ffffff',align:'left',lineSpacing:5,wordWrap:{width:panelW-44},stroke:'#120a18',strokeThickness:3}).setOrigin(0,0));
    if(sc.boss){let fit=fs;while(cap.height>H-bodyY-44&&fit>11)cap.setFontSize(--fit);}
    if(book&&bookTxt){ kick.setPosition(bookTxt.kx,bookTxt.ky).setColor('#9a6a3a').setFontSize(10); cap.setStyle({fontFamily:'Georgia, "Times New Roman", serif',fontStyle:'normal',fontSize:bookTxt.fs+'px',color:'#4a2e1c',stroke:'#4a2e1c',strokeThickness:0,align:'left',lineSpacing:6,wordWrap:{width:bookTxt.w}}).setPosition(bookTxt.x,bookTxt.y); }
    let shotVoiceMs=0;{ const speech=sh.cap||'',bossRole='boss'+((/^b\d\d$/.test(mc.id)?+mc.id.slice(1):(this.stageIndex||0))+1),storyKey='vo_story_'+mc.id+'_'+(i+1),specific=A07_CATALOG[storyKey],vk=sh.voiceKey||(specific&&specific.text===speech?storyKey:null)||this.voiceCaption?.('ruby',speech)||this.voiceCaption?.(bossRole,speech);if(vk&&VoiceActing.busy?.())this.voiceStop?.();   /* v8.3.112 เจ้าของ: ฉากบอส (b00–b14) ใช้บอสจาก id ฉาก ไม่ใช่ stageIndex (ดูซ้ำจากสมุดมอน/ด่านอื่น = เสียงบอสหาย) */ /* v8.1.66 เจ้าของ: แผ่นถัดไปต้องพูด แม้เสียงแผ่นก่อนยังไม่จบ (เดิมถูกข้าม เช่น 1-1 แผ่นสุดท้าย) */
    if(vk&&this.voicePlay?.(vk,()=>this._mc===mc&&!mc.done&&mc.i===i,mc))shotVoiceMs=A07_CATALOG[vk]?.duration||0;const full=book&&bookTxt?bookTxt.rest:(sh.cap||''),wrapped=full?cap.getWrappedText(full).join('\n'):''; cap.setText(wrapped); if(!(book&&bookTxt))cap.x=Math.round(panelX+(panelW-cap.width)/2);   // v8.0.3 พิมพ์คำบรรยายทีละตัว (ตัดบรรทัดก่อน ข้อความไม่กระโดด)
      if(!red&&wrapped){ let n=0; const step=Math.max(1,Math.round(wrapped.length/95)); cap.setText(''); const ev=this.time.addEvent({delay:24,loop:true,callback:()=>{ n=Math.min(wrapped.length,n+step); if(cap.active){cap.setText(wrapped.slice(0,n));if(n%2===0){Sfx.voiceBlip?.('ruby')||Sfx.orderCue?.('type_tick',.06,.08);}} if(n>=wrapped.length){ ev.remove(false); mc.typing=null; } }}); mc.ev.push(ev); mc.typing=()=>{ ev.remove(false); if(cap.active)cap.setText(wrapped); mc.typing=null; }; } }
    const hint=add(this.add.text(W-18,H-16,i+1<n?'Tap ▶':'Tap to continue ▶',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'12px',color:'#ffe08a'}).setOrigin(1,1).setAlpha(.8));
    [kick,cap].forEach(t=>t.setAlpha(0)); tw({targets:[kick,cap],alpha:1,duration:380,delay:220}); tw({targets:hint,alpha:.35,duration:700,yoyo:true,repeat:-1},true);
    const pad=this._pad||14,sw=70,shh=30,sx=W-sw-12,sy=pad+8,sg=add(this.add.graphics()); sg.fillStyle(0x000000,.45); sg.fillRoundedRect(sx,sy,sw,shh,15); sg.lineStyle(2,0xffffff,.7); sg.strokeRoundedRect(sx,sy,sw,shh,15);
    add(this.add.text(sx+sw/2,sy+shh/2,'Skip ⏭',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'13px',color:'#ffffff'}).setOrigin(.5)); mc.skip={x:sx-8,y:sy-8,w:sw+16,h:shh+16};
    if(!red&&!book){ const dip=add(this.add.rectangle(0,0,W,H,0x000000,1).setOrigin(0)); tw({targets:dip,alpha:0,duration:cine?750:320,ease:cine?'Sine.inOut':'Quad.easeOut'}); }
    else if(!red&&book)this.mcPageTurn(mc,i,{W,H,add,tw});
    at(Math.max(shotVoiceMs+500,mc.sc.fast?Math.max(ms+600,1700+(sh.cap||'').length*34):Math.max(ms+900,2200+(sh.cap||'').length*45)),()=>this.mcNext(mc));   // v8.0.73 เรื่องบอสเดินเร็วขึ้น
  }
  rubyStageStory(idx,done){ const entry=RUBY_STORYBOOK[idx],d=Save.data;
    if(!entry||d.settings?.noRuby||Number(d.rubyStorybook?.[idx])>=3||this.state!=='menu')return false;
    if(this._rubyTalk||(this._mc&&!this._mc.done))return true;
    const mark=()=>{(d.rubyStorybook||(d.rubyStorybook={}))[idx]=3;(d.rubyStory||(d.rubyStory={}))[idx]=1;if(idx===0)d.storyIntroSeen=true;Save.save();},fin=()=>{mark();if(!this.storyDiffAsk?.(idx))this.rubyEntryCurtain?.(idx);if(done)done();};
    const talk=()=>{ this.rubyTalk(entry.pages.map(p=>p.text),fin,{title:entry.title,pages:entry.pages,storybook:true}); };
    const mcs=typeof MC_STAGE_STORY!=='undefined'?MC_STAGE_STORY[idx]:null;   // v8.0.2 ฉาก Motion Comic แทนหน้าหนังสือ (ภาพไม่มา = หน้าหนังสือเดิม)
    if(mcs&&this.mcSeen){ if(mcs.every(id=>this.mcSeen(id))){ mark(); return false; } if(this.mcGateList(mcs,ok=>ok?fin():talk()))return true; }
    talk();return true;
  }
  rubyStoryAt(i){ if(this.recipeMode||this.bossRush||this.riftMode||this._pinnacleRun||this._inTutorial||!RUBY_STORY[i]||!this.time)return; const d=Save.data,st=d.rubyStory||(d.rubyStory={}); if(st[i])return;
    this.time.delayedCall(300,()=>{ if(!this.rubyOn()||this.stageIndex!==i)return; st[i]=1; Save.save(); this.rubySay(RUBY_STORY[i],5600,{face:[1,3,6,10,11,14].includes(i)?'sad':'normal'}); }); }   // v7.9.81 เรื่องของ Ruby ทีละด่าน (ครั้งแรกเท่านั้น)
  rubyOn(){ return this.state==='play'&&!this._coach&&!this.tutorialMode&&!(Save.data.settings||{}).noRuby; }
  /* v8.1.43 A09 Ruby ปฏิกิริยาในด่าน · หมุน 2 บท ไม่ซ้ำติดกัน · เว้น ≥8 วิ · clear พูดอย่างเดียว (หน้าสรุปไม่มีกล่อง Ruby) */
  rubyVoiceReact(ev,delay=0){const k1='vo_ruby_react_'+ev+'_1';if(typeof A07_CATALOG==='undefined'||!A07_CATALOG[k1]||!this.rubyOn?.())return false;const nw=Date.now(),big=ev==='clear'||ev==='bossdown'||ev==='hr_clear';if(!big&&nw-(this._rubyReactAt||0)<30000)return false;if(ev==='objdone'||ev==='wave'||ev==='timer'){const O=this._rubyOnce||(this._rubyOnce={});if(O[ev])return false;O[ev]=1;}this._rubyReactAt=nw;   /* v8.1.88 เจ้าของ: Ruby พูดถี่เกิน → เว้น 30s · Objective/Wave/Timer พูดด่านละครั้ง */
    const h=this._rubyReactPick||(this._rubyReactPick={}),i=h[ev]===1?2:1;h[ev]=i;const row=A07_CATALOG['vo_ruby_react_'+ev+'_'+i]||A07_CATALOG[k1],face={lowhp:'alert',wave:'alert',timer:'cheer',bossdown:'cheer',objdone:'cheer',revive:'happy',clear:'cheer'}[ev]||'normal';
    const go=()=>{if(ev==='clear'){this.voiceLine?.('ruby',row.text,()=>true,this);return;}if(this.state!=='play'||this._speech)return;this.rubySay(row.text,Math.max(2200,row.duration+400),{face});};if(delay&&this.time){const ep=this._rubyEpoch|0;this.time.delayedCall(delay,()=>{if((this._rubyEpoch|0)===ep)go();});}else go();return true;}
  rubySay(text,ms=4000,opt={}){ if(!this.add||!this.time||!this.rubyOn())return; const q=this._rubyQ||(this._rubyQ=[]); if(opt.replace){ q.length=0; this.rubyHide(true); } if(q.some(m=>m.text===text)||(this._ruby&&this._ruby.text===text))return; q.push({text,ms,face:opt.face||'normal'}); if(!this._ruby)this.rubyNext(); }
  /* v8.3.284 กล่อง Ruby โผล่ทีหลัง → เลื่อนการ์ดภารกิจกับคำอธิบายลงใต้กล่อง (เดิมทับกันจนอ่านไม่ได้) */
  rubyRoom(b){ const c=this._msnCard; if(c?.active&&c.y<b+28){ this.tweens.killTweensOf(c); c.setAlpha(1).setScale(1).setRotation?.(0); this.tweens.add({targets:c,y:b+28,duration:220,ease:'Quad.out'}); } const t=this.bannerS; if(t?.visible&&t.y<b+40)t.y=b+40; }
  /* คิวข้อความในสนาม: คำเตือน > ภารกิจ > Ruby > ของรางวัลเล็ก · รอไม่เกิน MSG_WAIT_MS แล้วขึ้นอยู่ดี */
  fieldMsgBusy(forRuby){ if(this._inTutorial||this.state!=='play')return false; const t=this.bannerT; return !!(t?.visible&&(t.alpha??1)>.05||this._msnCard?.active||this._sitCard?.active||(forRuby?this._slam?.c?.active&&this._slam.kind==='loot':this._ruby)); }
  rubyNext(){ const q0=this._rubyQ||[]; if(!q0.length)return; if(this.fieldMsgBusy?.(true)){ const now=this.time.now; this._rubyHeld=this._rubyHeld||now; if(now-this._rubyHeld<MSG_WAIT_MS){ if(!this._rubyWait)this._rubyWait=this.time.delayedCall(200,()=>{ this._rubyWait=null; if(!this._ruby)this.rubyNext(); }); return; } } this._rubyHeld=0; const m=q0.shift(); if(!m)return;m.ms=Math.max(m.ms||4000,(this.voiceDuration?.('ruby',m.text)||0)+400); if(!this.rubyOn()){ this._rubyQ=[]; return; }
    const W=this.W,pad=this._pad||14,av0=58,bw=Math.min(Math.round(W*.62),260),ax=W-pad-av0/2,bx=ax-av0/2-6-bw,by=pad+138,fs=W<380?12:13,lines=rubyWrap(m.text,Math.floor((bw-26)/(fs*.6))),lh=fs+6,bh=Math.max(54,18+lines.length*lh),   /* v8.1.100 เจ้าของ: คำพูด Ruby บังจอ → ป้ายเล็กมุมขวาบน เลื่อนเข้าจากขวา */c=this.add.container(0,0).setScrollFactor(1).setDepth(64);
    const g=this.add.graphics(); g.fillStyle(0x000000,.35); g.fillRoundedRect(bx+3,by+4,bw,bh,16); g.fillStyle(0x0b0710,.94); g.fillRoundedRect(bx,by,bw,bh,16); g.lineStyle(3,0xffffff,1); g.strokeRoundedRect(bx,by,bw,bh,16); c.add(g);
    g.fillStyle(0x0b0710,.94); g.fillTriangle(bx+bw-2,by+bh-30,bx+bw-2,by+bh-12,bx+bw+9,by+bh-16); g.lineStyle(3,0xffffff,1); g.lineBetween(bx+bw,by+bh-30,bx+bw+9,by+bh-16); g.lineBetween(bx+bw+9,by+bh-16,bx+bw,by+bh-12);
    const tx0=bx+13,cols=['#ffd54a','#7dff6a','#ff8fb8']; let ci=0; lines.forEach((ln,li)=>{ const parts=ln.split(/(\[[^\]]+\])/).filter(Boolean),row=[]; let x=0;
      for(const pt of parts){ const hl=pt[0]==='['; const t=this.add.text(0,by+11+li*lh,hl?pt.slice(1,-1):pt,{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:(hl?fs+1:fs)+'px',color:hl?/^red /.test(pt.slice(1))?'#ff5d6c':cols[ci++%cols.length]:'#ffffff',stroke:'#000000',strokeThickness:hl?3:0}); row.push(t); x+=t.width; }
      const k=Math.min(1,(bw-26)/Math.max(1,x)); let cx=tx0; row.forEach(t=>{ t.setScale(k).setPosition(cx,t.y+(1-k)*fs*.5); cx+=t.width*k; c.add(t); }); });
    const av=this.rubyAvatar(ax-40,by+bh+4,av0,m.face); c.add(av); this.rubySparkle(c,ax-14,by+bh-30);
    const nm=this.add.text(bx+34,by+2,'Ruby',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'12px',color:'#ffffff'}).setOrigin(.5,1); const nb=this.add.graphics(); nb.fillStyle(0x6a2fd6,1); nb.fillRoundedRect(bx+34-nm.width/2-9,by+2-nm.height-2,nm.width+18,nm.height+4,8); nb.lineStyle(2,0xffffff,.9); nb.strokeRoundedRect(bx+34-nm.width/2-9,by+2-nm.height-2,nm.width+18,nm.height+4,8); c.add([nb,nm]);
    this.camUI(c); c.setAlpha(0); c.x=bw*.7; this.tweens.add({targets:c,alpha:1,x:0,duration:260,ease:'Back.easeOut'}); this.rubyReact?.(c,av,m,ax-52,by,bh);
    Sfx.orderCue?.('ruby_pop_in',.25,.5)||Sfx.select&&Sfx.select(); if(this._speech){ try{ this._speech.ev.remove(); this._speech.box.destroy(); }catch(e){} this._speech=null; } this._ruby={c,text:m.text,bottom:by+bh};this.rubyRoom?.(by+bh);{const vk=this.voiceLookup?.('ruby',m.text),sa=this._rubyShortAt||(this._rubyShortAt={}),nw=Date.now();if(!(vk&&vk.includes('_short_')&&nw-(sa[vk]||0)<30000)){if(vk&&vk.includes('_short_'))sa[vk]=nw;this.voiceLine?.('ruby',m.text,()=>this._ruby?.c===c&&this.rubyOn(),c);}}   /* v8.1.43 เตือนสั้นพูดซ้ำได้ทุก 30 วิต่อภารกิจ */
    this._ruby.ev=this.time.addEvent({delay:150,loop:true,callback:()=>{ if(!this.rubyOn())this.rubyHide(true); }});
    this._ruby.end=this.time.delayedCall(m.ms,()=>this.rubyHide()); }
  /* v8.0.18 เจ้าของ: Ruby แข็งเหมือนหุ่นยนต์ → ท่าตามอารมณ์ · alert = สะดุ้งกระโดด สั่น + ‘!’ เด้งบนหัว + กล่องสั่น · happy/cheer = กระโดดดีใจ · sad = ห่อตัว · อื่น ๆ = หายใจยืดหด */
  rubyReact(c,av,m,bx,by,bh){ if(!this.tweens||!av)return; const sx=av.scaleX,sy=av.scaleY,y0=av.y,x0=av.x,f=m.face,rep=Math.max(1,Math.round(m.ms/900)-1);
    if(!this.voiceLookup?.('ruby',m.text))Sfx.voice?.('ruby_'+(['happy','alert','sad','cheer'].includes(f)?f:'happy'),.2);if(f==='alert')Sfx.orderCue?.('ruby_alert',.25,.6);const breathe=(d=0)=>this.tweens.add({targets:av,scaleY:{from:sy,to:sy*1.05},scaleX:{from:sx,to:sx*.97},y:y0,duration:450,delay:d,yoyo:true,repeat:rep,ease:'Sine.inOut'});
    if(f==='alert'){ av.setScale(sx*1.12,sy*.78); this.tweens.add({targets:av,scaleX:sx*.9,scaleY:sy*1.22,y:y0-18,duration:150,ease:'Quad.out',onComplete:()=>{ if(!av.active)return; this.tweens.add({targets:av,scaleX:sx,scaleY:sy,y:y0,duration:260,ease:'Bounce.out',onComplete:()=>{ if(!av.active)return; this.tweens.add({targets:av,x:{from:x0-3,to:x0+3},duration:45,yoyo:true,repeat:5,onComplete:()=>{ if(av.active){av.x=x0;breathe();} }}); }}); }});
      const ex=this.add.text(bx+62,by+bh-74,'!',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'34px',color:'#ffd54a',stroke:'#7a1020',strokeThickness:6}).setOrigin(.5,1).setScale(0).setAngle(-12); c.add(ex);
      this.tweens.add({targets:ex,scale:1,angle:8,duration:220,ease:'Back.out',onComplete:()=>{ if(ex.active)this.tweens.add({targets:ex,y:ex.y-4,angle:-8,duration:160,yoyo:true,repeat:4,onComplete:()=>{ if(ex.active)this.tweens.add({targets:ex,alpha:0,duration:300}); }}); }});
      this.tweens.add({targets:c,y:{from:-4,to:4},duration:40,yoyo:true,repeat:4,delay:140,onComplete:()=>{ if(c.active)c.y=0; }}); return; }
    if(f==='happy'||f==='cheer'){ this.tweens.add({targets:av,y:y0-14,scaleY:sy*1.1,scaleX:sx*.94,duration:170,yoyo:true,repeat:1,ease:'Quad.out',onComplete:()=>{ if(av.active){av.y=y0;av.setScale(sx,sy);breathe();} }}); return; }
    if(f==='sad'){ this.tweens.add({targets:av,scaleY:sy*.92,scaleX:sx*1.04,y:y0,duration:900,yoyo:true,repeat:rep,ease:'Sine.inOut'}); return; }
    breathe(); }
  rubyHide(now){ const r=this._ruby; if(!r)return; this.voiceStop?.(r.c);this._ruby=null; r.ev&&r.ev.remove(false); r.end&&r.end.remove(false);
    const fin=()=>{ if(r.c&&r.c.active)r.c.destroy(); if(!now)this.time?.delayedCall(250,()=>this.rubyNext()); else this._rubyQ=[]; };
    if(now||!this.tweens)fin(); else this.tweens.add({targets:r.c,alpha:0,x:30,duration:220,onComplete:fin}); }
  rubyAvatar(x,y,sz=84,face='normal'){ const wanted=face==='normal'?'mascot_ruby':'mascot_ruby_'+face,k=this.textures.exists(wanted)?wanted:'mascot_ruby'; if(this.textures.exists(k)){ const im=this.add.image(x+40,y,k).setOrigin(.5,1); im.setScale(sz/Math.max(im.width,im.height)); return im; }
    /* ภาพชั่วคราว: โมจิสีชมพูทับทิม + อัญมณีบนหัว (ใบสั่งอาร์ต 36 จะมาแทน) */
    const g=this.add.graphics(); g.fillStyle(0x000000,.25); g.fillEllipse(40,2,58,12); g.fillStyle(0xff6f9a,1); g.fillEllipse(40,-30,72,60); g.fillStyle(0xffb3c9,1); g.fillEllipse(30,-44,26,14);
    g.lineStyle(3,0x7a1838,1); g.strokeEllipse(40,-30,72,60); g.fillStyle(0x2a0f1c,1); g.fillCircle(28,-30,5); g.fillCircle(52,-30,5); g.fillStyle(0xffffff,1); g.fillCircle(30,-32,2); g.fillCircle(54,-32,2);
    g.fillStyle(0xff3d6e,.6); g.fillEllipse(19,-20,11,6); g.fillEllipse(61,-20,11,6); g.lineStyle(2.5,0x2a0f1c,1); g.beginPath(); g.arc(40,-22,6,0.2,Math.PI-0.2); g.strokePath();
    g.fillStyle(0xe0103f,1); g.fillTriangle(40,-74,30,-62,50,-62); g.fillTriangle(30,-62,50,-62,40,-52); g.fillStyle(0xff7f9f,1); g.fillTriangle(40,-72,34,-63,40,-63); g.lineStyle(2,0x7a0a24,1); g.strokeTriangle(40,-74,30,-62,50,-62); g.strokeTriangle(30,-62,50,-62,40,-52);
    g.setScale(sz/84); g.setPosition(x+40*(1-sz/84),y); return g; }
  /* v8.3.243 เจ้าของ: สอนครั้งเดียวต่อเรื่องตลอดเซฟ (เดิมเต็ม 3 ครั้ง แล้วพูดสั้นทุกครั้ง) · นับเมื่อได้พูดจริง · ติดหน้าการ์ด/ฉาก = ลองใหม่ทุก 1 วิ ไม่เกิน 10 ครั้ง */
  rubyTip(key,delay=650,n=0){ const t=RUBY_TIPS[key]; if(!t||!this.time)return; const d=Save.data,seen=d.rubySeen||(d.rubySeen={}); if(seen[key])return;
    this.rubyLater(delay,()=>{ if(seen[key])return; if(!this.rubyOn()){ if(n<10)this.rubyTip(key,1000,n+1); return; }
      seen[key]=1; (this._tipNew||(this._tipNew={}))[key]=1; Save.save?.(); this.rubySay(t.say,4300,{face:['mini','boss'].includes(key)?'alert':'normal'}); }); }
  rubyOnce(key,delay=0){ const d=Save.data,seen=d.rubySeen||(d.rubySeen={}); if(seen[key]||!RUBY_TIPS[key])return; seen[key]=1; Save.save?.(); this.rubyLater(delay,()=>this.rubySay(RUBY_TIPS[key].say,4200,{face:['mini','boss'].includes(key)?'alert':'think'})); }
  rubyLater(delay,fn){ const ep=this._rubyEpoch|0; this.time?.delayedCall?.(delay,()=>{ if((this._rubyEpoch|0)===ep)fn(); }); }   /* v8.1.89 เจ้าของ: ข้อความ Ruby ค้างข้ามด่าน → ทิ้งของด่านก่อน */
  rubySparkle(c,x,y){ if(!this.tuHas('vfx_ruby_sparkle'))return; const fx=this.tuImg('vfx_ruby_sparkle',0,x,y,84,84); c.add(fx); fx.setBlendMode(Phaser.BlendModes.ADD); const v={frame:0}; const tw=this.tweens.add({targets:v,frame:5,duration:420,onUpdate:()=>{ if(fx.active)fx.setFrame('cell'+Math.floor(v.frame)); },onComplete:()=>fx.destroy()}); c.once('destroy',()=>{tw.remove(); if(fx.active)fx.destroy();}); }
  showSpeechBubble(text,ms=3000){ if(this._ruby)return;   // v7.9.60 Ruby กำลังพูด = ไม่ซ้อนข้อความเดียวกัน
    if(this._speech){this._speech.ev.remove();this._speech.box.destroy();}
    const p=this.player;if(!p)return;
    const t=this.add.text(0,0,text,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'14px',color:'#3a2140',align:'center',wordWrap:{width:200},backgroundColor:'#fffaf5',padding:{x:10,y:7}}).setOrigin(0.5);
    const bh=t.height,g=this.add.graphics();g.fillStyle(0xfffaf5,1);g.fillTriangle(-7,bh/2-1,7,bh/2-1,0,bh/2+9);
    const box=this.add.container(p.x,p.y-92-bh/2,[g,t]).setDepth(95000).setAlpha(0).setScale(0.6);this.camWorld(box);
    this.tweens.add({targets:box,alpha:1,scale:1,duration:180,ease:'Back.out'});
    const t0=this.time.now,ev=this.time.addEvent({delay:30,loop:true,callback:()=>{
      if(!box.active||!this.player){ev.remove();return;}
      box.setPosition(this.player.x,this.player.y-92-bh/2);
      if(this.time.now-t0>ms&&!box._out){box._out=true;this.tweens.add({targets:box,alpha:0,duration:260,onComplete:()=>{ev.remove();box.destroy();if(this._speech&&this._speech.box===box)this._speech=null;}});}
    }});
    this._speech={box,ev};
  }
  playStoryPanel(key,kicker,title,body,done){
    const layer=this.storyLayer;if(!layer||!this.textures.exists(key)){done();return;}layer.removeAll(true);layer.setVisible(true);this.physics.pause();this.state='cinematic';
    const w=this.W,h=this.H,art=this._coverImage(0,0,w,h,key),dim=this.add.rectangle(0,0,w,h,0x08050d,0.28).setOrigin(0),band=this.add.graphics();
    band.fillGradientStyle(0x08050d,0x08050d,0x08050d,0x08050d,0.02,0.02,0.96,0.96);band.fillRect(0,h*0.55,w,h*0.45);band.lineStyle(2,0xffd166,0.78);band.lineBetween(18,h*0.64,w-18,h*0.64);
    const k=this.add.text(w/2,h*0.60,kicker,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'11px',color:'#ffd166',letterSpacing:3}).setOrigin(0.5);
    const t=this.add.text(w/2,h*0.70,title,{fontFamily:'sans-serif',fontStyle:'bold',fontSize:Math.min(28,w*0.07)+'px',color:'#ffffff',stroke:'#240916',strokeThickness:5,align:'center',wordWrap:{width:w-38}}).setOrigin(0.5);
    const b=this.add.text(w/2,h*0.79,body,{fontFamily:'sans-serif',fontSize:'12px',color:'#f2dfe8',align:'center',lineSpacing:4,wordWrap:{width:w-46},maxLines:3}).setOrigin(0.5,0);
    const skip=this.add.text(w-18,h-18,'Tap to continue  ▶',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'10px',color:'#ffe08a'}).setOrigin(1,1);layer.add([art,dim,band,k,t,b,skip]);
    let finished=false;const finish=()=>{if(finished)return;finished=true;this._finishStoryCutscene=null;layer.setVisible(false);layer.removeAll(true);this.state='play';this.physics.resume();done();};this._finishStoryCutscene=finish;this.time.delayedCall(6500,finish);
  }
  startWave(w,seamless){
    if(this._replayMeter){this.waveIndex=w;this.beginReplaySwarm();return;}
    if(this.stageIndex===2&&w===0&&!seamless&&!Save.data.mintIntro&&!this.recipeMode&&!this.riftMode&&!this.bossRush&&!this._inTutorial&&this.textures.exists('card_mint')){   // v6.55.3 แนะนำ Mint ที่ Stage 3
      Save.data.mintIntro=1;Save.save();const me=this.character==='mint';
      this.playStoryPanel('card_mint','NEW ALLY · MINT 🌿','Mint, the Frostleaf Guard',me?'Your Frost Lances stack Chill — 4 stacks freeze enemies solid. Mint Gale lets you dash through the swarm!':'A cool, agile fighter: Frost Lances stack Chill and 4 stacks freeze enemies. Try her in Heroes — she is already unlocked!',()=>this.startWave(w,seamless));return;}
    if(this._v83Run){this.waveIndex=w;this.boss=null;this.bossUI.forEach(o=>o.setVisible(false));this.beginWave(w,seamless,null);return;}
    const beat=(STAGE_STORY_BEATS[this.stageIndex]||[])[w];this.waveIndex=w;this.boss=null;this.bossUI.forEach(o=>o.setVisible(false));
    this.playWaveCutscene(w,beat,()=>this.beginWave(w,seamless,beat));
  }
  beginWave(w,seamless,beat){ this.runBagSave?.();
    const st=STAGES[this.stageIndex],p=this.waveProfile(w); this._waveTimed=false; this._goldWave=false; this._crownCurse=null;
    if(this._v83Run&&w!==st.miniAt){ this.smapOpen?.(w);   /* v8.3.255 เปิดทางผังด่าน */
      const d=this._c1Combat;
      if(d){d.delay=3;d.phase=null;d.patterns=[];}
      this.mode='wave';this.clearWaveObjective();this.startSurvivalWave(w,!!seamless);
      this.waveDur=this.waveTimer=(C1_WAVE_SEC[w]||60);
      this.startChapterSituationWave?.(w);   /* v8.3.12 ภารกิจหลัก = สถานการณ์การต่อสู้ทุกเวฟ */
      this.updateWaveText();return;
    }
    if(w===st.miniAt){this.mode='miniWarning';this.smapOpen?.(w);this.setupSpawnRates(w);this.updateWaveText();
      this.showBanner('⚠️ '+(beat?beat.title:st.mini),beat?beat.sub:(st.mini+' — get ready to find space to dodge'),2600);Sfx.bossWarn();this.screenFlash(0xff4d8f,0.18,500);
      this.scheduleStageEvent(2800,'miniWarning',()=>this.spawnMiniBoss());
    }else{this.mode='wave';this._goldWave=this.goldWaveRoll?.(w)||false;this.rpWaveCurse?.();this.startSurvivalWave(w,false);this.setupWaveObjective(w,p);const o=this.waveObjective; if(o&&this._goldWave)o._gold=true; this.waveTimedSetup?.(o); this.missionIntroExtra?.(o);
      if(!this.recipeMode&&!this.riftMode&&!this.bossRush&&(this.stageIndex>0||(Save.data.stageMastery||{})[0])&&(w===3||w===4&&Math.random()<0.5))
        this.time.delayedCall(9500,()=>{if(this.state==='play'&&this.mode==='wave'&&this.waveObjective===o&&!o.done)this.startWaveEvent();});
      const _card=o&&!this._inTutorial&&this.missionIntro?.(o,!!o._armPad);   /* v8.1.116 การ์ดเปิดภารกิจแทนป้ายกลางจอ + ฟองคำพูดซ้ำ */
      if(!this._inTutorial&&!_card)this.showBanner(o?(o.emoji+' '+o.name):(beat?beat.title:('Part '+(w+1))),o?((o.lesson?'MISSION '+o.lesson+': ':'MISSION: ')+o.desc):(beat?beat.sub:p.desc),3800);if(o&&!this._inTutorial&&!_card&&this.waveObjTxt)this.tweens.add({targets:this.waveObjTxt,scale:{from:1.5,to:1},duration:500,ease:'Back.out',delay:3800});if(o&&!this._inTutorial){if(!_card)this.showSpeechBubble(o.emoji+' '+o.desc,4200);Sfx.card&&Sfx.card();}}
    this.updateWaveText();
  }
  /* v8.2.20 เจ้าของ 19 พ.ย. (ขั้น A): เวฟจบด้วยเวลา · ภารกิจเป็นเหตุการณ์ในเวฟ · ทำเสร็จก่อน = รางวัลเต็ม แล้วเวฟปิดใน WAVE_WRAP วิ
     หมดเวลาแต่ทำได้ ≥50% = ได้ครึ่ง · ต่ำกว่านั้นไม่ได้ · เฉพาะ Story (ไม่ใช่ เล่นซ้ำ/Delve/บทสอน) · มินิบอส/บอสยังจบเมื่อล้มบอส */
  /* v8.2.21 เจ้าของ 19 พ.ย. (ขั้น B): ภารกิจซ้อนได้สูงสุด 2 อัน (หลัก + เสริม 1) · ตั้งแต่ Chapter 2 (STACK_FROM) ในเวฟจับเวลาของ Story
     ภารกิจเสริมเลือกจาก STACK_POOL (เก็บ state ใน _sig ทั้งหมด) · ห้ามกลุ่มเดียวกับภารกิจหลัก (STACK_CAT) · ภารกิจหลักกลุ่ม global (หยุดเวลา/ทั้งถ้ำ/หลายรอบ) ไม่ซ้อน
     ทำงานด้วยการสลับบริบท: waveObjective/_sig/objNodeG ของภารกิจเสริมถูกสลับเข้าเฉพาะตอน tick/kill แล้วสลับกลับ (stackRun) */
  stackRun(fn){ const K=this._stack; if(!K)return; if(this._stackSwap)return fn();
    const o0=this.waveObjective,s0=this._sig,g0=this.objNodeG; this._stackSwap=true; this._stackPrimary=o0; this.waveObjective=K.o; this._sig=K.S; this.objNodeG=K.g;
    try{ return fn(); }finally{ K.S=this._sig||K.S; this.waveObjective=o0; this._sig=s0; this.objNodeG=g0; this._stackSwap=false; this._stackPrimary=null;
      if(K.endAfterSwap&&this._stack===K){ const args=K.endAfterSwap; K.endAfterSwap=null; this.stackEnd(...args); } } }
  /* v8.2.28 เจ้าของ (SCAMPER รอบ 2): เวฟทอง 5% · มอนสีทอง · รางวัลภารกิจ ×2 · เฉพาะ Story หลังผ่าน C1-1 (ไม่ใช่บทสอน/เล่นซ้ำ/Delve) */
  /* v8.2.30 Mission Atlas ในด่าน */
  /* ===== v8.3.132 เจ้าของ 9 ธ.ค.: Hunger Rift (Rift Gate เฟสแรก) · ใช้โครง Delve run (recipeMode) + node สังเคราะห์ (ความลึก = Delve ลึกสุด ขั้นต่ำ GATE_MIN_DEPTH) · หลอด Hunger ×GATE_LEN แบ่ง 3 ชั้น · กติกาตามสี · บอสยูนีค (ชั่วคราว: บอสเดิมย้อมสี) ===== */
  seedStart(G){
    const p=this.player,S=G.seed,c=S.count;
    p.xpMul=(p.xpMul||1)*(1+.1*(c.Sapphire||0));
    G.healReserve=c.Onyx?0:.15*(c.Pearl||0)*p.maxhp;
    G.foeSpeed=Math.max(.5,1-.08*(c.Sapphire||0));
    G.treasures=[];
    for(let i=0;i<S.chests;i++){
      const a=i*2*Math.PI/S.chests,r=185+60*(i%2),x=Math.cos(a)*r,y=Math.sin(a)*r;
      const icon=this.camWorld(this.add.text(x,y,'🎁',{fontSize:'32px'}).setOrigin(.5).setDepth(6));
      G.treasures.push({x,y,icon});
    }
    this.time.delayedCall(1500,()=>{
      if(this._gateRun!==G||G._tele||G.paid)return;
      const boxes=G.treasures.filter(q=>!q.open);
      for(let i=0;i<2+(c.Amethyst||0)&&boxes.length;i++){
        const q=boxes[i%boxes.length];this.sigSpawnAt(q.x+32*Math.cos(i),q.y+32*Math.sin(i),false,'basic');
      }
    });
  }
  seedExplore(G,p){
    if(G.healReserve>0&&p.hp>0&&p.hp<p.maxhp&&!this.recipeHas('noheal')){
      const heal=Math.min(G.healReserve,p.maxhp-p.hp);
      p.hp+=heal;G.healReserve-=heal;
    }
    for(const q of G.treasures){
      if(q.open||Math.hypot(q.x-p.x,q.y-p.y)>58)continue;
      q.open=true;q.icon.destroy();
      const n=Math.round(35*(1+G.seed.bonus));
      this.sugarStage+=n;this.sugarRun+=n;
      this.spawnLoot?.(q.x,q.y,1);this.floatText?.(q.x,q.y-40,'Treasure +'+n,0xffde8a);
    }
  }
  crackDrop(c,e){
    const boss=e===c.brute;
    if(boss){
      const w=sideWallet();w[e._soulBoss?'keeperKill':'bruteKill']=true;Save.save();
    }
    if(!boss&&(c.jewelDropped||Math.random()>=.06))return;
    c.jewelDropped=true;
    (this._jewelQueue??=[]).push(CRACK_JEWELS[Math.floor(Math.random()*CRACK_JEWELS.length)]);
    this.floatText?.(e.x,e.y-56,'◆ Crack Gumdrop',0x97fff3);
  }
  crackCleared(){
    const w=sideWallet();w.crackClear=true;Save.save();this.cardSide?.();   /* v8.3.292 ลุ้นการ์ดมอน 5% แทน Gumdrop */
    this.floatText?.(this.player.x,this.player.y-72,'◆ '+jewelSlots(w)+'/3 jewel slots',0x97fff3);
  }
  setJewel(i,mod){
    const slots=this._jewels??=[];
    if(slots[i])sideMod(this.player,slots[i],-1);
    if(mod)sideMod(this.player,mod);
    slots[i]=mod;
  }
  clearJewels(){
    this._jewelClose?.(false);
    this._jewels?.forEach((m,i)=>{if(m)this.setJewel(i,null);});
    this._jewels=[];this._jewelQueue=[];
  }
  offerJewel(){
    if(!this._jewelQueue?.length||this.state!=='play'||this._jewelClose||this.player.hp<=0)return;
    const n=jewelSlots(sideWallet());if(!n)return;
    const mod=this._jewelQueue.shift(),layer=this.camUI(this.add.container(0,0).setDepth(132));
    this.state='cinematic';this.physics.pause();
    const start=this.time.now,buttons=[],x=this.W/2,y=this.H/2,width=Math.min(300,this.W-24);
    const label=(dy,t,size,color)=>layer.add(this.add.text(x,y+dy,t,{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:size+'px',color}).setOrigin(.5));
    layer.add(this.add.rectangle(x,y,this.W,this.H,0x0a0410,.88));
    const icons=this.realTex?.('side_a_icons');
    const jewel=(m,X,Y,size)=>layer.add(this.add.image(X,Y,'side_a_icons',m?21+CRACK_JEWELS.indexOf(m)%6:27).setDisplaySize(size,size));
    if(icons)jewel(mod,x,y-158,34);
    label(-124,(icons?'':'◆  ')+mod[0],20,'#affff1');
    label(-94,'Choose a slot · lasts until stage end',13,'#ffddab');
    if(n<3)label(125,n===1?'Next slot · defeat Crack Brute':'Next slot · defeat Soul Keeper',13,'#c3fdf2');
    for(let i=0;i<=n;i++){
      const dy=-48+50*i;
      layer.add(this.add.rectangle(x,y+dy,width,44,i===n?0x573955:0x265057));
      if(icons&&i<n){
        jewel(null,x-width/2+22,y+dy,32);
        if(this._jewels?.[i])jewel(this._jewels[i],x-width/2+22,y+dy,22);
      }
      label(dy,i===n?'Skip':'Slot '+(i+1)+' · '+(this._jewels?.[i]?.[0]||'Empty'),15,'#ffffff');
      buttons.push(y+dy);
    }
    const close=(resume=false)=>{
      this.input.off('pointerdown',tap);this.events.off('shutdown',shutdown);
      layer.destroy();this._jewelClose=null;
      if(resume&&this.state==='cinematic'){this.state='play';this.physics.resume();}
    };
    const shutdown=()=>close(false),tap=p=>{
      const k=typeof RENDER_DPR==='undefined'?1:RENDER_DPR||1;
      if(this.state!=='cinematic'||this.time.now-start<350||Math.abs(p.x/k-x)>width/2)return;
      const i=buttons.findIndex(cy=>Math.abs(p.y/k-cy)<=22);
      if(i<0)return;
      if(i<n)this.setJewel(i,mod);
      close(true);
    };
    this._jewelClose=close;this.input.on('pointerdown',tap);this.events.once('shutdown',shutdown);
  }
  gateBegin(){ const k=this._gateRequested; this._gateRequested=null; this._gateRun=null; this._gateSpd=1; if(!k||typeof GATE_ON==='undefined'||!GATE_ON||typeof hrData!=='function')return null; const C=hrDef(k),h=hrData(),seed=k==='seed'?seedLayout(sideWallet().seedBoard,true):null; if(!C||!(C.cost?sideGateCost(C,true):h.stone[k]>0))return null;
    if(!C.cost)h.stone[k]--; Save.save?.(); const d=gateDepth(); this._gateRun={k,seed,rule:C.rule,d,layer:1,t:3,pools:[],slowT:0,t0:this.elapsed||0}; return this._gateRun; }
  gateSetupRun(){ const G=this._gateRun; if(!G)return; const C=hrDef(G.k); if(G.seed)this.seedStart(G); this._amapNode={id:'gate',d:G.d,type:'gate',name:C.map,emoji:C.em,mods:[]};
    if(!this.gateFloor?.(G))try{ this.bgTile?.setTint?.(C.tint); }catch(e){} this.gateArtLoad?.(G); if(typeof Sfx!=='undefined'){ const a=C.cost?Sfx.a41?.((C.hunt?'hunt':C.k)+'_open',.5,1):false; if(!a)Sfx.a37?.('gate_open',.5,1); this.time?.delayedCall?.(0,()=>{ if(this._gateRun===G)Sfx.playMissionBgm?.('bgm_hr_rift'); }); } this.rubyVoiceReact?.('hr_open',3400);   /* v8.3.133 A37 */
    this.stageTxt?.setText?.(C.em+' '+C.map+' · Layer 1/'+(typeof GATE_LEN==='number'?GATE_LEN:3)+' · ⛏ '+G.d);
    this.time?.delayedCall?.(2700,()=>{ if(this._gateRun===G)this.showBanner?.(C.em+' '+C.map,(GATE_RULE[C.rule]||{}).txt+' · fill the Hunger 3 times to face '+C.boss,3000); }); }
  gateTick(dt,frac){ const G=this._gateRun,p=this.player; if(!G||G.paid||!p||this.state!=='play')return; const R=GATE_RULE[G.rule]||{},C=hrDef(G.k),N=typeof GATE_LEN==='number'?GATE_LEN:3;
    const L=Math.min(N,1+Math.floor((frac||0)*N)); if(L>G.layer){ G.layer=L; this.stageTxt?.setText?.(C.em+' '+C.map+' · Layer '+L+'/'+N+' · ⛏ '+G.d); this.showBanner?.('🖐️ Layer '+L+'/'+N,'The Hunger stirs — the '+C.name.toLowerCase()+' grows stronger',1800); this.screenShake?.(160,.006); if(typeof Sfx!=='undefined')Sfx.a37?.('layer_up',.5,1); this.rubyVoiceReact?.('hr_layer',900); }
    G.slowT=Math.max(0,(G.slowT||0)-dt); G.pools=(G.pools||[]).filter(q=>{ q.life-=dt; if(q.life<=0){ q.o?.destroy?.(); return false; } if(Math.hypot(p.x-q.x,p.y-q.y)<q.r)G.slowT=.25; return true; }); this._gateSpd=G.slowT>0?(R.slow||1):1;
    if(G.k==='pantry'){
      this.coldAisles(G,p);
      G.t-=dt;if(G.t<=0){G.turn=G.turn||0;this.frostRow(G,p);G.t=8-G.layer;}
      return;
    }
    G.t-=dt; if(G.t>0)return; G.t=Math.max(2.2,(R.every||6)-(G.layer-1)*.8); const n=(R.n||2)+(G.layer-1),si=this.stageIndex||0,dm=(typeof delveMul==='function'?delveMul(G.d).dmg:1),dmg=Math.round((8+si*1.6)*dm);
    for(let i=0;i<n;i++){ const a=Math.random()*Math.PI*2,rr=i?60+Math.random()*170:0,x=p.x+Math.cos(a)*rr+(p.body?.velocity?.x||0)*.5*!i,y=p.y+Math.sin(a)*rr+(p.body?.velocity?.y||0)*.5*!i;
      if(!i){ const sk=G.rule==='honey'?'honey_pool':G.rule==='lava'?'lava_burst':G.rule==='shards'?'ice_shard':null; if(sk){ const dl=G.rule==='honey'?0:(this.teleMs?.(760)??760); if(dl)this.time?.delayedCall?.(dl,()=>{ if(this._gateRun===G&&this.state==='play'&&typeof Sfx!=='undefined')Sfx.a37?.(sk,.28,.8); }); else if(typeof Sfx!=='undefined')Sfx.a37?.(sk,.24,.8); } }   /* v8.3.133 A37 ลูกแรกของชุด · เบา */
      if(G.rule==='honey'){ const o=this.realTex?.('vfx_hr_honey_pool')?this.camWorld?.(this.add.image(x,y,'vfx_hr_honey_pool').setDisplaySize(R.r*2/.9,R.r*2/.9).setDepth(2).setAngle(Math.random()*360)):this.add?.circle?(this.camWorld?.(this.add.circle(x,y,R.r,C.tint,.28).setStrokeStyle?.(3,C.tint,.7).setDepth?.(2))):null;   /* v8.3.134 ใบ 111 แอ่งน้ำผึ้ง · ไม่มีภาพ = วงเดิม */ if(o)this.tweens?.add?.({targets:o,alpha:{from:0,to:1},scale:{from:.4,to:1},duration:400}); G.pools.push({x,y,r:R.r,life:R.dur||7,o}); }
      else{ this.spawnHazard?.(x,y,R.r||70,dmg,C.tint); const fk=G.rule==='lava'?'vfx_hr_lava':G.rule==='shards'?'vfx_hr_shard':G.rule==='roots'?'vfx_hr_roots':null; if(fk&&this.realTex?.(fk))this.time?.delayedCall?.(this.teleMs?.(760)??760,()=>{ if(this._gateRun===G&&this.state==='play')this.artFx?.(fk,x,y,(R.r||70)*2); });   /* v8.3.134 ใบ 111 เล่นตอนวงเตือนระเบิด */
        if(G.rule==='roots')this.time?.delayedCall?.(this.teleMs?.(760)??760,()=>{ const q=this.player; if(this._gateRun===G&&q&&Math.hypot(q.x-x,q.y-y)<(R.r||66)){ this.moveSlowT=Math.max(this.moveSlowT||0,R.root||1.4); this.floatText?.(q.x,q.y-70,'🌱 Rooted!',0x9be36a); if(typeof Sfx!=='undefined')Sfx.a37?.('root_grab',.42,.6); } }); } } }
  gateBossSetup(b){ const G=this._gateRun; if(!G||!b)return false; const C=hrDef(G.k); b.hp=Math.round(b.hp*(typeof GATE_BOSS_HP==='number'?GATE_BOSS_HP:1)); b.maxhp=b.hp; b._gateBoss=G.k; const art=C.sprite&&this.realTex?.(C.sprite)?C.sprite:'boss_hr_'+(C.art||G.k);
    if(C.cost){this._gateSpd=1;b.maxhp=b.hp=Math.round(b.hp*(1+(C.cost-1)*.25));G.specialCD=2;G.turn=0;}
    if(G.seed){
      b.setPosition?.(0,0);b._hhShell=3*(G.seed.count.Diamond||0);
      b.hp=b.maxhp=Math.round(b.hp*(1+.04*G.seed.filled+.06*G.seed.lines));
    }
    if(this.realTex?.(art)){ this.stopBossInk?.(b,false); b._bossInk=null; b.anims?.stop?.(); b.setTexture(art,0); b._gateArt=art; b.tintColor=null; b.clearTint?.(); b.baseScale=b._baseScale=.72; b.setScale?.(.72); b.setCircle?.(92,68,110); b._gT=0; b._gPoseT=0; b._gHp=b.hp; }   /* v8.3.134 ใบ 111 บอสยูนีค · ไม่มีภาพ = บอสเดิมย้อมสี */
    else{ b.tintColor=C.tint; b.setTint?.(C.tint); }
    if(C.cost&&art!==C.sprite){b.tintColor=C.tint;b.setTint?.(C.tint);} if(this.bossName)this.bossName.setText('👹 '+C.boss+' · ⛏ '+G.d); if(!b._gateArt)this.applyBossInk?.(b); this.bossIntro?.(b,C.em+' '+C.boss); if(typeof Sfx!=='undefined'){ const a=C.cost?Sfx.a41?.((C.hunt?'hunt':C.k)+'_boss',.55,2):false; if(!a)Sfx.a37?.('boss_rise',.55,2); } this.rubyVoiceReact?.('hr_boss',2600); return true; }
  gateArtKeys(k){ const R=(GATE_RULE[(hrDef(k)||{}).rule]||{}),fx=R===GATE_RULE.honey?'vfx_hr_honey_pool':R===GATE_RULE.lava?'vfx_hr_lava':R===GATE_RULE.shards?'vfx_hr_shard':'vfx_hr_roots'; const C=hrDef(k); k=C?.art||k; return [C?.sprite||'boss_hr_'+k,C?.floor||'hr_floor_'+k,fx,...(C?.k==='seed'?['side_c_purify']:[])]; }   /* v8.3.134 ใบ 111 โหลดเฉพาะสีที่เลือก */
  gateArtLoad(G){ const keys=this.gateArtKeys(G.k),miss=keys.filter(k=>!this.realTex?.(k)); const pin=()=>{
      if(G._tele||G.paid)return;
      if(this._stagePinned)keys.forEach(k=>this._stagePinned.add(k));
      if(G.seed&&!G.purified&&this.player){
        G.purified=true;
        this.sideCFx?.('side_c_purify',this.player.x,this.player.y,172);
      }
    }; if(!miss.length){ pin(); return; } if(!this.ensureGroup)return;
    try{ this.ensureGroup(k=>miss.includes(k),()=>{ if(this._gateRun!==G||G._tele||G.paid)return; pin(); this.gateFloor(G); },{all:true,fx:true,quiet:true}); }catch(e){} }
  gateFloor(G){ const C=hrDef(G.k),k=C?.floor&&this.realTex?.(C.floor)?C.floor:'hr_floor_'+(C?.art||G.k); if(!this.bgTile||!this.realTex?.(k))return false; try{ this.bgTile.clearTint?.(); this.bgTile.setTexture(k); this.bgTile.tileScaleX=this.bgTile.tileScaleY=.8; }catch(e){ return false; } return true; }
  gateArtPose(b,frame,ms){ if(!b?._gateArt)return false; if(frame<=1){ b._gPoseT=0; return true; } const f=Math.min(6,frame); b.setFrame?.(f); b._gPoseT=Math.max(.12,(ms||520)/1000); b._gPoseNext=f===3?4:null; return true; }
  sideBossTick(dt){
    const G=this._gateRun,b=this.boss,p=this.player;
    if(G?.seed&&!G.paid&&!G._tele&&this.state==='play'&&p)this.seedExplore(G,p);
    if(!G||G.paid||!b?.active||b._gateBoss!==G.k||this.state!=='play'||!p||G.specialCD==null)return;
    const before=G.specialCD;
    G.specialCD-=dt;
    if(b._gateArt?.startsWith('side_b_')){
      if(G.specialCD<=0)this.gateArtPose?.(b,3,230);
      else if(before>.38&&G.specialCD<=.38)this.gateArtPose?.(b,2,380);
    }
    if(G.specialCD>0)return;
    const C=hrDef(G.k);
    if(G.seed){
      const c=G.seed.count,dmg=Math.round((9+this.stageIndex)*(1+.1*(c.Ruby||0)));
      G.specialCD=3;G.turn++;
      for(let i=0;i<5;i++){
        const a=i*2*Math.PI/5+G.turn;
        this.spawnHazard?.(p.x+85*Math.cos(a),p.y+85*Math.sin(a),55,dmg,C.tint);
      }
      if(c.Moonstone)for(let i=0;i<10;i++)this.foeShot?.(b.x,b.y,G.turn+i*Math.PI/5,155,dmg,0xfef797,1);
    }else if(C.hunt){
      G.specialCD=4-.4*(C.cost-1);
      const h=RIFT_HUNTERS[G.turn++%7];
      this.floatText?.(b.x,b.y-75,h.em+' '+h.skill,h.tint);
      this.hunterAttack(b,h,Math.round((8+this.stageIndex)*(1+.15*(C.cost-1))));
    }else this.frostRow(G,p);
  }
  coldAisles(G,p){
    // Staggered frost shelves leave a warm path. They slow the player without trapping them.
    // Rebuild only on crossing a grid boundary. Leave one extra band around the camera.
    const view=this.cameras?.main?.worldView,cx=Math.round(p.x/600),cy=Math.round(p.y/300);
    const rx=1+Math.ceil((view?.width||this.W||600)/1200),ry=1+Math.ceil((view?.height||this.H||900)/600);
    if(!G.aisles||G.cx!==cx||G.cy!==cy||G.rx!==rx||G.ry!==ry){
      if(!G.aisles)G.aisles=this.camWorld(this.add.graphics().setDepth(-1));
      const g=G.aisles;g.clear();Object.assign(G,{cx,cy,rx,ry});
      for(let j=cy-ry;j<=cy+ry;j++){
        const y=300*j+150,dx=(j%2===0?1:-1)*115;
        for(let i=cx-rx;i<=cx+rx;i++){
          const x=600*i+dx;
          g.fillStyle(0xffac42,.32).fillRoundedRect(x-85,y-32,170,64,12);
          g.lineStyle(2,0xffda81,.84).strokeRoundedRect(x-85,y-32,170,64,12);
          for(let n=-1;n<=1;n++){
            const u=x+30*n;
            g.lineBetween(u-3,y+12,u+3,y+4);g.lineBetween(u+3,y+4,u-3,y-4);g.lineBetween(u-3,y-4,u+3,y-12);
          }
          g.fillStyle(0x94ebff,.48).fillRoundedRect(x+85,y-32,430,64,12);
          g.lineStyle(3,0xe6fbff,.8).strokeRoundedRect(x+85,y-32,430,64,12);
        }
      }
    }
    const row=Math.floor(p.y/300),offset=p.x-(row%2===0?115:-115);
    const icy=Math.abs(p.y-row*300-150)<32&&Math.abs(offset-Math.round(offset/600)*600)>85;
    this._gateSpd=icy ? .7 : 1;
  }
  frostRow(G,p){
    if(G.specialCD!=null)G.specialCD=4;
    const vertical=G.turn++%2, gap=G.turn%2?1:-1;
    for(let i=-4;i<=4;i++){
      const x=p.x+(vertical?0:i*72),y=p.y+(vertical?i*72:0);
      if(i===gap){this.floatText?.(x,y,'🔥 Warm',0xffc062);continue;}
      this.spawnHazard?.(x,y,42,12+G.d,0x73dbff);
    }
  }
  gateArtTick(dt){ const b=this.boss; if(!b?._gateArt||!b.active||this.state!=='play')return; if(b.texture?.key!==b._gateArt){ b.anims?.stop?.(); b.setTexture(b._gateArt,0); }
    b._gT=(b._gT||0)+dt; if(b._gPoseT>0){ b._gPoseT-=dt; if(b._gPoseT<=0&&b._gPoseNext){ b.setFrame?.(b._gPoseNext); b._gPoseNext=null; b._gPoseT=.16; } return; }
    if(b.hp<(b._gHp||b.hp)-b.maxhp*.004&&(b._gT-(b._gHurtAt||-9))>.9){ b._gHurtAt=b._gT; b._gHp=b.hp; b.setFrame?.(5); b._gPoseT=.12; return; } b._gHp=b.hp;
    const f=b._enraged?6:b._gateArt.startsWith('side_b_')?[0,1,7,1][Math.floor(b._gT*5)%4]:(Math.floor(b._gT*2.5)%2); if(+b.frame?.name!==f)b.setFrame?.(f); }
  gatePayout(){ const G=this._gateRun; if(!G||G.paid)return; G.paid=true; const C=hrDef(G.k),RW=typeof GATE_REWARD!=='undefined'?GATE_REWARD:{cur:3,box:1,sugar:2},lt=typeof delveLoot==='function'?delveLoot(G.d):{tier:'epic'},got=[];
    const gems=G.seed?.count,bonus=G.seed?.bonus||0;
    if(gems){
      if(gems.Amethyst)this.hmSplinters?.(5*gems.Amethyst);
      for(const [gem,tier] of [['Diamond','epic'],['Moonstone','legend']]){
        if(gems[gem]&&this.grantGear?.(tier))got.push('+1 '+tier);
      }
    }
    const su=Math.round((this.sugarStage||0)*((RW.sugar||1)*(1+bonus+.25*(gems?.Topaz||0))-1)); if(su>0){ this.sugarStage+=su; this.sugarRun=(this.sugarRun||0)+su; got.push('🍬 +'+su); }
    const cur=gateCur(C,bonus),paid=this.grantCurrencyReward?.(cur,lt.tier,C.em+' '+C.map,true),curN=paid&&typeof paid==='object'?Object.values(paid).reduce((a,b)=>a+b,0):cur; for(let i=0;i<(RW.box|0);i++)if(this.grantGear?.(lt.tier))got.push('🎁 '+(lt.tier==='legend'?'Legend':'Epic')+' gear');
    { const j=this.cardSide?.(); if(j)got.push('🃏 '+mcard(j).n+' card'); }
    try{ const p=this.player,L0=this._lootAt; this._lootAt=p?{x:p.x,y:p.y}:L0; this.missionLootBurst?.({type:'gate',noCur:true},Math.max(40,su)); this._lootAt=L0; }catch(e){}
    Save.data.gateClears=(Save.data.gateClears|0)+1; Save.save?.(); this.gateTele?.(true); if(typeof Sfx!=='undefined')Sfx.a37?.('rift_clear',.55,2);   /* v8.3.133 A37 · Ruby hr_clear แทน bossdown ใน onBossDown */
    this.time?.delayedCall?.(1400,()=>this.showBanner?.('🖐️ '+C.map+' cleared!',got.concat(['💠 ×'+curN+' currency']).join(' · '),2600)); }
  gateTele(ok){ const G=this._gateRun; if(!G||G._tele)return false; G._tele=true; G.treasures?.forEach(q=>{if(!q.open)q.icon.destroy();});G.treasures=[]; G.aisles?.destroy?.();G.aisles=null;this._gateSpd=1; try{ if(typeof Tele!=='undefined')Tele.ev?.('gate_end',{k:G.k,ok:!!ok,d:G.d,layer:G.layer,sec:Math.round((this.elapsed||0)-(G.t0||0))},this.stageIndex); }catch(e){} return true; }
  maActive(){ return typeof maUnlocked==='function'&&maUnlocked()&&!this._inTutorial; }
  maBadge(type){ if(!this.maActive()||typeof maData!=='function'||typeof MA_TREE==='undefined')return ''; const a=(maData().nodes||{})[type]||[]; let s=''; for(let i=0;i<3;i++){ const n=a[i]&&MA_TREE[i]&&MA_TREE[i][a[i]-1]; if(n)s+=n.em; } return s; }   /* v8.3.131 Fun Audit: ไอคอนโหนด Atlas บนการ์ดภารกิจ */
  maSetup(o){ if(!o||!this.maActive())return; const f=maFx(o.type); o._maFx=f; if(f.hard>1){ if(!o._timedGoal&&(o.target||0)>=3)o.target=Math.ceil(o.target*f.hard); else o._maTime=1/f.hard; } if(f.time!==1)o._maTime=(o._maTime||1)*f.time; }
  maPay(o){ if(!o||o._maPaid||!this.maActive())return 1; o._maPaid=true; const f=o._maFx||maFx(o.type),jack=f.jackpot>0&&Math.random()<f.jackpot; o._maRw=f.rw*(jack?3:1); o._maCur=f.cur|0;
    if(jack)this.time?.delayedCall?.(700,()=>{ if(this.state!=='menu'){ this.showBanner?.('🎰 COOKBOOK JACKPOT!','Mission rewards ×3',1800); this.screenFlash?.(0xffd166,.25,260); this.a12?.('a18_jackpot',.5,.5); this.rubyVoiceReact?.('jackpot',200); } });
    if(f.box>0&&Math.random()<f.box&&this.player){ this._lootMinRare=true; try{ const g=this.spawnLoot?.(this.player.x-50,this.player.y-40,(this.stageIndex>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1600); }finally{ this._lootMinRare=false; } }
    if(f.star>0&&typeof Save!=='undefined')try{ Save.addCurrency('starsugar',f.star); }catch(e){} return o._maRw; }
  maEarn(n){ if(!this.maActive()||!(n>0)||this.recipeMode&&!this._recipeMission)return; const m=maData(); m.pts+=n; this.a12?.('a18_atlas_star',.25,.3); if(this.player)this.floatText?.(this.player.x,this.player.y-110,'⭐ +'+n+' Cook Star',0xffe08a); }
  goldWaveRoll(w){ if(this.recipeMode&&this._amapNode&&!this._pinnacleRun)return false; if(this.recipeMode||this.riftMode||this.bossRush||this._replayMeter||this._inTutorial||!this.usesStoryBudget?.())return false; const d=(typeof Save!=='undefined'&&Save.data)||{}; if((this.stageIndex||0)===0&&!(d.stageMastery||{})[0])return false;
    const r=Math.random()<Math.max(typeof Events!=='undefined'?Events.goldChance(GOLD_WAVE_CHANCE):GOLD_WAVE_CHANCE,this.rpAdd?.('gold')||0);   /* v8.3.86 💰 Gold Rush */ if(r)this.goldWaveCue?.(); return r; }
  goldWaveCue(){ this.time?.delayedCall?.(900,()=>{ if(this.state!=='play'||!this._goldWave)return; this.showBanner?.('✨ GOLDEN WAVE!','Golden monsters · mission rewards ×2',2200); this.screenFlash?.(0xffd76a,.22,320); (this.a12?.('a18_golden_wave',.5,.3))||Sfx.orderCue?.('mission_bonus_get',.5,.3); if(this.player)this.artFx?.('ev90_gold_burst',this.player.x,this.player.y,300); this.rubyVoiceReact?.('golden',500); }); }
  /* v8.2.28 เจ้าของ: ภารกิจที่เจอครั้งแรก = เวลา +20% · ชี้เป้า (questFocus) แน่นอน · ป้าย NEW บอกขั้นตอน */
  missionIntroExtra(o){ if(!o||!o._first||o.done)return; const def=WAVE_OBJECTIVES[o.type]||{}; this.time?.delayedCall?.(1600,()=>{ if(this.waveObjective!==o||o.done||this.state!=='play')return; this.rubyVoiceReact?.('newmission',200); this.showBanner?.('🆕 New mission: '+(def.emoji||'')+' '+(def.name||''),(o.desc||def.desc||'')+(this._waveTimed?' · +20% time':''),3200); this.questFocus?.(o.type,true); }); }
  /* v8.2.28 เจ้าของ: บอส Chapter 2–3 เรียกใช้ระบบภารกิจ · เลือดเหลือ 60% → ภารกิจเสริมที่เข้ากับบอส (BOSS_MISSION) 45 วิ · สำเร็จ = รางวัลภารกิจเสริม */
  /* v8.2.83 เจ้าของ: ภารกิจตอนสู้บอสไม่ควรเป็นภารกิจทั้งอัน → "ลูกเล่นบอส" ชิ้นส่วนจากภารกิจ ทำให้สู้ยากขึ้น · ไม่มีแถบ/เป้า · บอสเลือด 60% และ 30% = ลูกเล่นละ 15 วิ · รอดครบ = 🍬 · กล่อง Gear ย้ายไปเป็นรางวัลชนะบอส (Ch2–3) */
  bossMissionTick(dt){ if(this._stack){ this.stackTick(dt); return; } const b=this.boss; if(this._twist){ this.bossTwistRun(this._twist,dt); return; }
    if(!BOSS_TWIST_ON||!b||!b.active||(this.recipeMode&&(!this._amapNode||this._pinnacleRun))||this.riftMode||this.bossRush||this._replayMeter||this._inTutorial||this.state!=='play')return;
    const list=BOSS_TWIST[this.stageIndex||0]||(this.recipeMode?BOSS_TWIST[5+(this.stageIndex||0)%5]:null); if(!list)return;   /* v8.3.81 Delve ชั้นตื้นยืมลูกเล่น Ch2 */ const mx=b.maxhp||b.maxHp||0,n=this._twistN||0; if(!mx||n>=BOSS_TWIST_AT.length||(b.hp||0)/mx>BOSS_TWIST_AT[n])return; this._twistN=n+1; this.bossTwistStart(list[n%list.length]); }
  bossTwistStart(kind){ const D=BOSS_TWIST_DEF[kind]; if(!D)return null; const T=this._twist={kind,t:BOSS_TWIST_DUR,acc:0,objs:[],seeds:[],buffed:[],g:this.camWorld?.(this.add.graphics().setDepth(90015))};
    if(T.g)T.objs.push(T.g); T.auras=[]; T.icon=['roots','seeds','fruit','dark','shadows'].indexOf(kind);
    if(this.realTex?.('tw95_chip')&&this.camUI&&this.add?.text){ const y=(this.waveObjTxt?.y||40)+(this.waveObjTxt?.height||18)+14,ch=this.add.image(this.W/2,y+9,'tw95_chip').setDisplaySize(230,24).setScrollFactor(1).setDepth(53),tx=this.add.text(this.W/2+10,y+9,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#ffe0e0',stroke:'#1a0f1e',strokeThickness:3}).setOrigin(.5).setScrollFactor(1).setDepth(54); this.camUI(ch); this.camUI(tx); T.objs.push(ch,tx); T.txt=tx; T.chip=ch;
      if(this.realTex?.('tw95_icons')){ const ic=this.add.image(this.W/2-100,y+9,'tw95_icons',Math.max(0,T.icon)).setDisplaySize(22,22).setScrollFactor(1).setDepth(54); this.camUI(ic); T.objs.push(ic); T.ic=ic; } }   /* v8.2.86 ใบ 95 แถบลูกเล่นบอส */
    this.showBanner?.('⚠️ '+D.emoji+' '+D.name,D.desc,1800); this.screenShake?.(200,.008); (this.a12?.('a22_twist_'+kind,.5,.5))||(this.a12?.('a18_boss_mission',.5,.5))||Sfx.card?.(); this.a22Voice?.('vo_ruby_twist_'+kind,()=>this._twist===T,T,'twist_'+kind);
    if(kind==='dark'&&this.realTex?.('tw95_dark_vignette')&&this.camUI){ const v=this.add.image(this.W/2,this.H/2,'tw95_dark_vignette').setDisplaySize(this.W,this.H).setScrollFactor(1).setDepth(52).setAlpha(0); this.camUI(v); this.tweens?.add?.({targets:v,alpha:1,duration:600}); T.objs.push(v); }   /* v8.2.86 ใบ 95 */
    else if(kind==='dark'&&this.add?.rectangle&&this.camUI){ const r=this.add.rectangle(0,0,(this.W||390)*2,(this.H||844)*2,0x0a0610,0).setOrigin(0).setScrollFactor(1).setDepth(52); this.camUI(r); this.tweens?.add?.({targets:r,fillAlpha:.42,duration:600}); T.objs.push(r); }
    if(kind==='shadows')this.bossTwistShadows(T); return T; }
  bossTwistRun(T,dt){ const b=this.boss; if(this.mode!=='boss'||!b||!b.active){ this.bossTwistEnd(false); return; } if(this.state!=='play')return; T.t-=dt; T.acc+=dt; const P=this.player,si=this.stageIndex||0; T.g?.clear?.();
    if(T.txt){ const D=BOSS_TWIST_DEF[T.kind]||{}; T.txt.setText((D.name||'')+' · '+Math.ceil(Math.max(0,T.t))+'s'); }
    for(const A of T.auras){ if(A.s?.active&&A.e?.active)A.s.setPosition(A.e.x,A.e.y+(A.dy||0)).setDepth(A.e.y-1); else if(A.s?.active)A.s.setVisible(false); }
    if(T.kind==='roots'){ if(!T.tips){ T.tips=[0,1,2].map(i=>({a:Math.atan2(P.y-b.y,P.x-b.x)+(i-1)*.7,d:40})); if(this.realTex?.('tw95_root_tile')&&this.add?.tileSprite)for(const q of T.tips){ q.tile=this.camWorld(this.add.tileSprite(b.x,b.y,64,64,'tw95_root_tile',0).setOrigin(0,.5).setScale(.36)); q.tip=this.a94Loop?.('tw95_root_tip',b.x,b.y,56); T.objs.push(q.tile); if(q.tip)T.objs.push(q.tip); } }   /* v8.2.86 ใบ 95 รากจริง */
      const tf=Math.floor((this.time?.now||0)/100)%8; for(const q of T.tips){ q.d=Math.min(520,q.d+dt*120); const x=b.x+Math.cos(q.a)*q.d,y=b.y+Math.sin(q.a)*q.d; q.x=x; q.y=y;
        if(q.tile?.active){ q.tile.setPosition(b.x,b.y).setRotation(q.a).setDepth(Math.min(b.y,y)-1); q.tile.width=q.d/.36; q.tile.setFrame?.(tf); q.tip?.setPosition?.(x,y)?.setDepth?.(y+2); }
        else { T.g?.lineStyle?.(10,0x5a3a22,.9); T.g?.lineBetween?.(b.x,b.y,x,y); T.g?.fillStyle?.(0xd56bff,.7); T.g?.fillCircle?.(x,y,9); } }
      if(T.acc>=BOSS_TWIST_RATE.roots){ T.acc=0; for(const q of T.tips){ const e=this.spawnEnemy?.(Math.random()<.5?'fast':'normal',Math.atan2(q.y-P.y,q.x-P.x),Math.max(60,this.dist(P.x,P.y,q.x,q.y))); if(e){ e.setPosition?.(q.x,q.y); e.body?.reset?.(q.x,q.y); this.emergeFoe?.(e,'ground'); } } } }
    else if(T.kind==='seeds'){ if(T.acc>=BOSS_TWIST_RATE.seeds){ T.acc=0; for(let k=0;k<2;k++){ const a=Math.random()*Math.PI*2,d=90+Math.random()*130; const sx=P.x+Math.cos(a)*d,sy=P.y+Math.sin(a)*d,q={x:sx,y:sy,t:BOSS_SEED_HATCH}; if(this.realTex?.('tw95_seed_idle')){ this.a94Once?.('tw95_seed_drop',sx,sy+6,70); q.spr=this.a94Loop?.('tw95_seed_idle',sx,sy+6,44); q.spr?.setVisible?.(false); q.show=.55; } T.seeds.push(q); } }   /* v8.2.86 ใบ 95 เมล็ดจริง */
      for(let i=T.seeds.length-1;i>=0;i--){ const q=T.seeds[i]; q.t-=dt; if(q.spr&&q.show>0){ q.show-=dt; if(q.show<=0)q.spr.setVisible?.(true); } if(this.dist(P.x,P.y,q.x,q.y)<42){ T.seeds.splice(i,1); T.popped=(T.popped||0)+1; q.spr?.destroy?.(); this.a12?.('a22_seed_pop',.24,.1); if(!this.a94Once?.('tw95_seed_pop',q.x,q.y,80))this.burst?.(q.x,q.y,0x9be86b); this.floatText?.(q.x,q.y-30,'🌱 Popped!',0x9be86b); continue; }
        if(q.t<=0){ T.seeds.splice(i,1); q.spr?.destroy?.(); this.a12?.('a22_seed_hatch',.3,.15); this.a94Once?.('tw95_seed_hatch',q.x,q.y,90); const e=this.spawnEnemy?.('fast',Math.atan2(q.y-P.y,q.x-P.x),Math.max(60,this.dist(P.x,P.y,q.x,q.y))); if(e){ e.setPosition?.(q.x,q.y); e.body?.reset?.(q.x,q.y); this.emergeFoe?.(e,'ground'); } continue; }
        if(!q.spr){ T.g?.fillStyle?.(0x4a8a2a,.9); T.g?.fillCircle?.(q.x,q.y,11); } T.g?.lineStyle?.(3,0x9be86b,.9); T.g?.beginPath?.(); T.g?.arc?.(q.x,q.y,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,q.t/BOSS_SEED_HATCH),false); T.g?.strokePath?.(); } }
    else if(T.kind==='fruit'){ if(T.acc>=BOSS_TWIST_RATE.fruit){ T.acc=0; for(let k=0;k<3;k++){ const a=Math.random()*Math.PI*2,d=k?60+Math.random()*160:0; const fx=P.x+Math.cos(a)*d,fy=P.y+Math.sin(a)*d; this.spawnHazard?.(fx,fy,58,Math.round(10+si*1.8),0xffa040); this.a94Once?.('tw95_fruit_fall',fx,fy,90,{depth:fy+30}); this.time?.delayedCall?.(760,()=>{ if(this.state!=='menu')this.a94Once?.('tw95_fruit_splat',fx,fy,130,{depth:fy-1}); if(this._twist===T&&(this.state==='play'||this.state==='levelup'))this.a12?.('a22_fruit_splat',.26,.1); }); } } }   /* v8.2.86 ใบ 95 ผลไม้จริง */
    else if(T.kind==='dark'){ (this.enemies?.getChildren?.()||[]).forEach(e=>{ if(!e||!e.active||e.isBoss||e._twistBuff||!e.spd)return; e._twistBuff=e.spd; e.spd*=BOSS_DARK_SPD; e.setTint?.(0xff6a8a); T.buffed.push(e); if(T.auras.length<20){ const s=this.a94Loop?.('tw95_frenzy_aura',e.x,e.y,60); if(s){ s.setAlpha?.(.85); T.auras.push({e,s,dy:10}); T.objs.push(s); } } }); }   /* v8.2.86 ใบ 95 ออร่า frenzy (สูงสุด 20) */
    else if(T.kind==='shadows'){ if(T.foes&&T.foes.every(e=>!e||!e.active))T.t=Math.min(T.t,0); }
    if(T.t<=0)this.bossTwistEnd(true); }
  bossTwistShadows(T){ const b=this.boss; T.foes=[]; T.auras=T.auras||[]; if(b)this.a94Once?.('tw95_shadow_summon',b.x,b.y,200); if(typeof Sfx!=='undefined')Sfx.a40?.('twin_rise',.5,1);   /* v8.3.170 A40 ครั้งเดียวต่อกลุ่ม */ for(let k=0;k<BOSS_SHADOWS;k++){ let e=null; try{ e=this.spawnElite?.(true,true); }catch(err){} if(!e)continue; const a=k/BOSS_SHADOWS*Math.PI*2; e.setPosition?.(b.x+Math.cos(a)*120,b.y+Math.sin(a)*120); e.body?.reset?.(e.x,e.y); e.tintColor=0x6a4a9a; e.setTint?.(0x6a4a9a); e.setAlpha?.(.85); this.emergeFoe?.(e,'ground'); T.foes.push(e); this.specialFoeArt?.(e,'sp114_shadow_twin',100,()=>this._twist===T);   /* v8.3.168 ใบ 114 */ const au=this.a94Loop?.('tw95_shadow_aura',e.x,e.y,120); if(au){ T.auras.push({e,s:au}); T.objs.push(au); } } }   /* v8.2.86 ใบ 95 ออร่าเงา */
  bossTwistEnd(ok){ const T=this._twist; if(!T)return; if(typeof VoiceActing!=='undefined')VoiceActing.stop(T); this._twist=null; for(const o of T.objs){ try{ this.tweens?.killTweensOf?.(o); if(o?.active)o.destroy(); }catch(e){} }
    for(const e of T.buffed)if(e&&e._twistBuff){ e.spd=e._twistBuff; e._twistBuff=0; if(e.active){ if(e.tintColor)e.setTint?.(e.tintColor); else e.clearTint?.(); } }
    if(!ok)return; this.a12?.('a22_twist_survive',.4,.5); const si=this.stageIndex||0,b=Math.round(BOSS_TWIST_SUGAR[0]+si*BOSS_TWIST_SUGAR[1]+(T.popped||0)); this.sugarStage=(this.sugarStage||0)+b; this.sugarRun=(this.sugarRun||0)+b; if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); this.showBanner?.('✅ Survived!','Sugar +'+b,1200); }
  stackPick(primary){ const pc=STACK_CAT[primary?.type]; if(pc==='global')return null; const ok=STACK_POOL.filter(t=>t!==primary?.type&&STACK_CAT[t]!==pc&&WAVE_OBJECTIVES[t]&&!(typeof MISSION_CUT!=='undefined'&&MISSION_CUT.includes(t)));   /* v8.3.167 บั๊ก: ภารกิจที่ตัดแล้ว (Last Light · Creeping Roots) ยังสุ่มเป็นภารกิจซ้อนได้ */ return ok.length?ok[Math.floor(Math.random()*ok.length)]:null; }
  stackStart(type,opt){ if(this._stack||!type)return null; this.missionTexNeed?.([type]); const boss=!!(opt&&opt.boss); const def=WAVE_OBJECTIVES[type],color=0xb8f0ff,o={type,emoji:def.emoji,name:def.name,desc:def.desc,color,progress:0,target:0,done:false,_stack:true,_teleT:this.elapsed||0,_teleW:this.waveIndex||0,_teleStage:this.stageIndex,_teleSrc:'side',_telePath:boss?'boss':'stack'},g=this.add.graphics().setScrollFactor(1).setDepth(90041); this.camWorld?.(g);
    const half=!!(opt&&opt.half)&&typeof C1_SIDE_HALF!=='undefined',T0=boss?(typeof BOSS_MISSION_DUR!=='undefined'?BOSS_MISSION_DUR:45):this._v83Run?(MISSION_WAVE_DUR[type]||MISSION_WAVE_DUR._):Math.max(30,Math.min(MISSION_WAVE_DUR[type]||MISSION_WAVE_DUR._,(this.waveTimer||60)-4)),T=type==='grandmasPot'&&!boss?T0:half?Math.round(T0*C1_SIDE_HALF):T0;   /* v8.3.200 หม้อคุมเวลารอบเอง (30+20 วิ) */   /* v8.3.24 C2–C3 ภารกิจรองข้ามเวฟ = เวลาเต็มของภารกิจ · v8.3.30 C1 = หาร 2 */ this._stack={o,S:null,g,T,T0:T,type,txt:null,boss}; this.logMission?.(type);
    this.stackRun(()=>{ this._sig=null; this._sigForceFull=half; try{ this.sigSetup(o,type,{dur:T}); } finally{ this._sigForceFull=false; } const S=this._sig; if(half&&!o._timedGoal){ o.target=Math.max(1,Math.ceil((o.target||1)*C1_SIDE_HALF)); if(S&&S.rounds)S.rounds=o.target; } if(half&&o.desc)o.desc=o.desc.replace(/last \d+s/,'last '+Math.floor(T)+'s').replace(/for \d+ courses/,'for '+o.target+' courses'); this.rpMissionSetup?.(o); this.maSetup?.(o); }); if(o._timedGoal)o.target=Math.max(1,Math.floor(T)-1);
    if(this.add?.text&&this.camUI){ const y=(this.waveObjTxt?.y||40)+(this.waveObjTxt?.height||18)+14,t=this.add.text(this.W/2,y,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'12px',color:'#b8f0ff',stroke:'#1a0f1e',strokeThickness:3}).setOrigin(.5,0).setScrollFactor(1).setDepth(54); this.camUI(t); this._stack.txt=t; const ck=boss&&this.realTex?.('ev90_boss_chip')?'ev90_boss_chip':'ui87_side_chip'; if(this.realTex?.(ck)){ const ch=this.add.image(this.W/2,y+9,ck).setScrollFactor(1).setDepth(53).setDisplaySize(230,24); this.camUI(ch); this._stack.chip=ch; } }   /* v8.2.24 ใบ 87 แถบภารกิจเสริม */
    const K0=this._stack,_bn=()=>this.showBanner?.((boss?'👑 Boss mission: ':'➕ Side mission: ')+def.emoji+' '+def.name,boss?'The boss calls on the stage — finish it for a Gear box':def.desc+(this.missionRewardLine?.(o)?'\n'+this.missionRewardLine(o):''),2600); if(boss){ (this.a12?.('a18_boss_mission',.5,.5))||Sfx.card?.(); this.rubyVoiceReact?.('bossmission',600); } else { this.a12?.('a16_side_mission',.45,.5)||Sfx.card?.(); this.rubyVoiceReact?.('side',600); } if(!boss&&this.finOpen?.(type))this.finStep(850,()=>{ if(this._stack===K0&&!o.done)_bn(); }); else _bn(); return this._stack; }
  stackTick(dt){ const K=this._stack;
    if(!K){ if(!STACK_ON||this._stackTried||this.mode!=='wave'||!this._waveTimed||this.state!=='play'||(this.stageIndex||0)<STACK_FROM||this._replayMeter||!this.usesStoryBudget?.())return; const o=this.waveObjective; if(!o||o.done||(this.waveDur||0)-(this.waveTimer||0)<STACK_AT)return; this._stackTried=true; if((this.waveTimer||0)<STACK_MIN_LEFT||Math.random()>=STACK_CHANCE)return; { const ty=this.stackPick(o); if(ty&&!this.missionAsk?.(ty,{kind:'Side mission',sec:Math.round(Math.max(30,Math.min(MISSION_WAVE_DUR[ty]||MISSION_WAVE_DUR._,(this.waveTimer||60)-4))),src:'side',stack:true},()=>{ if(!this._stack&&this.mode==='wave')this.stackStart(ty); }))this.stackStart(ty); } return; }   /* v8.3.187 ถามก่อนเริ่ม */
    if(K.o.done){ this.stackEnd(false); return; }
    if(!K.boss&&K.o.type==='grandmasPot'&&K.S?.max&&['bossWarning','boss'].includes(this.mode)){ if(this.state==='play')this.stackRun(()=>{ if(K.S.phase==='cook')this.gpRoundEnd(K.o,K.S,true); else this.sigTick(dt,K.o); }); return; }   /* v8.3.288 บั๊กเจ้าของ: บอสใหญ่มา = ปิดหม้อแล้วไปโต๊ะเลย (เดิมหม้อค้างแล้วหาย) */
    if(K.boss?(this.mode!=='boss'||!this.boss?.active):(this._v83Run?['boss','bossWarning','reward'].includes(this.mode):this.mode!=='wave')){ this.stackEnd(true,'end'); return; }   /* v8.3.24 C2–C3 ภารกิจรองทำต่อข้ามเวฟ (หยุดเวลาช่วงมินิบอส) */
    K.T-=dt; this.stackRun(()=>{ this.sigTick(dt,K.o); if(K.o._timedGoal&&K.S&&(K.S.t||0)>=K.o.target&&!K.o.done)this.hhFinish?.(K.o,K.S); if(!K.o.done&&K.o.target>0&&K.o.progress>=K.o.target&&(!['vaultAltar','ultimatum'].includes(K.o.type)||K.o._ultResult))this.stackComplete(); });   /* Vault Altar/Dare: ชนะ 1 รอบยังไม่จบ ต้องเลือก Take/Risk ก่อน */
    if(!K.o.done&&K.T<=0){ if(K.o.type==='grandmasPot'&&K.S?.max){ if(K.S.phase==='cook')this.stackRun(()=>this.gpRoundEnd(K.o,K.S,true)); return; }   /* v8.3.187 หม้อได้ไปโต๊ะเสมอ */ if(K.o._timedGoal)this.stackRun(()=>this.hhFinish?.(K.o,K.S)); else this.stackEnd(true,'timeout'); return; }
    const o=K.o,pot=o.type==='grandmasPot',v=pot?(K.S?.phase==='cook'?this.gpHud(K.S).slice(3):(K.S?.flavor|0)+' Flavor'):o.type==='hungerHerald'?'Defeat the marked foes':o.type==='hungersMouth'?(K.S?.phase==='open'?(K.S.kills|0)+' defeated · closes in '+Math.ceil(Math.max(0,Math.min(K.T,K.S.life)))+'s':K.S?.phase==='seek'?'Touch the hand':'Closing'):o.type==='mirrorPath'?(K.S?.phase==='on'?Math.max(0,Math.ceil(o.target-(K.S.on||0)))+'s':'Step into the mirror'):o._timedGoal?Math.ceil(Math.max(0,K.T))+'s':Math.floor(o.progress)+'/'+(o.target||1); K.txt?.setText('➕ '+o.emoji+' '+o.name+' · '+v+(o._timedGoal||pot||['mirrorPath','hungersMouth'].includes(o.type)?'':' · '+Math.ceil(Math.max(0,K.T))+'s')).setVisible(true); if(K.chip&&K.txt)K.chip.setDisplaySize(Math.max(160,K.txt.width+40),24); }
  stackComplete(){ const K=this._stack; if(!K||K.o.done)return; const o=K.o; o.done=true; o._won=true; this.charmGain?.(o.type); const bonus=Math.round((6+(this.stageIndex+1)*2+this.waveIndex*2)*(this.maPay?.(o)||1)*(o._killMul||1)); o._teleSugar=(o._teleSugar||0)+bonus; this.missionTele?.(o,o._ultResult==='take'?'cash_out':'done'); this.maEarn?.(1); this.sugarStage+=bonus; this.sugarRun+=bonus;   // ภารกิจเสริมจบ: รางวัลเต็มเหมือนภารกิจหลัก แต่ไม่ปิดเวฟ
    const sw=this._stackSwap; const give=()=>((f)=>this.msnGive?.(o,(false),f)??f())(()=>{ this.missionLootBurst?.(o,bonus); this.missionRewardGive?.(o); if(typeof LEAGUE_MISSIONS!=='undefined'&&LEAGUE_MISSIONS.includes(o.type))this.leagueCurrencyDrop?.(o); }); if(sw)give(); else this.stackRun(give);
    this.missionJuice?.(o); this.doubleClearMark?.('side');
    if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); this.showBanner?.(o._ultResult==='take'?'🎁 Dare cashed out':'✅ Side mission complete','Sugar +'+bonus,1400); Sfx.orderCue?.('mission_tube_pop',.4,.5); this.time?.delayedCall?.(0,()=>{ if(this._stack===K)this.stackEnd(false); }); }
  stackEnd(expired,outcome='end'){ const K=this._stack; if(!K)return; if(expired&&!K.o.done){ const f=Math.max(0,Math.min(1,(K.o.progress||0)/Math.max(1,K.o.target||1))); K.o.done=true; if(f>=MISSION_HALF_AT){ const su=Math.round((6+(this.stageIndex+1)*2+this.waveIndex*2)*.5); this.sugarStage+=su; this.sugarRun+=su; K.o._teleSugar=su; K.o._teleReason=outcome; outcome='partial'; this.stackRun(()=>this.missionLootBurst?.({...K.o,noCur:true},su)); this.floatText?.(this.player?.x||0,(this.player?.y||0)-90,'⌛ Side mission · half reward +'+su,0xb8f0ff); } else this.floatText?.(this.player?.x||0,(this.player?.y||0)-90,'⌛ Side mission missed',0xb8f0ff); }
    this.missionTele?.(K.o,outcome); this.stackRun(()=>this.sigClear?.()); K.g?.destroy?.(); K.txt?.destroy?.(); K.chip?.destroy?.(); this._stack=null; }
  /* v8.2.25 A17 เพลงภารกิจใหญ่: เปลี่ยนเพลงตอนภารกิจหลักเริ่มช่วงสำคัญ · ภารกิจเสริม (ซ้อน) ไม่เปลี่ยน · มินิบอส/บอสชนะเสมอ · จบภารกิจ = กลับเพลงด่าน */
  missionMusic(key,sting){ if(this._stackSwap||this.boss?.active||this.mini?.active||this.mode==='boss'||this.mode==='mini'||typeof Sfx==='undefined')return false; if(!this._missionBgm&&sting!==false)Sfx.orderCue?.('m_mission_start',.45,1); if(sting==='thaw')Sfx.orderCue?.('m_thaw_hit',.5,1); this._missionBgm=key; return Sfx.playMissionBgm?.(key); }
  missionMusicEnd(ok){ if(!this._missionBgm)return; this._missionBgm=null; if(typeof Sfx==='undefined')return; if(ok)Sfx.orderCue?.('m_mission_clear',.45,1); if(this.state!=='menu'&&!this.boss?.active&&!this.mini?.active&&this.mode!=='boss'&&this.mode!=='mini'){ if(this._gateRun&&Sfx.playMissionBgm?.('bgm_hr_rift'))return; Sfx.playStageBgm?.((this.stageIndex||0)+1); } }
  waveTimedSetup(o){ this._waveTimed=false; this._hurrySaid=false; if(!WAVE_TIMED||!o||o.done||o.type==='survive'||this._replayMeter||!this.usesStoryBudget?.())return false;
    const d=Math.round(Math.max(MISSION_WAVE_DUR[o.type]||MISSION_WAVE_DUR._,MISSION_TIMED_GOAL.includes(o.type)?(o.target||0)+25:0)*(o._first?(typeof FIRST_TIME_MUL!=='undefined'?FIRST_TIME_MUL:1.2):1)*(this.rpMul?.('msnTime')||1)*(o._maTime||1));   /* v8.2.28 เจอครั้งแรก +20% */ this.waveDur=this.waveTimer=Math.max(this.waveDur||0,d); this._waveTimed=true;
    if(o._timedGoal){ o.target=Math.max(1,Math.floor(this.waveDur)-1); o.desc=o.desc.replace(/last \d+s/,'last '+o.target+'s'); } return true; }
  expireWaveObjective(){ const o=this.waveObjective; if(!o||o.done)return; this.missionMusicEnd?.(false); const f=Math.max(0,Math.min(1,(o.progress||0)/Math.max(1,o.target||1))),half=f>=MISSION_HALF_AT; o.done=true; let su=0;
    if(half){ su=Math.round((6+(this.stageIndex+1)*2+this.waveIndex*2)*.5*(o._gold?GOLD_WAVE_MUL:1)); this.sugarStage+=su; this.sugarRun+=su; if(!this._inTutorial)this.missionLootBurst?.({...o,noCur:true},su); if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); }
    o._teleSugar=su; o._teleReason='timeout'; this.clearWaveObjective(false,half?'partial':'timeout'); this._waveTimed=false; if(this.usesStoryBudget?.()){ this.clearFoes?.(); this.clearEnemies?.(); this.settleStoryBudget?.(true,!half); } this.mode='waveclear'; this.waveTimer=0;
    this.a12?.('a16_time_up',.45,.5); if(half)this.rubyVoiceReact?.('half',400);
    this.showBanner?.(half?'⌛ Time’s up · half reward':'⌛ Time’s up · mission missed',half?'Sugar +'+su+' for getting '+Math.round(f*100)+'% done':'Only '+Math.round(f*100)+'% done — no mission reward this wave',1800); return su; }
  usesStoryBudget(){return !this._inTutorial&&!this.recipeMode&&!this.riftMode&&!this.bossRush;}
  beginStoryBudget(w){
    if(!this.usesStoryBudget?.()){this._storyBudget=null;return;}
    const key=this._replayMeter?'replay':w;if(this._storyBudget?.key===key)return;
    const p=STORY_WAVE_PLAN[Math.min(4,Math.max(0,w))];
    this._storyBudget={key,reward:this._replayMeter?200:p.reward,questPaid:0,quota:this._replayMeter?REPLAY_QUOTA:p.quota,spawned:0,issued:0,paid:0,done:false};
  }
  storyTimedSwarm(){return !!(this.usesStoryBudget?.()&&!this._replayMeter&&this.mode==='wave'&&this.waveObjective?.type==='survive'&&!this.waveObjective.done&&this.waveTimer>0);}
  storySpawnPace(){
    if(this.storyTimedSwarm())return {batch:6+Math.min(2,this.waveIndex||0),interval:1.2,refill:.85};
    const late=this.usesStoryBudget?.()&&!this._replayMeter&&this.stageIndex>=2&&this.mode==='wave'&&!this.waveObjective?.done?Math.min(2,Math.max(0,(this.waveIndex||0)-2)):0;
    return {batch:late?4+late:4+(this.waveIndex>=3?1:0),interval:late?1.6-.2*late:1.6,refill:.8};
  }
  storyLiveCap(){
    if((typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))return this.maxLive||100;   /* v8.3.151 เจ้าของ: เพดานเดียว = maxLive กันกระตุก (88–115 × PERF) */
    const chapter=Math.min(2,Math.floor(this.stageIndex/5));
    if(this.mode==='boss'||this.mode==='bossWarning')return [4,6,8][chapter];
    if(this.mode==='mini'||this.mode==='miniWarning')return [8,10,12][chapter];
    const base=STORY_WAVE_PLAN[Math.min(4,Math.max(0,this.waveIndex||0))].live+chapter*4;
    return this.storyTimedSwarm()?base+6:Math.max(8,Math.floor(base*(this.waveObjective&&this.waveObjective.type!=='survive'?.8:1)));
  }
  storyCanSpawn(objective=false,type=null){
    if(this._hordeSpawn)return this.enemies.countActive(true)<(this.maxLive||100)+HORDE_N;   /* v8.3.153 ฝูงกรูยกเพดานชั่วคราว */
    if(!this.usesStoryBudget?.()||!this._storyBudget)return true;
    if(this._sigForce&&this.enemies.countActive(true)<(this.maxLive||100))return true;   /* v8.1.82 ภารกิจ League ต้องเกิดมอนได้ (ปาก/เส้นราก/รูปปั้น) */
    if((typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF)){ if(this.enemies.countActive(true)>=(this.maxLive||100))return false; return objective||['mini','miniWarning','boss','bossWarning'].includes(this.mode)||!this._storyBudget.done; }   /* v8.3.151 เจ้าของ: ไม่จำกัดมอนยิง · ไม่ลดเพดานช่วงล่า · ช่วงมินิ/บอสเติมได้ไม่จำกัดโควตา */
    let cap=Math.min(this.maxLive||100,this.storyLiveCap());
    if(!objective&&this.waveObjective?.type==='hunt'&&!this.waveObjective.done&&this.waveObjective._huntPhase!=='clear'&&!this.huntTargetActive?.())cap=Math.max(0,cap-1);
    if(this.enemies.countActive(true)>=cap)return false;
    if(type==='shooter'){let n=0;this.enemies.children.iterate(e=>{if(e?.active&&e.shooter)n++;});if(n>=2+Math.min(2,Math.floor(this.stageIndex/5)))return false;}
    const o=this.waveObjective,gateNeedsFoes=o?.type==='hunt'&&o._huntPhase==='clear'&&this.enemies.countActive(true)<Math.max(0,o._huntKillGoal-o._huntKills);
    /* v7.8.37 บั๊กค้าง C2-4: บททดสอบใบไม้ผลิต้องฆ่า 10 ตัว แต่ Reserves หมด → spawnEnemy ถูกบล็อกตรงนี้ (ฟิกซ์ v7.8.29 ไม่มีผล) · ยอมให้เติมเท่าที่ยังขาด */
    const sc=o?.type==='seasonCycle'&&!o.done?o.storm?.cur:null,seasonNeedsFoes=!!(sc&&((sc.idx===0&&!sc.partial&&!o.storm.passed[0]&&this.enemies.countActive(true)<Math.max(0,(this.stormRule?.(0,o)?.need??10)-sc.kills))||this.enemies.countActive(true)<(o.storm?.harvest?10:6)));   /* v7.8.53 พายุฤดู: Reserves หมดแล้วสนามว่างทั้งเวฟ → เติมเบา ๆ ให้มีมอนอย่างน้อย 6 ตัว */
    const rm=this._replayMeter,replayNeedsFoes=!!(rm&&!rm.done&&this.mode==='wave');   /* v7.8.48 replay ไม่มีตัดเวลา → เติมมอนจนหลอดเต็ม ไม่ให้ Reserves หมดแล้วค้าง */
    const timedNeedsFoes=!!(this.mode==='wave'&&this.waveTimer>0&&(this._waveTimed||!this.waveObjective)&&this.enemies.countActive(true)<8);   /* v8.2.20 เวฟจับเวลา: Reserves หมดแล้วยังเหลือเวลา → เติมเบา ๆ ไม่ให้สนามว่าง */
    const escortNeedsFoes=!!(this.mode==='wave'&&o?.type==='purge'&&!o.done&&this.enemies.countActive(true)<8);   /* v8.3.149 บั๊ก (เจ้าของ C2-1): Escort the Wisp · Reserves หมดแล้วสนามว่างทั้งภารกิจ และ Raider ก็เกิดไม่ได้ → เติมเบา ๆ ให้มีมอนอย่างน้อย 8 ตัว */
    if(typeof STORY_WAVE_QUOTA_OFF!=='undefined'&&STORY_WAVE_QUOTA_OFF&&!this._storyBudget.bossAdds)return objective||!this._storyBudget.done;   /* v8.3.150 เจ้าของ: เอาโควตามอนต่อเวฟออก (50/56/64/72/80) → มอนเติมจนเต็มเพดานบนจอตลอดเวฟ · ยังคุมด้วยเพดานบนจอ + Overtime · ลูกน้องบอสยังใช้โควตาเดิม */
    return objective||(!this._storyBudget.done&&(this.storyTimedSwarm()||timedNeedsFoes||escortNeedsFoes||this._storyBudget.spawned<this._storyBudget.quota||gateNeedsFoes||seasonNeedsFoes||replayNeedsFoes));
  }
  storySpawned(objective=false){if(this.usesStoryBudget?.()&&this._storyBudget&&!objective)this._storyBudget.spawned++;}
  storyEnemyXp(e){
    if(e.isMini)return 50;
    if(e._waveObjectiveTarget)return 20;
    return Math.max(1,Math.round((e.xp||1)*1.7));
  }
  settleStoryBudget(completed=false,partial=false){
    const b=this._storyBudget;if(!this.usesStoryBudget?.()||!b||b.done)return;
    const collected=0;   /* v7.9.12 เจ้าของ: จบเวฟเม็ด EXP อยู่บนพื้นต่อ ผู้เล่นต้องเดินเก็บเอง (collectOrb นับ paid) · จบด่าน onBossDown เก็บที่เหลือให้ */
    const target=completed?(partial?40:b.reward):b.questPaid,grant=Math.max(0,target-b.questPaid);b.questPaid+=grant;
    if(!partial)b.done=true;b.paid+=collected+grant;
    if(collected+grant>0)this.gainXp(collected+grant);
  }
  setupSpawnRates(w){
    const p=this.waveProfile(w),si=this.stageIndex;this.waveTypes=p.types.slice();
    // Stage 3 ขึ้นไป (si>=2): เพิ่มจำนวนมอน (แน่นขึ้น) + ลดสัดส่วนตัวตีไกล (shooter) ให้เน้นประชิด
    if(si>=2){ let sh=0; this.waveTypes=this.waveTypes.map(t=>{ if(t==='shooter'){ sh++; return sh>1?'basic':t; } return t; }); }   // เหลือ shooter ได้มากสุด 1 ช่องในลิสต์ = ตัวตีไกลออกน้อยลง
    this.spawnInterval=Math.max(0.5,p.interval-si*0.03-(si>=2?0.14:0));this.spawnBatch=p.batch+Math.floor(si/2)+1+(si>=2?1:0);if(this._challengeRun.includes('crowd')){this.spawnInterval=Math.max(0.5,this.spawnInterval*0.85);this.spawnBatch+=1;}
    const liveCap=si===6?BALANCE.c2Mycelium.maxLive:si===7?BALANCE.c2Nectar.maxLive:si===8?BALANCE.c2Seasons.maxLive:si===9?BALANCE.c2Root.maxLive:115;this.maxLive=Math.round(Math.min(liveCap,p.max+si*(si>=2?7:4)+6+(si>=2?12:0))*PERF_LIVE_MUL);this._baseMaxLive=this.maxLive;this.applyPerfLive();this.eliteEvery=14+Math.max(0,3-w);this.eliteAcc=this.eliteEvery;   // เพดานฝูงบนจอมากขึ้น
    if(this.usesStoryBudget?.()){
      this.beginStoryBudget(w);if(!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF)){this.maxLive=STORY_WAVE_PLAN[Math.min(4,w)].live+6+Math.min(2,Math.floor(si/5))*4;
      this._baseMaxLive=this.maxLive;this.applyPerfLive();}   /* v8.3.151 เจ้าของ: Story ใช้เพดานบนจอเดียวกับโหมดอื่น */this.spawnBatch=4+(w>=3?1:0);this.spawnInterval=1.6;
    }
    this.waveAllowsElite=w===3||w===4;this.swarmAcc=this.usesStoryBudget?.()?10:Phaser.Math.FloatBetween(24,32);
  }
  spawnWaveEnemy(){const types=this.waveTypes&&this.waveTypes.length?this.waveTypes:['basic'];let t=Phaser.Utils.Array.GetRandom(types);if(this.stageIndex===0&&t!=='basic'&&Math.random()<0.55)t='basic';if(t==='siege'&&this.stageIndex===9&&!this.recipeMode){let n=0;this.enemies?.children?.iterate?.(e=>{if(e&&e.active&&e.rootRole==='rootChoir')n++;});if(n>=2||Math.random()<.6)t='basic';}   /* v7.8.63 เจ้าของ: Root Choir (ยิงหลายแฉก ถึก) ออกน้อยลง — 40% ของช่อง siege · บนจอพร้อมกันไม่เกิน 2 */this.spawnEnemy(t);}   // v5.71 ด่านแรกตัวพุ่ง/ยิงน้อยลง
  // Soft director: ผู้เล่นฆ่าเร็วได้เจอฝูงเพิ่มเล็กน้อย แต่มี cap รายเวฟและไม่เปลี่ยน type pool/ดาเมจ
  wavePressure(){
    const p=this.waveProfile(this.waveIndex),elapsed=Math.max(8,(this.waveDur||0)-Math.max(0,this.waveTimer||0)),kills=Math.max(0,(this.stageKills||0)-(this.waveKillStart||0));
    const target=0.48+this.waveIndex*0.10+this.stageIndex*0.05,pace=kills/elapsed,raw=Phaser.Math.Clamp((pace-target)/Math.max(0.25,target),0,1);
    return Math.min(p.pressureCap==null?0.45:p.pressureCap,raw);
  }
  // เกิดมอนเป็น "circle" Waitบผู้เล่นแล้วบีบวงเข้ามา (chase AI ทำให้ค่อย ๆ หุบวง)
  /* เลือกสาย Build เสร็จ → มอนฝูงแรกมาทันที (เดิมเดินว่าง ~5 วิ) · นับในเพดานมอนเดิม */
  buildPickRush(){ const T=this._pathRushT; if(!T||this.state!=='play')return; this._pathRushT=0; if((this.elapsed||0)>T)return; const cap=Math.min(this.maxLive||40,this.storyLiveCap?.()||40),live=this.enemies.countActive(true),n=Math.min(BUILD_RUSH_N-live,cap-live); if(n>0)this.spawnWaveRing(n); this.spawnAcc=Math.min(this.spawnAcc||0,.4); const d=this._c1Combat; if(d&&!d.event)d.delay=Math.min(d.delay||0,.5); }
  spawnWaveRing(n){
    if(n<=0)return; const types=this.waveTypes&&this.waveTypes.length?this.waveTypes:['basic'];
    if(this._v83Run&&this.mode==='wave'){
      const direction=this.smapDir?.()??Math.random()*Math.PI*2;
      for(let i=0;i<n;i++){
        // Adjacent enemies approach as a pack, leaving an escape lane on the opposite side.
        const angle=direction+(i-(n-1)/2)*Math.min(.24,1.4/n);
        const distance=250+(i%2)*32;
        let point=this.chapterVisibleSpawn(angle,distance);
        if(!point)point=this.chapterVisibleSpawn(angle+Math.PI,distance);
        if(!point)point=this.chapterVisibleSpawn(angle+Math.PI/2,distance)||this.chapterVisibleSpawn(angle-Math.PI/2,distance);
        if(!point)point=this.smapRoomPt?.(angle);   /* v8.3.265 อยู่ชิดขอบห้อง: เกิดในห้องของเวฟนี้แทน */
        if(point){const e=this.spawnEnemy(Phaser.Utils.Array.GetRandom(types),point.angle,point.distance,true);if(e)e._waveFoe=true;}
      }
      return;
    }
    const base=Math.random()*Math.PI*2, step=Math.PI*2/n, jitter=step*0.26;
    const rad=Math.max(this.W,this.H)/this.viewZoom*0.62+40;
    for(let i=0;i<n;i++){ const ang=base+i*step+Phaser.Math.FloatBetween(-jitter,jitter);
      this.spawnEnemy(Phaser.Utils.Array.GetRandom(types),ang,rad*Phaser.Math.FloatBetween(0.94,1.06)); }
  }
  /* v8.3.154 การ์ด Situation พิเศษ (Horde Rush · Frenzy · Shooter Ambush · Elite Squad) · จบเมื่อเปลี่ยนเวฟ */
  tickSitu(dt){
    const S=this._situ; if(!S)return; if(this.mode!=='wave'||this.state!=='play')return; if(S.w!==this.waveIndex){ this._situ=null; return; } S.t+=dt;
    if(S.id==='frenzy'){ S.acc-=dt; if(S.acc<=0){ S.acc=.25; this.enemies.children.iterate(e=>{ if(!e||!e.active||e.isBoss||e.isMini||e._frenzy)return; e._frenzy=true; e.spd=(e.spd||50)*FRENZY_SPD; e.hp=Math.max(1,e.hp*FRENZY_HP); e.maxhp=Math.max(1,(e.maxhp||e.hp)*FRENZY_HP); }); } return; }
    if(S.warned){ if(S.id==='horde'&&S.left>0){ S.acc-=dt; if(S.acc<=0){ S.acc=HORDE_STEP; const n=Math.min(S.left,HORDE_BATCH); S.left-=n; this.spawnHordeBatch(n); } } return; }
    if(S.t<(S.id==='horde'?HORDE_AT:SITU_AT))return; S.warned=true;
    if(S.id==='horde'){ S.left=Math.max(20,Math.round(HORDE_N*(1-.25*((typeof PERF!=='undefined'&&PERF.mob)||0)))); S.acc=HORDE_WARN; this.showBanner?.('🌊 Horde incoming!','A huge horde floods in — sweep them up!',1600); Sfx.bossWarn?.(); this.rubyVoiceReact?.('wave',400); return; }
    if(S.id==='shooterAmbush'){ this.situRing(AMBUSH_N,AMBUSH_R,()=>this.spawnEnemy('shooter')); this.showBanner?.('🎯 Ambush!','Shooters surround you — break out of the ring',1400); Sfx.bossWarn?.(); return; }
    if(S.id==='eliteSquad'){ this.situRing(SQUAD_N,SQUAD_R,()=>{ const sf=this._sigForce; this._sigForce=true; try{ return this.spawnElite(true); }finally{ this._sigForce=sf; } }); this.showBanner?.('👑 Elite Squad!','An elite squad arrives together',1400); Sfx.bossWarn?.(); }
  }
  situRing(n,r,make){ const p=this.player; if(!p)return; const base=Math.random()*Math.PI*2; this._hordeSpawn=true;
    try{ for(let i=0;i<n;i++){ const e=make(); if(!e)continue; const a=base+i*Math.PI*2/n,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r; const q=typeof inMapPt==='function'?inMapPt(x,y):[x,y]; e.setPosition?.(q[0],q[1]); if(e.body)e.body.reset?.(q[0],q[1]); } }
    finally{ this._hordeSpawn=false; } }
  spawnHordeBatch(n){
    const base=Math.random()*Math.PI*2; this._hordeSpawn=true;
    try{ for(let i=0;i<n;i++){ const e=this.spawnEnemy(Math.random()<.7?'basic':'fast',base+i*Math.PI*2/n+(Math.random()-.5)*.3); if(!e)continue;
      e._horde=true; e.hp=e.maxhp=1; e.dmg=Math.max(1,Math.round((e.dmg||5)*HORDE_DMG)); e.shooter=false; e._xpMul=HORDE_XP; e.baseScale=(e.baseScale||e.scaleX||1)*HORDE_SCALE; e.setScale?.(e.baseScale); } }
    finally{ this._hordeSpawn=false; }
  }
  spawnSwarm(){
    if(this.usesStoryBudget?.()){
      if(!this.storyTimedSwarm()&&!(typeof STORY_LIVE_CAP_OFF!=='undefined'&&STORY_LIVE_CAP_OFF))return;   /* v8.3.151 เจ้าของ: Swarm ทุกเวฟ */
      const room=Math.min(this.maxLive,this.storyLiveCap())-this.enemies.countActive(true),n=Math.min(room,10+Math.min(4,this.waveIndex||0));
      if(n<3)return;this.spawnWaveRing(n);this.rubyVoiceReact?.('wave',400);this.showBanner('Swarm surge','Keep moving — another group is closing in',900);Sfx.bossWarn();return;
    }
    const n=Math.min(this.maxLive-this.enemies.countActive(true),10+this.stageIndex*2+this.waveIndex*2);if(n<=4)return;
    const types=this.waveTypes&&this.waveTypes.length?this.waveTypes:['fast','basic'];
    for(let i=0;i<n;i++)this.spawnEnemy(Phaser.Utils.Array.GetRandom(types));
    const beat=STAGE_SWARM_BEATS[this.stageIndex]||STAGE_SWARM_BEATS[0];
    this.showBanner(beat.title,beat.sub,1800);Sfx.bossWarn();this.screenShake(180,0.005);
  }
  spawnElite(allowRecycle=true,objective=false,arrival=null){
    if(this.storyCanSpawn?.(objective)===false)return null;
    const ang=Math.random()*Math.PI*2, rad=Math.max(this.W,this.H)/this.viewZoom*0.6+40; if(this._smap&&!arrival)arrival=this.smapSpawn(ang);
    const [x,y]=arrival?[arrival.x,arrival.y]:(typeof inMapPt==='function'?inMapPt:(x,y)=>[x,y])(this.player.x+Math.cos(ang)*rad,this.player.y+Math.sin(ang)*rad);
    let e=this.enemies.getFirstDead(false); const eliteKey=this.stageIndex===0?this.antArtKey('elite'):(this.stageIndex===1?this.drainArtKey('elite'):this.stageIndex===2?this.fireArtKey('elite'):this.stageIndex===3?this.iceArtKey('elite'):this.stageIndex===4?this.stage5ArtKey('elite'):this.stageIndex===5?'ch2_enemy_atlas':this.stageIndex===8?'ch2_seasons_enemy_atlas':'e_tank'),eliteFrame=this.stageIndex===5?6:this.stageIndex===8?5:0;
    if(!e) e=this.enemies.create(x,y,eliteKey,eliteFrame); else { e.setTexture(eliteKey,eliteFrame); e.setActive(true).setVisible(true); if(e.body)e.body.enable=true; e.setPosition(x,y); }
    if(!e){ if(!allowRecycle)return null;e=this.enemies.getFirstAlive(); if(!e)return null; e.setTexture(eliteKey,eliteFrame); e.setActive(true).setVisible(true); if(e.body)e.body.enable=true; e.setPosition(x,y); }   // Other elite events retain their existing pool fallback.
    this.tagTaroEnemy?.(e);this.clearObjectiveTargetFx(e);e._waveObjectiveTarget=false;
    const pg=this._powerGuide||this.getPowerGuide(this.stageIndex),storyHp=[1,1.29,1.664,2.147,2.769,3.572,4.608,5.945,7.669,9.893,12.761,16.462,23.047,32.266,45.172],stageCurve=this.recipeMode?stageCurveValue(this.stageIndex,[1,1.32,1.72,2.18,2.72,3.35],1.17):(storyHp[this.stageIndex]??storyHp[14]*Math.pow(1.4,this.stageIndex-14)),waveCurve=this.recipeMode?([1,1.06,1.13,1.21,1.30][this.waveIndex]||1.30):([1,1.08,1.17,1.27,1.38][this.waveIndex]||1.38),s=stageCurve*waveCurve*pg.enemyHp*this.killPowerMul()*this.diffMul().hp/0.9*(this.recipeMode?1.15*70/120:1);   /* v7.8.65 เจ้าของ: Elite = 1.5× Tank (120 vs 80) ใช้สเกลเดียวกับมอน · Recipe คงเดิม */   // v6.55.26: HP ×1/0.9 ชดเชยดาเมจฐาน 100%   // elite ถึกขึ้นเล็กน้อย + สเกลตามมอนที่ตาย + ระดับความยาก
    e.hp=120*s*(this.recipeMode||typeof STORY_HP_MUL!=="number"?1:STORY_HP_MUL); { const ug=this.eliteStageMul?.()||1,tg=this.eliteTough?.()||1; e.hp*=ug*tg*(this.psEliteHp?.()||1); e._tough=tg; } e.maxhp=e.hp; e.spd=48; e.dmg=Math.round(18*1.3/*v6.55.66 mob dmg*/*(this.recipeMode?stageCurveValue(this.stageIndex,[1,1.05,1.12,1.20,1.30,1.42],1.09):([1,1.082,1.171,1.267,1.371,1.483,1.605,1.736,1.879,2.033,2.199,2.38,2.689,3.038,3.433][this.stageIndex]??3))*pg.enemyDmg*this.diffMul().dmg); e.xp=8; e._dmgUp=1; e._dvT=null; e._dvJ=null; e._bloat=false; e._ember=false; e._nest=null; e._flAt=0; e._floorAt=0; e._honeyT=0; if(!objective)this.eliteUp?.(e);
    if(this.stageIndex===0)e.setCircle(28,20,20);else if(this.stageIndex===4)e.setCircle(54,74,74);else if(this.stageIndex===5||this.stageIndex===8)e.setCircle(48,80,80);else e.setCircle(26,5,5); e._rootKnightPoseToken=(e._rootKnightPoseToken||0)+1;e._rootKnightPoseUntil=0;
      e.isBoss=false; e.isMini=false; e.isElite=true; e._afx=null; e._gpFoe=false; e._afxDr=0; e._afxShield=0; e.frozen=0; e._glacierLifeToken=(e._glacierLifeToken||0)+1;e._frostBurnStacks=0;e._trem=0;e._shock=0;e._frostBurnUntil=0;e._frostBurnPower=0;e._frostBurnTick=0; e._glacierFrost=0; e._glacierFrostAt=0; e._glacierBrittleUntil=0;e._mintImpale=0;e._mintImpaleAt=-Infinity;e._mintRuptureAt=-Infinity; e._glacierBurstAt=-Infinity; e._chill=0; e._chillAt=null; e.knock=0;   // v4.50: stage8 (C2-4) elite ใช้ atlas 256px → hitbox เหมือน stage5
    e.shooter=false; e.bomber=false; e.acid=false; e.dasher=false; e.siege=false; e.dashState=null; e.tintColor=this.stageIndex===1?0x72e5d0:null;e.frostbite=this.stageIndex===3;e.bloomStacks=0;e.bloomUntil=0;
    e.baseScale=this.stageIndex===0?0.95:(this.stageIndex===1?0.84:this.stageIndex===2?0.92:this.stageIndex===3?0.94:this.stageIndex===4?0.56:(this.stageIndex===5||this.stageIndex===8)?0.42:1.55);if(this.stageIndex===4)e.roleName='Crown Oven Guard';if(this.stageIndex===5)e.roleName='Crown Sapling';if(this.stageIndex===8)e.roleName='Equinox Colossus';   /* v4.50: stage8 (C2-4) elite ใช้ ch2_seasons atlas 256px → scale 0.42 (เดิม 1.55 = ตัวยักษ์+hitbox ผิด = ตีไม่โดน) */ e._sqX=1; e._sqY=1; e.setScale(e.baseScale).clearTint();if(e.tintColor)e.setTint(e.tintColor);e._rareElite=false;e._feast=false;e._duelElite=false;e._mimic=null;e._shadow=null;if(e._hideOk){e._hideOk=false;e.setAlpha?.(1);}this.resetEnemyPresentation(e,eliteFrame);const el=typeof ELITE154!=='undefined'&&ELITE154[this.stageIndex]&&ELITE154[this.stageIndex]+'_elite';if(el&&this.textures.exists(el)&&this.applySpecialEnemyArt?.(e,el))this.eliteArtSize?.(e,ELITE154_PX);/* v8.3.297 ใบ 154 */else if(this.stageIndex===5&&this.textures.exists('c21_crown_sapling_animated'))this.applySpecialEnemyArt(e,'c21_crown_sapling_animated');else if(this.stageIndex===8&&this.textures.exists('c24_equinox_animated'))this.applySpecialEnemyArt(e,'c24_equinox_animated');else if({6:1,7:1,9:1}[this.stageIndex]){const k={6:'c22_bulwark_animated',7:'c23_wax_guard_animated',9:'c25_bark_guard_animated'}[this.stageIndex];if(this.textures.exists(k))this.applySpecialEnemyArt?.(e,k);}   /* v7.8.63 เจ้าของ: Elite ม่วง (e_tank) ไม่เข้าธีม C2-2/C2-3/C2-5 → ใช้ตัวโล่ของด่านนั้น */else if(this.stageIndex>=10&&this.textures.exists('c3_elite_animated'))this.applySpecialEnemyArt(e,'c3_elite_animated');this.camWorld(e);if(this._dream)this.dreamFoeSetup(e,'elite');this.storySpawned?.(objective);return e;
  }
  // เวฟธรรมดา = "Survive the timer" (นับถอยหลัง + มอนเกิดต่อเนื่องเป็นฝูง)
  startSurvivalWave(w, seamless){
    const si=this.stageIndex;
    this.setupSpawnRates(w); if(!seamless)this.fireRecipes('newWave');
    this.waveDur=this.waveProfile(w).dur;               // เวฟละ 48–56s รวมบอส/พัก ≈ 5 นาทีต่อด่าน
    this.waveTimer=this.waveDur; this.spawnAcc=0;this.waveKillStart=this.stageKills||0;
    // ระลอกเปิดตัว — เวฟที่ไหลต่อ (seamless) ข้ามการถล่มเปิดตัว เพราะมอนสเตอร์เดิมยังFullจออยู่
    if(!seamless){
      const burst=Math.min(this.maxLive, 5 + w*2 + si);
      this.spawnWaveRing(burst);   // ระลอกเปิดตัวเป็นcircleล้อมWaitบแล้วบีบเข้า
      if(this.waveAllowsElite) for(let i=0;i<1+Math.floor(si/3);i++)this.eliteAffixRoll?.(this.spawnElite());
    } else {
      if(this.smapWalking?.())this._smap.fill=true;   /* v8.3.265 ชุดเปิดเวฟรอในห้องถัดไป */
      const live=this._smap?.fill?1e9:this.enemies.countActive(true);   // เติมให้ถึงราวครึ่งเพดานถ้ามอนเดิมเหลือน้อย
      const fill=Math.max(0, Math.min(this.maxLive, Math.floor(this.maxLive*0.55))-live);
      this.spawnWaveRing(fill);
    }
    // กล่อง/โหลทุบได้ (ธีมครัว) — ทุบเอาของ (ออร์บ/ฟื้นฟู)
    const nc=2+Math.floor(si*0.6); if(!this._v83Run||!seamless)for(let i=0;i<nc;i++) this.spawnCrate();
    if(!this._replayMeter&&(!this._v83Run||!seamless))this.spawnStageGimmick();
  }
  setupWaveObjective(w,p){
    this.stackEnd?.(false); this._stackTried=false;
    this.clearWaveObjective();
    const dealT=!(p&&p.forceType)&&this._missionDeal&&!this._missionDeal.preview&&!this.recipeMode&&!this.riftMode&&!this.bossRush?this._missionDeal.waves[w]:null;
    const planned=dealT?(this._missionDeal.plan?earlyWaveMission(this.stageIndex,w):null):(!this.recipeMode&&!this.riftMode&&!MISSION_DECK?earlyWaveMission(this.stageIndex,w):null);
    if(!(p&&p.forceType)&&!dealT&&!planned&&(!this._waveObjectiveBag||!this._waveObjectiveBag.length)){const st=STAGES[this.stageIndex],pool=this.c1FirstPool(Array.isArray(st&&st.objectives)&&st.objectives.length?st.objectives:['survive','hunt','purge','capture']);this._waveObjectiveBag=Phaser.Utils.Array.Shuffle(pool.slice());if(st&&st.lead&&!this._leadUsed){ const b=this._waveObjectiveBag,i=b.indexOf(st.lead); if(i>=0){ b.splice(i,1); b.push(st.lead); this._leadUsed=true; } }}   /* v8.1.82 ภารกิจ League ประจำด่านมาก่อน */
    if(!(p&&p.forceType)&&!dealT&&!planned&&this._waveObjectiveBag&&!this._waveObjectiveBag._roamed){ this._waveObjectiveBag._roamed=true; this.missionRoamBag?.(this._waveObjectiveBag); }
    let type=p&&p.forceType?p.forceType:dealT?dealT:planned?planned.type:this._waveObjectiveBag.pop();
    if(MISSION_HOME[type]!=null&&!this.recipeMode&&!this.riftMode&&!this.bossRush&&typeof Save!=='undefined'&&Save.data){ const sn=Save.data.seenMissions=Save.data.seenMissions||{}; sn[type]=1; }
    if(!(p&&p.forceType)&&!dealT&&!planned&&type==='hunt'&&this._huntUsed){ const st0=STAGES[this.stageIndex]||{},alt=(Array.isArray(st0.objectives)&&st0.objectives.length?st0.objectives:['survive','purge','capture']).filter(t=>t!=='hunt'); if(alt.length)type=alt[Math.floor(Math.random()*alt.length)]; }   /* v8.1.76 เจ้าของ: Hunt ไม่เกินด่านละครั้ง */
    if(type==='hunt'&&!(p&&p.forceType))this._huntUsed=true;
    const _first=!(p&&p.forceType)&&!planned&&!this._inTutorial&&!this.recipeMode&&!this.riftMode&&!this.bossRush&&!this._replayMeter&&type!=='survive'&&typeof Save!=='undefined'&&!!Save.data&&!(Save.data.missionLog||{})[type];   /* v8.2.28 เจอครั้งแรก */
    this.logMission?.(type);   /* v8.2.5 เจ้าของ: หน้า Missions ใน Recipe Book — จำทุกภารกิจที่เคยเจอ (ทุกโหมด) */
    const def=WAVE_OBJECTIVES[type]||WAVE_OBJECTIVES.survive,color=CH1_OBJECTIVE_COLORS[this.stageIndex]||STAGES[this.stageIndex].tint||0xffd166;
    const _pk=planned?Object.keys(CH1_EARLY_WAVE_PLAN[this.stageIndex]).map(Number):[],lesson=planned?((_pk.indexOf(w)+1)+'/'+_pk.length):null;
    Sfx.orderCue?.('wave_start',.35,.6);this.missionTexNeed?.([type]);const o=this.waveObjective={type,emoji:def.emoji,name:def.name,desc:def.desc,lesson,color,progress:0,target:0,done:false,_first,_teleT:this.elapsed||0,_teleW:w,_teleStage:this.stageIndex,_teleTutorial:!!this._inTutorial,_teleType:type,_teleSrc:this.recipeMode?(this._amapNode?'delve':'recipe'):this.riftMode?'rift':'story'};
    if(type==='survive')o.target=Math.max(1,p.dur||48);
    else if(type==='fill')o.target=Math.min(FILL_TARGET_MAX,this.usesStoryBudget?.()?this._storyBudget.quota:30+this.stageIndex*10);   /* v8.2.14 เจ้าของ: Fill ขั้นแรกไม่เกิน 35 ตัว (เดิมเท่าโควตาเวฟ 50–80) */
    else if(type==='hunt'){
      o.target=2+(w>=4&&this.stageIndex>0?1:0)+(this.stageIndex>=3?1:0);o.desc='Find and defeat '+o.target+' marked Elite targets';if(this.usesStoryBudget?.())this.startStoryHuntRound(o);else this.spawnObjectiveElite();
    }else if(type==='purge'){
      o.target=WISP_LAN.n;o.desc='Defeat '+WISP_LAN.kills+' monsters at each lantern and guard the Wisp for '+WISP_LAN.hold+'s to light it · stop red raiders';this.spawnPurifyWisp();
    }else if(type==='cleanAir'){
      o.target=Math.max(20,Math.round((p.dur||52)*0.45));if(typeof CLEANAIR_V3!=='undefined'&&CLEANAIR_V3){ o._v3=true; this.fogWxSpawn(o); } else if(typeof CLEANAIR_V2!=='undefined'&&CLEANAIR_V2){ o._v2=true; o.target=(this.stageIndex||0)>=10?5:4; o.desc='Find '+o.target+' lost Wisps in the dark'; this.cleanAirV2Spawn?.(o); } else { o.desc='Follow the Wisp '+o.target+'s · the fog lifts where it walks';this.spawnCleanAirZone(); }
    }else if(type==='defendNectar'){
      o.target=Math.max(34,Math.round((p.dur||52)*.74));o.desc='Stay close to heal the flower · if it falls, lose 20% of the goal and follow the marker';this.spawnNectarGarden();
    }else if(type==='seasonCycle'){
      o.target=4;o.desc='Pick up petals from defeated monsters · choose the next season each time one is full · fill all 4 ('+SEASON_PETALS+' each)';this.spawnSeasonSanctuaries();
    }else if((typeof SIG_MISSIONS!=='undefined'&&SIG_MISSIONS.includes(type))){
      this.sigSetup(o,type,p||{});
    }else{
      o.target=25;o.desc='Purify the ring for '+o.target+'s — it grows as you purify, enemies swarm to stop you';if(CAPTURE_CRACK){o.desc='The crack spreads on its own. Beat what crawls out of each hole, then seal the last one!';this.spawnHungerCrack();}else this.spawnCaptureZone();
    }
    if(planned)o.desc=planned.tip;
    this.rpMissionSetup?.(o);   /* v8.2.29 Pact Relics */ this.maSetup?.(o);   /* v8.2.30 Mission Atlas */
    this.objBonusInit?.(o,!!planned);
    if(o._huntPhase)o.desc='Clear foes to reveal each marked Elite, then defeat it';
    this.renderWaveObjectiveHUD();
    if(!this.recipeMode||this._recipeMission)this.rubyTip?.(o._huntPhase?'huntClear':type,this._inTutorial?650:6200);   // v7.9.60 Ruby อธิบายภารกิจ · v8.1.121 หลังการ์ดภารกิจหุบ (ไม่ซ้อนข้อความ)
    if(type!=='hunt')this.questFocusWhenReady(o,type);
    this.missionArm?.(o,planned,p);
    if(!o._armPad&&!this._inTutorial)this.time?.delayedCall?.(450,()=>{ if(this.waveObjective===o&&!o.done)this.missionGo?.(o,null,null,false); });   /* v8.1.116 คลื่นเปิดภารกิจ */
  }
  /* ===== v8.1.162 เจ้าของ: Clean Air ใหม่ "Lost Wisps" ·
     lure: Wisp ดวงเดียวลอยเรืองแสง (ยังสว่าง ไม่มีป้าย) → เดินชน ·
     close: ขอบจอมืดบีบเข้ากลาง 1 วิ + มืดสนิท 0.3 วิ → แสงวาบจากตัว · Wisp แตก 4 ดวง (C3 5) บินกระจายทั่วแมพ ·
     dark: เห็นแค่ตะเกียงรอบตัว (130→85 หรี่ช้า ๆ · ปลดได้ = เต็มใหม่) · Wisp กะพริบให้เห็นในความมืด · มอนโผล่จากความมืดข้างหน้า (ตาเรืองแสงก่อน 0.6 วิ) ·
     ยืนใกล้ 1.5 วิ (ออกแล้วหยุดไว้ ไม่รีเซ็ต) → ระเบิดแสง ผลัก/ดาเมจมอนรอบ ๆ · สว่างถาวร r260 · Sugar นิดหน่อย ·
     ครบ = Wisp บินกลับหาเรา แสงวาบ หมอกสลาย 1 วิ · จบใน 45 วิ (นับจากมืด) = โบนัส Sugar ===== */
  /* ===== v8.3.93 เจ้าของ (5 ธ.ค.): Clear the Fog แบบสภาพอากาศ (แนว Delirium ของ PoE) · หมอกบางทั้งจอ ไม่มืด · มอนแรงขึ้น · Fog Wraith (ภาพมอนเดิมย้อมสีหมอก · รอใบสั่งอาร์ต) · รอดครบ 45 วิ = ผ่าน · ฆ่า Wraith = รางวัลเพิ่ม ===== */
  fogWxSpawn(o){ const c=this._cleanAir={v3:true,phase:'in',t:0,wcd:2,kills:0,objs:[],wisps:[],eyes:[],wraiths:[],puffs:[],lit:[],shards:[],pend:[],shT:FOG_SHARD.every}; o.target=FOG_SEC; o.progress=0; o.desc='Survive '+FOG_SEC+'s · step on mirror shards — each hides a Fog Wraith (+'+Math.round(FOG_WRAITH_PCT*100)+'% reward)';
    for(let i=0;i<9;i++)c.puffs.push({x:Math.random(),y:Math.random(),s:.6+Math.random()*.9,v:.008+Math.random()*.012,ph:Math.random()*6});
    if(this.add?.graphics){ c.g=this.camWorld(this.add.graphics().setDepth(94610)); c.objs.push(c.g); } return c; }
  fogWxPct(c){ return Math.min(FOG_WRAITH_MAX,(c?.kills||0)*FOG_WRAITH_PCT); }
  /* v8.3.241 เจ้าของ: สีหายไปทั้งโลก (0–1) แทนหมอกบังจอ · เครื่องที่ไม่มี WebGL ใช้หมอกบางเดิม */
  fogGray(c,k){ if(this.game?.renderer?.pipelines){ c.gray=k; return; } this.cleanAirV2Fog(c,[],FOG_ALPHA*k); }
  /* ของที่ยังมีสีในโลกขาวดำ: ฮีโร่ + ของแต่งตัว · กระสุนศัตรู (ต้องหลบทัน) */
  fogGrayKeep(on){ if(!on&&!this._grayKept)return; this._grayKept=on; graySelf(this.player,on); for(const o of this._cosObjs||[])graySelf(o,on); for(const o of this.foeBullets?.getChildren?.()||[])if(!on||o.active)graySelf(o,on); }
  fogGrayK(){ const c=this._cleanAir; return c?.v3&&!c.done&&this.waveObjective?._v3&&this.state!=='menu'?GRAY_MAX*(c.gray||0):0; }
  fogWxTick(dt,o){ const c=this._cleanAir,P=this.player; if(!c||!o||!P)return; c.t+=dt; const g=c.g; g?.clear?.();
    if(c.phase==='in'){ this.fogGray(c,Math.min(1,c.t/1.5)); this.fogWxBuff(g); if(c.t>=1.5){ c.phase='fog'; c.t=0; for(let i=0;i<FOG_SHARD.start;i++)this.fogShard(c); this.floatText?.(P.x,P.y-80,'🌫️ The flavour fades · monsters grow stronger',0xe8eef6); } return; }
    if(c.phase==='end'){ this.fogGray(c,Math.max(0,1-c.t)); if(c.t>=1&&!c.done){ c.done=true; this.fogGray(c,0); o._fogMul=1+this.fogWxPct(c); this.completeWaveObjective(); } return; }
    this.finaleHorde?.(o,o,o.target-c.t); this.fogGray(c,1); const s=Math.min(o.target,Math.floor(c.t)); if(s!==o.progress){ o.progress=s; this.renderWaveObjectiveHUD?.(); }
    this.fogShardTick(dt,c,g); c.wcd-=dt; if(c.wcd<=0&&this.state==='play'){ c.wcd=FOG_WRAITH_CD; this.fogWraith(c); }
    this.fogWxBuff(g); for(const e of c.wraiths)if(e&&e.active&&e._fogWraith&&g){ g.lineStyle?.(3,0xe8eef6,.45+.3*Math.sin(c.t*5)); g.strokeEllipse?.(e.x,e.y+16,64,22); }
    if(c.t>=o.target){ o.progress=o.target; c.phase='end'; c.t=0; c.pend=[]; for(const q of c.shards)q.img?.destroy?.(); c.shards=[]; this.screenFlash?.(0xf2fbff,.3,260); this.floatText?.(P.x,P.y-80,'🌤️ The flavour returns!'+(c.kills?' · 👻 '+c.kills+' Wraiths · reward +'+Math.round(this.fogWxPct(c)*100)+'%':''),0xe8eef6); } }
  fogWxBuff(){ (this.enemies?.getChildren?.()||[]).forEach(e=>{ if(!e||!e.active||e.isBoss||e.isDummy||e._fogWx)return; e._fogWx=true; const m=1+FOG_HP; e.maxhp=Math.round((e.maxhp||e.hp||10)*m); e.hp=Math.round((e.hp||e.maxhp)*m); e.dmg=Math.round((Number.isFinite(e.dmg)?e.dmg:10)*(1+FOG_DMG)); }); }
  /* v8.3.242 เจ้าของ: เศษกระจกแบบ Delirium ของ PoE2 — เหยียบ = กระจกแตกกระจาย (ไม่ทำดาเมจใคร) แล้วมอน 4 + Fog Wraith 1 โผล่รอบจุดนั้น
     เริ่ม 4 จุด · +1 ทุก 6 วิ · พร้อมกันไม่เกิน 6 · ห่างเกิน 900 = ย้ายมาใกล้ · มอนธรรมดาไม่เกินเพดาน maxLive */
  fogShardSpot(c){ const P=this.player,Z=FOG_SHARD; let q=[P.x,P.y]; for(let i=0;i<12;i++){ const a=Math.random()*TAU,r=Z.near+Math.random()*(Z.far-Z.near); q=inMapPt(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r); if(Math.hypot(q[0]-P.x,q[1]-P.y)>Z.near*.7&&!c.shards.some(s=>Math.hypot(s.x-q[0],s.y-q[1])<150))break; } return q; }
  fogShard(c){ if(!this.player||c.shards.length>=FOG_SHARD.max)return null; const [x,y]=this.fogShardSpot(c),k='dec_c24_glass_shard',s={x,y,t:0,img:null}; if(this.realTex?.(k)&&this.add?.image){ s.img=this.camWorld(this.add.image(x,y,k).setDepth(-99190)); s.k=88/Math.max(1,s.img.width); s.img.setScale(s.k); graySelf(s.img,true); c.objs.push(s.img); } c.shards.push(s); return s; }
  fogShardTick(dt,c,g){ const P=this.player,Z=FOG_SHARD; c.shT-=dt; if(c.shT<=0){ c.shT=Z.every; this.fogShard(c); }
    for(let i=c.shards.length-1;i>=0;i--){ const s=c.shards[i],d=Math.hypot(P.x-s.x,P.y-s.y); s.t+=dt; if(d>Z.lost){ [s.x,s.y]=this.fogShardSpot(c); s.img?.setPosition?.(s.x,s.y); s.t=0; continue; }
      const p=.5+.5*Math.sin(s.t*4); s.img?.setScale?.(s.k*Math.min(1,s.t*4)*(1+.05*p)); if(g){ g.fillStyle?.(0x5fd8ff,.26+.16*p); g.fillEllipse?.(s.x,s.y+6,104,50); g.lineStyle?.(3,0x9beaff,.6+.4*p); g.strokeEllipse?.(s.x,s.y+6,104,50); }
      if(d<Z.r&&s.t>.4&&this.state==='play'){ c.shards.splice(i,1); this.fogShardBreak(c,s); } }
    for(let i=c.pend.length-1;i>=0;i--){ const q=c.pend[i]; q.t-=dt; if(q.t<=0&&this.state==='play'){ c.pend.splice(i,1); this.fogShardFoes(c,q); } } }
  fogShardBreak(c,s){ s.img?.destroy?.(); c.objs=c.objs.filter(o=>o!==s.img); c.pend.push({x:s.x,y:s.y,t:FOG_SHARD.delay}); this.artFx?.('msn71_crystal_blast',s.x,s.y,190); this.vfxHitRing?.(s.x,s.y,0xbdf3ff,true); this.screenShake?.(120,.005); Sfx.playFile?.('sfx_a37_ice_shard',.6,.85);
    if(this.realTex?.('fl_shard')&&this.add?.image&&this.tweens)for(let i=0;i<8;i++){ const a=i/8*TAU+Math.random()*.5,r=70+Math.random()*60,im=this.camWorld(this.add.image(s.x,s.y,'fl_shard').setDepth(90010).setAngle(Math.random()*360)); im.setScale(26/Math.max(1,im.width)); graySelf(im,true); this.tweens.add({targets:im,x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r*.7,angle:im.angle+240,alpha:0,duration:480,ease:'Cubic.out',onComplete:()=>im.destroy()}); } }
  fogShardFoes(c,q){ const types=this.waveTypes&&this.waveTypes.length?this.waveTypes:['basic'],n=FOG_SHARD.mobs+1,a0=Math.random()*TAU,put=(e,i)=>{ if(!e)return; const a=a0+i/n*TAU,p=inMapPt(q.x+Math.cos(a)*115,q.y+Math.sin(a)*95); e.setPosition?.(p[0],p[1]); this.vfxSpawnPoof?.(p[0],p[1]); };
    const sf=this._sigForce; this._sigForce=true; try{ for(let i=0;i<FOG_SHARD.mobs;i++){ if(this.enemies?.countActive&&this.enemies.countActive(true)>=this.maxLive)break; put(this.spawnEnemy?.(types[Math.floor(Math.random()*types.length)],a0,300),i); } }finally{ this._sigForce=sf; } put(this.fogWraith(c,true),FOG_SHARD.mobs); }
  fogWraith(c,force){ const P=this.player; c.wraiths=c.wraiths.filter(e=>e&&e.active&&e._fogWraith); if(!P||(!force&&c.wraiths.length>=FOG_WRAITH_LIVE))return null; const types=this.waveTypes&&this.waveTypes.length?this.waveTypes:['basic'],a=Math.random()*TAU;
    const sf=this._sigForce; this._sigForce=true; let e; try{ e=this.spawnEnemy?.(types[Math.floor(Math.random()*types.length)],a,340+Math.random()*80); }finally{ this._sigForce=sf; } if(!e)return null;
    e._fogWx=true; e._fogWraith=true; e.maxhp=e.hp=Math.round((e.maxhp||e.hp||10)*FOG_WRAITH_HP*(1+FOG_HP)); e.dmg=Math.round((Number.isFinite(e.dmg)?e.dmg:10)*(1+FOG_DMG)); e.spd=(e.spd||60)*1.1; e.setTint?.(0xdfe8ff); e.tintColor=0xdfe8ff; e.setAlpha?.(.85); e.setScale?.((e.scaleX||1)*1.2);
    this.foeTough?.(e); this.specialFoeArt?.(e,'sp114_fog_wraith',72,()=>e._fogWraith);   /* v8.3.168 ใบ 114 */ this.vfxSpawnPoof?.(e.x,e.y); Sfx.a32?.('wraith_appear',.4,1); this.floatText?.(e.x,e.y-50,'👻 Fog Wraith',0xe8eef6); c.wraiths.push(e); return e; }
  fogWraithKill(e){ e._fogWraith=false; e.setAlpha?.(1); if(typeof Sfx!=='undefined')Sfx.a40?.('wraith_die',.45,.3);   /* v8.3.170 A40 */ const c=this._cleanAir; if(!c?.v3||c.done)return false; c.kills++; const pct=this.fogWxPct(c); this.floatText?.(e.x,e.y-60,'👻 Wraith slain · reward +'+Math.round(pct*100)+'%',0xe8eef6); this.vfxHitRing?.(e.x,e.y,0xe8eef6,false); Sfx.orderCue?.('mission_bonus_get',.35,.3); this.renderWaveObjectiveHUD?.(); return true; }
  cleanAirV2Spawn(o){ const pos=this.objectivePosition(0,1,170,250); const c=this._cleanAir={v2:true,phase:'lure',x:pos.x,y:pos.y,r:70,t:0,darkT:0,lantern:130,wisps:[],lit:[],eyes:[],spawnT:1.6,dark:0,kills:0,tier:1,objs:[]}; c.lantern=CA_LANTERN[0];
    const glow=this.camWorld(this.add.circle(pos.x,pos.y-20,46,0xbff6ff,.22).setDepth(94590)); this.tweens.add({targets:glow,scale:{from:.85,to:1.25},alpha:{from:.32,to:.12},duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    const bub=this.realTex?.('msn71_bubble'),spr=this.camWorld(bub?this.add.image(pos.x,pos.y-22,'msn71_bubble',0).setDisplaySize(74,74).setDepth(94600):this.add.image(pos.x,pos.y-22,'ch2_mycelium_enemy_atlas',7).setScale(.26).setDepth(94600)); this.tweens.add({targets:spr,y:pos.y-30,duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'});   /* v8.2.8 ฟองอากาศดี */
    c.lure=[glow,spr]; c.objs.push(glow,spr); c.g=this.camWorld(this.add.graphics().setDepth(94610)); c.objs.push(c.g); return c; }
  cleanAirV2Clear(){ const c=this._cleanAir; if(!c?.v2&&!c?.v3)return; if(c.v3)this.cleanAirV2Fog?.(c,[],0); (this.enemies?.getChildren?.()||[]).forEach(e=>{ if(e&&e._fogDelirium){ e._fogDelirium=false; e.clearTint?.(); } if(e&&e._fogWx){ e._fogWx=false; if(Number.isFinite(e.dmg))e.dmg=Math.round(e.dmg/(1+FOG_DMG)); } if(e&&e._fogWraith){ e._fogWraith=false; e.clearTint?.(); e.tintColor=null; e.setAlpha?.(1); } }); if(c.charging)Sfx.eventLoopStop?.('event_wisp_purify_charge'); for(const q of [...c.objs,...c.wisps.map(w=>w.spr),...c.wisps.map(w=>w.glow),...c.eyes.map(e=>e.g)]){ if(q){ this.tweens?.killTweensOf?.(q); if(q.active)q.destroy(); } } c.objs=[]; c.eyes=[]; }
  cleanAirV2Fog(c,holes,alpha){ if(c)c._fogA=alpha; const cam=this.cameras?.main; if(!cam||!this.add?.renderTexture)return; const v=cam.worldView,PAD=60,VW=Math.ceil((v.width||this.W||390)+PAD*2),VH=Math.ceil((v.height||this.H||844)+PAD*2);
    const Q=c?.v3?FOG_RES:1;   /* v8.3.235 หมอกเบลออยู่แล้ว → วาดที่ 1/4 แล้วขยาย (เฟรมตก 20 → 4 ในเครื่องทดสอบ) */
    let rt=this._cleanAirFogRT; if(rt&&rt.scene&&((rt._q||1)!==Q||rt.width*Q<VW||rt.height*Q<VH)){ rt.destroy(); rt=null; } if(!rt||!rt.scene){ rt=this._cleanAirFogRT=this.camWorld(this.add.renderTexture(0,0,Math.ceil((VW+80)/Q),Math.ceil((VH+80)/Q)).setOrigin(0)); rt._q=Q; if(Q>1)rt.setScale?.(Q); rt.setDepth?.(94500); }
    if(!(alpha>0)){ rt.setVisible?.(false); return; } rt.setVisible?.(true);
    if(!this._fogBrush){ if(!this.textures.exists('fog_brush')&&typeof document!=='undefined'){ const cv=document.createElement('canvas'); cv.width=cv.height=128; const x=cv.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,64); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.62,'rgba(255,255,255,.92)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); this.textures.addCanvas('fog_brush',cv); } this._fogBrush=this.make?.image?.({key:'fog_brush',add:false})?.setOrigin(.5); }
    const ox=v.x-PAD,oy=v.y-PAD,B=this._fogBrush; rt.setPosition?.(ox,oy); if(c?.v3){ const nw=this.time?.now||0; if(c._fogAt&&nw>=c._fogAt&&nw-c._fogAt<FOG_REDRAW_MS)return; c._fogAt=nw; }   /* v8.3.235 หมอกลอยช้า วาดใหม่ ~15 ครั้ง/วิ พอ (เดิมทุกเฟรม 9 ก้อนเต็มจอ = เฟรมตก) */
    rt.clear(); rt.fill(c?.v3?FOG_COL:0x1b2410,Math.min(.95,alpha)); if(!B)return;   /* v8.2.80 เจ้าของ: ลบวงขาวลอย (RT วาดแปรงไม่รับสี → ขาว) */
    const t=(this.time?.now||0)/1000;
    if(c?.v3){ B.setAlpha?.(Math.min(1,alpha*1.3)); for(const q of c.puffs||[]){ const px=((q.x+t*q.v)%1)*VW,py=(q.y+.04*Math.sin(t*.4+q.ph))*VH,s=Math.max(VW,VH)*.55*q.s; B.setPosition(px/Q,py/Q).setScale(s/128/Q); rt.draw?.(B,px/Q,py/Q); } B.setAlpha?.(1); return; }   /* v8.3.93 หมอกขาวลอยช้า ๆ (แปรง RT วาดเป็นสีขาว) · v8.3.163 QA เจ้าของ: หมอกขาวทึบทั้งจอ — RT.draw ไม่ใช้ค่า alpha กับ Game Object (ใช้ alpha ของภาพเอง) → ตั้ง alpha ที่แปรงก่อนวาด แล้วคืน 1 ให้การลบรู */
    if(this.realTex?.('fg94_fog_tile')&&this.make?.tileSprite){ let T=this._fogTile; if(!T||T.width!==VW+80||T.height!==VH+80){ T?.destroy?.(); T=this._fogTile=this.make.tileSprite({x:0,y:0,width:VW+80,height:VH+80,key:'fg94_fog_tile',add:false}).setOrigin(0); } T.tilePositionX=ox+t*14; T.tilePositionY=oy+t*6; rt.draw?.(T,0,0,Math.min(.95,alpha)); }   /* v8.2.86 ใบ 94 หมอกพิษจริง (เลื่อนช้า ๆ) */
    const EDGE=this.realTex?.('fg94_lantern_edge')?(this._fogEdge||(this._fogEdge=this.make?.image?.({key:'fg94_lantern_edge',add:false})?.setOrigin(.5))):null;
    for(const h of holes){ if(!(h.r>1))continue; const sx=h.x-ox,sy=h.y-oy; if(sx<-h.r||sy<-h.r||sx>VW+h.r||sy>VH+h.r)continue;
      if(h.wob&&EDGE){ B.setPosition(sx,sy).setScale(h.r*2.1/128); rt.erase(B); EDGE.setPosition(sx,sy).setScale(h.r/.6*2/512).setRotation(t*.15); rt.draw?.(EDGE,sx,sy,Math.min(1,alpha)); continue; }   /* v8.2.86 ใบ 94 ขอบแสงหยักแบบหมอก */
      if(h.wob){ B.setPosition(sx,sy).setScale(h.r*1.7/128); rt.erase(B); for(let i=0;i<CA_LOBES;i++){ const a=i/CA_LOBES*Math.PI*2+t*.35,d=h.r*(.62+.1*Math.sin(t*1.6+i*2.1)),lr=h.r*(.42+.12*Math.sin(t*2.3+i*1.7)); B.setPosition(sx+Math.cos(a)*d,sy+Math.sin(a)*d).setScale(lr*2/128); rt.erase(B); } continue; }   /* v8.2.80 ขอบแสงหยัก ๆ ขยับเหมือนความมืดกำลังคืบ */
      B.setPosition(sx,sy).setScale(h.r*2/128); rt.erase(B); }
    const CL=this.realTex?.('fg94_dark_claw')?(this._fogClaw||(this._fogClaw=this.make?.image?.({key:'fg94_dark_claw',frame:0,add:false})?.setOrigin(.5,.5))):null;
    if(CL)for(const h of holes){ if(!h.wob||!(h.r>1))continue; const sx=h.x-ox,sy=h.y-oy; for(let i=0;i<CA_CLAWS;i++){ const ph=(t*.55+i*.37)%1,a=i/CA_CLAWS*Math.PI*2+Math.sin(t*.7+i)*.5,d=h.r*(1.12-.32*Math.sin(ph*Math.PI)),px=sx+Math.cos(a)*d,py=sy+Math.sin(a)*d; CL.setFrame(Math.floor(t*8+i)%8).setPosition(px,py).setScale(h.r*.55/128).setRotation(a-Math.PI/2); rt.draw?.(CL,px,py,Math.min(1,alpha)*Math.sin(ph*Math.PI)); } }   /* v8.2.86 ใบ 94 กรงเล็บความมืดจริง ชี้เข้าหาตัว */
    const D=CL?null:this.cleanAirDarkBrush?.(); if(D)for(const h of holes){ if(!h.wob||!(h.r>1))continue; const sx=h.x-ox,sy=h.y-oy; for(let i=0;i<CA_CLAWS;i++){ const ph=(t*.55+i*.37)%1,a=i/CA_CLAWS*Math.PI*2+Math.sin(t*.7+i)*.5,d=h.r*(1.05-.38*Math.sin(ph*Math.PI)),cr=h.r*(.22+.06*Math.sin(t*3+i)); const px=sx+Math.cos(a)*d,py=sy+Math.sin(a)*d; D.setPosition(px,py).setScale(cr*2/128); rt.draw?.(D,px,py,.55*Math.min(1,alpha)*Math.sin(ph*Math.PI)); } } }   /* v8.2.80 กรงเล็บความมืดยื่นเข้าหาตัวแล้วถอยออก */
  cleanAirDarkBrush(){ if(this._fogDark)return this._fogDark; if(!this.textures?.exists?.('fog_brush_dark')){ if(typeof document==='undefined')return null; const cv=document.createElement('canvas'); cv.width=cv.height=128; const x=cv.getContext('2d'),g=x.createRadialGradient(64,64,6,64,64,64); g.addColorStop(0,'rgba(10,14,6,1)'); g.addColorStop(.55,'rgba(14,18,8,.85)'); g.addColorStop(1,'rgba(20,26,12,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); this.textures.addCanvas('fog_brush_dark',cv); } this._fogDark=this.make?.image?.({key:'fog_brush_dark',add:false})?.setOrigin(.5)||null; return this._fogDark; }
  cleanAirV2Tick(dt,o){ const c=this._cleanAir,P=this.player; if(!c||!o||!P)return; c.t+=dt; const g=c.g; g?.clear?.(); const ease=k=>1-Math.pow(1-Math.max(0,Math.min(1,k)),3);
    if(c.phase==='lure'){ this.cleanAirV2Fog(c,[],0); if(this.dist(P.x,P.y,c.x,c.y)<c.r){ c.phase='close'; c.t=0; for(const q of c.lure)this.tweens.add({targets:q,x:P.x,y:P.y-20,alpha:0,duration:300,onComplete:()=>q.setVisible(false)}); Sfx.orderCue?.('wave_start',.4,.3); } return; }
    const W=this.W||390,H=this.H||844,big=Math.hypot(W,H)/(this.cameras?.main?.zoom||1)*.6;
    if(c.phase==='close'){ const k=c.t/1.0,hr=c.t<1?big*(1-ease(k)):0; this.cleanAirV2Fog(c,[{x:P.x,y:P.y,r:hr}],1);
      if(c.t>=1.3){ c.phase='dark'; c.t=0; c.darkT=0; this.screenFlash?.(0xf2fbff,.7,320); this.screenShake?.(160,.006); this.cleanAirV2Burst(c,P.x,P.y,160,false); c.lgrow=0;
        for(let i=0;i<o.target;i++){ const q=this.objectivePosition(i,o.target,420,820),glow=this.camWorld(this.add.circle(P.x,P.y-20,30,0xbff6ff,.25).setDepth(94590)),spr=this.camWorld(this.add.image(P.x,P.y-22,'ch2_mycelium_enemy_atlas',7).setScale(.2).setDepth(94600)),w={x:q.x,y:q.y,spr,glow,charge:0,freed:false,ph:Math.random()*3};
          this.tweens.add({targets:[spr],x:q.x,y:q.y-22,duration:900+i*90,ease:'Cubic.out'}); this.tweens.add({targets:[glow],x:q.x,y:q.y-20,duration:900+i*90,ease:'Cubic.out'}); c.wisps.push(w); } }
      return; }
    if(c.phase==='end'){ const a=Math.max(0,1-c.t/1.0); this.cleanAirV2Fog(c,[{x:P.x,y:P.y,r:c.lantern+c.t*900},...c.lit],a*.92); if(c.t>=1.0&&!c.done){ c.done=true; this.cleanAirV2Fog(c,[],0); this.completeWaveObjective(); } return; }
    // dark
    c.darkT+=dt; c.lgrow=Math.min(1,(c.lgrow||0)+dt/.35); c.lantern=Math.max(CA_LANTERN[1],c.lantern-dt*2.2); const lr=c.lantern*ease(c.lgrow);
    let near=null;
    for(const w of c.wisps){ if(!w.spr?.active)continue; const pulse=((c.darkT+w.ph)%3)<.35; w.spr.setAlpha(w.freed?.55:pulse?1:.6); w.glow?.setAlpha(w.freed?.18:pulse?.5:.2).setScale(pulse?1.5:1);
      if(w.freed)continue; const d=this.dist(P.x,P.y,w.x,w.y); if(d<85)near=w;
      if(w.charge>0&&g){ g.lineStyle(5,0x1a1028,.6).strokeCircle(w.x,w.y,40); g.lineStyle(4,0xbff6ff,.95); g.beginPath(); g.arc(w.x,w.y,40,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,w.charge/1.5),false); g.strokePath(); } }
    if(near){ near.charge+=dt; if(!c.charging){ c.charging=true; Sfx.eventLoopStart?.('event_wisp_purify_charge',.2,1); } if(near.charge>=1.5)this.cleanAirV2Free(c,o,near); } else if(c.charging){ c.charging=false; Sfx.eventLoopStop?.('event_wisp_purify_charge'); }
    // monsters from the dark
    c.spawnT-=dt; if(c.spawnT<=0&&this.state==='play'){ c.spawnT=2.4; const mv=this.player.body?.velocity,ang0=mv&&Math.hypot(mv.x,mv.y)>20?Math.atan2(mv.y,mv.x):Math.random()*Math.PI*2,n=2+((this.stageIndex||0)>=10?1:0);
      for(let i=0;i<n;i++){ const a=ang0+(Math.random()*2-1)*.9,d=lr+70+Math.random()*90,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d; if(c.lit.some(L=>this.dist(x,y,L.x,L.y)<L.r*.8))continue; this.cleanAirV2Eyes(c,x,y); } }
    for(let i=c.eyes.length-1;i>=0;i--){ const E=c.eyes[i]; E.t-=dt; if(E.t<=0){ c.eyes.splice(i,1); if(E.g?.active)E.g.destroy(); if(this.state!=='play')continue; const types=this.waveTypes&&this.waveTypes.length?this.waveTypes:['basic'],e=this.spawnEnemy?.(types[Math.floor(Math.random()*types.length)]); if(e){ e.setPosition(E.x,E.y); if(e.body)e.body.reset?.(E.x,E.y); this.spawnRise?.(e,E.x,E.y); } } }
    (this.enemies?.getChildren?.()||[]).forEach(e=>{
      if(!e||!e.active||e.isBoss||e.isDummy)return;
      if(!e._fogDelirium){ e._fogDelirium=true; e.spd=(e.spd||100)*1.18; e.setTint?.(0xc98cff); e.tintColor=0xc98cff; }
      const pulse=.35+.25*Math.sin(c.t*6+(e.x||0)*.02);
      g?.lineStyle?.(2.5,0xc98cff,pulse); g?.strokeCircle?.(e.x,e.y,22);
    });
    this.cleanAirV2Fog(c,[{x:P.x,y:P.y,r:lr,wob:true},...c.lit,...c.wisps.filter(w=>!w.freed).map(w=>({x:w.x,y:w.y,r:48}))],.88); }
  cleanAirV2Eyes(c,x,y){ const g=this.camWorld(this.add.graphics().setDepth(94605)); g.fillStyle(0xffe066,.95).fillCircle(x-7,y-4,3.2).fillCircle(x+7,y-4,3.2); g.fillStyle(0xff4d6d,.4).fillCircle(x-7,y-4,6).fillCircle(x+7,y-4,6); g.setAlpha(0); this.tweens.add({targets:g,alpha:1,duration:250}); c.eyes.push({x,y,t:.6,g}); }
  cleanAirV2Burst(c,x,y,R,dmg){ this.codeShock?.(x,y,R,0xbff6ff,{depth:94606,dust:14,rings:2,dur:520,flat:.8}); if(!dmg)return 0; let n=0; (this.enemies?.getChildren?.()||[]).slice().forEach(e=>{ if(!e||!e.active||e.isBoss||e.isDummy)return; const d=this.dist(e.x,e.y,x,y); if(d>R)return; const hard=e.isElite||e.isMini,a=Math.atan2(e.y-y,e.x-x); this.damage?.(e,(e.maxhp||e.hp||10)*(hard?.15:.6),e.x,e.y); if(e.active&&!hard){ e.knock=Math.max(e.knock||0,.35); e.setVelocity?.(Math.cos(a)*560,Math.sin(a)*560); } n++; }); return n; }
  cleanAirV2Free(c,o,w){ w.freed=true; w.charge=1.5; c.lit.push({x:w.x,y:w.y,r:360}); c.lantern=CA_LANTERN[0]; o.progress=Math.min(o.target,(o.progress||0)+1); this.screenFlash?.(0xe8fbff,.35,260); this.cleanAirV2Burst(c,w.x,w.y,230,true); Sfx.orderCue?.('mission_tube_pop',.45,.3);
    this.pathHasteT=Math.max(this.pathHasteT||0,3); (this.enemies?.getChildren?.()||[]).forEach(e=>{ if(e&&e.active&&e._fogShade&&this.dist(e.x,e.y,w.x,w.y)<360){ e.stunT=Math.max(e.stunT||0,1.5); e.knock=Math.max(e.knock||0,1.5); e.setVelocity?.(0,0); } });
    const su=Math.round(4+(this.stageIndex||0)*1.2); this.sugarStage=(this.sugarStage||0)+su; this.sugarRun=(this.sugarRun||0)+su; this.floatText?.(w.x,w.y-60,'🌟 '+o.progress+'/'+o.target+'  💨  🍬+'+su,0xbff6ff); this.renderWaveObjectiveHUD?.();
    if(o.progress>=o.target){ if(c.charging){ c.charging=false; Sfx.eventLoopStop?.('event_wisp_purify_charge'); } const P=this.player; for(const q of c.wisps){ if(q.spr?.active)this.tweens.add({targets:q.spr,x:P.x,y:P.y-24,alpha:0,duration:700,ease:'Cubic.in'}); }
      const tier=Math.max(1,c.tier||1),jSugar=tier*25+(this.stageIndex||0)*6+(c.darkT<=45?Math.round(su*3):0),jCream=Math.max(1,Math.floor((tier+1)/2));
      this.sugarStage+=jSugar; this.sugarRun+=jSugar;
      if(typeof Save!=='undefined')Save.addCurrency?.('transmute',jCream);
      let jGear='';
      if(tier>=3&&typeof GEAR_ALL!=='undefined'&&typeof Save!=='undefined'){
        const gTier=tier>=4?'epic':'rare',il=this.areaLevel?rollAreaItem(this.areaLevel()):0,pool=GEAR_ALL.filter(b=>b.tier===gTier&&!b.unique&&(!b.th||b.th===this.areaChapter())),pick=typeof gearPick==='function'?gearPick(pool):pool[Math.floor(Math.random()*pool.length)];
        if(pick&&il){ this.eqArt?.([pick.id]); Save.receiveGearInstance?.(pick.id,{isNew:true,itemLevel:il,chapter:itemChapterFromLevel(il)}); jGear=' · 🎁 '+gTier.toUpperCase()+' Gear!'; }
      }
      this.showBanner?.('🌫️ DELIRIUM CLEAR · T'+tier,'🍬 +'+jSugar+'  ·  🟢 +'+jCream+jGear,2400);
      this.time?.delayedCall?.(650,()=>{ if(this._cleanAir!==c)return; this.screenFlash?.(0xffffff,.8,420); c.phase='end'; c.t=0; }); } }
  spawnCleanAirZone(){
    const o=this.waveObjective;if(!o||o.type!=='cleanAir')return;const pos=this.objectivePosition(0,1,110,220),r=145;
    this._cleanAir={x:pos.x,y:pos.y,tx:pos.x,ty:pos.y,t:0,moveIn:3.5,r,damageIn:0};
    this._cleanAirZone=this.camWorld(this.add.circle(pos.x,pos.y,r,o.color,0.12).setStrokeStyle(3,0xe8fbff,0.45).setDepth(1));this._cleanAirZone.radiusGoal=r;
    this._cleanAirRing=this.camWorld(this.add.image(pos.x,pos.y,'vfx_ring').setTint(0xbff6ff).setDisplaySize(r*2.15,r*1.58).setAlpha(.4).setDepth(2));
    this._cleanAirWisp=this.camWorld(this.add.image(pos.x,pos.y-22,'ch2_mycelium_enemy_atlas',7).setScale(.24).setDepth(pos.y+3));
    this.tweens.add({targets:this._cleanAirRing,rotation:TAU,alpha:{from:.22,to:.42},duration:2600,repeat:-1,ease:'Linear'});
  }
  /* v8.1.79 เจ้าของ: ฟองอากาศโบนัสตามเส้นทาง · แตะฟอง = +1.5 วิ */
  cleanAirBubbles(c,o,dt){ const B=c.bub||(c.bub=[]),p=this.player; c.bt=(c.bt||0)-dt; if(c.bt<=0&&B.length<3&&Math.hypot(c.tx-c.x,c.ty-c.y)>90){ c.bt=2.2; const f=.3+Math.random()*.5,x=c.x+(c.tx-c.x)*f+(Math.random()-.5)*60,y=c.y+(c.ty-c.y)*f+(Math.random()-.5)*60,img=(this.codeBubbleOn?.()?this.camWorld(this.add.image(x,y,'code_bubble').setDisplaySize(30,30).setDepth(y+2)):null)||this.artSpr('msn71_bubble',x,y,32,0,{sig:false})||this.camWorld(this.add.circle(x,y,13,0xbff6ff,.55).setStrokeStyle(2,0xffffff,.9).setDepth(y+2)); this.tweens.add({targets:img,y:y-6,duration:700,yoyo:true,repeat:-1,ease:'Sine.inOut'}); B.push({img,life:8}); }
    for(let i=B.length-1;i>=0;i--){ const b=B[i]; b.life-=dt; const hit=p&&this.dist(p.x,p.y,b.img.x,b.img.y)<34; if(hit||b.life<=0){ if(hit){ o.progress=Math.min(o.target,o.progress+1.5); this.floatText?.(b.img.x,b.img.y-24,'+1.5s',0xbff6ff); this.burst?.(b.img.x,b.img.y,0xbff6ff); Sfx.orderCue?.('pickup_sugar_piece',.25,.05,1.3); } this.tweens.killTweensOf(b.img); b.img.destroy(); B.splice(i,1); } } }
  /* v8.1.154 เจ้าของ 🐞: Clean Air ต้องดูเป็นอากาศจริง → รอบนอกเป็นหมอกพิษฟุ้ง (ม่วงเขียว) ลอยช้า ๆ · วงของ Wisp กับทางที่จะไปโล่งสะอาด · ขอบวงเป็นปุยเมฆฟ้าขาว · ยืนนอกวง = หมอกรอบตัวหนาขึ้น */
  cleanAirFog(c,o,dt){ if(!this.add?.graphics)return 0; let g=this._cleanAirFog; if(!g||!g.scene)g=this._cleanAirFog=this.camWorld(this.add.graphics().setDepth(94000));
    const V=this.cameras?.main?.worldView||{x:c.x-400,y:c.y-500,width:800,height:1000},low=typeof PERF!=='undefined'&&PERF.lvl>=2,N=(typeof CLEANAIR_FOGWAR!=='undefined'&&CLEANAIR_FOGWAR)?0:low?12:26,F=c.fog||(c.fog=[]),R=Math.random,pad=120;
    const put=q=>{ q.x=V.x-pad+R()*(V.width+pad*2); q.y=V.y-pad+R()*(V.height+pad*2); q.r=55+R()*70; q.ph=R()*TAU; q.vx=(R()-.5)*14; q.vy=-4-R()*8; return q; };
    while(F.length<N)F.push(put({})); if(F.length>N)F.length=N;
    const segD=(x,y,x0,y0,x1,y1)=>{ const vx=x1-x0,vy=y1-y0,L=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((x-x0)*vx+(y-y0)*vy)/L)); return Math.hypot(x-(x0+vx*t),y-(y0+vy*t)); };
    const clear=(x,y)=>{ const dz=Math.hypot(x-c.x,y-c.y)-c.r*1.05,dp=segD(x,y,c.x,c.y,c.tx??c.x,c.ty??c.y)-c.r*.55; return Math.max(0,Math.min(1,Math.min(dz,dp)/90)); };
    g.clear(); c.ft=(c.ft||0)+dt; let drawn=0;
    for(const q of F){ q.x+=q.vx*dt; q.y+=q.vy*dt; if(q.x<V.x-pad*1.5||q.x>V.x+V.width+pad*1.5||q.y<V.y-pad*1.5||q.y>V.y+V.height+pad*1.5)put(q);
      const k=clear(q.x,q.y); if(k<=0)continue; const br=1+.08*Math.sin(c.ft*.9+q.ph),a=.075*k;
      g.fillStyle(0x6b4a86,a).fillCircle(q.x,q.y,q.r*br); g.fillStyle(0x7f9a52,a*.8).fillCircle(q.x+q.r*.25,q.y-q.r*.15,q.r*.7*br); g.fillStyle(0x4a3560,a*.9).fillCircle(q.x-q.r*.2,q.y+q.r*.2,q.r*.45*br); drawn++; }
    const P=this.player; if(P&&!low&&!(typeof CLEANAIR_FOGWAR!=='undefined'&&CLEANAIR_FOGWAR)&&Math.hypot(P.x-c.x,P.y-c.y)>c.r){ for(let i=0;i<5;i++){ const an=c.ft*.6+i*TAU/5,d=60+12*Math.sin(c.ft*2+i); g.fillStyle(0x6b4a86,.09).fillCircle(P.x+Math.cos(an)*d,P.y+Math.sin(an)*d*.7,48); } }
    const n=low?8:14; for(let i=0;i<n;i++){ const an=c.ft*.35+i*TAU/n,rr=c.r*(.98+.04*Math.sin(c.ft*2+i)); g.fillStyle(0xe8fbff,.08).fillCircle(c.x+Math.cos(an)*rr,c.y+Math.sin(an)*rr,c.r*.2); g.fillStyle(0xbff6ff,.06).fillCircle(c.x+Math.cos(an+.2)*rr*.92,c.y+Math.sin(an+.2)*rr*.92,c.r*.14); }
    return drawn; }
  /* v8.1.159 เจ้าของ: Clean Air แบบป่า Wildwood (PoE) · ทั้งจอมืดเป็นหมอก · วง Wisp สว่าง · ทางที่ Wisp เดินผ่านเปิดค้างไว้ (จำจุดทุก 34px สูงสุด 320 จุด) · รอบตัวเราสว่างเล็กน้อย · RenderTexture บนกล้อง UI ใต้ HUD */
  cleanAirFogWar(c,dt,started){ if(typeof CLEANAIR_FOGWAR==='undefined'||!CLEANAIR_FOGWAR||!this.add?.renderTexture||!c)return 0; const cam=this.cameras?.main; if(!cam)return 0;
    /* v8.1.161 เจ้าของ: วงไม่ตรงกับที่สว่าง → หมอกวาดในพิกัดโลก (RenderTexture คลุมพื้นที่ที่กล้องเห็น วางตาม worldView ทุกเฟรม) ไม่ต้องแปลงพิกัด/ซูม · ก่อนเข้าวงยังสว่าง → เข้าวงแล้วมืดลงค่อย ๆ 1.6 วิ */
    const v=cam.worldView,PAD=60,VW=Math.ceil((v.width||this.W||390)+PAD*2),VH=Math.ceil((v.height||this.H||844)+PAD*2);
    let rt=this._cleanAirFogRT; if(rt&&rt.scene&&(rt.width<VW||rt.height<VH)){ rt.destroy(); rt=null; }
    if(!rt||!rt.scene){ rt=this._cleanAirFogRT=this.camWorld(this.add.renderTexture(0,0,VW+80,VH+80).setOrigin(0)); rt.setDepth?.(94500); }
    if(!this._fogBrush){ if(!this.textures.exists('fog_brush')&&typeof document!=='undefined'){ const cv=document.createElement('canvas'); cv.width=cv.height=128; const x=cv.getContext('2d'),g=x.createRadialGradient(64,64,8,64,64,64); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.62,'rgba(255,255,255,.92)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); this.textures.addCanvas('fog_brush',cv); } this._fogBrush=this.make?.image?.({key:'fog_brush',add:false})?.setOrigin(.5); }
    c.dark=started?Math.min(1,(c.dark||0)+(dt||0)/1.6):0; if(c.dark<=0){ rt.setVisible?.(false); return 0; } rt.setVisible?.(true);
    const R=c.rev||(c.rev=[]); const L=R[R.length-1]; if(!L||Math.hypot(L.x-c.x,L.y-c.y)>34){ R.push({x:c.x,y:c.y,r:c.r*.95}); if(R.length>320)R.shift(); }
    const ox=v.x-PAD,oy=v.y-PAD,B=this._fogBrush; rt.setPosition?.(ox,oy); rt.clear(); rt.fill(0x0b0814,.76*c.dark); let n=0;
    const hole=(wx,wy,r)=>{ if(!B)return; const sx=wx-ox,sy=wy-oy; if(sx<-r||sy<-r||sx>VW+r||sy>VH+r)return; B.setPosition(sx,sy).setScale(r*2/128); rt.erase(B); n++; };
    for(const q of R)hole(q.x,q.y,q.r); hole(c.x,c.y,c.r*1.12); const P=this.player; if(P)hole(P.x,P.y,90); return n; }
  cleanAirPreview(c,o){ let g=this._cleanAirPath; if(!g||!g.scene||g.active===false)g=this._cleanAirPath=this.camWorld(this.add.graphics().setDepth(2)); g.clear(); const pts=[[c.x,c.y],[c.tx,c.ty],[c.nx,c.ny]],a=.35+.25*Math.sin((c.t||0)*5);
    for(let k=0;k<2;k++){ const [x0,y0]=pts[k],[x1,y1]=pts[k+1],d=Math.hypot(x1-x0,y1-y0); if(d<20)continue; const n=Math.floor(d/26); for(let i=0;i<n;i+=2){ const t0=i/n,t1=Math.min(1,(i+1)/n); g.lineStyle(5,o.color,a*(k?0.55:1)).lineBetween(x0+(x1-x0)*t0,y0+(y1-y0)*t0,x0+(x1-x0)*t1,y0+(y1-y0)*t1); } }
    g.lineStyle(3,o.color,a*.8).strokeEllipse(c.tx,c.ty,c.r*1.6,c.r*1.1); g.lineStyle(2,o.color,a*.45).strokeEllipse(c.nx,c.ny,c.r*1.2,c.r*.8); }
  tickCleanAir(dt){ if(this._cleanAir?.v3)return this.fogWxTick?.(dt,this.waveObjective); if(this._cleanAir?.v2)return this.cleanAirV2Tick?.(dt,this.waveObjective);
    const o=this.waveObjective,c=this._cleanAir;if(!o||o.type!=='cleanAir'||!c)return;c.t+=dt;c.moveIn-=dt;
    if(!c.nx){const q=this.objectivePosition(0,1,210,420);c.nx=q.x;c.ny=q.y;}
    if(c.moveIn<=0){c.tx=c.nx;c.ty=c.ny;const q=this.objectivePosition(0,1,210,420);c.nx=q.x;c.ny=q.y;c.moveIn=3.5;}
    this.cleanAirPreview?.(c,o);   /* v8.1.77 โชว์ทางที่วงจะไป */
    this.cleanAirBubbles?.(c,o,dt);
    this.cleanAirFog?.(c,o,dt);   /* v8.1.154 */
    this.cleanAirFogWar?.(c,dt,true);   /* v8.1.159 */
    const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy),step=Math.min(d,82*dt);if(d>1){c.x+=dx/d*step;c.y+=dy/d*step;}
    for(const q of [this._cleanAirZone,this._cleanAirRing])if(q&&q.active)q.setPosition(c.x,c.y);if(this._cleanAirWisp&&this._cleanAirWisp.active)this._cleanAirWisp.setPosition(c.x,c.y-22+Math.sin(c.t*4)*5).setDepth(c.y+3);
    const inside=this.dist(this.player.x,this.player.y,c.x,c.y)<=c.r;o.progress=Phaser.Math.Clamp(o.progress+(inside?dt:0),0,o.target);this._cleanAirZone.setFillStyle(o.color,inside?.20:.07);
    if(!inside){c.damageIn-=dt;if(c.damageIn<=0){c.damageIn=1.15;this.hurtPlayer(Math.round(5+this.stageIndex*1.2),.35);this.vfxHitRing(this.player.x,this.player.y,0xa461d8,false);}}
    if(o.progress>=o.target)this.completeWaveObjective();
  }
  // v7.2 owner: object missions = stand close to charge (auto-attacks never target objects). Golden jars 1.2s · root anchors 2.6s
  tickProximityObjects(dt){ const p=this.player; if(!p||this.state!=='play')return; const g=(this._proxG&&this._proxG.scene)?this._proxG:(this._proxG=this.camWorld(this.add.graphics().setDepth(95005))); g.clear();
    const run=(o,R,need,done,col)=>{ if(!o||!o.active)return; const d=this.dist(o.x,o.y,p.x,p.y),near=d<R; o._pc=Math.max(0,Math.min(need,(o._pc||0)+(near?dt:-dt*0.5)));
      g.lineStyle(3,col,near?0.9:0.35); g.strokeCircle(o.x,o.y,R); if(o._pc>0){ g.lineStyle(7,0xffffff,0.95); g.beginPath(); g.arc(o.x,o.y,R-6,-Math.PI/2,-Math.PI/2+TAU*o._pc/need,false); g.strokePath(); }
      if(near&&(this._proxFx=(this._proxFx||0)+dt)>0.18){ this._proxFx=0; this.vfxHitRing?.(o.x,o.y,col,false); }
      if(o._pc>=need){ o._pc=0; done(o); } };
    const ev=this._waveEvent; if(ev&&ev.type==='cache')for(const c of ev.crates||[])run(c,105,1.2,c=>this.breakCrate(c),0xffd166);
  }
  /* ---- v8.3.200 🐛 Crown Root = เหตุการณ์สุ่มในด่าน แบบ Seed Rift (เจ้าของ 24 ธ.ค. · เดิม v8.2.8 เป็นภารกิจล่อชนหิน) ----
     สั่นเตือน 1.5 วิ → รากมุดไล่ผู้เล่น 20 วิ · ใกล้ ≤190 หรือครบ 2.2 วิ = ล็อกจุดที่ยืน → รอยแตกเตือน .9 วิ (ดูดมอนเข้ามา) → พุ่ง: โดนเราเจ็บ โดนมอนก็เจ็บ · รากฆ่ามอน = 🍬 · หลบทันพอดี = Perfect Dodge
     ไม่มีเป้า ไม่ใช่ภารกิจ ไม่ยืดเวฟ · ไม่เกิดพร้อม Seed Rift · จบเมื่อหมดเวลา หรือเข้ามินิบอส/บอส */
  /* v8.2.86 ใบ 94/95: ตัวช่วยวางภาพ (มีภาพ = ใช้ · ไม่มี = คืน null ให้ผู้เรียกใช้ภาพที่โค้ดวาดเดิม) */
  a94Once(key,x,y,px,o={}){ if(!this.realTex?.(key))return null; const fd=ASSET_FX[key]||{}; return this.spawnFxAnim?.(key,x,y,{normal:true,force:true,scale:px/Math.max(fd.fw||256,fd.fh||256),depth:o.depth??(y+3),anchor:fd.anchor==='feet'?'bottom':'center',rotation:o.rot})||null; }
  a94Loop(key,x,y,px,o={}){ if(!this.realTex?.(key))return null; const s=this.artSpr?.(key,x,y,px,0,{feet:(ASSET_FX[key]||{}).anchor==='feet'}); if(s&&o.depth!=null)s.setDepth(o.depth); return s||null; }
  a94Badge(key,x,y,w){ if(!this.realTex?.(key)||!this.add?.sprite)return null; const fd=ASSET_FX[key]||{}; if(!this.anims.exists(key))this.anims.create({key,frames:this.anims.generateFrameNumbers(key,{start:0,end:(fd.frames||6)-1}),frameRate:fd.rate||20,repeat:0});
    const s=this.camWorld(this.add.sprite(x,y,key,0).setScale(w/(fd.fw||256)).setDepth(90090)); s.play(key); this.tweens?.add?.({targets:s,y:y-30,alpha:0,delay:850,duration:300,onComplete:()=>s.destroy()}); return s; }
  /* v8.3.203 เจ้าของ: ความถึกของ Elite และมอนพิเศษใน Story */
  eliteTough(){ const si=this.stageIndex|0; if(!this.usesStoryBudget?.()||si<1||si>=15)return 1; return ELITE_TOUGH[Math.floor(si/5)]*(1+BOSS_HP_PER_CARD*Math.max(0,(this.level|0)-1)); }
  eliteStageMul(){ if(!this.usesStoryBudget?.())return 1; return (this._runTrait?.hp||1)*(this.rpMul?.('foeHp')||1)*(1+(this._greed?(this.greedSum?.('hp')||0):0)); }   /* บั๊กเดิม: Juicy Foes · ลักษณะรอบ · Relic ที่เพิ่มเลือดมอน ไม่มีผลกับ Elite */
  eliteBig(e,k){ const t=e._tough||1; e.hp=e.hp/t*(t>1?Math.max(k,t*ELITE_BIG_MIN):k); e.maxhp=e.hp; e._tough=1; }
  foeTough(e){ const t=e&&!e.isElite?this.eliteTough?.()||1:1; if(t>1){ e.maxhp=Math.round((e.maxhp||e.hp)*t); e.hp=e.maxhp; } return e; }
  /* v8.3.222 เจ้าของ 25 ธ.ค.: ด่านสี่เหลี่ยมโล่งจืดไป → พื้นมีลูกเล่นประจำด่าน + จุดน่าแวะ (Chapter 1 ก่อน · ค่าอยู่ที่ FLOOR / POI)
     มอนธรรมดา 30% ของเลือด · Elite/มินิบอส 2% · บอสไม่โดน · เรา 4% มีวงเตือน 1 วิ · หยุดระหว่างภารกิจรอง · เก็บหมดตอนบอสมา */
  floorOn(){ const si=this.stageIndex|0; return !!FLOOR_KIND[si]&&!!this._v83Run&&!this._inTutorial&&!this.recipeMode&&!this._gateRun&&!this._mouthRed&&!this._dream; }
  /* v8.3.229 ชนิดของพื้นตอนนี้ (C2-4 สลับตามเวฟ) */
  floorKind(){ const mf=this._smap?.floors; if(mf)return mf[(this.waveIndex|0)%mf.length]; const k=FLOOR_KIND[this.stageIndex|0]; return Array.isArray(k)?k[(this.waveIndex|0)%k.length]:k; }
  floorArtKeys(idx){ const k=FLOOR_KIND[idx]; return k?[...(Array.isArray(k)?k:k.split('+')).flatMap(q=>{ const D=FLOOR_LOOK[q]; return [D.key,D.bed,D.pod,D.fx,D.drop,D.flame,D.shard].filter(Boolean); })]:[]; }
  floorDrop(z){ for(const o of [z.img,z.bed,z.ring,z.g,z.bomb,...(z.shots||[]),...(z.pods||[]).flatMap(q=>[q.img,q.ring,...(q.fl||[])])])if(o){ this.tweens?.killTweensOf?.(o); o.destroy?.(); } }
  /* กลับสู่สถานะสงบ (ตอนหยุดให้ภารกิจรอง / ย้ายจุด) */
  floorCalm(z){ if(z.t>0)z.t=0; z.hit=false; z.fly=0; if(z.kind==='rune'){ z.st='calm'; z.img?.setTint?.(0xffffff); } for(const o of z.shots||[])o.setVisible?.(false); if(z.kind==='crystal')z.g?.clear?.(); for(const q of z.pods||[]){ q.st='calm'; q.t=0; q.ring?.setVisible(false); if(q.fl){ q.img.setTint?.(0xffffff); for(const f of q.fl)f.setVisible(false); } } }
  floorShow(z,on){ z.img?.setVisible(on); z.bed?.setVisible(on); z.g?.setVisible?.(on); z.ring?.setVisible(false); for(const q of z.pods||[]){ q.img.setVisible(on&&q.st!=='gone'); q.ring.setVisible(false); } }
  floorClear(){ const F=this._flo; this._flo=null; if(F){ for(const z of F.z)this.floorDrop(z); for(const P of F.poi)this.poiGone(P); } }
  floorStart(){ this.floorClear(); this._flo={z:[],poi:[],acc:0,wave:-1,plan:null,said:0}; return this.floorFill(this.floorKind()); }
  floorFill(kind){ const F=this._flo; for(const z of F.z)this.floorDrop(z); F.z=[]; F.kind=kind; F.said=0; F.comet=FLOOR.comet[0]*.6; for(let i=0;i<FLOOR.n;i++){ const ks=kind.split('+'),z=this.floorMake(ks[i%ks.length],i); F.z.push(z); this.floorPlace(z,true); if(F.off)this.floorShow(z,false); } return F; }
  floorMake(name,i){ const D=FLOOR_LOOK[name],kind=D.as||name,z={kind,look:D,fall:kind==='rain'||kind==='fruit',x:0,y:0,r:D.r,t:-(2+i*1.4),per:FLOOR.period[0]+Math.random()*(FLOOR.period[1]-FLOOR.period[0]),hit:false};
    /* w = ความกว้างที่เห็นจริงบนพื้น (ภาพตัดขอบว่างแล้ว) · พลิก/เอียงสุ่มให้แต่ละจุดไม่ซ้ำกัน */
    const im=(k,w,dp)=>{ const o=this.realTex?.(k)?this.add.image(0,0,k):this.add.image(0,0,'vfx_glow').setTint(D.col); o.setDisplaySize(w,Math.max(kind==='acid'||kind==='ice'||kind==='honey'?w*.78:0,w*(o.height||1)/(o.width||1))||w);/* แอ่งไม่มีวงเตือน ภาพต้องสูงใกล้วงที่โดนจริง */ o.setFlipX?.(Math.random()<.5); return this.camWorld(o.setDepth(dp)); },ring=()=>this.camWorld(this.add.image(0,0,'vfx_ring').setTint(D.warn).setDepth(-99300).setVisible(false));
    if(kind==='stream'){ z.bed=im(D.bed,FLOOR.stream.len+20,-99365); z.bed.setFlipX?.(false); z.g=this.camWorld(this.add.graphics().setDepth(-99360)); z.img=im(D.key,D.as?88:72,-99340); return z; }
    if(kind==='pod'){ z.img=im(D.key,FLOOR.pod.gap*(FLOOR.pod.n-1)+36,-99352); z.img.setAlpha(this.stageIndex===8?.35:.7); z.pods=[]; for(let k=0;k<FLOOR.pod.n;k++)z.pods.push({x:0,y:0,st:'calm',t:0,img:im(D.pod,60,-99345),ring:ring()}); return z; }
    if(kind==='fire'){ z.pods=[]; for(let k=0;k<FLOOR.fire.n;k++)z.pods.push({x:0,y:0,st:'calm',t:0,img:im(D.key,D.r*2,-99350),ring:ring(),fl:[0,1,2].map(j=>{ const f=this.camWorld(this.add.sprite(0,0,this.realTex?.(D.flame)?D.flame:'vfx_glow').setDepth(-99290).setVisible(false)); this.floorLoop(f,D.flame); f.setDisplaySize(62+j*8,62+j*8).setOrigin?.(.5,.82); return f; })}); return z; }
    if(kind==='crystal'){ z.g=this.camWorld(this.add.graphics().setDepth(-99360)); z.img=im(D.key,92,-99350); z.ring=ring(); z.shots=[]; for(let k=0;k<FLOOR.crystal.n;k++){ const o=im(D.shard,50,90000); o.setFlipX?.(false); z.shots.push(o.setVisible(false)); } z.a=Math.random()*TAU; return z; }
    if(kind==='rune'){ z.bed=this.camWorld(this.add.image(0,0,'vfx_glow').setTint(D.col).setDisplaySize(190,150).setAlpha(0).setDepth(-99355)); /* แสงใต้แผ่น = เหยียบได้ (ต่างจากของตกแต่ง) */ z.img=im(D.key,FLOOR.rune.step*2,-99350); z.ring=ring(); z.st='calm'; return z; }
    z.img=im(D.key,D.r*(kind==='thorn'?1.5:2.1),-99350); if(kind!=='thorn'&&kind!=='vent')z.img.setAngle?.(Math.random()*24-12); if(z.fall)z.img.setAlpha(0); if(kind==='vent')z.img.setTint(0xa79a92); z.ring=ring(); return z; }
  floorLoop(s,k){ const fd=ASSET_FX[k]; if(!fd||!s?.play||!this.realTex?.(k)||!this.anims?.create)return; if(!this.anims.exists(k))this.anims.create({key:k,frames:this.anims.generateFrameNumbers(k,{start:0,end:fd.frames-1}),frameRate:fd.rate,repeat:-1}); s.play(k); if(s.anims?.setProgress)s.anims.setProgress(Math.random()); }
  /* ย้ายภาพทุกชิ้นของจุดนี้ไปที่ z.x,z.y */
  floorMoved(z){ const x=z.x,y=z.y; z.ring?.setPosition(x,y).setVisible(false); if(z.fall)return; this.floorCalm(z); z.img?.setPosition(x,y); if(z.kind==='rune')z.bed?.setPosition(x,y);
    if(z.kind==='stream'){ z.img?.setPosition(x-z.ux*FLOOR.stream.len/2,y-z.uy*FLOOR.stream.len/2); z.bed?.setPosition(x,y).setRotation?.(z.a); this.floorStreamDraw(z,'calm'); }
    if(z.pods){ const n=(z.pods.length-1)/2,gap=FLOOR[z.kind].gap; z.img?.setRotation?.(z.a); z.pods.forEach((q,i)=>{ const s=(i-n)*gap,o=(i%2?1:-1)*16; q.x=x+Math.cos(z.a)*s-Math.sin(z.a)*o; q.y=y+Math.sin(z.a)*s+Math.cos(z.a)*o; q.st='calm'; q.t=0; q.img.setPosition(q.x,q.y).setVisible(!this._flo?.off); q.ring.setPosition(q.x,q.y).setVisible(false); (q.fl||[]).forEach((f,j)=>f.setPosition(q.x+[-26,24,0][j],q.y+[2,-6,16][j])); }); } }
  /* หาที่ว่าง: ไม่ทับของแข็ง จุดอื่น หรือเป้าภารกิจ · any = รอบตัว · ไม่งั้นไปข้างหน้าทางที่เดิน */
  floorSpot(minR,maxR,any,gap){ const p=this.player,mv=this.moveDir||{x:0,y:-1},F=this._flo,L=typeof inMapPt==='function'?inMapPt:(x,y)=>[x,y]; let best=null;
    for(let i=0;i<10;i++){ const a=any?Math.random()*TAU:Math.atan2(mv.y,mv.x)+(Math.random()-.5)*2.4,d=minR+Math.random()*(maxR-minR),[x,y]=L(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d,170); best=[x,y]; let ok=this.dist(x,y,p.x,p.y)>minR*.8;
      if(ok&&F)for(const o of [...F.z,...F.poi])if((o.x||o.y)&&this.dist(x,y,o.x,o.y)<gap){ ok=false; break; }
      if(ok)this.solidProps?.children?.iterate?.(s=>{ if(s?.active&&this.dist(x,y,s.x,s.y)<140)ok=false; });
      if(ok&&this._captureZone&&this.dist(x,y,this._captureZone.x,this._captureZone.y)<260)ok=false;
      if(ok)break; }
    return best; }
  floorPlace(z,any){ z.x=z.y=0; const G=z.pods?FLOOR.pod.space:250,N=z.fall?FLOOR[z.kind]:FLOOR.near,[x,y]=any?this.floorSpot(N[0],N[1],true,z.fall?130:G):this.floorSpot(FLOOR.ahead[0],FLOOR.ahead[1],false,G); z.x=x; z.y=y; z.hit=false; if(!any)z.t=-1.5;
    if(z.kind==='stream'||z.pods){ z.a=Math.random()*TAU; z.ux=Math.cos(z.a); z.uy=Math.sin(z.a); } this.floorMoved(z); }
  floorHit(e){ if(!e?.active||e.isBoss||e.isDummy)return false; const big=e.isMini||e.isElite,was=this._rawPctHit; this._rawPctHit=true; try{ this.damage(e,Math.max(1,Math.round((e.maxhp||e.hp||1)*(big?FLOOR.mini:FLOOR.mob))),e.x,e.y); }finally{ this._rawPctHit=was; } return true; }
  floorHurt(){ const p=this.player; this.hurtPlayer(Math.max(1,Math.round((p.maxhp||1)*FLOOR.player)),.5); }
  /* o.at = จุดระเบิดอื่น (ฝักสปอร์) · o.once = มอนตัวเดิมโดนซ้ำได้หลังพัก FLOOR.again */
  floorBlast(z,o={}){ const D=z.look,p=this.player,A=o.at||z,now=this.elapsed||0; let n=0; this.enemies.getChildren().slice().forEach(e=>{ if(!e.active||this.dist(e.x,e.y,A.x,A.y)>=z.r+16||(o.once&&(e._floorAt||0)>now))return; if(this.floorHit(e)){ n++; if(o.once)e._floorAt=now+FLOOR.again; } });
    const fx=D.fx&&this.realTex?.(D.fx)&&this.artFx?.(D.fx,A.x,A.y,z.r*2.9*(D.fw||1)); if(!fx)this.burst?.(A.x,A.y,D.col); this.vfxHitRing?.(A.x,A.y,D.col,true); if(!fx)this.codeBurst?.(A.x,A.y,z.r*1.15,D.col,{dur:420,rays:10}); if(n>=3)this.floatText?.(A.x,A.y-60,D.txt+' ×'+n,D.col);
    const d=this.dist(p.x,p.y,A.x,A.y); if(d<520&&!o.soft)Sfx.boom?.(); if(d<z.r+4&&!o.soft){ if(o.rush)this.sugarRush?.(); else this.floorHurt(); } }
  floorIn(z,x,y){ if(z.kind!=='stream')return this.dist(x,y,z.x,z.y)<z.r; const dx=x-z.x,dy=y-z.y; return Math.abs(dx*z.ux+dy*z.uy)<FLOOR.stream.len/2&&Math.abs(-dx*z.uy+dy*z.ux)<FLOOR.stream.w/2; }
  /* น้ำพัด: ตัวน้ำเป็นภาพพื้น · โค้ดวาดเฉพาะเส้นเตือน (1 วิ) และฟองที่ไหลตามทิศ */
  floorStreamDraw(z,st){ const hot=st==='surge',warn=st==='warn',T=this.elapsed||0; z.bed?.setAlpha(hot?1:warn?.8+.2*Math.sin(T*18):.8); const g=z.g; if(!g?.clear)return; g.clear(); if(!hot&&!warn)return;
    const L=FLOOR.stream.len/2,W=FLOOR.stream.w/2,q=(u,v)=>[z.x+z.ux*u-z.uy*v,z.y+z.uy*u+z.ux*v],P=pts=>{ g.beginPath?.(); pts.forEach((t,i)=>{ const c=q(t[0],t[1]); i?g.lineTo?.(c[0],c[1]):g.moveTo?.(c[0],c[1]); }); };
    if(warn){ const cap=[]; for(let i=0;i<=6;i++){ const a=-Math.PI/2+Math.PI*i/6; cap.push([L-W+Math.cos(a)*W,Math.sin(a)*W]); } for(let i=0;i<=6;i++){ const a=Math.PI/2+Math.PI*i/6; cap.push([-L+W+Math.cos(a)*W,Math.sin(a)*W]); } const k=.8+.2*Math.sin(T*18); for(const [w,a] of [[16,.2],[5,.95]]){ g.lineStyle?.(w,0xffe27a,a*k); P(cap); g.closePath?.(); g.strokePath?.(); } }
    const v0=hot?430:120; for(let i=0;i<9;i++){ const v=(((i*37)%9)/8-.5)*W*1.5,len=26+((i*53)%5)*11,sp=L*2-W*1.2,u=-L+W*.6+((T*v0*(.8+.05*(i%5))+i*71)%sp),e=Math.min(1,Math.min(u+L-W*.5,L-W*.4-u)/60); if(e<=0)continue; g.lineStyle?.(i%3?2:3,z.look?.as?0xffe9b0:0xe4fff4,(hot?.6:.3)*e); P([[u-len,v],[u-len*.4,v+3*Math.sin(T*5+i)],[u,v]]); g.strokePath?.(); } }
  floorTick(dt){ if(this.state!=='play')return; if(!this.floorOn()||['bossWarning','boss','bossIntro','bossVictory','clear','reward','portal'].includes(this.mode)){ if(this._flo)this.floorClear(); return; }
    if(this.mode!=='wave'&&this.mode!=='mini')return; const F=this._flo||this.floorStart(),p=this.player,now=this.elapsed||0,off=!!this.sideMissionPaused?.();
    if(off!==!!F.off){ F.off=off; for(const z of F.z){ this.floorShow(z,!off); if(off)this.floorCalm(z); } }
    const kind=this.floorKind(); if(kind!==F.kind)this.floorFill(kind);
    this.poiTick(F,dt,off); if(off)return;
    F.said+=dt; const seen=Save.data.floorSeen||(Save.data.floorSeen={}); const sk=Array.isArray(FLOOR_KIND[this.stageIndex|0])?this.stageIndex+F.kind:this.stageIndex; if(F.said>7&&!seen[sk]){ seen[sk]=1; Save.save?.(); const T=FLOOR_LOOK[F.kind]; this.showBanner?.(T.title,T.desc,2600); }
    F.acc+=dt; const step=F.acc>=.2; if(step)F.acc=0;
    for(const z of F.z)if(this.dist(p.x,p.y,z.x,z.y)>FLOOR.far&&!z.bomb)this.floorPlace(z,z.fall);
    if(F.kind==='acid'||F.kind==='ice'||F.kind==='honey'){ if(!step)return; const ice=F.kind==='ice',honey=F.kind==='honey',es=this.enemies.getChildren().slice(); for(const z of F.z){ if((ice||honey)&&this.floorIn(z,p.x,p.y))this.moveSlowT=Math.max(this.moveSlowT||0,.3);
        for(const e of es){ if(!e.active||e.isBoss||(!honey&&(e._floorAt||0)>now)||!this.floorIn(z,e.x,e.y))continue; if(honey&&!e.isMini)e._honeyT=now+.35; if((e._floorAt||0)>now)continue; e._floorAt=now+FLOOR.again; if(ice&&!e.isMini&&!e.isElite)e.frozen=Math.max(e.frozen||0,FLOOR.freeze); this.burst?.(e.x,e.y,FLOOR_LOOK[F.kind].col); this.floorHit(e); } } return; }
    if(F.kind==='comet'){ F.comet-=dt; if(F.comet<=0){ F.comet=FLOOR.comet[0]+Math.random()*(FLOOR.comet[1]-FLOOR.comet[0]); const L=F.z.filter(z=>this.dist(p.x,p.y,z.x,z.y)<700),z=L[Math.floor(Math.random()*L.length)]; if(z)this.floorComet(F,z); } for(const z of F.z)if(z.bomb)this.floorWarn(z,z.wt=(z.wt||0)+dt); return; }
    const S=FLOOR.stream; for(const z of F.z){ if(z.kind==='pod'){ this.floorPods(z,dt); continue; } if(z.kind==='rune'){ this.floorRune(z,dt); continue; } if(z.kind==='fire'){ this.floorFire(F,z,dt,step); continue; } if(z.fly>0)this.floorShards(z,dt); z.t+=dt; const at=z.per-FLOOR.warn; if(z.t<at){ if(z.st!=='calm'){ z.st='calm'; if(z.kind==='stream')this.floorStreamDraw(z,'calm'); else if(!z.fall)this.floorHeat(z,0); z.ring?.setVisible(false); } continue; }
      if(z.t<z.per){ if(z.st!=='warn'){ z.st='warn'; if(z.kind==='fruit')this.floorPlace(z,true); if(z.fall)this.floorFall(F,z,null); } if(z.kind==='stream')this.floorStreamDraw(z,'warn'); else { this.floorWarn(z,z.t-at); if(!z.fall)this.floorHeat(z,(z.t-at)/FLOOR.warn); if(z.kind==='crystal')this.floorLines(z,(z.t-at)/FLOOR.warn); } continue; }
      if(z.kind!=='stream'){ z.t=0; z.st='calm'; z.ring?.setVisible(false); if(z.kind==='crystal'){ this.floorHeat(z,0); this.floorShoot(z); continue; } this.floorBlast(z); if(z.fall){ z.bomb?.destroy?.(); z.bomb=null; this.floorStain(z); this.floorPlace(z,true); } else this.floorHeat(z,0); continue; }
      if(!z.hit){ z.hit=true; z.st='surge'; if(this.floorIn(z,p.x,p.y))this.floorHurt(); if(this.dist(p.x,p.y,z.x,z.y)<520)Sfx.orderCue?.('arena_warn',.3,.4); this.enemies.getChildren().slice().forEach(e=>{ if(e.active&&this.floorIn(z,e.x,e.y))this.floorHit(e); }); }
      if(z.t>=z.per+S.t){ z.t=0; z.hit=false; continue; }
      this.floorStreamDraw(z,'surge'); const push=(o,v)=>{ const q=typeof inMapPt==='function'?inMapPt(o.x+z.ux*v*dt,o.y+z.uy*v*dt):[o.x+z.ux*v*dt,o.y+z.uy*v*dt]; o.x=q[0]; o.y=q[1]; };
      if(this.floorIn(z,p.x,p.y)&&!(this.dashTime>0))push(p,S.player); this.enemies.children.iterate(e=>{ if(e?.active&&!e.isBoss&&!e.isMini&&this.floorIn(z,e.x,e.y))push(e,e.isElite?S.mob*.4:S.mob); }); } }
  floorWarn(z,t){ const k=Math.min(1,t/FLOOR.warn); z.ring?.setVisible(true).setPosition(z.x,z.y).setDisplaySize(z.r*2*(1.25-.25*k),z.r*2*(1.25-.25*k)).setAlpha(.45+.5*k*(.6+.4*Math.sin(t*26))); }
  /* ของตกจากฟ้า: ดาวตก (done = ตอนถึงพื้น) และหยดน้ำหมัก (floorTick เป็นคนนับเวลา) */
  floorFall(F,z,done){ const D=z.look,px=z.kind==='rain'?52:74; z.wt=0; const b=z.bomb=this.camWorld((this.realTex?.(D.drop)?this.add.image(z.x,z.y-300,D.drop).setDisplaySize(px,px):this.add.text(z.x,z.y-300,D.em,{fontSize:'34px'}).setOrigin(.5)).setDepth(90000)); this.tweens.add({targets:b,y:z.y,duration:FLOOR.warn*1000,ease:'Quad.easeIn',onComplete:()=>{ if(done)done(b); }}); }
  floorComet(F,z){ this.floorFall(F,z,b=>{ b.destroy?.(); if(this._flo!==F||z.bomb!==b)return; z.bomb=null; z.ring?.setVisible(false); if(this.state==='play'&&!F.off)this.floorBlast(z,{rush:true}); this.floorPlace(z,true); }); }
  /* คราบน้ำหมักที่หยดเพิ่งตก: ภาพล้วน จางหายใน 1.7 วิ */
  floorStain(z){ const o=z.img; if(!o)return; this.tweens?.killTweensOf?.(o); o.setPosition(z.x,z.y).setAlpha(.95); this.tweens?.add?.({targets:o,alpha:0,delay:700,duration:1000}); }
  /* ปล่องลาวา/ราก: k 0 = สงบ (หม่นเท่าพื้น) → 1 = ใกล้ปะทุ */
  floorHeat(z,k){ const o=z.img; if(!o?.setTint)return; if(z.kind==='vent'){ const c=(a,b)=>Math.round(a+(b-a)*k); o.setTint(c(0xa7,255)<<16|c(0x9a,255)<<8|c(0x92,255)); } else o.setPosition(z.x+(k?Math.sin(k*46)*3*k:0),z.y); }
  /* ฝักสปอร์: เราเดินเข้าใกล้ = ฝักที่ใกล้สุดติดไฟ แล้วไล่ติดฝักอื่นทีละ .3 วิ · แต่ละฝักเตือน 1 วิ · งอกใหม่ใน 6 วิ */
  floorPods(z,dt){ const p=this.player,K=FLOOR.pod,L=z.pods; if(L.every(q=>q.st==='calm')){ let b=null,bd=K.wake; for(const q of L){ const d=this.dist(p.x,p.y,q.x,q.y); if(d<bd){ bd=d; b=q; } } if(b){ L.slice().sort((u,v)=>this.dist(u.x,u.y,b.x,b.y)-this.dist(v.x,v.y,b.x,b.y)).forEach((q,i)=>{ q.st='lit'; q.t=-i*K.chain; }); if(typeof Sfx!=='undefined')Sfx.orderCue?.('arena_warn',.3,.4); } return; }
    let gone=0; for(const q of L){ q.t+=dt; if(q.st==='lit'){ if(q.t<=0)continue; const k=Math.min(1,q.t/FLOOR.warn),s=60*(1+.28*k+.05*Math.sin(q.t*30)); q.img.setDisplaySize(s,s); this.floorWarn({ring:q.ring,x:q.x,y:q.y,r:z.r},q.t); if(k>=1){ q.st='gone'; q.t=0; q.ring.setVisible(false); q.img.setVisible(false).setDisplaySize(60,60); this.floorBlast(z,{at:q,once:true}); } } if(q.st==='gone')gone++; }
    if(gone===L.length&&Math.min(...L.map(q=>q.t))>=K.grow)for(const q of L){ q.st='calm'; q.t=0; q.img.setVisible(true).setDisplaySize(60,60); const sx=q.img.scaleX,sy=q.img.scaleY; q.img.setScale?.(0); this.tweens?.add?.({targets:q.img,scaleX:sx,scaleY:sy,duration:420,ease:'Back.out'}); } }
  /* v8.3.230 C3-1 ไฟลาม: เตือน 1 วิ → ติดไฟ burn วิ → ลามไปแผ่นถัดไป (เตือน 1 วิเหมือนกัน) · ครบแล้วเป็นเถ้า grow วิ · เราโดนไม่ถี่กว่า FLOOR.again */
  floorFire(F,z,dt,step){ const K=FLOOR.fire,L=z.pods,p=this.player,now=this.elapsed||0; if(L.every(q=>q.st==='calm')){ z.t+=dt; if(z.t<z.per-FLOOR.warn)return; z.t=0; if(Math.random()<.5)L.reverse(); L[0].st='lit'; L[0].t=0; if(this.dist(p.x,p.y,z.x,z.y)<520&&typeof Sfx!=='undefined')Sfx.orderCue?.('arena_warn',.3,.4); return; }
    const burnMe=q=>{ if(this.dist(p.x,p.y,q.x,q.y)<z.r&&(F.burnAt||0)<=now){ F.burnAt=now+FLOOR.again; this.floorHurt(); } };
    L.forEach((q,i)=>{ if(q.st==='calm')return; q.t+=dt;
      if(q.st==='lit'){ this.floorWarn({ring:q.ring,x:q.x,y:q.y,r:z.r},q.t); if(q.t<FLOOR.warn)return; q.st='burn'; q.t=0; q.ring.setVisible(false); for(const f of q.fl)f.setVisible(true).setAlpha(1); this.floorBlast(z,{at:q,once:true,soft:true}); burnMe(q); const n=L[i+1]; if(n){ n.st='lit'; n.t=0; } }
      else if(q.st==='burn'){ if(step){ burnMe(q); for(const e of this.enemies.getChildren().slice())if(e.active&&!e.isBoss&&(e._floorAt||0)<=now&&this.dist(e.x,e.y,q.x,q.y)<z.r){ e._floorAt=now+FLOOR.again; this.floorHit(e); } } const k=(K.burn-q.t)/.5; if(k<1)for(const f of q.fl)f.setAlpha(Math.max(0,k)); if(q.t>=K.burn){ q.st='ash'; q.t=0; q.img.setTint?.(0x5c5450); for(const f of q.fl)f.setVisible(false); } } });
    if(L.every(q=>q.st==='ash')&&L[L.length-1].t>=K.grow)this.floorCalm(z); }
  /* C3-4 แผ่นรูน: เราเหยียบ = วงเตือน 1 วิ แล้วระเบิด · มอนเหยียบไม่ติด · ชาร์จใหม่ grow วิ */
  floorRune(z,dt){ const p=this.player,o=z.img; if(z.st==='calm'){ z.bed?.setAlpha?.(.5+.2*Math.sin((this.elapsed||0)*3+z.per)); if(this.dist(p.x,p.y,z.x,z.y)<FLOOR.rune.step){ z.st='lit'; z.t=0; if(typeof Sfx!=='undefined')Sfx.orderCue?.('arena_warn',.3,.4); } return; }
    z.t+=dt; if(z.st==='lit'){ z.bed?.setAlpha?.(.8); this.floorWarn(z,z.t); if(z.t>=FLOOR.warn){ z.st='cool'; z.t=0; z.ring?.setVisible(false); z.bed?.setAlpha?.(0); o?.setTint?.(0x6a6262); this.floorBlast(z); } } else if(z.t>=FLOOR.rune.grow){ z.st='calm'; z.t=0; o?.setTint?.(0xffffff); } }
  /* C3-3 คริสตัล: เส้นเตือน 8 ทิศ 1 วิ → เศษแก้ววิ่งตามเส้น ทะลุมอน · 1 ชุดโดนตัวละครั้ง */
  floorLines(z,k){ const g=z.g,K=FLOOR.crystal; if(!g?.clear)return; g.clear(); for(const [w,a] of [[K.hit*1.5,.1],[3,.6]]){ g.lineStyle?.(w,z.look.warn,a*(.5+.5*k)); for(let i=0;i<K.n;i++){ const q=z.a+i*TAU/K.n,c=Math.cos(q),s=Math.sin(q); g.beginPath?.(); g.moveTo?.(z.x+c*34,z.y+s*34); g.lineTo?.(z.x+c*K.reach*Math.min(1,k*1.6),z.y+s*K.reach*Math.min(1,k*1.6)); g.strokePath?.(); } } }
  floorShoot(z){ z.g?.clear?.(); z.fly=34; z.hit=false; z.got=new Set(); z.shots.forEach((o,i)=>o.setRotation?.(z.a+i*TAU/z.shots.length)); this.burst?.(z.x,z.y,z.look.col); const p=this.player; if(this.dist(p.x,p.y,z.x,z.y)<520&&typeof Sfx!=='undefined')Sfx.orderCue?.('arena_warn',.3,.4); this.floorShards(z,0); }
  floorShards(z,dt){ const K=FLOOR.crystal,p=this.player,es=this.enemies.getChildren(),d=z.fly+=K.speed*dt,end=d>=K.reach; z.shots.forEach((o,i)=>{ const q=z.a+i*TAU/K.n,x=z.x+Math.cos(q)*d,y=z.y+Math.sin(q)*d; o.setPosition(x,y).setVisible(!end); if(!z.hit&&this.dist(p.x,p.y,x,y)<K.hit){ z.hit=true; this.floorHurt(); }
      for(const e of es.slice())if(e.active&&!z.got.has(e)&&this.dist(e.x,e.y,x,y)<K.hit+8){ z.got.add(e); this.floorHit(e); } });
    if(end){ z.fly=0; z.hit=false; z.got=null; z.a=Math.random()*TAU; } }
  /* ---- จุดน่าแวะ: กองโหล 3 · แท่นบัฟ 1 · รังสมบัติ 1 (ตั้งแต่ C1-2) ---- */
  poiTick(F,dt,off){ const w=this.waveIndex|0,p=this.player; if(this.mode==='wave'&&F.wave!==w){ F.wave=w; F.plan=(POI.plan[w]||[]).filter(q=>q[0]!=='nest'||(this.stageIndex|0)>=POI.nestFrom).slice(); F.wait=POI.delay; }
    if(off){ for(const P of F.poi)P.g?.setVisible?.(false); return; }
    if(F.plan?.length&&(F.wait-=dt)<=0){ const q=F.plan.shift(); F.wait=1.5; this.poiMake(F,q[0],q[1]); }
    for(const P of F.poi.slice()){ P.g?.setVisible?.(true); if(P.k==='nest')this.poiNest(F,P,dt); else this.poiRing(P,.35); } }
  poiMake(F,k,gift){ const [x,y]=this.floorSpot(POI.dist[0],POI.dist[1],true,230),P={k,x,y,gift,t:0,vis:[],left:0,col:POI_LOOK[k].col,r:POI_LOOK[k].r}; P.g=this.camWorld(this.add.graphics().setDepth(-99320)); P.vis.push(P.g);
    const img=(key,px,dy,dp)=>{ if(!this.realTex?.(key))return null; const o=this.camWorld(this.add.image(x,y+dy,key).setDepth(dp??y+dy)); o.setDisplaySize(px,px*(o.height||1)/(o.width||1)); P.vis.push(o); return o; };
    if(k==='jar'){ for(let i=0;i<POI.jars;i++){ const c=this.spawnCrate(); if(!c)continue; const a=-Math.PI/2+i*TAU/POI.jars; c.setPosition(x+Math.cos(a)*34,y+Math.sin(a)*24); if(this.iso)c.setDepth(c.y); c._pile=P; P.left++; } if(!P.left){ this.poiGone(P); return null; } }
    else { img('nest_eggs',120,6,y-8); P.box=img('gift',62,-12,y+4); P.guards=[]; P.need=0; }
    F.poi.push(P); if(this.dist(this.player.x,this.player.y,x,y)<1500)this.floatText?.(this.player.x,this.player.y-84,POI_LOOK[k].call,P.col); return P; }
  poiGone(P){ if(!P||P.gone)return; P.gone=true; for(const o of P.vis){ this.tweens?.killTweensOf?.(o); o.destroy?.(); } P.vis=[]; const L=this._flo?.poi,i=L?L.indexOf(P):-1; if(i>=0)L.splice(i,1); }
  poiRing(P,a,k){ const g=P.g; if(!g?.clear)return; const pulse=.5+.5*Math.sin((this.elapsed||0)*4); g.clear(); g.fillStyle?.(P.col,.08+.06*pulse); g.fillCircle?.(P.x,P.y,P.r); g.lineStyle?.(4,P.col,a+.35*pulse); g.strokeCircle?.(P.x,P.y,P.r);
    if(k>0){ g.lineStyle?.(8,0xffffff,.9); g.beginPath?.(); g.arc?.(P.x,P.y,P.r-8,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,k),false); g.strokePath?.(); } }
  /* โหลแตกครบกอง = ของแถม 1 อย่าง: EXP / หัวใจ / ไอเทมสนาม (ให้ไม่ได้ = EXP) */
  poiJar(P,x,y){ if(!P||P.gone||--P.left>0)return; this.poiGone(P); const pool=this.fieldItemPool?.()||[]; let ok=false;
    if(P.gift==='heart')ok=!!this.dropHeal?.(P.x,P.y,'mini'); else if(P.gift==='item'&&pool.length&&!this._fItem)ok=!!this.fieldItemDrop?.(P.x,P.y,pool[Math.floor(Math.random()*pool.length)]);
    if(!ok)for(let i=0;i<POI.orbs;i++)this.dropOrb(P.x+Math.cos(i)*30,P.y+Math.sin(i)*24,3+(this.stageIndex|0)); this.vfxHitRing?.(P.x,P.y,P.col,true); Sfx.clear?.(); }
  poiNest(F,P,dt){ const p=this.player; this.poiRing(P,.5);
    if(!P.on){ if(this.dist(p.x,p.y,P.x,P.y)>POI.wake)return; P.on=true; P.need=POI.mobs; P.elite=1; P.time=0; this.showBanner?.('👑 Guarded nest!','Defeat the '+(POI.mobs+1)+' guards to open the gear box',1700); }
    P.time+=dt; P.acc=(P.acc||0)-dt; if((P.need||P.elite)&&P.acc<=0&&P.time<8){ P.acc=.12; const sf=this._sigForce; this._sigForce=true; try{ const e=P.elite?this.spawnElite?.(false,true):this.spawnEnemy?.(P.need%3?'basic':'fast');
        if(e){ if(P.elite){ P.elite=0; this.eliteUp?.(e); } else P.need--; const a=P.guards.length*TAU/(POI.mobs+1),[x,y]=typeof inMapPt==='function'?inMapPt(P.x+Math.cos(a)*105,P.y+Math.sin(a)*90):[P.x,P.y]; e.setPosition?.(x,y); e._nest=P; P.guards.push(e); this.emergeFoe?.(e,'ground'); } }finally{ this._sigForce=sf; } }
    const live=P.guards.filter(e=>e.active&&e._nest===P).length; if(live||((P.need||P.elite)&&P.time<8))return; if(!P.guards.length){ P.on=false; return; }
    this.poiGone(P); { const g=this.spawnLoot(P.x,P.y); if(g)g._up=1; } this.burst?.(P.x,P.y,P.col); this.vfxHitRing?.(P.x,P.y,P.col,true); this.screenShake?.(140,.005); Sfx.chestWin?.(); this.floatText?.(P.x,P.y-60,'🎁 Nest cleared!',P.col); }
  poiTarget(){ const F=this._flo,p=this.player; if(!F||F.off||!p)return null; let b=null,bd=POI.arrow; for(const P of F.poi){ if(P.on)continue; const d=this.dist(p.x,p.y,P.x,P.y); if(d<bd){ bd=d; b=P; } } return b; }
  /* v8.3.221 เจ้าของ: Elite ทั่วไปถึกและแรงขึ้น (C1-1 เท่าเดิม) · _tough คูณตาม เพื่อให้ eliteBig ถอดค่าเดิมได้ถูก */
  eliteUpOn(){ const si=this.stageIndex|0; return !!this.usesStoryBudget?.()&&si>=1&&si<15; }
  eliteUp(e){ if(!e||this._noEliteUp||!this.eliteUpOn())return e; const ch=Math.floor((this.stageIndex|0)/5),k=ELITE_UP.hp[ch]/ELITE_TOUGH[ch]; e.hp*=k; e.maxhp=e.hp; e._tough=(e._tough||1)*k; e.dmg=Math.round((e.dmg||0)*ELITE_UP.dmg); e._dmgUp=ELITE_UP.dmg; return e; }
  /* v8.3.221 เจ้าของ: มาตรความหิว — เลือดเต็มสบาย ๆ นาน = มอนดุขึ้นและ Sugar มากขึ้น · Chapter 2–3 ตั้งแต่ต้นด่าน · ตอนสู้บอสหยุดทั้งหมด (รวมการลดฮีล) */
  hungerOn(){ const si=this.stageIndex|0; return si>=HUNGER.stage&&si<15&&!!this.usesStoryBudget?.()&&!this._gateRun&&!this._mouthRed&&!this._dream; }
  hungerMax(){ return (this.stageDiff||1)===1&&HUNGER.ramp[this.stageIndex|0]||HUNGER.max; }
  hungerLv(){ const H=this._hgr; return H&&this.mode!=='boss'&&this.hungerOn()?H.lv:0; }
  hungerMul(k){ return 1+(HUNGER[k]||0)*this.hungerLv(); }
  hungerTick(dt){ const p=this.player; if(!p||!this.hungerOn()){ this.hungerHeraldClear?.(); this._hgr=null; return; }
    const H=this._hgr||(this._hgr={lv:0,t:0,down:0,hp:p.hp,max:p.maxhp,sugar:this.sugarRun||0,frac:0,peak:0,sum:0,sec:0});
    const grow=Math.max(0,p.maxhp-H.max),from=H.hp+grow,half=p.maxhp*HUNGER.healFrom;   /* ฮีลทุกทาง: ส่วนที่อยู่เหนือครึ่งหลอดเหลือ 60% · เลือดที่ได้จาก HP สูงสุดเพิ่มไม่โดนหัก */
    if(p.hp>from&&this.mode!=='boss'){ const b=Math.max(from,half); if(p.hp>b)p.hp=b+(p.hp-b)*HUNGER.heal; }
    const gain=(this.sugarRun||0)-H.sugar; if(gain>0&&this.hungerLv()>0){ H.frac+=gain*HUNGER.sugar*H.lv; const n=Math.floor(H.frac); if(n>0){ H.frac-=n; this.sugarStage=(this.sugarStage||0)+n; this.sugarRun=(this.sugarRun||0)+n; if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); } }
    H.hp=p.hp; H.max=p.maxhp; H.sugar=this.sugarRun||0;
    if(this.mode!=='wave'&&this.mode!=='mini'){ this.hungerHeraldClear?.(); return; }
    this.hungerHerald?.(H,dt);
    const f=p.hp/Math.max(1,p.maxhp); H.sec+=dt; H.sum+=H.lv*dt; H.down=Math.max(0,H.down-dt);
    if(f<HUNGER.lo){ H.t=0; if(H.lv>0&&H.down<=0){ H.lv--; H.down=HUNGER.downEvery; this.floatText?.(p.x,p.y-70,'The swarm calms down',0x9fe0ff); } return; }
    if(f<=HUNGER.hi||H.lv>=this.hungerMax()){ H.t=0; return; }
    H.t+=dt; if(H.t<HUNGER.up)return; H.t=0; H.lv++; H.peak=Math.max(H.peak,H.lv);
    if(!Save.data.hungerSeen){ Save.data.hungerSeen=true; Save.save?.(); this.showBanner?.('👹 The swarm is getting hungry','Stay healthy and monsters grow fiercer — but you earn more Sugar',2600); }
    else this.floatText?.(p.x,p.y-70,'👹 Hunger '+H.lv+' · Sugar +'+Math.round(H.lv*HUNGER.sugar*100)+'%',0xffa04a);
    Sfx.orderCue?.('quest_focus',.25,.5); }
  hungerHerald(H,dt){ const C=HUNGER_HERALD,q=H.her; if(q){ q.t-=dt; if(!q.e.active||q.e._hgrH!==q.id){ H.her=null; H.herT=C.again; return; }
      const e=q.e,g=q.g,r=Math.max(30,(e.displayWidth||60)*.62); g.clear?.(); g.lineStyle?.(5,0xff5a3d,.95); g.beginPath?.(); g.arc?.(e.x,e.y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,q.t/C.sec)); g.strokePath?.();
      if(q.t<=0){ e._hgrH=0; g.destroy?.(); H.her=null; H.herT=C.again; this.floatText?.(e.x,e.y-60,'It feeds the swarm!',0xff8a5a); } return; }
    if(this.mode!=='wave'||H.lv<this.hungerMax()){ H.herT=Math.max(H.herT||0,C.after); return; } H.herT=(H.herT??C.after)-dt; if(H.herT>0)return;
    const e=this.spawnElite?.(false); if(!e){ H.herT=3; return; } this.eliteAffixRoll?.(e,1); e.spd=Math.round((e.spd||48)*C.spd); e.tintColor=0xff8a6a; e.setTint?.(0xff8a6a); e._hgrH=H.herN=(H.herN||0)+1; { const id=e._hgrH; this.specialFoeArt?.(e,'ravenous_one',150,()=>e._hgrH===id); }   /* ใบ 152 */ H.her={e,id:e._hgrH,t:C.sec,g:this.camWorld?.(this.add.graphics().setDepth(90010))||{}};
    this.showBanner?.('👹 The Ravenous One','Beat it before the ring runs out to calm the swarm',2200); Sfx.bossWarn?.(); }
  hungerHeraldDown(e){ const H=this._hgr,q=H?.her; if(!q||q.e!==e||e._hgrH!==q.id)return; const C=HUNGER_HERALD,n=C.sugar[Math.min(2,Math.floor((this.stageIndex|0)/5))]; e._hgrH=0; q.g.destroy?.(); H.her=null; H.herT=C.after; H.lv=Math.min(H.lv,C.to,this.hungerMax()-2); H.t=0; H.sugar=(this.sugarRun||0)+n; this.sugarStage=(this.sugarStage||0)+n; this.sugarRun=(this.sugarRun||0)+n; this.floatText?.(e.x,e.y-60,'The swarm calms down · +'+n+' Sugar',0x9fe0ff); }
  hungerHeraldClear(){ const q=this._hgr?.her; if(q){ q.g.destroy?.(); if(q.e)q.e._hgrH=0; this._hgr.her=null; } }
  /* แถบเล็กมุมซ้ายใต้แถบเลเวล: 👹 + 5 ช่อง · ช่องถัดไปเติมตามเวลา */
  hungerHud(g){ const H=this._hgr,on=!!(H&&g&&this.barG?.visible&&this.hungerOn()&&this.mode!=='boss'&&!this.bossName?.visible); let t=this._hgT; if(!on){ t?.active&&t.setVisible(false); return; }
    if(!t?.active){ t=this._hgT=this.add.text(0,0,'👹',{fontSize:'12px'}).setOrigin(.5).setScrollFactor(1).setDepth(52); this.camUI?.(t); }
    const x=8,y=43; t.setPosition(x+12,y+9).setVisible(true); g.fillStyle(0x171320,.75).fillRoundedRect(x,y,26+this.hungerMax()*10,18,8);
    for(let i=0;i<this.hungerMax();i++){ const px=x+23+i*10,k=i<H.lv?1:i===H.lv?H.t/HUNGER.up:0; g.fillStyle(0xffffff,.16).fillRoundedRect(px,y+5,8,8,2); if(k>0)g.fillStyle([0xffd166,0xffb04a,0xff8a3d,0xff6238,0xff3d3d][i],i<H.lv?1:.55).fillRect(px,y+5+8*(1-k),8,8*k); } }
  /* v8.3.203 Sticky Mochi */
  stickyBusy(){ const o=this.waveObjective; return !!(this._lure||this._srEv||this._stack||(o&&!o.done&&o.type!=='survive')); }
  stickyTick(dt){ const R=this._sticky; if(R){ this.stickyRun(R,dt); return; }
    if(!SM_ON||this._smDone||this.state!=='play'||this.mode!=='wave'||!this.usesStoryBudget?.()||this._replayMeter||(this.stageIndex||0)<SM_FROM)return;
    if(this._smWave!==this.waveIndex){ this._smWave=this.waveIndex; this._smClock=0; this._smAt=Math.random()<SM_CHANCE?SM_AT[0]+Math.random()*(SM_AT[1]-SM_AT[0]):null; }
    if(this._smAt==null||this.stickyBusy())return; this._smClock+=dt; if(this._smClock<this._smAt)return; this._smAt=null; this.stickyStart(); }
  stickyStart(){ this._smDone=true; this._sticky={left:SM_DUR,t:0,blobs:[],g:this.camWorld(this.add.graphics().setDepth(90019))}; this.showBanner?.('🍡 Sticky Mochi!','Foes squash together. Pop the big ones for +'+Math.round((SM_XP-1)*100)+'% EXP',1900); Sfx.a32?.('affix_spawn',.5,.2); return this._sticky; }
  stickyOk(e){ if(!e||!e.active||e.isBoss||e.isMini||e.isElite||e.isDummy||e._afx||e._artOv||e._aura||e.bomber||e.siege||!(e.maxhp>0)||(e.hp||0)<=0)return false;
    if(e._waveObjectiveTarget||e._goldMochi||e._fogWraith||e._wispRaider||e._hcTag||e._goTo||e._memoryToken||e._eventCourier||e._mimic||e._bloat||e._gpFoe||e._breach||e._llMoth||e._seedCarrier||e._hhPow||e._hhMin||e._hhKid)return false;
    const id=e._c1SpawnId; if(id!=null&&[e._c1Split,e._c1Spore,e._c1Miner,e._c1Pinata,e._c1Healer].includes(id))return false; if((this.time?.now||0)<(e._emergeUntil||0))return false;
    const d=this._c1Combat; return !(d&&(d.loot?.has?.(e)||d.sit?.marks?.has?.(e)||(d.command?.followers||[]).some(f=>f.enemy===e))); }
  stickyLive(q){ return !!(q.e.active&&q.e._smId===q.id); }
  stickyRun(R,dt){ if(this.mode!=='wave'||this.state==='menu'){ this.stickyEnd(); return; } if(this.state!=='play'||!this.player)return;
    R.left-=dt; R.t-=dt; R.blobs=R.blobs.filter(q=>{ if(this.stickyLive(q))return true; q.lab?.destroy?.(); return false; });
    if(R.left>0&&R.t<=0&&!this.stickyBusy()){ R.t=SM_TICK; this.stickyMerge(R); }
    if(R.left<=0&&!R.blobs.length){ this.stickyEnd(); return; } this.stickyDraw(R); }
  stickyMerge(R){ const L=(this.enemies?.getChildren?.()||[]).filter(e=>!e._smId&&this.stickyOk(e)),near=(b,n)=>L.filter(o=>o!==b&&o.active&&!o._smId&&this.dist(o.x,o.y,b.x,b.y)<SM_R+(b.displayWidth||0)*.25).sort((p,q)=>this.dist(p.x,p.y,b.x,b.y)-this.dist(q.x,q.y,b.x,b.y)).slice(0,n);
    if(R.blobs.length<SM_BLOBS){ let best=null; for(const e of L){ if(e.shooter||e.acid||R.blobs.some(q=>q.e._smN<SM_MAX&&this.dist(q.e.x,q.e.y,e.x,e.y)<SM_R*2.5))continue; const n=near(e,6).length; if(n>=2&&(!best||n>best.n))best={e,n}; } if(best)this.stickySeed(R,best.e); }
    for(const q of R.blobs){ const room=SM_MAX-q.e._smN; if(room>0)for(const o of near(q.e,1))this.stickyEat(q,o); } }
  stickySeed(R,e){ const id=this._smSeq=(this._smSeq||0)+1; e._smId=id; e._smN=1; e._smSpd=e.spd; e._smDmg=e.dmg; e._smXp=e.xp||0; e._smScale=e.baseScale||e.scaleX||1; e.hp*=SM_HP; e.maxhp*=SM_HP; e.tintColor=SM_TINT; e.setTint?.(SM_TINT);
    const q={e,id,lab:this.camWorld(this.add.text(e.x,e.y,'',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'15px',color:'#ffd6ea',stroke:'#4a1230',strokeThickness:4}).setOrigin(.5,1).setDepth(94000))}; R.blobs.push(q); return q; }
  stickyEat(q,o){ const e=q.e; e._smN++; e.hp+=o.hp*SM_HP; e.maxhp+=o.hp*SM_HP; e._smXp+=o.xp||0; e.xp=e._smXp*SM_XP; const n=e._smN-1; e.spd=e._smSpd*Math.max(.55,1-SM_SLOW*n); e.dmg=Math.round((e._smDmg||10)*(1+SM_DMG*n)); e.baseScale=e._smScale*Math.sqrt(1+SM_GROW*n); e.setScale?.(e.baseScale);
    this.vfxSpawnPoof?.(o.x,o.y); this.clearObjectiveTargetFx?.(o); if(o._aura){ o._aura.destroy?.(); o._aura=null; } this.stopEnemyPresentation?.(o); o.setActive(false); o.setVisible(false); if(o.body)o.body.enable=false;
    q.lab?.setText?.('×'+e._smN+(e._smN>=SM_MAX?' MAX':'')); Sfx.a21?.('hit_mochi',.18,.12); }
  /* ก้อนแตก: นับ KO + Sugar แทนทุกตัวที่อยู่ข้างใน · EXP ×1.5 อยู่ใน e.xp แล้ว · เต็ม 12 ตัว = กล่อง 1 ใบต่อเหตุการณ์ */
  stickyPop(e){ const n=e._smN||0; e._smId=0; e._smN=0; if(n<2)return; const m=n-1; this.stageKills=(this.stageKills||0)+m; this.kills=(this.kills||0)+m; this.sugarStage=(this.sugarStage||0)+m; this.sugarRun=(this.sugarRun||0)+m;
    this.burst?.(e.x,e.y,SM_TINT); this.floatText?.(e.x,e.y-60,'🍡 Pop ×'+n+'!',0xffd6ea); Sfx.a32?.('splitter_pop',.5,.12); if(n>=6)this.screenShake?.(160,.006);
    const R=this._sticky; if(n>=SM_MAX&&R&&!R.box){ R.box=true; this._lootMinRare=true; try{ const g=this.spawnLoot?.(e.x,e.y-10,2); if(g)this.lootHold?.(g,1800); }catch(err){} this._lootMinRare=false; this.showBanner?.('🎁 Giant Mochi popped!','Gear box dropped',1400); } }
  stickyDraw(R){ const g=R.g; g?.clear?.(); for(const q of R.blobs){ const e=q.e,w=Math.max(40,(e.displayWidth||50)*.7); if(e.tintColor!==SM_TINT){ e.tintColor=SM_TINT; e.setTint?.(SM_TINT); } g?.lineStyle?.(3,e._smN>=SM_MAX?0xffe08a:SM_TINT,.85); g?.strokeEllipse?.(e.x,e.y+(e.displayHeight||50)*.3,w,w*.45); q.lab?.setPosition?.(e.x,e.y-(e.displayHeight||50)*.45-4); } }
  stickyEnd(){ const R=this._sticky; if(!R)return; this._sticky=null; for(const q of R.blobs)q.lab?.destroy?.(); R.g?.destroy?.(); }
  crownRootEventTick(dt){ const L=this._lure; if(L){ this.crownRootRun(L,dt); return; } if(!CR_EVENT_ON||this.state!=='play'||this.mode!=='wave'||this.recipeMode||this.riftMode||this.bossRush||this._replayMeter||this._inTutorial||(this.stageIndex||0)<CR_EVENT_FROM)return;
    if(this._crWave!==this.waveIndex){ this._crWave=this.waveIndex; this._crClock=0; const ch=CR_EVENT_CHANCE[this.stageIndex===CR_EVENT_HOME?1:0]; this._crAt=Math.random()<ch?CR_EVENT_AT[0]+Math.random()*(CR_EVENT_AT[1]-CR_EVENT_AT[0]):null; }
    if(this._crAt==null||this._srEv||this._harv||this._sticky||this.waveObjective?.type==='cleanAir')return; this._crClock+=dt; if(this._crClock<this._crAt)return; this._crAt=null; this.spawnCrownRoot(); }
  /* v8.3.269 เจ้าของ: Seasonal Harvest เป็นเหตุการณ์สุ่มในด่าน · 20 วิ ฤดูเดียว · มอนที่ล้มทิ้งกลีบ เก็บครบ 12 = Twist Cream + Sugar */
  harvestEventTick(dt){ const H=this._harv; if(H){ this.harvestEventRun(H,dt); return; } if(!HS_EVENT_ON||this.state!=='play'||this.mode!=='wave'||this.recipeMode||this.riftMode||this.bossRush||this._replayMeter||this._inTutorial||(this.stageIndex||0)<HS_EVENT_FROM)return;
    if(this._hsWave!==this.waveIndex){ this._hsWave=this.waveIndex; this._hsClock=0; const ch=HS_EVENT_CHANCE[this.stageIndex===HS_EVENT_HOME?1:0]; this._hsAt=Math.random()<ch?HS_EVENT_AT[0]+Math.random()*(HS_EVENT_AT[1]-HS_EVENT_AT[0]):null; }
    if(this._hsAt==null||this._srEv||this._lure||this._sticky||this.waveObjective?.type==='cleanAir'||this.smapWalking?.())return; this._hsClock+=dt; if(this._hsClock<this._hsAt)return; this._hsAt=null; this.harvestEventStart(); }
  harvestEventStart(idx=Math.floor(Math.random()*4)){ this.harvestEventClear(); const info=this.seasonInfo(idx),P=this.player,H=this._harv={idx,info,n:0,left:HS_EVENT_DUR,drops:[],txt:this.camWorld(this.add.text(P.x,P.y-104,'',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'15px',color:'#fff3b8',stroke:'#2a1608',strokeThickness:4}).setOrigin(.5).setDepth(90041))};
    this.showBanner?.(info.emoji+' '+info.name.split(' ')[0]+' Harvest!','Defeat monsters and grab '+HS_EVENT_NEED+' petals in '+HS_EVENT_DUR+'s',1700); this.screenFlash?.(info.color,.16,320); this.vfxHitRing?.(P.x,P.y,info.color,true); this.a12?.('a18_mission_impact',.4,.3); return H; }
  harvestKill(e){ const H=this._harv; if(!H||e.isBoss||e.isMini||e.isDummy)return; if(H.drops.length>=24)H.drops.shift().img?.destroy(); const img=this.artSpr?.('msn71_petals',e.x,e.y,28,H.idx%4,{sig:false})||this.camWorld(this.add.circle(e.x,e.y,9,H.info.color,.95)); img.setDepth(e.y+2); this.tweens?.add?.({targets:img,angle:{from:-15,to:15},duration:600,yoyo:true,repeat:-1}); H.drops.push({x:e.x,y:e.y,v:e.isElite?3:1,img}); }
  harvestEventRun(H,dt){ if(this.mode!=='wave'||this.state==='menu'){ this.harvestEventClear(); return; } const P=this.player; if(this.state!=='play'||!P)return; H.left-=dt;
    for(let i=H.drops.length-1;i>=0;i--){ const d=H.drops[i],dd=this.dist(P.x,P.y,d.x,d.y); if(dd<130&&dd>1){ const k=Math.min(dd,420*dt); d.x+=(P.x-d.x)/dd*k; d.y+=(P.y-d.y)/dd*k; d.img.setPosition(d.x,d.y); } if(dd<36){ H.drops.splice(i,1); this.tweens?.killTweensOf?.(d.img); d.img.destroy(); H.n+=d.v; this.sugarStage+=d.v; this.sugarRun+=d.v; if(H.n%3===0)this.a12?.('a18_mission_impact',.12,.2); } }
    H.txt.setPosition(P.x,P.y-104).setText(H.info.emoji+' '+Math.min(HS_EVENT_NEED,H.n)+'/'+HS_EVENT_NEED+' · '+Math.max(0,Math.ceil(H.left))+'s');
    if(H.n>=HS_EVENT_NEED){ const si=this.stageIndex||0,su=8+si*2; this.sugarStage+=su; this.sugarRun+=su; if(this.runSugarTxt)this.runSugarTxt.setText('🍬 '+this.sugarRun); const g=this.spawnCurrencyDrop?.(P.x+40,P.y-30,'transmute'); if(g&&typeof g==='object'){ g.forgeQuantity=1; this.lootHold?.(g,1400); }
      this.showBanner?.(H.info.emoji+' Harvest full!','Sugar +'+su+' and Twist Cream',1500); this.c24Fx?.('vfx_c24_trial_pass',P.x,P.y,190,{tint:H.info.color}); this.vfxHitRing?.(P.x,P.y,H.info.color,true); this.a12?.('a18_double_clear',.45,.3); this.harvestEventClear(); }
    else if(H.left<=0){ this.floatText?.(P.x,P.y-90,H.info.emoji+' Harvest over · 🍬 +'+H.n,H.info.color); this.harvestEventClear(); } }
  harvestEventClear(){ const H=this._harv; if(!H)return; this._harv=null; H.txt?.destroy?.(); for(const d of H.drops){ this.tweens?.killTweensOf?.(d.img); d.img?.destroy?.(); } }
  spawnCrownRoot(){ this.clearCrownRoot(); const q=this.objectivePosition(0,1,380,520); this._lure={x:q.x,y:q.y,st:'wake',t:0,tx:q.x,ty:q.y,left:CR_EVENT_DUR,kills:0,trail:[],close:false,g:this.camWorld(this.add.graphics().setDepth(90020))};
    this.a94Once?.('cr94_warn_crack',q.x,q.y,150,{depth:q.y-2}); this.a12?.('a22_root_warn',.38,.18); this.screenShake?.(240,.006); const P=this.player; this.floatText?.(P.x,P.y-90,'⚠️ Something burrows toward you…',0xd56bff); return this._lure; }
  crownRootRun(L,dt){ if(this.mode!=='wave'||this.state==='menu'){ this.clearCrownRoot(); return; } if(this.state!=='play'||!this.player)return;
    if(L.st==='wake'){ L.t+=dt; if(L.t>=CR_EVENT_WARN){ L.st='burrow'; L.t=0; this.showBanner?.('🐛 Crown Root!','It hunts you — dodge, and let it crush the monsters',1800); } return; }
    L.left-=dt; if(L.left<=0&&L.st==='burrow'){ this.crownRootLeave(L); return; } this.crownRootTickHead(L,dt); this.a22RootLoop?.(); }
  crownRootLeave(L){ this.burst?.(L.x,L.y,0x8a5a3a); this.floatText?.(L.x,L.y-60,'🐛 The root burrows away'+(L.kills?' · '+L.kills+' crushed':''),0xd7b8ff); this.clearCrownRoot();
    if(this._rel?.rootpact){ if(typeof Save!=='undefined')Save.addCurrency?.('recipeink',1); const rc=this._runCurrency||(this._runCurrency={}); rc.recipeink=(rc.recipeink||0)+1; this.floatText?.(this.player.x,this.player.y-90,'🌱 Root Pact · +1 Recipe Ink',0x9cff6b); } }
  clearCrownRoot(){ if(typeof Sfx!=='undefined')Sfx.eventLoopStop?.('a22_root_burrow'); const L=this._lure; if(!L)return; if(typeof VoiceActing!=='undefined')VoiceActing.stop(L); this._lure=null; if(L.g?.active)L.g.destroy(); }
  crownRootTickHead(L,dt){ const P=this.player,si=this.stageIndex||0; L.t+=dt;
    if(L.st==='burrow'){ const d=this.dist(L.x,L.y,P.x,P.y),sp=(165+si*4)*(this.rpMul?.('rootFast')||1); if(d>1){ L.x+=(P.x-L.x)/d*Math.min(d,sp*dt); L.y+=(P.y-L.y)/d*Math.min(d,sp*dt); } L.trail.push({x:L.x,y:L.y,a:1}); if(L.trail.length>18)L.trail.shift();
        if(d<CR_LOCK_D||L.t>CR_LOCK_T){ L.st='warn'; L.t=0; L.tx=P.x; L.ty=P.y; L.close=false; L.warn=CR_WARN; this.a94Once?.('cr94_warn_crack',L.tx,L.ty,150,{depth:L.ty-2}); this.a12?.('a22_root_warn',.38,.18)||Sfx.orderCue?.('wave_start',.3,.4); } }
      else if(L.st==='warn'){ const kk=Math.min(1,dt*7); L.x+=(L.tx-L.x)*kk; L.y+=(L.ty-L.y)*kk;
        (this.enemies?.getChildren?.()||[]).forEach(e=>{ if(!e||!e.active||e.isBoss||e.isMini||e.isElite||e.isDummy)return; const d=this.dist(e.x,e.y,L.tx,L.ty); if(d>CR_PULL_R||d<20)return; e.knock=Math.max(e.knock||0,.08); e.setVelocity?.((L.tx-e.x)/d*150,(L.ty-e.y)/d*150); });   /* (2) วงดูดมอน */
        if(L.t>=L.warn-CR_PERFECT&&this.dist(P.x,P.y,L.tx,L.ty)<75)L.close=true;
        if(L.t>=L.warn){ L.st='strike'; L.t=0; L.hold=.75; this.crownRootStrike(L); } }
      else if(L.st==='strike'&&L.t>=(L.hold||.75)){ L.st='burrow'; L.t=0; }
    for(const q of L.trail)q.a=Math.max(0,q.a-dt*1.6); this.drawCrownRoot(L); }
  crownRootStrike(L){ const x=L.tx,y=L.ty,P=this.player,si=this.stageIndex||0; this.a12?.('a22_root_strike',.44,.15); L._strikeArt=!!this.a94Once?.('cr94_strike',x,y+10,120,{depth:y+6}); this.screenShake?.(220,.01); this.hitStop?.(40); this.burst?.(x,y,0x8a5a3a);
    if(this.add?.circle)for(let k=0;k<2;k++){ const r=this.camWorld(this.add.circle(x,y,30,0xd56bff,0).setStrokeStyle(7-k*2,0xffd0ff,1).setDepth(90000)); this.tweens.add({targets:r,scale:4+k*1.5,alpha:0,duration:480,delay:k*70,ease:'Cubic.out',onComplete:()=>r.destroy()}); }
    const out=!P||this.dist(P.x,P.y,x,y)>=75; if(!out)this.hurtPlayer?.(Math.round(10+si*1.6));
    else if(L.close){ this.a12?.('a22_perfect_dodge',.38,.2); this.a22Voice?.('vo_ruby_perfect',()=>this._lure===L,L,'perfect'); L.hold=1.6; this.hitStop?.(140); this.screenFlash?.(0xe0b3ff,.35,220); const b=3; this.sugarStage=(this.sugarStage||0)+b; this.sugarRun=(this.sugarRun||0)+b; this.a94Badge?.('fb94_perfect_badge',P.x,P.y-80,170); this.floatText?.(P.x,P.y-80,'✨ Perfect dodge! 🍬+'+b,0xffe08a); }   /* (3) */
    let n=0; (this.enemies?.getChildren?.()||[]).slice().forEach(e=>{ if(!e||!e.active||e.isBoss||e.isDummy||this.dist(e.x,e.y,x,y)>=CR_HIT_R)return; const hard=e.isElite||e.isMini; this.damage?.(e,(e.maxhp||20)*(hard?.3:1.2),e.x,e.y); if(!hard&&(!e.active||e.hp<=0))n++; });
    L.kills=(L.kills||0)+n; if(n>0){ this.sugarStage=(this.sugarStage||0)+n; this.sugarRun=(this.sugarRun||0)+n; if(n>1){ this.a12?.('a22_root_combo',.3,.16); this.a94Badge?.('fb94_combo_badge',x,y-110,170); } this.floatText?.(x,y-110,(n>1?'🐛 Root combo ×'+n+'  ':'🐛 ')+'🍬+'+n,0xd56bff); }   /* รากฆ่ามอน = 🍬 */
  }
  drawCrownRoot(L){ const g=L.g; if(!g?.active)return;
    if(this.realTex?.('cr94_burrow')){ if(!L.spr?.active){ L.spr=this.a94Loop('cr94_burrow',L.x,L.y,64); if(L.spr)g.once?.('destroy',()=>L.spr?.destroy?.()); } const show=L.st==='burrow'||L.st==='warn'; if(L.spr){ L.spr.setPosition(L.x,L.y+8).setDepth(L.y+4).setVisible(show); }
      g.clear(); for(const q of L.trail)if(q.a>0){ g.fillStyle(0x5a3a22,.35*q.a).fillEllipse(q.x,q.y+6,26,10); } if(L.st==='strike'&&!L._strikeArt){} else return; }   /* v8.2.86 ใบ 94: หัวรากมุด/รอยเตือน/รากพุ่ง = ภาพจริง */
    g.clear(); const t=(this.time?.now||0)/1000;
    for(const q of L.trail)if(q.a>0){ g.fillStyle(0x5a3a22,.35*q.a).fillEllipse(q.x,q.y+6,26,10); }
    if(L.st==='burrow'||L.st==='warn'){ const bob=Math.sin(t*14)*2; g.fillStyle(0x3a2414,.9).fillEllipse(L.x,L.y+4,46,20); g.fillStyle(0x7a5232,1).fillEllipse(L.x,L.y+bob,34,16); g.fillStyle(0xd56bff,.5+.3*Math.sin(t*9)).fillCircle(L.x,L.y-4+bob,4); }
    if(L.st==='warn'){ const k=Math.min(1,L.t/.9),r=30+60*k; g.lineStyle(3,0xff4d6d,.5+.5*k); for(let i=0;i<7;i++){ const a=i/7*Math.PI*2+.3; g.beginPath(); g.moveTo(L.tx,L.ty); g.lineTo(L.tx+Math.cos(a)*r*.55,L.ty+Math.sin(a)*r*.35+3); g.lineTo(L.tx+Math.cos(a+.15)*r,L.ty+Math.sin(a+.15)*r*.6); g.strokePath(); } g.lineStyle(2,0xff4d6d,.3+.4*k).strokeEllipse(L.tx,L.ty,150,84); }
    if(L.st==='strike'){ const k=Math.min(1,L.t/.12),f=L.t>.5?Math.max(0,1-(L.t-.5)/.25):1; for(let i=0;i<5;i++){ const a=-Math.PI/2+(i-2)*.32,h=(70+i%2*30)*k*f; g.lineStyle(14-Math.abs(i-2)*3,0x6b3f22,1); g.beginPath(); g.moveTo(L.tx+(i-2)*10,L.ty+4); g.lineTo(L.tx+(i-2)*10+Math.cos(a)*h*.5,L.ty+Math.sin(a)*h); g.strokePath(); g.lineStyle(3,0xd56bff,.8); g.beginPath(); g.moveTo(L.tx+(i-2)*10,L.ty); g.lineTo(L.tx+(i-2)*10+Math.cos(a)*h*.45,L.ty+Math.sin(a)*h*.9); g.strokePath(); } g.fillStyle(0x2a1810,.8*f).fillEllipse(L.tx,L.ty+6,90,30); } }
  tickRootThrone(dt){
    if(this.stageIndex!==9||!['wave','mini','boss'].includes(this.mode))return;if(!this._rootThrone)this._rootThrone={t:4.5,pulse:0};const r=this._rootThrone;r.t-=dt;if(r.t>0)return;r.pulse++;r.t=this.mode==='boss'?7.8:10.5;
    if(r.pulse%2){this.showBanner('🌳 Throne Pulse','The living floor erupts in three delayed root marks',650);for(let i=0;i<3;i++){const a=i*TAU/3+Math.random()*.6,d=Phaser.Math.Between(85,185);this.spawnHazard(this.player.x+Math.cos(a)*d,this.player.y+Math.sin(a)*d,60,Math.round(12+this.stageIndex*2.2),0xd56bff);}}
    else{this.showBanner('👑 Crown Recall','The throne calls heavy root guards to its side',650);if(this.mode==='wave'&&this.enemies.countActive(true)<this.maxLive-2)this.spawnEnemy('siege');}
  }

  seasonInfo(i){
    return [
      {name:'Spring Renewal',emoji:'🌸',color:0xff9fcf,sub:'The garden restores its wounded creatures'},
      {name:'Summer Flare',emoji:'☀️',color:0xffb12b,sub:'Solar warnings ignite around your path'},
      {name:'Autumn Rush',emoji:'🍂',color:0xff7040,sub:'Leafblades sweep in from changing lanes'},
      {name:'Winter Crown',emoji:'❄️',color:0x8fdcff,sub:'Frost volleys close from the arena rim'}
    ][i&3];
  }
  /* v7.8.32 อาร์ตใบสั่ง 19: sprite VFX ด่าน C2-4 · ไม่มีภาพ = null (ใช้ภาพโค้ดเดิม) · keep=ค้าง (คนเรียกต้องลบเอง) · ui=ติดจอ */
  c24Fx(key,x,y,w,o={}){const fd=ASSET_FX[key];if(!fd||!this.add||!this.realTex?.(key))return null;if(!o.must&&(this.fxOk?.()===false||(this._c24Live||0)>=40))return null;
    if(!this.anims.exists(key))this.anims.create({key,frames:this.anims.generateFrameNumbers(key,{start:0,end:fd.frames-1}),frameRate:fd.rate,repeat:fd.loop?-1:0});
    const s=this.add.sprite(x,y,key,0);if(o.ui){s.setScrollFactor(1);this.camUI(s);}else this.camWorld(s);s.setDepth(o.depth??90380).setOrigin(fd.anchor==='left'?0:.5,.5).setDisplaySize(w,o.h??w*fd.fh/fd.fw);
    if(o.rot!=null)s.setRotation(o.rot);if(o.tint!=null)s.setTint(o.tint);if(o.alpha!=null)s.setAlpha(o.alpha);s.play(key);this.trackArtVfx(s);this._c24Live=(this._c24Live||0)+1;s.once('destroy',()=>{this._c24Live--;this._c24Keep?.delete(s);});
    if(o.keep){(this._c24Keep||(this._c24Keep=new Set())).add(s);}else if(o.life>0)this.time.delayedCall(o.life*1000,()=>{if(s.active)this.tweens.add({targets:s,alpha:0,duration:220,onComplete:()=>s.destroy()});});else if(!fd.loop)s.once('animationcomplete',()=>s.destroy());return s;}
  c24Drop(s){if(s?.active)s.destroy();return null;}
  c24ClearCur(c){if(!c)return;c.burn=this.c24Drop(c.burn);for(const L of c.lines||[])L.s=this.c24Drop(L.s);for(const P of c.patches||[])P.s=this.c24Drop(P.s);}
  c24HealFx(n){const wv=this.cameras?.main?.worldView;let k=0;this.enemies.children.iterate(e=>{if(k>=n||!e||!e.active||e.isBoss||e.isMini||(wv&&!wv.contains(e.x,e.y)))return;k++;this.c24Fx('vfx_c24_spring_heal',e.x,e.y-10,64);});}
  c24Bullet(b,key){if(!b||!this.realTex?.(key))return b;b.setTexture(key,0);if(this.anims.exists(key+'_walk'))b.play(key+'_walk');return b;}
  /* v8.3.26 เจ้าของ: Seasonal Harvest = Environment Event · ด่าน 10+ (หลัง C2-4) สุ่ม 1 ฤดู ใน 1 เวฟ (ไม่ใช่เวฟมินิบอส) · ผลเดิมของ C2-4 ทุก 10 วิ · จบเวฟ = จบ */
  seasonEnvPick(i){ this._seasonEnv=null; const st=STAGES[i]; if(!this._v83Run||!st||i<SEASON_ENV_FROM||Math.random()>=SEASON_ENV_CHANCE)return; const ws=[];for(let w=0;w<(st.waves||5);w++)if(w!==st.miniAt)ws.push(w); this._seasonEnv={wave:ws[Math.floor(Math.random()*ws.length)],idx:Math.floor(Math.random()*4),t:3,on:false,done:false}; }
  tickSeasonEnv(dt){ const E=this._seasonEnv; if(!E||E.done||this.mode!=='wave')return; if(this.waveIndex>E.wave){ if(E.on)this.seasonEnvEnd(); E.done=true; return; } if(this.waveIndex!==E.wave)return; const info=this.seasonInfo(E.idx);
    if(!E.on){ E.on=true; this.showBanner?.('🌦️ '+info.emoji+' '+info.name,'A season sweeps the stage this wave',1800); this.screenFlash?.(info.color,.2,400); E.ov=this.camUI?.(this.add.rectangle(0,0,this.W,this.H,info.color,.07).setOrigin(0).setScrollFactor(1).setDepth(40)); }
    E.t-=dt; if(E.t>0)return; E.t=SEASON_ENV_EVERY; this.seasonEffect(E.idx,info); }
  seasonEnvEnd(){ const E=this._seasonEnv; if(!E)return; E.ov?.destroy?.(); E.ov=null; if(E.on)this.floatText?.(this.player?.x||0,(this.player?.y||0)-70,'The season passes',0xcfc6dc); }
  seasonEffect(idx,info){ const P=this.player; if(!P)return; if(!this.c24Fx?.(['vfx_c24_season_shift_spring','vfx_c24_season_shift_summer','vfx_c24_season_shift_autumn','vfx_c24_season_shift_winter'][idx],this.W/2,this.H/2,this.W,{ui:true,h:this.H,depth:81,must:true}))this.screenFlash?.(info.color,.14,300);
    if(idx===0){this.enemies.children.iterate(e=>{if(e&&e.active&&!e.isBoss&&!e.isMini)e.hp=Math.min(e.maxhp,e.hp+e.maxhp*.055);});this.c24HealFx?.(5);}
    else if(idx===1){for(let i=0;i<3;i++){const a=i*TAU/3+Math.random()*.5;this.spawnHazard?.(P.x+Math.cos(a)*Phaser.Math.Between(80,175),P.y+Math.sin(a)*Phaser.Math.Between(80,175),58,Math.round(10+this.stageIndex*2.1),info.color);}}
    else if(idx===2){if(this.enemies.countActive(true)<this.maxLive-3)for(let i=0;i<2;i++)this.spawnEnemy('dasher',Math.random()*TAU,Math.max(this.W,this.H)/(this.viewZoom||1)*.58);}
    else {const n=10,gap=Phaser.Math.Between(0,n-1);for(let i=0;i<n;i++){if(i===gap||i===(gap+1)%n)continue;const a=i*TAU/n,x=P.x+Math.cos(a)*260,y=P.y+Math.sin(a)*260;this.foeShot?.(x,y,a+Math.PI,230,Math.round(9+this.stageIndex*1.7),info.color,.96);}} }
  tickSeasonArena(dt){
    if(this._c24Keep?.size&&!(this.waveObjective?.type==='seasonCycle'&&this.waveObjective.storm&&!this.waveObjective.done))for(const k of [...this._c24Keep])k.destroy();
    if(this.stageIndex!==8||!['wave','mini','boss'].includes(this.mode))return;
    if(!this._seasonState)this._seasonState={idx:0,t:2.5,cycle:0};const s=this._seasonState;s.t-=dt;if(s.t>0)return;
    s.idx=(s.idx+1)%4;s.cycle++;s.t=this.mode==='boss'?8.2:10.0;const info=this.seasonInfo(s.idx);this.showBanner(info.emoji+' '+info.name,info.sub,720);if(!this.c24Fx(['vfx_c24_season_shift_spring','vfx_c24_season_shift_summer','vfx_c24_season_shift_autumn','vfx_c24_season_shift_winter'][s.idx],this.W/2,this.H/2,this.W,{ui:true,h:this.H,depth:81,must:true}))this.screenFlash(info.color,.16,320);
    if(s.idx===0){this.enemies.children.iterate(e=>{if(e&&e.active&&!e.isBoss&&!e.isMini)e.hp=Math.min(e.maxhp,e.hp+e.maxhp*.055);});this.c24HealFx(5);}
    const storm=this.waveObjective&&this.waveObjective.type==='seasonCycle';
    if(storm)return;
    else if(s.idx===1){for(let i=0;i<3;i++){const a=i*TAU/3+Math.random()*.5;this.spawnHazard(this.player.x+Math.cos(a)*Phaser.Math.Between(80,175),this.player.y+Math.sin(a)*Phaser.Math.Between(80,175),58,Math.round(10+this.stageIndex*2.1),info.color);}}
    else if(s.idx===2&&this.mode==='wave'&&this.enemies.countActive(true)<this.maxLive-3){for(let i=0;i<2;i++)this.spawnEnemy('dasher',Math.random()*TAU,Math.max(this.W,this.H)/this.viewZoom*.58);}
    else if(s.idx===3){const n=10,gap=Phaser.Math.Between(0,n-1);for(let i=0;i<n;i++){if(i===gap||i===(gap+1)%n)continue;const a=i*TAU/n,x=this.player.x+Math.cos(a)*260,y=this.player.y+Math.sin(a)*260;this.foeShot(x,y,a+Math.PI,230,Math.round(9+this.stageIndex*1.7),info.color,.96);}}
  }
  // v6.0.73: Season Storm — แต่ละฤดูมีภัยต่างกัน ผ่านเงื่อนไขของฤดูนั้น = ✓ (ครบ 4 = จบ) · ไม่ผ่านไม่เสียอะไร รอรอบถัดไป
  spawnSeasonSanctuaries(){
    const o=this.waveObjective;if(!o||o.type!=='seasonCycle')return;this._seasonShrines=null;if(!this._seasonState)this._seasonState={idx:0,t:2.5,cycle:0};
    if(!this.objNodeG){this.objNodeG=this.add.graphics().setScrollFactor(1).setDepth(90040);this.camWorld(this.objNodeG);}
    o.storm={passed:[false,false,false,false],cur:null,harvest:[0,0,0,0]}; this.stormBeginSeason(o,this._seasonState.idx,true); this.time.delayedCall(1700,()=>{ if(this.waveObjective===o&&!o.done)this.showBanner('🌦️ Seasonal Harvest','Seasons change every 10s · defeated monsters drop petals of the current season · fill all four',3200); }); }
  // v7.8.55 Seasonal Harvest: กลีบเข้าฤดูปัจจุบัน (Elite = 3) · ฤดูนี้เต็มแล้ว → ล้นไปฤดูที่ขาดมากสุดครึ่งเดียว ไม่ต้องรอ · ครบ 4 = จบ
  /* v8.1.79 เจ้าของ: กลีบตกที่พื้น ต้องเดินไปเก็บ (เดิมบินเข้าตัวเอง) · ศาล 4 ฤดู ยืน 1 วิ = เปลี่ยนเป็นฤดูนั้น */
  seasonDropPetal(o,e){ const D=o.storm.drops||(o.storm.drops=[]); if(D.length>=24){ const d=D.shift(); d.img?.destroy(); } const idx=this._seasonState?.idx??0,info=this.seasonInfo(idx),key=this.textures?.exists?.('sakura_petal')?'sakura_petal':null;
    const img=this.artSpr('msn71_petals',e.x,e.y,28,idx%4,{sig:false})||this.camWorld(key?this.add.image(e.x,e.y,key).setTint(info.color).setScale(.9):this.add.circle(e.x,e.y,9,info.color,.95)); img.setDepth(e.y+2); this.tweens?.add({targets:img,angle:{from:-15,to:15},duration:600,yoyo:true,repeat:-1}); D.push({x:e.x,y:e.y,idx,elite:!!e.isElite,img,life:14}); return false; }
  seasonPetalTick(o,dt){ const D=o.storm?.drops; if(!D||!D.length)return false; const p=this.player; for(let i=D.length-1;i>=0;i--){ const d=D[i]; d.life-=dt; const dd=this.dist(p.x,p.y,d.x,d.y); if(dd<110&&dd>1){ const k=Math.min(dd,380*dt); d.x+=(p.x-d.x)/dd*k; d.y+=(p.y-d.y)/dd*k; d.img.setPosition(d.x,d.y); }
      if(dd<36){ d.img.destroy(); D.splice(i,1); if(this.seasonHarvest(o,{isElite:d.elite,x:d.x,y:d.y},d.idx))return true; } else if(d.life<=0){ d.img.destroy(); D.splice(i,1); } } return false; }
  /* v8.3.188 เจ้าของ: กลีบฤดูไหนเต็ม = popup เลือกฤดูถัดไป (แทนเดินไปเหยียบแท่น) · เหลือฤดูเดียว = เปลี่ยนให้เลย */
  seasonAskTick(o){ const st=o.storm,S=this._seasonState; if(!st.ask||!S||this.state!=='play')return; const left=[0,1,2,3].filter(k=>!st.passed[k]),call=k=>{ if(this.waveObjective!==o||o.done)return; S.idx=k; S.t=10; const info=this.seasonInfo(k); this.showBanner?.(info.emoji+' '+info.name,'You called this season',900); this.screenFlash?.(info.color,.14,200); };
    if(!left.length){ st.ask=false; return; } if(left.length===1){ st.ask=false; call(left[0]); return; }
    if(this.msnChoice?.({title:'🌦️ Harvest full!',titleArt:'Harvest full!',banner:'pop126_season_pick',lines:[{t:'Choose the next season',c:'#b8f0ff',sz:14}],cards:left.map(k=>{ const info=this.seasonInfo(k); return {em:info.emoji,art:['msn71_season_shrines',k],name:info.name,txt:'Petals '+(st.harvest[k]||0)+'/'+SEASON_PETALS,col:info.color}; }),onPick:i=>call(left[i])}))st.ask=false; }
  seasonHarvest(o,e,forceIdx){ if(forceIdx==null&&o.storm&&o.storm.harvest)return this.seasonDropPetal(o,e); const H=o.storm.harvest,idx=forceIdx??(this._seasonState?.idx??0);let k=idx,amt=e.isElite?3:1;
    if(H[k]>=SEASON_PETALS){k=-1;let lo=1e9;for(let j=0;j<4;j++)if(H[j]<SEASON_PETALS&&H[j]<lo){lo=H[j];k=j;}if(k<0)return false;o._spill=(o._spill||0)+amt*.5;amt=Math.floor(o._spill);o._spill-=amt;if(!amt)return false;}
    H[k]=Math.min(SEASON_PETALS,H[k]+amt);const info=this.seasonInfo(k);
    if(forceIdx==null&&this.add&&this.textures?.exists?.('sakura_petal')&&this.player){const p=this.camWorld(this.add.image(e.x,e.y,'sakura_petal').setTint(info.color).setDepth(90300).setScale(.7));this.tweens.add({targets:p,x:this.player.x,y:this.player.y-30,scale:.3,alpha:.2,duration:420,ease:'Quad.in',onComplete:()=>p.destroy()});} else if(forceIdx!=null)this.burst?.(e.x,e.y,info.color);
    if(H[k]>=SEASON_PETALS&&!o.storm.passed[k]){o.storm.passed[k]=true;o.storm.ask=true;this.c24Fx?.('vfx_c24_trial_pass',this.player.x,this.player.y,190,{tint:info.color});this.floatText?.(this.player.x,this.player.y-60,info.emoji+' '+info.name.split(' ')[0]+' harvest full!',info.color);this.screenFlash?.(info.color,.18,240);Sfx.clear&&Sfx.clear();}
    o.progress=H.reduce((s,v)=>s+Math.min(SEASON_PETALS,v),0)/SEASON_PETALS;this.renderWaveObjectiveHUD();
    if(o.storm.passed.every(Boolean)){o.progress=o.target;this.completeWaveObjective();return true;}
    return false; }
  stormRule(i,o){ const f=o?.storm?.fails?.[i&3]||0,r=[{goal:'Defeat 10 — they heal!',need:10},{goal:'Keep moving — standing still burns',max:1},{goal:'Dodge the leaf gusts',max:1},{goal:'Dodge the frost patches on the ice',max:1}][i&3];   /* v7.8.53 เจ้าของ: C2-4 ค้าง — ทดสอบที่พลาดง่ายขึ้นทุกรอบ (โดนได้ +1 / ฆ่าน้อยลง 3) จบได้แน่นอน */
    return r.need?{...r,need:Math.max(4,r.need-3*f),goal:'Defeat '+Math.max(4,r.need-3*f)+' — they heal!'}:{...r,max:r.max+f}; }
  stormBeginSeason(o,idx,partial){ this.c24ClearCur(o.storm.cur);o.storm.cur={idx,kills:0,hits:0,still:0,ev:1.2,lines:[],patches:[],partial:!!partial,windA:Math.random()*TAU,regen:0};
    if(!partial&&!o.storm.passed[idx]){const info=this.seasonInfo(idx);this.showBanner(info.emoji+' '+info.name,'Defeat monsters to collect '+info.name.split(' ')[0]+' petals · '+(o.storm.harvest?.[idx]||0)+'/'+SEASON_PETALS,1300);} }
  stormEndSeason(o){ if(o.storm.harvest)return;   /* v7.8.55 Harvest: ไม่มีผ่าน/ไม่ผ่านตอนจบฤดู */ const c=o.storm.cur;if(!c||c.partial||o.storm.passed[c.idx])return;const r=this.stormRule(c.idx,o),ok=r.need?c.kills>=r.need:c.hits<=r.max,info=this.seasonInfo(c.idx);
    if(ok){o.storm.passed[c.idx]=true;o.progress=o.storm.passed.filter(Boolean).length;this.c24Fx('vfx_c24_trial_pass',this.player.x,this.player.y,190,{tint:info.color});this.floatText(this.player.x,this.player.y-60,info.emoji+' TRIAL PASSED!',info.color);this.screenFlash(info.color,.22,260);Sfx.clear&&Sfx.clear();}
    else{o.storm.fails=o.storm.fails||[0,0,0,0];o.storm.fails[c.idx]++;this.floatText(this.player.x,this.player.y-60,info.emoji+' Trial failed — easier next cycle',0xbbbbbb);const r2=this.stormRule(c.idx,o);this.showBanner(info.emoji+' '+info.name+' trial failed','It returns in 30s · next time: '+(r2.need?'defeat '+r2.need:'up to '+r2.max+' hits'),2000);} }
  stormHit(o,dmgMul){ const c=o.storm.cur;c.hits++;this.player.iframe=0;this.hurtPlayer(Math.max(4,Math.round((this.player.maxhp||100)*dmgMul)),.5);this.cameras.main.shake(120,.004); }
  tickSeasonObjective(dt){
    const o=this.waveObjective;if(!o||o.type!=='seasonCycle'||!o.storm)return;const g=this.objNodeG;if(!g)return;g.clear();
    if(o.storm.passed.filter(Boolean).length>=3)this.finaleHorde?.(o,o,0);
    if(o.storm.harvest){ this.seasonAskTick?.(o); if(this.seasonPetalTick?.(o,dt))return; }
    this._stormHudT=(this._stormHudT||0)-dt;if(this._stormHudT<=0){this._stormHudT=.25;this.renderWaveObjectiveHUD();}
    const idx=this._seasonState?this._seasonState.idx:0;let c=o.storm.cur;if(!c||c.idx!==idx){this.stormEndSeason(o);if(o.progress>=o.target){this.completeWaveObjective();return;}this.stormBeginSeason(o,idx,false);c=o.storm.cur;}
    if(o.storm.passed[idx]){this.c24ClearCur(c);return;}   // ฤดูที่ผ่านแล้ว = พัก ไม่มีภัย
    const pl=this.player,info=this.seasonInfo(idx),t=this.elapsed||0;
    if(idx===0){ c.sprout=(c.sprout||0)-dt;if(c.sprout<=0&&this.mode==='wave'){c.sprout=1.2;let live=0;this.enemies.children.iterate(e=>{if(e&&e.active&&!e.isBoss&&!e.isMini)live++;});const want=o.storm.harvest?6:Math.min(6,this.stormRule(0,o).need-c.kills);for(let i=0;i<Math.min(2,want-live);i++)this.spawnEnemy('sprout',Math.random()*TAU,Math.max(this.W,this.H)/this.viewZoom*.55);}   /* v7.8.29 บั๊กค้าง: Reserves หมดแล้วด่านฤดูใบไม้ผลิต้องฆ่า 10 ตัวแต่ไม่มีศัตรูเกิด → เติม Bloom Sprout เอง */
      c.regen-=dt;if(c.regen<=0){c.regen=1;this.enemies.children.iterate(e=>{if(e&&e.active&&!e.isBoss&&!e.isMini)e.hp=Math.min(e.maxhp,e.hp+e.maxhp*.04);});this.c24HealFx(4);} }
    else if(idx===1){ const v=pl.body?pl.body.velocity.length():0;c.still=v<40?c.still+dt:Math.max(0,c.still-dt*2);const f=Phaser.Math.Clamp(c.still/1.4,0,1);
      if(f>0.05){if(!c.burn?.active)c.burn=this.c24Fx('vfx_c24_summer_burn',pl.x,pl.y,140,{keep:true,must:true,depth:3});if(c.burn){const d=(70-30*f)*2.3;c.burn.setPosition(pl.x,pl.y).setDisplaySize(d,d).setAlpha(.35+.65*f).setVisible(true);}else{g.lineStyle(4,0xff5a1f,.4+.5*f);g.strokeCircle(pl.x,pl.y,70-30*f);g.fillStyle(0xffb12b,.18*f);g.fillCircle(pl.x,pl.y,70-30*f);}}else if(c.burn)c.burn.setVisible(false);
      if(c.still>=1.4){c.still=0;if(!this.c24Fx('vfx_c24_summer_ignite',pl.x,pl.y,150,{must:true}))this.spawnFxAnim&&this.spawnFxAnim('fx_chilinova',pl.x,pl.y,{scale:.5});this.stormHit(o,.07);} }
    else if(idx===2){ c.windA+=dt*.35;if(pl.body&&!(this.dashTime>0)){pl.body.x+=Math.cos(c.windA)*75*dt;pl.body.y+=Math.sin(c.windA)*75*dt;}
      for(let k=0;k<3;k++){const a=c.windA,ox=pl.x+Math.cos(a+1.6)*(k-1)*60,oy=pl.y+Math.sin(a+1.6)*(k-1)*60;g.lineStyle(2,0xffd0a0,.35);g.lineBetween(ox-Math.cos(a)*30,oy-Math.sin(a)*30,ox+Math.cos(a)*30,oy+Math.sin(a)*30);}
      c.ev-=dt;if(c.ev<=0){c.ev=2.2;const a=Math.random()*Math.PI,v=pl.body?pl.body.velocity:{x:0,y:0};c.lines.push({x:pl.x+v.x*.85+Math.cos(c.windA)*75,y:pl.y+v.y*.85+Math.sin(c.windA)*75,a,t:1.0});}
      for(const L of c.lines){L.t-=dt;const dx=Math.cos(L.a)*900,dy=Math.sin(L.a)*900;if(L.t>0){if(L.s===undefined)L.s=this.c24Fx('vfx_c24_autumn_lane',L.x,L.y,1800,{h:84,rot:L.a,keep:true,must:true,depth:3});if(L.s)L.s.setAlpha(L.t<.35?1:.6);else{g.lineStyle(L.t<.35?10:4,0xff7040,L.t<.35?.85:.4);g.lineBetween(L.x-dx,L.y-dy,L.x+dx,L.y+dy);}}
        else if(!L.done){L.done=true;const px=pl.x-L.x,py=pl.y-L.y,perp=Math.abs(-px*Math.sin(L.a)+py*Math.cos(L.a));L.s=this.c24Drop(L.s);if(!this.c24Fx('vfx_c24_autumn_slash',L.x,L.y,1800,{h:110,rot:L.a,must:true})){g.lineStyle(14,0xffe0b0,.9);g.lineBetween(L.x-dx,L.y-dy,L.x+dx,L.y+dy);}if(perp<38)this.stormHit(o,.08);}}
      c.lines=c.lines.filter(L=>{if(L.t>-.2)return true;L.s=this.c24Drop(L.s);return false;}); }
    else { // winter: ลื่น + แผ่นน้ำแข็ง
      if(pl.body&&!(this.dashTime>0)){const v=pl.body.velocity;if(c.vx===undefined){c.vx=v.x;c.vy=v.y;}c.vx+=(v.x-c.vx)*Math.min(1,dt*3.2);c.vy+=(v.y-c.vy)*Math.min(1,dt*3.2);pl.setVelocity(c.vx,c.vy);}
      c.ev-=dt;if(c.ev<=0){c.ev=1.6;const v=pl.body?pl.body.velocity:{x:0,y:0};c.patches.push({x:pl.x+v.x*.6,y:pl.y+v.y*.6,t:1.1,r:64});}
      for(const P of c.patches){P.t-=dt;if(P.t>0){if(P.s===undefined)P.s=this.c24Fx('vfx_c24_winter_patch',P.x,P.y,P.r*2.15,{keep:true,must:true,depth:3});if(!P.s){g.fillStyle(0x8fdcff,.12+.25*(1-P.t/1.1));g.fillCircle(P.x,P.y,P.r);g.lineStyle(3,0xd8f4ff,.8);g.strokeCircle(P.x,P.y,P.r*(P.t/1.1)+4);}}
        else if(!P.done){P.done=true;P.s=this.c24Drop(P.s);if(!this.c24Fx('vfx_c24_winter_freeze',P.x,P.y,P.r*2.6,{must:true})){g.fillStyle(0xffffff,.7);g.fillCircle(P.x,P.y,P.r);}if(this.dist(pl.x,pl.y,P.x,P.y)<P.r)this.stormHit(o,.08);}}
      c.patches=c.patches.filter(P=>{if(P.t>-.2)return true;P.s=this.c24Drop(P.s);return false;}); }
  }
  stormHudText(o,noMarks){ if(!o.storm)return'';const c=o.storm.cur,marks=noMarks?'':[0,1,2,3].map(i=>this.seasonInfo(i).emoji+(o.storm.passed[i]?'✓':'')).join(' ')+' · ';const s=this._seasonState,left=Math.max(0,Math.ceil(s?.t||0)),idx=s?.idx??0;   /* v7.8.54 เจ้าของ: เพิ่งรู้ว่าฤดูวนหลังเล่น 10 รอบ → บอกฤดูตอนนี้ + นับถอยหลัง + ฤดูถัดไป */
    if(o.storm.harvest){const H=o.storm.harvest,info=this.seasonInfo(idx),full=o.storm.passed.filter(Boolean).length;return marks+info.emoji+' '+info.name.split(' ')[0]+' '+H[idx]+'/'+SEASON_PETALS+(o.storm.passed[idx]?' ✓':'')+' · next season '+left+'s · '+full+'/4 full';}
    if(!c||o.storm.passed[c.idx]||c.partial){let n=-1;for(let k=1;k<=4;k++){const j=(idx+k)%4;if(!o.storm.passed[j]){n=j;break;}}const nx=n<0?null:this.seasonInfo(n),wait=n<0?0:left+((n-idx+4)%4-1)*10;return marks+(nx?'next trial '+nx.emoji+' '+nx.name.split(' ')[0]+' in '+wait+'s':'rest');}
    const r=this.stormRule(c.idx,o),info=this.seasonInfo(c.idx);
    return marks+info.emoji+' '+info.name.split(' ')[0]+' trial '+left+'s · '+(r.need?('kills '+c.kills+'/'+r.need):('hits '+c.hits+'/'+r.max)); }
  spawnNectarGarden(){
    const o=this.waveObjective;if(!o||o.type!=='defendNectar')return;this.a23Cue?.('event_defend_nectar_open',.3,1);this._nectarFlowers=[];this._nectarPulse=0;
    if(!this.objNodeG){this.objNodeG=this.add.graphics().setScrollFactor(1).setDepth(90040);this.camWorld(this.objNodeG);}
    for(let i=0;i<1;i++){const p=this.objectivePosition(i,1,185,300),painted=this.textures.exists('objective_nectar_flower'),sprite=this.camWorld(this.add.image(p.x,p.y,painted?'objective_nectar_flower':'ch2_nectar_enemy_atlas',painted?undefined:7).setScale(painted?.65:.34).setDepth(p.y+2)),ring=this.camWorld(this.add.image(p.x,p.y+18,'vfx_ring').setTint(0xffc95c).setDisplaySize(150,105).setAlpha(.44).setDepth(p.y-1));
      const floor=this.add?.graphics?.();
      if(floor?.fillEllipse&&floor?.strokeEllipse){ this.camWorld(floor.setDepth(-98000)); ring.setVisible(false); }
      else floor?.destroy?.();
      this._nectarFlowers.push({x:p.x,y:p.y,hp:300,maxhp:300,sprite,ring,painted,alive:true,
        floor:floor?.fillEllipse&&floor?.strokeEllipse?floor:null,bloom:.85,attacked:false,healing:false});if(ring.visible!==false)this.tweens.add({targets:ring,rotation:TAU,alpha:{from:.28,to:.56},duration:1900+i*170,yoyo:true,repeat:-1,ease:'Sine.inOut'});}
  }
  nectarLifeLoss(){this.a23Cue?.('event_defend_nectar_close',.22,.8);const p=this.player;if(this.state!=='play'||!p||this._inTutorial)return;const loss=p.maxhp/3;p.hp=Math.max(0,p.hp-loss);p.iframe=Math.max(p.iframe||0,.6);this._noteHit?.('objective',loss);Sfx.hurt();this.vfxHurtFlash?.();this.screenShake?.(150,.009);if(p.hp<=0)this.die();}
  nectarRelocate(old){let best=null,score=-Infinity;for(let i=0;i<12;i++){const p=this.objectivePosition(i,12,220,340),d=this.dist(p.x,p.y,old.x,old.y);let near=500;this.enemies.children.iterate(e=>{if(e?.active)near=Math.min(near,this.dist(e.x,e.y,p.x,p.y));});const value=Math.min(d,360)+Math.min(near,200);if(value>score){score=value;best=p;}}return best;}
  nectarFlowerFx(f,dt){
    const g=f.floor;
    if(!g?.active)return;
    const reduced=!!Save.data?.settings?.reducedMotion,x=f.x,y=f.y,ground=y+18;
    const hp=f.hp/f.maxhp,threat=f.attacked||hp<.35;
    const tone=threat?0xf87889:f.healing?0x9aebbf:0xffcc69;
    f.bloom=Math.max(0,f.bloom-dt);
    g.clear();
    g.fillStyle(0x1d1423,.34).fillEllipse(x,ground,112,55);
    g.lineStyle(2,tone,.52).strokeEllipse(x,ground,101,45);
    for(let i=0;i<4;i++){
      const angle=Math.PI/4+i*TAU/4;
      const px=x+Math.cos(angle)*45,py=ground+Math.sin(angle)*19;
      g.fillStyle(tone,threat?.78:.60).fillEllipse(px,py,13,5);
    }
    if(f.healing){
      g.lineStyle(1.5,0x9aebbf,.37).strokeCircle(x,y,135);
      if(!reduced){
        for(let i=0;i<4;i++){
          const progress=((this.elapsed||0)*.85+i/4)%1,angle=i*TAU/4;
          g.fillStyle(0xc4f6bf,.64*(1-progress)).fillCircle(x+Math.cos(angle)*42,ground+Math.sin(angle)*16-progress*45,2.7);
        }
      }
    }
    if(f.bloom>0){
      const progress=1-f.bloom/.85,spread=reduced?0:progress*62;
      g.lineStyle(2.5,0xffe0a0,.68*(1-progress)).strokeEllipse(x,ground,90+spread,42+spread*.46);
      for(let i=0;i<6;i++){
        const angle=i*TAU/6;
        g.fillStyle(i%2?0xffdf9a:0xf6b5ac,.71*(1-progress)).fillEllipse(
          x+Math.cos(angle)*(42+spread*.6),ground+Math.sin(angle)*19-(reduced?0:progress*30),7,4);
      }
    }
  }
  tickNectarGarden(dt){
    if(this.state!=='play')return;
    const o=this.waveObjective,flowers=this._nectarFlowers;if(!o||o.type!=='defendNectar'||!flowers||!flowers.length)return;let alive=0;
    for(const f of flowers){if(!f.alive)continue;alive++;let attackers=0;this.enemies.children.iterate(e=>{if(e&&e.active&&!e.isBoss&&!e.isMini&&this.dist(e.x,e.y,f.x,f.y)<145)attackers++;});
      f.attacked=attackers>0;
      f.hp-=attackers*2.6*dt;
      const inRange=this.dist(this.player.x,this.player.y,f.x,f.y)<135;
      f.healing=inRange&&f.hp<f.maxhp;if(f.healing)this.a23Cue?.('event_defend_nectar_progress',.1,4);
      if(inRange)f.hp=Math.min(f.maxhp,f.hp+18*dt);
      if(f.hp<=0){f.hp=0;f.alive=false;alive--;if(f.sprite)f.sprite.setVisible(false);if(f.ring)f.ring.setVisible(false);f.floor?.clear?.();this.burst(f.x,f.y,0xffa17d);Sfx.boom();}
      else{const pulse=(f.painted?.65:.31)+Math.sin((this.elapsed||0)*5+f.x*.01)*.02;if(f.sprite)f.sprite.setScale(pulse).setTint(attackers||f.hp<f.maxhp*.35?0xff8a9c:0xffffff);if(f.ring&&!f.floor)f.ring.setTint(attackers?0xff6b8a:0xffc95c);if(attackers&&(!f._warnAt||(this.elapsed||0)-f._warnAt>3)){f._warnAt=this.elapsed||0;this.floatText(f.x,f.y-82,'⚠ Nectar under attack!',0xff849e);}}}
    if(alive<=0){this.objBonusFail?.();o.progress=Math.max(0,o.progress-o.target*.2);Sfx.hurt?.();this.screenShake?.(120,.006);if(this.state!=='play'||this.waveObjective!==o||this._nectarFlowers!==flowers)return;this.showBanner('🥀 Nectar Lost · progress −20% of goal','Follow the marker to the new flower!',1500);   /* v8.1.77 เจ้าของ: เลิกหัก 1/3 Max HP */for(const f of flowers){const p=this.nectarRelocate(f);f.x=p.x;f.y=p.y;f.hp=f.maxhp;f.alive=true;f._warnAt=-99;f.bloom=.85;f.attacked=false;f.healing=false;f._relocateUntil=(this.elapsed||0)+4;if(f.sprite)f.sprite.setPosition(f.x,f.y).setDepth(f.y+2).setVisible(true).clearTint();if(f.ring)f.ring.setPosition(f.x,f.y+18).setDepth(f.y-1).setVisible(!f.floor).setTint(0xffc95c);}alive=1;}
    o.progress=Phaser.Math.Clamp(o.progress+dt,0,o.target); this.finaleHorde?.(o,o,o.target-o.progress); { const f=flowers.find(q=>q.alive); if(f)o._finAt={x:f.x,y:f.y}; }
    const hud=this.objNodeG;
    hud?.clear();
    for(const f of flowers){
      if(!f.alive)continue;
      this.nectarFlowerFx?.(f,dt);
      if(!hud)continue;
      if((f._relocateUntil||0)>(this.elapsed||0)){
        hud.lineStyle(2,0xffda8b,.92);
        hud.lineBetween?.(f.x-8,f.y-107,f.x,f.y-99);
        hud.lineBetween?.(f.x,f.y-99,f.x+8,f.y-107);
      }
      const w=72,frac=f.hp/f.maxhp,color=frac<.35?0xff637a:frac<.7?0xffc368:0x8ceab2;
      hud.fillStyle(0x190b24,.86).fillRoundedRect(f.x-w/2,f.y-78,w,9,4);
      hud.fillStyle(color,.96).fillRoundedRect(f.x-w/2+2,f.y-76,(w-4)*frac,5,2);
      if(f.healing&&hud.lineBetween){
        hud.lineStyle(2,0xb6f4c1,.95);
        hud.lineBetween(f.x+42,f.y-74,f.x+50,f.y-74);
        hud.lineBetween(f.x+46,f.y-78,f.x+46,f.y-70);
      }
    }
    if(o.progress>=o.target)this.completeWaveObjective();
  }
  // Optional mid-wave detours. They never delay the main objective.
  startWaveEvent(){
    this.clearWaveEvent();
    const cache=Math.random()<0.5;
    if(cache){
      const crates=[];
      for(let i=0;i<3;i++){const c=this.spawnCrate();if(c){c._eventCache=true;c.setTint(0xffd166);crates.push(c);}}
      if(!crates.length)return;
      const labels=crates.map(c=>this.camWorld(this.add.text(c.x,c.y-69,'24s',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'16px',color:'#ffe08a',stroke:'#331926',strokeThickness:4}).setOrigin(.5).setDepth(95010)));
      const icons=crates.map(c=>this.textures.exists('objective_cache')?this.camWorld(this.add.image(c.x,c.y-43,'objective_cache').setScale(.5).setDepth(95011)):null);
      this._waveEvent={type:'cache',time:24,crates,labels,icons,remaining:crates.length};
      this.showBanner('🧰 Supply Cache','Stand next to the '+crates.length+' golden jars to crack them open within 24s for bonus candy',2200);
    }else{
      // spawnElite may recycle a live enemy when the pool is full; never replace an objective target.
      if(this.enemies.countActive(true)>=this.enemies.maxSize-1)return;
      const e=this.spawnElite();if(!e)return;
      e._eventCourier=true;e.setTint(0xffd166);
      const icon=this.textures.exists('objective_courier')?this.camWorld(this.add.image(e.x,e.y-88,'objective_courier').setScale(.52).setDepth(95011)):null;
      this._waveEvent={type:'courier',time:22,courier:e,icon};
      this.showBanner('🍬 Sugar Courier','Catch the golden courier within 22s for bonus candy',1900);
    }
  }
  tickWaveEvent(dt){
    const ev=this._waveEvent;if(!ev)return;
    ev.time-=dt;
    if(ev.type==='courier'&&ev.courier&&ev.courier.active){
      const e=ev.courier;if(!ev.label||!ev.label.active)ev.label=this.camWorld(this.add.text(e.x,e.y-112,Math.ceil(ev.time)+'s',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'18px',color:'#ffe08a',stroke:'#331926',strokeThickness:4}).setOrigin(.5).setDepth(95010));
      ev.label.setPosition(e.x,e.y-112).setText(Math.ceil(ev.time)+'s');if(ev.icon&&ev.icon.active)ev.icon.setPosition(e.x,e.y-88);
    }
    if(ev.type==='cache')ev.crates.forEach((c,i)=>{if(ev.labels[i]&&ev.labels[i].active)ev.labels[i].setVisible(c.active).setText('🍯 Stand close · '+Math.ceil(ev.time)+'s');if(ev.icons[i]&&ev.icons[i].active)ev.icons[i].setVisible(c.active);});
    if(ev.time<=0){
      if(ev.type==='courier'&&ev.courier&&ev.courier.active){ev.courier._eventCourier=false;ev.courier.setActive(false).setVisible(false);if(ev.courier.body)ev.courier.body.enable=false;}
      this.clearWaveEvent();this.showBanner('⌛ Bonus expired','Continue the main mission',1100);
    }
  }
  clearWaveEvent(){
    const ev=this._waveEvent;if(!ev)return;
    if(ev.label){this.tweens.killTweensOf(ev.label);if(ev.label.active)ev.label.destroy();}
    for(const label of ev.labels||[])if(label&&label.active)label.destroy();
    for(const icon of [ev.icon,...(ev.icons||[])])if(icon&&icon.active)icon.destroy();
    if(ev.courier){ev.courier._eventCourier=false;if(ev.courier.active)ev.courier.clearTint();}
    for(const c of ev.crates||[]){c._eventCache=false;if(c.active)c.clearTint();}
    this._waveEvent=null;
  }
  onWaveEventCourier(e){
    const ev=this._waveEvent;if(!ev||ev.type!=='courier'||ev.courier!==e)return;
    this.clearWaveEvent();this.spawnSugarCoins(Math.round(35*this.diffMul().reward));
    this.grantCurrencyReward(1,this.currencyTierFor(),'🍬 Courier caught!');
  }
  onWaveEventCache(c){
    const ev=this._waveEvent;if(!ev||ev.type!=='cache'||!c._eventCache)return;
    c._eventCache=false;ev.remaining--;
    if(ev.remaining>0){this.floatText(c.x,c.y-35,ev.remaining+' jars left',0xffd166);return;}
    this.clearWaveEvent();this.spawnSugarCoins(Math.round(30*this.diffMul().reward));
    this.grantCurrencyReward(1,this.currencyTierFor(),'🧰 Cache opened!');
  }
  // Main objective kill tracking.
  objOnKill(e){
    const o=this.waveObjective;if(!o||o.done)return;
    if(o.type==='hunt'&&o._huntPhase==='clear'&&e&&!e.isBoss&&!e.isMini&&!e._waveObjectiveTarget){o._huntKills=Math.min(o._huntKillGoal,o._huntKills+1);if(o._huntKills>=o._huntKillGoal){o._huntPhase='elite';o._huntSpawnAt=this.time.now;this.showBanner('Elite revealed','Follow the marker and defeat the Elite',1500);}this.renderWaveObjectiveHUD();}
    if(o.type==='fill'&&e&&!e.isBoss&&!e.isMini){o.progress=Math.min(o.target,o.progress+1);this.renderWaveObjectiveHUD();if(o.progress>=o.target){this.completeWaveObjective();return;}}
    if(o.type==='seasonCycle'&&o.storm?.harvest&&e&&!e.isBoss&&!e.isMini&&this.seasonHarvest(o,e))return;
  }

  objectivePosition(i=0,n=1,minR=240,maxR=390){
    const lim=WORLD/2-130;let pos={x:this.player.x,y:this.player.y};
    if(n>1){ minR=Math.round(minR*1.6); maxR=Math.round(maxR*2.2); }   /* v8.1.105 เจ้าของ: ภารกิจหลายจุด (แกน Escort the Wisp ฯลฯ) กระจุกกลางแมพ → กระจายไกลขึ้นทั่วแมพ · ภารกิจจุดเดียวคงระยะเดิม */
    const base=Math.random()*TAU;   /* v8.1.77 เจ้าของ: Clean Air เดินไปขวาตลอด → จุดเดียวเคยเริ่มที่มุม 0 (ขวา) เสมอ */
    for(let tryN=0;tryN<8;tryN++){const a=base+(i/n)*TAU+Phaser.Math.FloatBetween(-.38,.38)+tryN*.72,r=Phaser.Math.Between(minR,maxR);pos={x:Phaser.Math.Clamp(this.player.x+Math.cos(a)*r,-lim,lim),y:Phaser.Math.Clamp(this.player.y+Math.sin(a)*r,-lim,lim)};let blocked=false;if(this._smap){const q=inMapPt(pos.x,pos.y,130);pos={x:q[0],y:q[1]};if(this.dist(pos.x,pos.y,this.player.x,this.player.y)<minR*.6)blocked=true;}
      if(this.solidProps)this.solidProps.children.iterate(s=>{if(s&&s.active&&this.dist(pos.x,pos.y,s.x,s.y)<135)blocked=true;});if(!blocked)break;}
    return pos;
  }
  hitWaveNode(b,node){
    if(!b.active||!node.active||!node._waveObjectiveNode)return;
    if(node._coreLocked){if(!b.pierce)this.killBullet(b);this.vfxHitRing(node.x,node.y,0x8a5cff,false);return;}   // แกนคำสาปกันกระสุน — สะท้อนเป็นประกาย ไม่ลด HP
    const dmg=b.dmg||8;node.hp-=dmg;this.popDmg(Math.round(dmg),node.x,node.y,false);this.vfxHitRing(node.x,node.y,this.waveObjective?.color||0xffd166,false);if(!b.pierce)this.killBullet(b);if(node.hp<=0)this.destroyWaveObjectiveNode(node);
  }
  destroyWaveObjectiveNode(node){
    if(!node||!node.active)return;const x=node.x,y=node.y;if(node._objectiveCue){this.tweens.killTweensOf(node._objectiveCue);node._objectiveCue.destroy();node._objectiveCue=null;}
    node._waveObjectiveNode=false;node.setActive(false).setVisible(false);if(node.body)node.body.enable=false;this.burst(x,y,this.waveObjective?.color||0xffd166);
    const o=this.waveObjective;if(o&&o.type==='purge'&&!o.done){o.progress++;this.renderWaveObjectiveHUD();if(o.progress>=o.target)this.completeWaveObjective();}
  }
  /* ---- v8.2.4 🕳️ Hunger Crack (เจ้าของเลือก PoE Abyss) ----
     เส้นทาง 7 ท่อน คดเคี้ยวในแมพ · ปลายที่เปิดแล้ว (tip) เรืองแสง · ยืนใกล้ปลาย ≤ HC_NEAR → รอยแยกงอกต่อ (ครบทั้งเส้น ~22 วิ) · ไม่อยู่ = หยุดงอก (ไม่ถอย ไม่เลือดไหล)
     มอนคลานออกจากรอยแยกที่เปิดแล้วทุก ~2.4 วิ (ถี่ขึ้นตามความคืบหน้า) · ปลายทางเป็นหลุมเห็นจาง ๆ ตั้งแต่ต้น · ถึงหลุม = หลุมระเบิด ล้างมอนรอบ ๆ + รางวัลของภารกิจตามปกติ */
  spawnHungerCrack(){ const o=this.waveObjective;if(!o)return;this.a23Cue?.('event_hunger_crack_open',.3,1); const inR=this.hungerCrackRoom?.()||inMapPt,s0=this.objectivePosition(0,1,220,320),s1=inR(s0.x,s0.y,90),start={x:s1[0],y:s1[1]},pts=[{x:start.x,y:start.y}];   /* v8.3.277 เจ้าของ: รอยแยกอยู่ในห้องที่เกิด */ const mid=inR.mid||{x:0,y:0}; let a=Math.atan2(mid.y-start.y,mid.x-start.x)+Phaser.Math.FloatBetween(-1,1);
    const segN=(this.stageIndex||0)<5?HC_SEGS[0]:HC_SEGS[1]; for(let i=0;i<segN;i++){ a+=Phaser.Math.FloatBetween(-.75,.75); const L=Phaser.Math.Between(120,170),q=pts[pts.length-1],[nx,ny]=inR(q.x+Math.cos(a)*L,q.y+Math.sin(a)*L,inR.mid?90:160); if(Math.hypot(nx-q.x,ny-q.y)<60){a+=Math.PI*.6;i--;if(pts.length>40)break;continue;} pts.push({x:nx,y:ny}); }
    const cum=[0]; for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y));
    const jag=[]; for(let i=0;i<pts.length-1;i++){ const A=pts[i],B=pts[i+1],n=7,ang=Math.atan2(B.y-A.y,B.x-A.x); for(let k=0;k<n;k++){ const t=k/n,j=k?Phaser.Math.FloatBetween(-12,12):0; jag.push({x:A.x+(B.x-A.x)*t-Math.sin(ang)*j,y:A.y+(B.y-A.y)*t+Math.cos(ang)*j,d:cum[i]+(cum[i+1]-cum[i])*t,w:Phaser.Math.FloatBetween(.55,1.25),b:Math.random()}); } } jag.push({...pts[pts.length-1],d:cum[cum.length-1]});
    const end=pts[pts.length-1],L=cum[cum.length-1],holes=HC_HOLES.map(f=>{ const d=Math.min(L,Math.max(80,L*f)),   /* v8.2.79 หลุมต้องอยู่บนเส้นเสมอ (เส้นสั้น <80 เคยค้าง) */
      q=this.hungerCrackAt0(pts,cum,d); return {d,x:q.x,y:q.y,open:false}; });
    this.sideCLoad?.(['side_c_soul','side_c_portal']);
    this._crack={souls:0,soulGoal:30,pts,cum,jag,L,head:0,tip:{x:start.x,y:start.y},holes,hi:0,st:'run',look:this.hungerCrackLook?.(),tag:'hc'+Date.now()+Math.random(),pack:null,packT:0,g:this.camWorld(this.add.graphics().setDepth(4)),hole:this.camWorld(this.add.graphics().setDepth(3)),end};
    this._crack.holes.forEach((H,i)=>{ H.stream=0; H.sT=0; H.pack=[]; H.final=i===this._crack.holes.length-1; }); this._crack.trT=1; this._crack.fw=0; this._crack.fwT=0; this._crack.pack=[];
    this.tickHungerCrack(0,o); this.floatText?.(start.x,start.y-50,'🕳️ The crack is spreading!',0xc58bff); }
  /* จุดในห้องของเวฟนี้ (ผังด่าน) · ไม่มีผัง = ใช้ทั้งสนามตามเดิม */
  hungerCrackRoom(){ const M=this._smap; if(!M||M.S.boss)return null; const R=M.rooms[M.ph],P={parts:[{pts:R.pts,r:R.r}]},f=(x,y,m)=>{ const q=dreamNear(P,x,y,Math.min(m,R.r*.4)); return q?[q.x,q.y]:[x,y]; }; f.mid={x:R.x,y:R.y}; return f; }
  /* สีรอยแยกตามพื้นของด่าน: bg ก้นรอย · lip ขอบดินด้านมืด · rim ขอบที่โดนแสง · rock เศษหิน */
  hungerCrackLook(){ const L=typeof SMAP_LOOK!=='undefined'&&this._smap&&SMAP_LOOK[this._smap.kind],h=c=>parseInt(c.slice(1),16); return L?{bg:h(L.bg),lip:h(L.edge[0]),rim:h(L.face[0]),rock:h(L.face[1])}:{bg:0x120c10,lip:0x1d151b,rim:0x6d5a63,rock:0x4a3c44}; }
  /* v8.3.277 เจ้าของ: เวฟจบแล้วรอยแยกยังไปต่อจนจบ · ระหว่างเดินไปห้องถัดไปและตอนรอมินิบอส/บอส */
  crackLive(){ const o=this.waveObjective; return !!(this._crack&&o&&!o.done&&o.type==='capture'&&this._v83Mission?.o===o); }
  crackTail(dt){ if(!this.crackLive()||this.state!=='play'||(this.mode==='wave'&&!this.smapWalking?.())||this.mode==='boss'||this.mode==='mini'||this.mode==='reward')return; this.objNodeG?.clear?.(); this.tickHungerCrack(dt,this.waveObjective); if(this.waveObjective)this.renderWaveObjectiveHUD?.(); }
  hungerCrackAt0(P,C,d){ for(let i=1;i<P.length;i++)if(d<=C[i]){ const t=(d-C[i-1])/Math.max(1,C[i]-C[i-1]); return {x:P[i-1].x+(P[i].x-P[i-1].x)*t,y:P[i-1].y+(P[i].y-P[i-1].y)*t}; } return {...P[P.length-1]}; }
  hungerCrackAt(d){ const c=this._crack; return this.hungerCrackAt0(c.pts,c.cum,Phaser.Math.Clamp(d,0,c.L)); }
  hungerCrackGlyph(f){ const c=this._crack,n=c?c.holes.length:HC_HOLES.length,k=c?c.holes.filter(h=>h.open).length:Math.round(Phaser.Math.Clamp(f,0,1)*n); return '▰'.repeat(k)+'▱'.repeat(Math.max(0,n-k)); }
  crackSoul(e){
    const c=this._crack;
    if(!c||!e.active||!c.tag||e._hcTag!==c.tag||c.souls==null)return;
    this.crackDrop?.(c,e);e._hcTag=null;
    if(e._soulBoss){
      e._soulBoss=false;this.spawnLoot?.(e.x,e.y,2);
      this.floatText?.(e.x,e.y-90,'Soul Keeper · bonus gear',0xffdc91);
      return;
    }
    if(c.elite)return;
    this.sideCSoul?.(c,e);
    c.souls=Math.min(c.soulGoal,c.souls+(e.isMini?20:e.isElite?5:1));
    if(c.souls>=c.soulGoal&&!c.portal){
      c.portal=true;this.sideCPortal?.(c);this.showBanner?.('Soul gate open','The Soul Keeper guards the final hole',1800);
    }
  }
  hungerCrackHud(frac){
    const c=this._crack;
    if(c?.st!=='final')return this.hungerCrackGlyph(frac);
    return 'Final wave '+Math.max(1,c.fwN||0)+'/'+HC_FINAL_WAVES+(c.elite?' · '+(this.waveObjective?._hcLeft||0)+' left':'');
  }
  hungerCrackTarget(c){
    if(c.st!=='final')return c.tip;
    const H=c.holes[c.holes.length-1],p=this.player;
    if(!p||!c.elite)return H;
    let best=null,dist=Infinity;
    for(const e of H.pack||[]){
      if(!e?.active||e._hcTag!==c.tag)continue;
      const d=this.dist(p.x,p.y,e.x,e.y);
      if(d<dist){best=e;dist=d;}
    }
    return best||H;
  }
  /* v8.2.7 สถานะ (v8.3.277): run (ลามเอง HC_CRAWL px/วิ) → ถึงหลุม: แตก (มอน + ของ) แล้วลามต่อ … หลุมสุดท้าย: final (มอนกลุ่มใหญ่ + Elite · ฆ่าหมดหรือ 35 วิ = จบ) */
  tickHungerCrack(dt,o){ const c=this._crack;if(!c)return;
    if(c.portal&&!c.portalArt&&this.realTex?.('side_c_portal'))this.sideCPortal?.(c);
    if(c.souls!=null)this.sideTag?.(o,c.portal?'✦ Soul Keeper':c.elite?'Crack Brute':'✦ Souls '+c.souls+'/'+c.soulGoal,'#e4b9ff'); const P=this.player,play=this.state==='play'&&!o.done,ch=(this.stageIndex||0)<5?0:1; if(!P)return;
    if(play&&c.st!=='final'){ c.st='run'; if(!c.started){ c.started=true; Sfx.orderCue?.('wave_start',.3,1.3); this.screenShake?.(120,.004); } }   /* v8.3.277 เจ้าของ: ลามเองจนจบ ไม่ต้องยืนใกล้ */
    if(play&&c.st==='run'&&dt>0){ c.head=Math.min(c.L,c.head+dt*HC_CRAWL[ch]); Sfx.eventLoopStart?.('event_capture_charge',.2,.9);
      c.trT-=dt; if(c.trT<=0){ c.trT=HC_TRICKLE[ch]; const k=Math.random()<.4?2:1; for(let i=0;i<k;i++){ const q=this.hungerCrackAt(Math.max(0,c.head-Phaser.Math.Between(40,300))); this.hungerCrackCrawlAt(c,q.x,q.y,i); } }
      const H=c.holes[c.hi]; if(H&&c.head>=H.d){ this.hungerCrackErupt(c,c.hi); c.hi++; if(H.final){ c.st='final'; Sfx.eventLoopStop?.('event_capture_charge'); } } }
    else Sfx.eventLoopStop?.('event_capture_charge');
    const tp=this.hungerCrackAt(c.head); c.tip.x=tp.x; c.tip.y=tp.y;
    if(play)for(const H of c.holes){ if(H.stream>0){ H.sT-=dt; if(H.sT<=0){ H.sT=H.final?HC_FINAL_STREAM:HC_HOLE_GAP; H.stream--; const tk=H.final&&(H.tank||0)>0&&H.stream%3===1; if(tk)H.tank--; const e=this.hungerCrackCrawlAt(c,H.x,H.y,H.stream,tk?'tank':null); if(e)H.pack.push(e); } }
      if(H.open&&!H.final&&!H.looted&&H.stream<=0&&H.pack.length&&H.pack.every(e=>!e||!e.active||e._hcTag!==c.tag)){ H.looted=true; this.hungerCrackHoleLoot(c,H); } }
    o.progress=Math.min(o.target*.95,o.target*(c.head/Math.max(1,c.L))*.9);
    if(c.st==='final'&&play){ const F=c.holes[c.holes.length-1]; c.packT+=dt; c.fwT-=dt;
      if(c.fw>0&&c.fwT<=0&&F.stream<=0){ c.fw--; c.fwT=HC_FINAL_GAP; c.fwN=(c.fwN||0)+1; F.stream=HC_FINAL_PER[ch]; F.tank=HC_FINAL_TANKS[c.fwN-1]||0; F.sT=0; this.floatText?.(F.x,F.y-60,F.tank?'🕳️ Something big is coming!':'🕳️ More pour out!',0xc58bff); }
      if(c.fw<=0&&F.stream<=0&&!c.elite){ c.elite=true; try{ const e=this.spawnElite(true,true); if(e){ e.setPosition?.(F.x+20,F.y); e._hcTag=c.tag; F.pack.push(e); this.emergeFoe?.(e,'ground'); } }catch(err){} try{ const b=this.hungerCrackBrute?.(c,F); if(b){
          F.pack.push(b);
          if(c.portal){
            b._soulBoss=true;
            this.sideActorArt?.(b,'side_b_soul',110,()=>this._crack===c&&c.brute===b&&b._hcTag===c.tag&&b._soulBoss);
            b.hp=b.maxhp=Math.round(b.maxhp*1.5);c.soulCD=2;
            b.setTint?.(0x88fbff);this.showBanner?.('Soul Keeper','Dodge the spiral · extra gear on defeat',1700);
          }
        } }catch(err){} }
      if(c.brute){ const b=c.brute; if(b.active){ c.bx=b.x; c.by=b.y; } else if(!c.bruteLoot){ c.bruteLoot=true; try{ const g=this.spawnLoot?.(c.bx??F.x,c.by??F.y,1); if(g)this.lootHold?.(g,1400); }catch(err){} this.floatText?.(c.bx??F.x,(c.by??F.y)-60,c.portal?'✦ Soul Keeper down!':'💜 Crack Brute down!',0xe0b3ff); } }
      if(c.brute?.active&&c.brute._soulBoss&&c.brute._hcTag===c.tag&&play){
        c.soulCD-=dt;
        if(c.soulCD<=0){ this.sideActorStrike?.(c.brute);c.soulCD=3;for(let i=0;i<8;i++)this.foeShot?.(c.brute.x,c.brute.y,c.packT+i*Math.PI/4,165,8+this.stageIndex,0x88fbff,1); }
      }
      const left=F.pack.filter(e=>e&&e.active&&e._hcTag===c.tag).length; o._hcLeft=left; c.pack=F.pack;
      if(c.elite)for(const e of F.pack){
        if(!e?.active||e._hcTag!==c.tag)continue;
        const x=e.x,y=e.y-(e.displayHeight||40)*.5-12,mark=this.objNodeG;
        mark?.lineStyle?.(2,0xf0ccff,.9);
        mark?.lineBetween?.(x-5,y,x,y+5);
        mark?.lineBetween?.(x,y+5,x+5,y);
      }
      if(c.elite&&left>0&&left<=HC_FINAL_TAIL&&!(c.brute?._soulBoss&&c.brute.active)){ c.tailT=(c.tailT||0)+dt; }else c.tailT=0;   /* v8.2.79 เจ้าของ: ค้างตอนจบ → เหลือ ≤2 ตัวนาน 6 วิ = จบเลย (ตัวที่เหลือกลายเป็นมอนปกติ) */
      if((c.elite&&left===0)||(c.tailT||0)>=HC_FINAL_TAIL_SEC||c.packT>=HC_FINAL_MAX){ if(left>0)for(const e of F.pack)if(e&&e._hcTag===c.tag)e._hcTag=null; this.drawHungerCrack(c); this.hungerCrackDone(c); o._finPts=c.holes.map(H=>({x:H.x,y:H.y})); { const E=o._finPts[o._finPts.length-1]; if(E)o._finAt=E; } this.completeWaveObjective(); return; } }
    this.drawHungerCrack(c); }
  hungerCrackErupt(c,i){this.a23Cue?.('event_hunger_crack_progress',.2,.5); const H=c.holes[i],last=!!H.final; H.open=true; const col=0xc58bff,ch=(this.stageIndex||0)<5?0:1;
    const eruption=this.hungerCrackFeedbackBurst?.(H.x,H.y,last?145:86,true);
    this.screenShake?.(last?320:160,last?.012:.005); this.hitStop?.(last?60:25); this.screenFlash?.(0xb06bff,eruption?(last?.16:.07):(last?.4:.18),last?380:200); Sfx.rewardCue?.('sfx_event_capture_complete',last?.5:.28);
    if(!eruption&&this.add?.circle)for(let k=0;k<(last?3:2);k++)this.time.delayedCall(k*90,()=>{ const r=this.camWorld(this.add.circle(H.x,H.y,40,col,0).setStrokeStyle(8-k*2,0xffe0ff,1).setDepth(90000)); this.tweens.add({targets:r,scale:(last?6:3.5)+k,alpha:0,duration:620,ease:'Cubic.out',onComplete:()=>r.destroy()}); });
    this.burst?.(H.x,H.y,col);
    if(last){ this.finaleHorde?.(this.waveObjective,this.waveObjective,0); c.fw=HC_FINAL_WAVES; c.fwT=0; c.packT=0; this.floatText?.(H.x,H.y-46,'🕳️ The Hunger pours out!',col); }
    else { H.stream=HC_HOLE_N[ch]; H.sT=.2; this.floatText?.(H.x,H.y-46,'🕳️ Something crawls out!',col); } }
  /* v8.2.48 Abyss Brute: ตัวถังใหญ่ ×1.4 เลือด ×3 ย้อมม่วงดำ ออกพร้อม Elite ที่หลุมสุดท้าย · ล้มได้ของ 1 ชิ้น */
  hungerCrackBrute(c,F){ if(!this.spawnEnemy||!this.player)return null; const B=typeof HC_BRUTE!=='undefined'?HC_BRUTE:{scale:1.4,hp:3,tint:0x8a5cc8},P=this.player,pa=Math.atan2(F.y-P.y,F.x-P.x),pd=Math.max(60,this.dist(P.x,P.y,F.x,F.y)); const e=this.spawnEnemy('tank',pa,pd); if(!e)return null;
    e.setPosition?.(F.x-24,F.y+6); e._hcTag=c.tag; e._hcBrute=true; e.hp=Math.round((e.hp||100)*B.hp); e.maxhp=e.hp; e.setScale?.((e.scaleX||1)*B.scale,(e.scaleY||1)*B.scale); const ov=this.realTex?.('hc94_abyss_brute')?this.artFollow?.(e,'hc94_abyss_brute',110):null; if(ov){ if(!this.anims.exists('hc94_brute_walk'))this.anims.create({key:'hc94_brute_walk',frames:this.anims.generateFrameNumbers('hc94_abyss_brute',{start:0,end:3}),frameRate:7,repeat:-1}); ov.play('hc94_brute_walk'); } else { e.tintColor=B.tint; e.setTint?.(B.tint); } c.brute=e;   /* v8.2.86 ใบ 94 Abyss Brute */ c.bx=e.x; c.by=e.y;
    this.emergeFoe?.(e,'ground'); this.floatText?.(F.x,F.y-80,c.portal?'✦ Soul Keeper!':'💜 Crack Brute!',0xe0b3ff); this.screenShake?.(220,.008); return e; }
  /* หลุมกลางทาง: ฆ่ามอนที่ไหลออกมาครบ = ของรางวัลที่หลุม */
  hungerCrackHoleLoot(c,H){ try{ const v=Math.round(6+(this.stageIndex||0)*.9),L0=this._lootAt; this.sugarStage=(this.sugarStage||0)+v; this.sugarRun=(this.sugarRun||0)+v; this._lootAt={x:H.x,y:H.y}; try{ this.missionLootBurst?.({noCur:true,noHold:false},v); }finally{ this._lootAt=L0; } }catch(err){} this.floatText?.(H.x,H.y-50,'✨ Hole cleared!',0xffe08a); this.vfxHitRing?.(H.x,H.y,0xffe08a,true); }
  hungerCrackCrawlAt(c,x,y,i,type){ if(!this.enemies||!this.player)return null; const P=this.player; if(this.enemies.countActive(true)>=(this.maxLive||60)+(c.st==='final'?(typeof HC_FINAL_CAP!=='undefined'?HC_FINAL_CAP:30):12))return null; const q={x:x+Phaser.Math.Between(-24,24),y:y+Phaser.Math.Between(-14,14)},pa=Math.atan2(q.y-P.y,q.x-P.x),pd=Math.max(60,this.dist(P.x,P.y,q.x,q.y));
    const e=(type&&this.spawnEnemy(type,pa,pd))||this.spawnEnemy((i|0)%3===2?'dasher':(i|0)%3===1?'fast':'normal',pa,pd)||this.spawnEnemy('fast',pa,pd); if(!e)return null; e.setPosition?.(q.x,q.y); e._hcTag=c.tag; this.emergeFoe?.(e,'ground'); this.specialFoeArt?.(e,'fo116_crack_crawler',type==='tank'?90:75,()=>e._hcTag===c.tag&&!e._hcBrute);   /* v8.3.168 ใบ 116 */ this.hungerCrackFeedbackBurst?.(q.x,q.y,type==='tank'?82:58); return e; }
  hungerCrackCrawl(c,H,k,last){ const out=[]; for(let i=0;i<k;i++){ const e=this.hungerCrackCrawlAt(c,H.x,H.y,i); if(e)out.push(e); } return out; }
  hungerCrackFeedbackBurst(x,y,size,major=false){
    if(!this.realTex?.('hc_new_emerge'))return null;
    if(!major&&!this.heroFxThrottle('hc_new_emerge',2,240))return null;
    return this.heroFx('hc_new_emerge',x,y+8,size,{anchor:'bottom',depth:y-1,alpha:major?.92:.7,must:major});
  }
  hungerCrackMouth(H,next,t){
    const frame=H.open?(H.final?2:1):0;
    const width=H.final?(H.open?144:85):(H.open?106:65);
    let sprite=H._mouth;
    if(!sprite?.active)H._mouth=sprite=this.feedbackSprite('hc_new_mouth',H.x,H.y,width,width,-99291);
    if(!sprite)return false;
    sprite.setFrame(frame).setDisplaySize(width,width).setAlpha(H.looted?.3:H.open?.8+.08*Math.sin(t*4):next?.62:.24);
    return true;
  }
  drawHungerCrack(c){ const g=c.g,h=c.hole; if(!g?.active)return; const t=(this.time?.now||0)/1000,J=c.jag,head=c.head,run=c.st==='run',K=c.look||(c.look=this.hungerCrackLook()),v=this.cameras?.main?.worldView,see=(x,y)=>!v?.width||x>v.x-60&&x<v.right+60&&y>v.y-60&&y<v.bottom+60; g.clear();
    /* v8.3.277 เจ้าของ: กลืนกับพื้นด่าน = ร่องดินแตกปากหยัก กว้างแคบไม่เท่ากัน เรียวลงที่ปลาย · สีขอบจากพื้นของด่านนั้น · แสงม่วงอยู่ก้นร่องเท่านั้น */
    const P=[]; for(const q of J){ if(q.d>head)break; P.push(q); } if(head>0)P.push({...this.hungerCrackAt(head),d:head,w:0,b:.5});
    const hw=q=>Math.min(1,(head-q.d)/110)*Math.min(1,(q.d+14)/60)*8*(q.w??1),N=P.map((q,i)=>{ const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y)||1; return {x:-(b.y-a.y)/l,y:(b.x-a.x)/l}; });
    const band=(col,al,ex,oy)=>{ g.fillStyle(col,al); for(let i=1;i<P.length;i++){ const a=P[i-1],b=P[i]; if(!see(a.x,a.y))continue; const u=N[i-1],w=N[i],p=hw(a)+(ex>0?ex*Math.min(1,(head-a.d)/60):0),q=hw(b)+(ex>0?ex*Math.min(1,(head-b.d)/60):0); if(ex<0&&p+ex<=0&&q+ex<=0)continue; const r=ex<0?Math.max(0,p+ex):p,s=ex<0?Math.max(0,q+ex):q;
      const x1=a.x+u.x*r,y1=a.y+u.y*r+oy,x2=a.x-u.x*r,y2=a.y-u.y*r+oy,x3=b.x+w.x*s,y3=b.y+w.y*s+oy,x4=b.x-w.x*s,y4=b.y-w.y*s+oy; g.fillTriangle(x1,y1,x2,y2,x3,y3); g.fillTriangle(x2,y2,x3,y3,x4,y4); } };
    band(K.bg,.22,8,2); band(K.rim,.6,1.5,2.5); band(K.lip,.95,2,-1.5); band(0x0b0610,.96,0,0); band(0x7a35c4,.34+.08*Math.sin(t*2.4),-4.5,1);
    for(let i=2;i<P.length-1;i++){ const q=P[i],n=N[i],k=q.b>.5?1:-1; if(!see(q.x,q.y))continue; const e=hw(q);
      if(i%3===0){ const l=(12+q.b*16)*Math.min(1,e/5),x=q.x+n.x*k*e,y=q.y+n.y*k*e,mx=x+n.x*k*l*.5+n.y*l*.35,my=y+n.y*k*l*.5-n.x*l*.35,ex=x+n.x*k*l,ey=y+n.y*k*l; g.lineStyle(1,K.rim,.45).lineBetween(x,y+1.6,mx,my+1.6).lineBetween(mx,my+1.6,ex,ey+1.6); g.lineStyle(2.4,0x0b0610,.85).lineBetween(x,y,mx,my); g.lineStyle(1.3,K.lip,.9).lineBetween(mx,my,ex,ey); }
      else if(i%3===1){ const x=q.x-n.x*k*(e+5+q.b*5),y=q.y-n.y*k*(e+5+q.b*5),z=2+q.b*2.4; g.fillStyle(K.bg,.45).fillEllipse(x,y+z*.7,z*2.6,z*1.1); g.fillStyle(K.rock,1).fillTriangle(x-z,y+z*.5,x+z*1.1,y+z*.4,x-z*.1,y-z); g.fillStyle(K.rim,1).fillTriangle(x-z*.5,y,x+z*.5,y,x-z*.1,y-z); } }
    const nx=c.holes[c.hi]; if(nx&&c.st!=='final'){ g.lineStyle(1.4,K.lip,.3+.12*Math.sin(t*3)); for(let i=1;i<J.length;i++){ const a=J[i-1],b=J[i]; if(a.d<head||b.d>nx.d||i%2)continue; if(see(a.x,a.y))g.lineBetween(a.x,a.y,b.x,b.y); } }   // รอยร้าวเล็กนำทางไปหลุมถัดไป
    if(c.st!=='final'){ const T=c.tip,pr=1+.2*Math.sin(t*(run?14:7)); g.fillStyle(0x9a55e0,.16).fillEllipse(T.x,T.y+2,34*pr,20*pr); g.fillStyle(0xd9a8ff,.5).fillEllipse(T.x,T.y,9*pr,5*pr);
      for(let i=0;i<4;i++){ const f=(t*1.6+i*.25)%1,a=i*1.9+Math.floor(t*1.6+i*.25)*2.3; g.fillStyle(K.rock,1-f).fillCircle(T.x+Math.cos(a)*(6+f*16),T.y+Math.sin(a)*(4+f*8)-Math.sin(f*Math.PI)*12,2.2-f); } }   // เศษพื้นกระเด็นที่ปลาย
    if(h?.active){ h.clear(); c.holes.forEach((H,i)=>{ const big=i===c.holes.length-1,s=big?1.4:1,nextOne=i===c.hi&&c.st!=='final'; if(typeof HC_SOFT_EDGE!=='undefined'&&HC_SOFT_EDGE){ const k=H.open?1:.6; for(let r=0;r<4;r++)h.fillStyle((c.look||{}).bg??0x12061c,(.09+.03*r)*k).fillEllipse(H.x,H.y+4,(120-r*16)*s,(60-r*8)*s); }   /* v8.3.160 เจ้าของ: หลุมกลืนกับพื้น = เงานุ่มไล่ระดับรอบปาก */ if(this.hungerCrackMouth?.(H,nextOne,t))return; if(H.open){ h.fillStyle(0x07020c,.9).fillEllipse(H.x,H.y,84*s,42*s); h.lineStyle(4,0xb06bff,.7+.2*Math.sin(t*5+i)).strokeEllipse(H.x,H.y,92*s,48*s); h.fillStyle(0x7a2ad0,.35+.15*Math.sin(t*4+i)).fillEllipse(H.x,H.y,46*s,20*s); }
      else { h.fillStyle(0x07020c,.25+(nextOne?.2:0)).fillEllipse(H.x,H.y,64*s,32*s); h.lineStyle(2,0xb06bff,(nextOne?.45:.2)+.1*Math.sin(t*5)).strokeEllipse(H.x,H.y,70*s,36*s); } }); } }
  hungerCrackDone(c){ this.crackCleared?.(); Sfx.eventLoopStop?.('event_capture_charge'); if(!this.a23Cue?.('event_hunger_crack_complete',.4,1))Sfx.rewardCue?.('sfx_event_capture_complete',.65); const E=c.holes[c.holes.length-1]||c.end;
    this.screenFlash?.(0xd9a8ff,.85,520); this.screenShake?.(460,.014); this.hitStop?.(70); this.captureFinishSweep?.(E.x,E.y,200);
    if(this.add?.circle)for(let i=0;i<4;i++)this.time.delayedCall(i*110,()=>{ const r=this.camWorld(this.add.circle(E.x,E.y,60,0xb06bff,0).setStrokeStyle(10-i*2,0xffe0ff,1).setDepth(90000)); this.tweens.add({targets:r,scale:8+i*2,alpha:0,duration:820,ease:'Cubic.out',onComplete:()=>r.destroy()}); });
    for(let i=0;i<3;i++)this.burst?.(E.x+Phaser.Math.Between(-40,40),E.y+Phaser.Math.Between(-30,30),i%2?0xffe08a:0xc58bff);
    try{ const si=this.stageIndex||0,v=Math.round((16+si*2.2)*(typeof HC_CHEST_MUL!=='undefined'?HC_CHEST_MUL:1)),L0=this._lootAt; this.sugarStage=(this.sugarStage||0)+v; this.sugarRun=(this.sugarRun||0)+v; this._lootAt={x:E.x,y:E.y}; try{ this.missionLootBurst?.({noHold:false},v); }finally{ this._lootAt=L0; }
      this._lootMinRare=true; try{ const g=this.spawnLoot?.(E.x+30,E.y-20,(si>=10||this.endgameDropActive?.())?2:1); if(g)this.lootHold?.(g,1600); }finally{ this._lootMinRare=false; } this.floatText?.(E.x,E.y-70,'🎁 Crack chest!',0xffe08a); }catch(err){}   /* v8.2.44 หีบ Abyss */
    this.clearHungerCrack(true); }
  clearHungerCrack(fade){ const c=this._crack; if(!c)return; this._crack=null; c.portalArt?.destroy();c.wisps?.forEach(s=>s.destroy()); Sfx.eventLoopStop?.('event_capture_charge'); for(const o of [c.g,c.hole,...c.holes.map(h=>h._mouth)]){ if(!o?.active)continue; if(fade&&this.tweens){ this.tweens.add({targets:o,alpha:0,duration:700,onComplete:()=>o.destroy()}); } else o.destroy(); } }
  captureKillBonus(e){ const o=this.waveObjective,z=this._captureZone; if(!o||o.done||o.type!=='capture'||!z||!e||e.isBoss)return; if(this.dist(e.x,e.y,z.x,z.y)>z.radiusGoal)return; const cap=o.target*.25,left=cap-(o._killB||0); if(left<=0)return; const add=Math.min(left,e.isElite||e.isMini?1.5:.15); o._killB=(o._killB||0)+add; o.progress=Math.min(o.target,o.progress+add);   /* v8.1.164 เจ้าของ: มอนกรูเข้าวงเยอะ หลอดเต็มเร็วไป → ฆ่าในวง +0.15 วิ (Elite/มินิ +1.5) · โบนัสรวมไม่เกิน 25% ของหลอด */ if(add>=1||Math.random()<.2)this.floatText?.(e.x,e.y-30,'+'+(Math.round(add*10)/10)+'s',0xffd166); }   /* v8.1.77 ฆ่าในวง = หลอดเร็วขึ้น */
  spawnCaptureZone(){
    const o=this.waveObjective;if(!o||o.type!=='capture')return;const pos=this.objectivePosition(0,1,250,370),r=140;   /* v8.1.77 เจ้าของ: วงใหญ่ขึ้น ขยายมากขึ้น · หลอดไม่ลดเลย */
    this._captureZone=this.camWorld(this.add.circle(pos.x,pos.y,r,o.color,.12).setStrokeStyle(4,o.color,.82).setDepth(pos.y-2));this._captureZone.radiusGoal=r;this._captureZone.r0=r;   // ขยายเขต (112→140) ให้ยืนในวงแล้วนับแน่นอน
    this._captureRing=this.camWorld(this.add.image(pos.x,pos.y,'vfx_magic_circle').setTint(o.color).setDisplaySize(r*2,r*1.72).setDepth(pos.y-1).setAlpha(.7));
    this.tweens.add({targets:this._captureRing,rotation:TAU,alpha:{from:.36,to:.68},duration:1800,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  }
  // v5.19.1 Capture ลูกเล่น: สีวงค่อย ๆ เปลี่ยนเป็นทอง · วงในโตตาม progress · เสียงติ๊งทุก 10% · มอนพุ่งเข้ามาเป็นระลอกพร้อมลูกศรเตือน
  // v8.0.18 เจ้าของ: ไม่ยืนในวง = เลือดไหลเหมือน Escort · ผ่อนผัน 2.5 วิ (เริ่มภารกิจ 4.5 วิ ให้เดินไปถึงวง) · กลับเข้าวง = ชั้นลดเร็ว
  captureBleed(dt,inside,o){ const P=this.player; if(!P||this._inTutorial||this.state!=='play')return; if(o._out==null)o._out=-2;
    if(inside){o._zoneWarn=false; if(o._out>0){ o._out=Math.max(0,o._out-dt*4); if(!o._out){ o._bleedStk=0; o._bleedT=0; } } return; }
    if(o._out<=0&&!o._zoneWarn){o._zoneWarn=true;Sfx.orderCue?.('out_of_zone',.22,1);}o._out+=dt; if(o._out<2.5)return; const stk=Math.min(10,1+Math.floor((o._out-2.5)/1.5));this._heroBleed=o;this._heroBleedAt=this.elapsed||0; if(stk!==o._bleedStk){ o._bleedStk=stk; this.floatText(P.x,P.y-60,'🩸 Bleeding ×'+stk,0xff4a5a); if(stk===1)this.showBanner('🩸 Get back in the ring!','Standing outside the ring makes you bleed',1400); }
    o._bleedT=(o._bleedT||0)+dt; if(o._bleedT>=.5){ o._bleedT=0;Sfx.orderCue?.('bleed_tick',.12,.45); P.hp-=P.maxhp*.004*stk; P.setTint?.(0xff6a6a); this.time.delayedCall(120,()=>{ if(P.active)P.clearTint?.(); }); if(P.hp<=0)this.die(); } }
  tickCaptureFX(dt,inside,o){ const z=this._captureZone;if(!z)return;if(inside&&this.state==='play'&&!o.done){const f=Math.min(1,o.progress/Math.max(1,o.target));Sfx.eventLoopStart?.('event_capture_charge',.16+.18*f,.8+.5*f);}else Sfx.eventLoopStop?.('event_capture_charge');const f=Phaser.Math.Clamp(o.progress/Math.max(1,o.target),0,1);
    const r0=z.r0||140,want=r0+f*240;z.radiusGoal+=(want-z.radiusGoal)*Math.min(1,dt*3);const R=z.radiusGoal;z.setRadius(R);if(this._captureRing)this._captureRing.setDisplaySize(R*2,R*1.72);
    const c0=Phaser.Display.Color.ValueToColor(o.color),c1=Phaser.Display.Color.ValueToColor(0xffd166),mix=Phaser.Display.Color.Interpolate.ColorWithColor(c0,c1,100,Math.round(f*100)),col=Phaser.Display.Color.GetColor(mix.r,mix.g,mix.b);
    z.setStrokeStyle(4+f*4,col,0.85);if(this._captureRing)this._captureRing.setTint(col);
    if(!this._captureFill){this._captureFill=this.camWorld(this.add.circle(z.x,z.y,R,col,0.3).setDepth(z.depth).setScale(0.02));}
    const fl=this._captureFill;fl.setFillStyle(col,inside?0.34:0.18);fl.setRadius(R);fl.scale+=((Math.max(0.02,f))-fl.scale)*Math.min(1,dt*6);
    z.setScale(1+Math.sin(this.time.now/(inside?140:320))*(inside?0.025:0.01));
    const step=Math.floor(f*10);if(step>(o._capStep||0)){o._capStep=step;if(Sfx.chestTick)Sfx.chestTick(step*3);
      const p=this.camWorld(this.add.circle(z.x,z.y,R*Math.max(.1,f),col,0).setStrokeStyle(5,col,0.9).setDepth(z.depth+1));this.tweens.add({targets:p,scale:1.35,alpha:0,duration:480,onComplete:()=>p.destroy()});
      this.floatText(z.x,z.y-R-10,(step*10)+'%',col);}
    if(inside&&f>0.05){o._rushT=(o._rushT??5)-dt;if(o._rushT<=0){o._rushT=Phaser.Math.FloatBetween(3.6,5.2)-f*1.2;this.captureRush(z);}}
    this.captureHud?.(z,R,f,col,inside,o); const q=Math.floor(f*4); if(q>(o._capQ||0)&&q<4){ o._capQ=q; this.capturePulse?.(z,R,col); } }
  /* v8.1.150 เจ้าของ: Capture the Zone ยืนเฉย ๆ ไม่รู้ทำอะไร → เส้นความคืบหน้ารอบขอบวง + วินาทีที่เหลือกลางวง + ทุก 25% วงปล่อยคลื่นผลักมอน · จบ = ล้างมอนรอบวง */
  captureHud(z,R,f,col,inside,o){ if(!this.add?.graphics)return; let g=this._captureArc; if(!g||!g.scene){ g=this._captureArc=this.camWorld(this.add.graphics().setDepth(z.depth+2)); }
    g.clear(); g.lineStyle(9,0x1a0f24,.45).strokeCircle(z.x,z.y,R+8); if(f>0){ g.lineStyle(7,col,.95).beginPath(); g.arc(z.x,z.y,R+8,-Math.PI/2,-Math.PI/2+TAU*f,false); g.strokePath(); }
    const left=Math.max(0,Math.ceil((o.target||0)-(o.progress||0))); let t=this._captureSec;
    if(!t||!t.scene){ t=this._captureSec=this.camWorld(this.add.text(z.x,z.y,'',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'40px',color:'#ffffff',stroke:'#1a0f24',strokeThickness:7}).setOrigin(.5).setDepth(z.depth+3)); }
    t.setPosition(z.x,z.y).setText(inside?left+'s':'⬇ '+left+'s').setAlpha(inside?.95:.7).setColor(inside?'#ffffff':'#ffd0d8'); return left; }
  capturePulse(z,R,col){ if(!z)return 0; let n=0; const PR=R*1.25;
    (this.enemies?.getChildren?.()||[]).slice().forEach(e=>{ if(!e||!e.active||e.isBoss||e.isDummy)return; const d=this.dist(e.x,e.y,z.x,z.y); if(d>PR)return; const a=Math.atan2(e.y-z.y,e.x-z.x),hard=e.isElite||e.isMini;
      this.damage?.(e,(e.maxhp||e.hp||10)*(hard?.08:.4),e.x,e.y); if(e.active&&!hard){ e.knock=Math.max(e.knock||0,.35); e.setVelocity?.(Math.cos(a)*520,Math.sin(a)*520); } n++; });
    if(this.add?.circle){ const w=this.camWorld(this.add.circle(z.x,z.y,R*.3,col,0).setStrokeStyle(10,0xfff1b0,.95).setDepth(z.depth+2)); this.tweens?.add({targets:w,scale:PR/(R*.3),alpha:0,duration:420,ease:'Cubic.out',onComplete:()=>w.destroy()}); }
    this.screenShake?.(160,.006); Sfx.orderCue?.('mission_tube_pop',.35,.3); return n; }
  captureRush(z){ const a=Math.random()*TAU,far=Math.max(this.W,this.H)/this.viewZoom*0.55,sx=z.x+Math.cos(a)*far,sy=z.y+Math.sin(a)*far;
    const ang=Math.atan2(z.y-sy,z.x-sx),mx=z.x+Math.cos(a)*(z.radiusGoal+90),my=z.y+Math.sin(a)*(z.radiusGoal+90);
    const warn=this.camWorld(this.add.text(mx,my,'➤➤',{fontFamily:'sans-serif',fontStyle:'bold',fontSize:'34px',color:'#ff5a6e',stroke:'#1a0f24',strokeThickness:6}).setOrigin(0.5).setRotation(ang).setDepth(90000));
    this.tweens.add({targets:warn,alpha:{from:1,to:0.25},scale:{from:1,to:1.25},yoyo:true,repeat:3,duration:180,onComplete:()=>warn.destroy()});
    this.showBanner('⚠ Incoming!','Enemies are rushing the zone',900);if(Sfx.select)Sfx.select();
    this.time.delayedCall(1100,()=>{ if(!this._captureZone)return;const n=6+Math.min(4,this.stageIndex||0)+Math.round(Phaser.Math.Clamp(this.waveObjective?this.waveObjective.progress/25:0,0,1)*4),pa=Math.atan2(sy-this.player.y,sx-this.player.x),pd=this.dist(sx,sy,this.player.x,this.player.y);
      for(let i=0;i<n;i++){const e=this.spawnEnemy(i%2?'fast':'dasher',pa+Phaser.Math.FloatBetween(-0.18,0.18),pd*Phaser.Math.FloatBetween(0.95,1.08));if(e&&e.spd)e.spd*=1.35;} }); }
  // v5.22: จบ capture = วงชำระขยายใหญ่ทั่วจอ + จอแฟลชขาวทอง + เสียง
  captureFinishSweep(x,y,R){ let n=0; const FR=Math.max(R*2.2,520); (this.enemies?.getChildren?.()||[]).slice().forEach(e=>{ if(!e||!e.active||e.isBoss||e.isDummy||this.dist(e.x,e.y,x,y)>FR)return; const hard=e.isElite||e.isMini; this.damage?.(e,(e.maxhp||e.hp||10)*(hard?.25:5),e.x,e.y); n++; }); return n; }   /* v8.1.150 จบวง = ล้างมอนธรรมดารอบวง (Elite/มินิบอส −25%) */
  captureDoneFX(){ Sfx.eventLoopStop?.('event_capture_charge');Sfx.rewardCue?.('sfx_event_capture_complete',.65);this._captureSfxAt=this.time.now;const z=this._captureZone;if(!z)return;const R=z.radiusGoal,x=z.x,y=z.y;

    this.screenFlash(0xfff4c2,0.85,520);this.screenShake(420,0.012);if(this.hitStop)this.hitStop(60);
    this.captureFinishSweep?.(x,y,R);
    const big=Math.max(this.W,this.H)/this.viewZoom/R*1.1;
    const disc=this.camWorld(this.add.circle(x,y,R,0xffe08a,0.55).setDepth(89990));this.tweens.add({targets:disc,scale:big,alpha:0,duration:900,ease:'Cubic.out',onComplete:()=>disc.destroy()});
    const ring=this.camWorld(this.add.image(x,y,'vfx_magic_circle').setTint(0xffd166).setDisplaySize(R*2,R*1.72).setDepth(89995));this.tweens.add({targets:ring,scaleX:ring.scaleX*big*0.8,scaleY:ring.scaleY*big*0.8,rotation:TAU*0.5,alpha:0,duration:1000,ease:'Cubic.out',onComplete:()=>ring.destroy()});
    for(let i=0;i<4;i++)this.time.delayedCall(i*120,()=>{const r=this.camWorld(this.add.circle(x,y,R,0xffd166,0).setStrokeStyle(10-i*2,0xfff1b0,1).setDepth(90000));this.tweens.add({targets:r,scale:big*(0.6+i*0.15),alpha:0,duration:800,ease:'Cubic.out',onComplete:()=>r.destroy()});});
    this.floatText(x,y-R-20,'✨ PURIFIED!',0xffd166); }
  // ===== Escort the Wisp (purge objective) =====
  /* v8.3.268 เจ้าของ: Escort the Wisp จบในห้องเดียว · ตะเกียง 3 ดวงในห้องปัจจุบัน · Wisp ไปทีละดวง · ฆ่ามอนในวงแสง (หรือยืนในวงแล้วฆ่า) ครบ 10 = ติด · มอนแดงถึงตัว Wisp = แสงลด 2 · ย้ายห้อง = Wisp ตามไปเอง */
  wispSpots(n){ const M=this._smap,P=this.player,R=M&&!M.S.boss?M.rooms[M.ph]:null,out=[]; for(let gap=300;out.length<n&&gap>=0;gap-=50)for(let t=0;t<24&&out.length<n;t++){ const a=Math.random()*TAU; let x,y; if(R){ const c=R.pts[Math.floor(Math.random()*R.pts.length)],d=Math.sqrt(Math.random())*R.r*.78; x=c[0]+Math.cos(a)*d; y=c[1]+Math.sin(a)*d; } else { const d=190+Math.random()*270; [x,y]=inMapPt(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d,130); }
      if(out.some(q=>this.dist(q.x,q.y,x,y)<gap))continue; let blocked=false; if(gap>100)this.solidProps?.children?.iterate?.(s=>{ if(s&&s.active&&this.dist(x,y,s.x,s.y)<110)blocked=true; }); if(!blocked)out.push({x,y}); } return out; }
  spawnPurifyWisp(){
    const o=this.waveObjective;if(!o||o.type!=='purge')return;
    this.killPurifyWisp(false);
    const P=this.player,painted=this.textures.exists('objective_wisp'),[x,y]=[P.x,P.y-60];
    const wisp=this.camWorld((painted?this.add.image(x,y,'objective_wisp').setScale(.36):this.add.circle(x,y,14,0xfff2b8,1).setStrokeStyle(3,o.color,0.9)).setDepth(y+2));
    wisp._state='fly';
    wisp._glow=this.camWorld(this.add.image(x,y,'vfx_ring').setTint(o.color).setDepth(y+1).setScale(0.5).setAlpha(0.8).setBlendMode(Phaser.BlendModes.ADD));
    this.tweens.add({targets:wisp._glow,scale:{from:0.5,to:0.72},alpha:{from:0.85,to:0.4},rotation:TAU,duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    wisp._bob=this.tweens.add({targets:wisp,scale:{from:painted?.33:.9,to:painted?.39:1.12},duration:640,yoyo:true,repeat:-1,ease:'Sine.inOut'});
    this._wisp=wisp;o.lan=this.wispSpots(Math.max(1,o.target-o.progress)).map(q=>({x:q.x,y:q.y,n:0,t:0,lit:false}));o.lan.forEach(L=>this.lanternArt(L));this.wispNext(o);this.vfxSpawnPoof(x,y);
    if(!this.objNodeG){this.objNodeG=this.add.graphics().setScrollFactor(1).setDepth(90040);this.camWorld(this.objNodeG);}
  }
  /* ภาพตะเกียงโหลดตอนเริ่มภารกิจ → ยังไม่มา = อีโมจิ แล้วสลับเอง */
  lanternArt(L){ const k=L.lit?'msn71_lantern':'msn71_lantern_out',ok=!!this.realTex?.(k); if(L.o&&(!ok||L.k===k)){ if(!ok)L.o.setAlpha(L.lit?1:.55); return; } L.o?.destroy?.(); L.k=ok?k:null; L.o=ok?this.artSpr(k,L.x,L.y+44,150,0,{depth:L.y}):this.camWorld(this.add.text(L.x,L.y,'🏮',{fontSize:'40px'}).setOrigin(.5).setDepth(L.y).setAlpha(L.lit?1:.55));
    if(!L.txt)L.txt=this.camWorld(this.add.text(L.x,L.y-92,'',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'16px',color:'#fff3b8',stroke:'#2a1608',strokeThickness:4}).setOrigin(.5).setDepth(90041)); }
  wispNext(o){ const w=this._wisp; let b=null,bd=1e9; for(const L of o.lan||[])if(!L.lit){ const d=this.dist(w.x,w.y,L.x,L.y); if(d<bd){ bd=d; b=L; } } o.lanAt=b; w._state='fly'; return b; }
  killPurifyWisp(){
    const w=this._wisp;if(w){if(w._bob)this.tweens.killTweensOf(w);if(w._glow){this.tweens.killTweensOf(w._glow);if(w._glow.active)w._glow.destroy();}this.burst(w.x,w.y,0xfff2b8);if(w.active)w.destroy();this._wisp=null;}
    const o=this.waveObjective;if(o?.lan){for(const L of o.lan){L.o?.destroy?.();L.txt?.destroy?.();}o.lan=null;o.lanAt=null;}
  }
  /* นับการฆ่าให้ตะเกียงที่ Wisp อยู่ · เรียกจาก killEnemy */
  wispKill(e){ const o=this.waveObjective,st=this._stack; if(o?.type!=='purge'){ if(st&&!this._stackSwap&&!st.o.done&&st.o.type==='purge')this.stackRun(()=>this.wispKill(e)); return; } const L=o.lanAt,w=this._wisp,P=this.player,K=WISP_LAN; if(o.done||!L||L.lit||w?._state!=='feed'||e.isDummy||(this.dist(e.x,e.y,L.x,L.y)>K.r&&this.dist(P.x,P.y,L.x,L.y)>K.r))return;
    if(L.n>=K.kills)return; L.n++; if(this.add?.circle){ const q=this.camWorld(this.add.circle(e.x,e.y,5,0xffe9a0,1).setDepth(90038)); this.tweens.add({targets:q,x:L.x,y:L.y-20,scale:.4,duration:320,ease:'Quad.in',onComplete:()=>q.destroy()}); } this.tweens?.add?.({targets:L.txt,scale:{from:1.35,to:1},duration:160}); if(L.n>=K.kills&&(L.t||0)>=K.hold)this.lanternLight(o,L); }
  lanternLight(o,L){ L.lit=true; this.lanternArt(L); L.txt?.setText?.(''); Sfx.ev?.('wisp_purify_complete',.6,.5); const x=L.x,y=L.y;
    for(let i=0;i<3;i++)this.time.delayedCall(i*90,()=>this.vfxHitRing(x,y,0xfff2b8,false));
    (this.enemies?.getChildren?.()||[]).forEach(e=>{ if(!e||!e.active||e.isBoss||e.isDummy)return; const d=this.dist(e.x,e.y,x,y); if(d>0&&d<220){ const a=Math.atan2(e.y-y,e.x-x); e.knock=Math.max(e.knock||0,.35); e.setVelocity?.(Math.cos(a)*420,Math.sin(a)*420); } });
    const P=this.player; if(P&&P.active&&P.maxhp){ const h=Math.max(1,Math.round(P.maxhp*.08)); P.hp=Math.min(P.maxhp,(P.hp||0)+h); this.floatText?.(P.x,P.y-52,'💚 +'+h,0x8affb8); }
    o.progress++; this.renderWaveObjectiveHUD(); if(o.progress>=o.target)this.completeWaveObjective(); else if(this._wisp)this.wispNext(o);
  }
