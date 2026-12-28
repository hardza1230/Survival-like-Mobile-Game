/* ---------- v8.3.246 DREAM GATE: หน้าเปิดประตู + การเล่น (เมธอดเพิ่มเข้า Game หลังปิดคลาส) ---------- */
Object.assign(Game.prototype,{
  /* ===== หน้า Dream Gate ===== */
  dreamGateOpen(){ return !!Save.endgameUnlocked?.(); },
  loadDreamArt(){ if(this._dreamArt)return; const miss=['cs_s16_far_hunger_sleep','boss_ink816_boss8_hornet_queen','sc117_common','sc117_rare','sc117_epic'].filter(k=>!this.realTex?.(k)); if(!miss.length||!this.ensureGroup)return; this._dreamArt=true;
    try{ this.ensureGroup(k=>miss.includes(k),()=>{ this._dreamArt=false; if(this.state==='menu'&&this.menuScreen==='dream')this.buildMenuScreen(); },{all:true,fx:true,quiet:true}); }catch(e){ this._dreamArt=false; } },
  dreamCardIcon(c,x,y,px){ const a=typeof sitCardArt==='function'?sitCardArt(c.art):null; if(a&&this.realTex?.(a[0])){ const im=this.add.image(x,y,a[0],a[1]).setDisplaySize(px,px); this.menu.add(im); return im; } return this.evText(x,y,'✦',Math.round(px*.5),'#e2b8ff',{oy:.5}); },
  dreamBox(x,y,w,h,line=0x8a5bd0,fill=0x1f0f33,a=.92,r=13){ const g=this.add.graphics(); g.fillStyle(fill,a).fillRoundedRect(x,y,w,h,r).lineStyle(1.5,line,1).strokeRoundedRect(x,y,w,h,r); this.menu.add(g); return g; },
  buildDream(){
    this.menu.removeAll(true); this.tapZones=[]; const q=dreamData(),D=DREAM_LIST[q.at],w=this.W,h=this.H,s=Math.min(w/360,h/780),X=v=>w/2+(v-180)*s,Y=v=>v*h/780,n=dreamSlots(q.lv),go=f=>()=>{ Sfx.select?.(); f(); Save.save(); this.buildDream(); };
    this._screenBg('Dream Gate','cs_s16_far_hunger_sleep',undefined,true); this.loadDreamArt();
    if(this._dreamPick!=null){ this.buildDreamCards(q); return; }
    this.evText(w/2,Y(76),'The Hunger is asleep. Step into its nightmare.',12*s,'#e9cfff',{sh:1,fit:w-24});
    { const gx=X(62),gy=Y(102),gw=236*s,gh=Y(256),cx=w/2,g=this.add.graphics(),top={tl:gw/2-2,tr:gw/2-2,bl:24*s,br:24*s};
      g.fillStyle(0xb45cff,.22).fillRoundedRect(gx-12*s,gy-12*s,gw+24*s,gh+24*s,top); g.fillStyle(0x3a2140,1).fillRoundedRect(gx-5*s,gy-5*s,gw+10*s,gh+10*s,top); g.fillStyle(0x2a0f52,1).fillRoundedRect(gx,gy,gw,gh,top);
      g.fillStyle(0x7b2fd6,.55).fillCircle(cx,gy+gh*.44,gw*.4); g.fillStyle(0xc25cff,.45).fillCircle(cx,gy+gh*.44,gw*.27); g.lineStyle(5*s,0xb98a4a,1).strokeRoundedRect(gx,gy,gw,gh,top); this.menu.add(g);
      if(D.soon)this.evText(cx,gy+gh*.42,'?',96*s,'#1a0838',{oy:.5}).setStroke?.('#d79bff',3);
      else if(this.realTex?.(D.art)){ const b=this.add.image(cx,gy+gh*.44,D.art,0),bs=gh*.76/256; b.setScale(bs); this.menu.add(b); this.tweens?.add?.({targets:b,y:b.y-7*s,duration:1500,yoyo:true,repeat:-1,ease:'Sine.inOut'}); }
      this.evText(cx,gy+gh-50*s,D.boss,17*s,'#fff1e0',{sh:1}); this.evText(cx,gy+gh-27*s,D.soon?'NEW DREAM · '+D.place:'Wins '+(q.wins[D.id]||0)+' · Drops Heirlooms',11*s,'#ffe2a6',{sh:1}); }
    for(const [x,d,t] of [[10,-1,'‹'],[308,1,'›']]){ const L=DREAM_LIST.length; this.dreamBox(X(x),Y(200),42*s,46*s,0xd9a95c,0x2c1642,.92,14*s); this.evText(X(x)+21*s,Y(200)+22*s,t,24*s,'#fff1e0',{oy:.5}); this._zone(X(x)-4,Y(200)-6,50*s,58*s,go(()=>{ q.at=(q.at+d+L)%L; })); }
    this.dreamBox(X(22),Y(370),316*s,Y(50)); this.evText(w/2,Y(395),D.rule+' · '+D.ruleText,12*s,'#ffcf73',{oy:.5,ww:300*s});
    { const y=Y(430),bh=Y(62),pct=v=>'+'+Math.round((v-1)*100)+'%'; this.dreamBox(X(22),y,316*s,bh,0xd9a95c,0x2a1540); this.evText(w/2,y+bh*.32,'Dream Level '+q.lv,19*s,'#fff1e0',{oy:.5}); this.evText(w/2,y+bh*.74,q.lv===1?'Foes like the end of Story':'Foes: HP '+pct(DREAM_HP(q.lv))+' · DMG '+pct(DREAM_DMG(q.lv)),11*s,'#d9c3ee',{oy:.5});
      for(const [x,d,t] of [[32,-1,'−'],[286,1,'+']]){ const ok=q.lv+d>=1&&q.lv+d<=q.max; this.dreamBox(X(x),y+bh/2-21*s,42*s,42*s,ok?0xb07cf0:0x55416a,ok?0x4a2870:0x2b1d3a,1,12*s); this.evText(X(x)+21*s,y+bh/2,t,24*s,ok?'#fff1e0':'#7d6a92',{oy:.5});
        this._zone(X(x)-6,y,54*s,bh,()=>{ if(!ok){ this.menuToast(d<0?'Dream Level 1 is the lowest':q.max>=DREAM_LV_MAX?'Deeper dreams open later':'Win at Dream Level '+q.max+' to open the next one','#ffd6a0'); return; } Sfx.select?.(); q.lv+=d; dreamData(); Save.save(); this.buildDream(); }); } }
    for(let i=0;i<3;i++){ const x=X(22+i*109),y=Y(504),cw=98*s,ch=Y(118),c=dreamCard(q.cards[i]),on=i<n; this.dreamBox(x,y,cw,ch,on?0xb07cf0:0x55416a,on?0x2a1540:0x1a1026,.95,14*s);
      if(c){ this.dreamCardIcon(c,x+cw/2,y+ch*.32,Math.min(62*s,ch*.55)); this.evText(x+cw/2,y+ch*.63,c.name,12*s,'#fff1e0',{fit:cw-8}); this.evText(x+cw/2,y+ch*.79,c.gain,11*s,'#8ff0b0',{fit:cw-8}); }
      else if(on){ this.evText(x+cw/2,y+ch*.36,'+',34*s,'#d9b6ff',{oy:.5}); this.evText(x+cw/2,y+ch*.68,'Dream Card',12*s,'#d9b6ff'); }
      else { this.evText(x+cw/2,y+ch*.36,'🔒',20*s,'#b9a4cf',{oy:.5}); this.evText(x+cw/2,y+ch*.62,'Dream Level '+DREAM_SLOT_AT[i],11*s,'#b9a4cf',{fit:cw-8}); }
      this._zone(x,y,cw,ch,()=>{ if(!on){ this.menuToast('This slot opens at Dream Level '+DREAM_SLOT_AT[i],'#ffd6a0'); return; } Sfx.select?.(); this._dreamPick=i; this.buildDream(); }); }
    { const f=!q.first[q.lv],pan=q.cards.includes('pantry')?1.5:1,nx=q.lv===q.max&&q.max<DREAM_LV_MAX?' + Dream Level '+(q.lv+1):''; this.evText(w/2,Y(632),D.soon?'This dream has not opened yet.':(f?'First win: 🧶 '+Math.round(DREAM_THREAD[q.lv-1]*pan)+nx+'\n':'')+'Every win: Gear · Heirloom chance '+Math.round(this.dreamHeirRate(q.lv,q.cards)*100)+'%',12*s,'#ffe2a6',{sh:1}); }
    this.evBtn(w/2,Y(724),Math.min(280*s,w-40),58*s,D.soon?'Not open yet':'Enter the Dream',D.soon?()=>this.menuToast('This dream opens in a later update','#ffd6a0'):()=>this.dreamEnter(),D.soon?'off':'gold');
    this.menu.setVisible(true);
    if(typeof window!=='undefined'&&window.__dreamAgain){ window.__dreamAgain=false; this.time?.delayedCall?.(80,()=>{ if(this.state==='menu'&&this.menuScreen==='dream')this.dreamEnter(); }); }
  },
  buildDreamCards(q){ const w=this.W,h=this.H,s=Math.min(w/360,h/780),n=dreamSlots(q.lv),top=h*.12,row=(h-top-52*s-64*s)/DREAM_CARDS.length;
    this.dreamBox(6,top,w-12,h-top+30,0xd9a95c,0x1c0e2f,.97,20); this.evText(w/2,top+12*s,'Dream Cards · '+q.cards.length+' / '+n,17*s,'#fff1e0'); this.evText(w/2,top+34*s,'Harder dream, better reward. You can also go in with none.',11*s,'#d9c3ee',{fit:w-40});
    DREAM_CARDS.forEach((c,i)=>{ const on=q.cards.includes(c.id),y=top+54*s+i*row,rh=row-6; this.dreamBox(16,y,w-32,rh,on?0xffd166:0x5d3c85,on?0x42235f:0x2d1846,1); this.dreamCardIcon(c,16+rh*.55,y+rh/2,rh*.86); const x=24+rh*1.08;
      this.evText(x,y+rh*.08,c.name,Math.min(14*s,rh*.27),'#fff1e0',{ox:0,al:'left'}); this.evText(x,y+rh*.38,c.desc,Math.min(11.5*s,rh*.22),'#e3d2f2',{ox:0,al:'left',fit:w-x-66}); this.evText(x,y+rh*.67,c.gain,Math.min(11.5*s,rh*.22),'#8ff0b0',{ox:0,al:'left'}); if(on)this.evText(w-28,y+rh/2,'✓ In',13*s,'#ffd166',{ox:1,oy:.5});
      this._zone(16,y,w-32,rh,()=>{ Sfx.select?.(); if(on)q.cards=q.cards.filter(k=>k!==c.id); else if(q.cards.length<n)q.cards.push(c.id); else q.cards[Math.min(this._dreamPick|0,n-1)]=c.id; Save.save(); this.buildDream(); }); });
    this.evBtn(w/2,h-32*s,Math.min(220*s,w-60),42*s,'Done',()=>{ this._dreamPick=null; this.buildDream(); }); this.menu.setVisible(true); },
  dreamHeirRate(lv,cards){ return Math.min(1,(DREAM_HEIR[lv-1]||DREAM_HEIR[DREAM_HEIR.length-1])*(cards.includes('twinboss')?1.5:1)); },
  dreamEnter(){ const q=dreamData(),D=DREAM_LIST[q.at]; if(this.state!=='menu'||this._enteringStageArt||this._dreamRequested||this._gateRequested||this._mouthRedRequest||this._recipeRequested||D.soon||!this.dreamGateOpen())return false;
    Save.save(); this._dreamPick=null; this._dreamRequested={id:D.id,lv:q.lv,cards:q.cards.slice()}; this.stageDiff=1; this.startRun(D.stage); return true; },
  /* ===== เริ่มเล่น ===== */
  dreamStart(){ const R=this._dreamRequested,D=DREAM_LIST.find(d=>d.id===R.id)||DREAM_LIST[0]; this._dreamRequested=null;
    const r=this._dream={id:D.id,def:D,lv:R.lv,cards:R.cards,z:0,t:0,zt:0,packs:[],nectar:[],objs:[],finished:false,followT:DREAM_FOLLOW.every,bossT:0};
    this.clearStageProps?.(); this._powerGuide=this.getPowerGuide(D.stage); this._finalStoryShown=true; this._farmFocus='all'; this._v83Run=false; this.recipeMode=false; this.gridBg.fillColor=STAGES[D.stage].grid;
    if(this.bgTile){ this.bgTile.setVisible?.(true); this.bgTile.clearTint?.(); if(this.textures.exists(D.floor))this.bgTile.setTexture(D.floor); this.bgTile.tileScaleX=this.bgTile.tileScaleY=.8; }
    Sfx.playStageBgm(D.stage+1); this.buildDecor(D.stage); this.setupSpawnRates?.(0); this.maxLive=70;
    this.stageTxt.setText(D.boss+' · Dream Level '+r.lv); this.pipG?.setVisible?.(false); this.expSupplyApply?.(); this.charmApply?.();
    this.dreamZone(0); this.showBanner?.(D.rule,D.ruleText,3000); },
  dreamZone(z){ const r=this._dream,p=this.player,M=DREAM_MAP,S=dreamShape(z); if(z>0){ this.dreamSweep(); this.screenFlash?.(0x2a0f52,.8,420); }
    this.enemies.children.iterate(e=>{ if(e?.active){ if(e._aura){ e._aura.destroy(); e._aura=null; } e._dmPack=null; e._dmSleep=false; this.stopEnemyPresentation?.(e); e.setActive(false).setVisible(false); if(e.body)e.body.enable=false; } });
    this.clearFoes?.(); this.clearBossObjects?.(); this.clearDelveMods?.(); this.eliteAffixClear?.(); r.objs.forEach(o=>o?.destroy?.()); r.objs=[]; r.nectar.forEach(n=>n.o.destroy()); r.nectar=[];
    r.z=z; r.S=S; r.zt=0; r.gate=S.boss?null:{open:false,y:M.gate}; r.packs=S.boss?[]:dreamPacks(z,r.cards,S.L); r.room=S.boss?null:{kind:dreamRoom(z,r.cards),...S.side,done:false}; r.dark=M.start+700; r.followT=DREAM_FOLLOW.every; r.guardT=0;
    { let W=0; for(const k of r.packs)W+=k.n+k.elite*5; r.xp=S.boss?0:(DREAM_XP[z]||0)/Math.max(1,W); }
    this.waveIndex=Math.min(6,z*2); this.mode=S.boss?'breather':'wave'; const y=S.boss?M.arena-190:M.start,x=S.boss?0:dreamCx(S.L,y); p.setPosition(x,y).setVelocity(0,0); p.body?.reset?.(x,y); p.iframe=Math.max(p.iframe||0,1); this.cameras?.main?.centerOn?.(x,y);
    this.dreamPaint(S,z); this.dreamGateDraw(); this.dreamHud(true);
    if(S.boss){ r.bossT=1.2; this.showBanner?.('👑 '+r.def.boss,'Her combo ends with a rest. Strike then.',2400); } else if(z>0)this.showBanner?.('Zone '+(z+1)+' / '+DREAM_ZONES,'Deeper into the dream',1500); },
  /* ของที่ค้างในโซนเก่า: EXP เข้าทันที · กล่องของเก็บเข้ากระเป๋า */
  dreamSweep(){ let xp=0; this.orbs?.children?.iterate?.(o=>{ if(o?.active)xp+=o.value||1; }); this.loots?.children?.iterate?.(g=>{ if(g?.active&&g.dropType==='gear'&&g.lootTier)(this._runBoxes||(this._runBoxes=[])).push(g.lootTier); }); this.clearOrbs?.(); this.clearPickups?.(true); if(xp>0)this.gainXp(xp); },
  dreamPaint(S,z){ const M=DREAM_MAP,T=M.tex,k=T/M.cover,r=this._dream,key='dream_void'; let t=this.textures.exists(key)?this.textures.get(key):this.textures.createCanvas?.(key,T,T); if(!t?.getContext)return; const c=t.getContext(),V=v=>(v+M.cover/2)*k;
    const run=(extra)=>{ for(const q of S.parts){ c.lineWidth=(q.r*2+extra)*k; c.beginPath(); c.moveTo(V(q.pts[0][0]),V(q.pts[0][1])); if(q.pts.length<2)c.lineTo(V(q.pts[0][0])+.01,V(q.pts[0][1])); else for(let i=1;i<q.pts.length;i++)c.lineTo(V(q.pts[i][0]),V(q.pts[i][1])); c.stroke(); } };
    c.globalCompositeOperation='source-over'; c.globalAlpha=1; c.clearRect(0,0,T,T); c.fillStyle='#150a24'; c.fillRect(0,0,T,T); c.lineCap=c.lineJoin='round';
    const R=typeof mulberry32==='function'?mulberry32(70+z):Math.random; for(let i=0;i<150;i++){ c.fillStyle=i%3?'rgba(122,70,190,.16)':'rgba(226,184,255,.55)'; c.beginPath(); c.arc(R()*T,R()*T,i%3?8+R()*22:.8+R()*1.2,0,Math.PI*2); c.fill(); }
    c.strokeStyle='rgba(150,80,220,.25)'; run(150); c.strokeStyle='#3b2013'; run(64); c.strokeStyle='#a8672a'; run(46); c.strokeStyle='#e0a04a'; run(16);
    c.globalCompositeOperation='destination-out'; c.strokeStyle='#000'; run(0); c.globalCompositeOperation='source-over';
    if(!S.boss){ c.strokeStyle='rgba(255,233,160,.6)'; c.lineWidth=30*k; c.setLineDash?.([1,120*k]); c.beginPath(); S.pts.forEach((q,i)=>i?c.lineTo(V(q[0]),V(q[1])):c.moveTo(V(q[0]),V(q[1]))); c.stroke(); c.setLineDash?.([]); }
    t.refresh?.(); if(!r.void?.active)r.void=this.camWorld(this.add.image(0,0,key).setDepth(-99000)); r.void.setPosition(0,0).setDisplaySize(M.cover,M.cover);
    if(!DREAM_DARK_ON||S.boss){ r.darkA?.setVisible(false); r.darkB?.setVisible(false); return; }
    if(!this.textures.exists('dream_dark')){ const d=this.textures.createCanvas('dream_dark',4,64),g=d.getContext(),l=g.createLinearGradient(0,0,0,64); l.addColorStop(0,'rgba(12,3,26,0)'); l.addColorStop(1,'rgba(12,3,26,.93)'); g.fillStyle=l; g.fillRect(0,0,4,64); d.refresh(); }
    if(!r.darkA?.active){ r.darkA=this.camWorld(this.add.image(0,0,'dream_dark').setOrigin(.5,1).setDepth(89000)); r.darkB=this.camWorld(this.add.rectangle(0,0,M.cover,2600,0x0c031a,.93).setOrigin(.5,0).setDepth(89000)); } r.darkA.setDisplaySize(M.cover,260); r.darkA.setVisible(false); r.darkB.setVisible(false); },
  dreamAdd(o){ this.camWorld(o); this._dream.objs.push(o); return o; },
  dreamGateDraw(){ const r=this._dream,G=r.gate; if(!G)return; const x=dreamCx(r.S.L,G.y),w=DREAM_MAP.hw*2+120; G.x=x;
    G.bar=this.dreamAdd(this.add.rectangle(x,G.y,w,34,0xd9902a,.95).setStrokeStyle(5,0x5a2f12,1).setDepth(G.y)); G.nodes=[]; for(let i=-3;i<=3;i++)G.nodes.push(this.dreamAdd(this.add.circle(x+i*w/7.4,G.y,21,0xffd27a,1).setStrokeStyle(4,0x5a2f12,1).setDepth(G.y+1)));
    G.txt=this.dreamAdd(this.add.text(x,G.y-52,(r.z===DREAM_ZONES-1?'Boss Gate':'Gate '+(r.z+1))+' · Beat the guards',{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:'26px',color:'#ffe9b0',stroke:'#1a0b26',strokeThickness:6}).setOrigin(.5).setDepth(99980)); },
  dreamGateOpenNow(){ const r=this._dream,G=r.gate; if(!G||G.open)return; G.open=true; Sfx.chest?.(); this.tweens.add({targets:[G.bar,...G.nodes],alpha:0,scaleX:.2,duration:520,ease:'Cubic.in'}); G.txt?.setText(r.z===DREAM_ZONES-1?'▲ The boss is ahead':'▲ Next zone'); this.showBanner?.('Gate open',r.z===DREAM_ZONES-1?'The boss is ahead':'Go deeper',1300); },
  /* ===== มอน ===== */
  dreamFoeSetup(e,type){ const r=this._dream; if(!r||!e)return; const m=DREAM_BASE.hp*DREAM_HP(r.lv); e.hp*=m; e.maxhp=e.hp; e.dmg=Math.max(1,Math.round(e.dmg*DREAM_BASE.dmg*DREAM_DMG(r.lv))); if(r.cards.includes('haste'))e.spd*=1.3; e._dmPack=null; e._dmSleep=false; e._dmBorn=true; e.xp=this._dvSplitting?0:this.dreamXp(type==='elite'?5:1); },
  dreamXp(w){ const r=this._dream; return (r.xp||0)*w*(r.cards.includes('haste')?1.3:1); },
  dreamPut(type,x,y){ const p=this.player,[X,Y]=(q=>q?[q.x,q.y]:[x,y])(dreamNear(this._dream.S,x,y,40)); let e; if(type==='elite'){ e=this.spawnElite(false,false,{x:X,y:Y}); if(e)this.eliteAffixRoll?.(e); } else e=this.spawnEnemy(type,Math.atan2(Y-p.y,X-p.x),Math.hypot(X-p.x,Y-p.y)); if(e){ e.setPosition(X,Y); e.body?.reset?.(X,Y); } return e; },
  dreamPackSpawn(k){ k.up=true; k.foes=[]; const n=k.n+k.elite; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2,R=i===n-1&&k.elite?0:95+(i%2)*38,e=this.dreamPut(i===n-1&&k.elite?'elite':k.mix[i%k.mix.length],k.x+Math.cos(a)*R,k.y+Math.sin(a)*R*.75); if(!e)continue; e._dmPack=k; e._dmSleep=!k.awake; k.foes.push(e); } },
  dreamWake(k){ if(k.awake)return; k.awake=true; for(const e of k.foes||[])if(e.active&&e._dmPack===k)e._dmSleep=false; const e=(k.foes||[]).find(q=>q.active); if(e)this.floatText?.(e.x,e.y-60,'!',0xffd166); },
  /* ในลูปศัตรู: true = ยังหลับ ข้าม AI · เดินชนขอบทาง = ดันกลับเข้าพื้น */
  dreamFoeHold(e){ const r=this._dream; if(e._dmSleep){ const k=e._dmPack; if(e.hp<e.maxhp||(k&&k.awake)||this.dist(e.x,e.y,this.player.x,this.player.y)<DREAM_WAKE){ if(k)this.dreamWake(k); e._dmSleep=false; } else { e.setVelocity(0,0); return true; } }
    const q=dreamNear(r.S,e.x,e.y,e.isBoss?70:24); if(q)e.setPosition(q.x,q.y); return false; },
  dreamFoeKilled(e){ const r=this._dream; if(!r||r.finished||e.isBoss||e.isDummy)return; const n=e.isElite?DREAM_NECTAR.elite:Math.random()<DREAM_NECTAR.rate?1:0; for(let i=0;i<n;i++)this.dreamNectar(e.x+(i-(n-1)/2)*34,e.y+12); e._dmPack=null; },
  dreamNectar(x,y){ const r=this._dream,q=dreamNear(r.S,x,y,30); if(q){ x=q.x; y=q.y; } if(r.nectar.length>=DREAM_NECTAR.cap)r.nectar.shift().o.destroy(); const has=this.realTex?.('ch124_frag_nectar'),o=this.camWorld(has?this.add.image(x,y,'ch124_frag_nectar').setDisplaySize(44,44):this.add.circle(x,y,13,0xffb84d,1).setStrokeStyle(3,0xffffff,.9)); o.setDepth(y+6); r.nectar.push({o,t:0}); },
  dreamNectarTick(dt){ const r=this._dream,p=this.player,mag=Math.max(130,p.pickup||0); for(let i=r.nectar.length-1;i>=0;i--){ const n=r.nectar[i],dx=p.x-n.o.x,dy=p.y-n.o.y,d=Math.hypot(dx,dy); if(d<44){ n.o.destroy(); r.nectar.splice(i,1); this.dreamHeal(DREAM_NECTAR.heal); continue; } if(n.on||d<mag){ n.on=true; const v=Math.min(d,620*dt); n.o.x+=dx/d*v; n.o.y+=dy/d*v; } } },
  dreamHeal(f){ const p=this.player,a=p.maxhp*f*(this.pactHealMul?.()??1),b=p.hp; p.hp=Math.min(p.maxhp,p.hp+a); if(p.hp-b>=1)this.popHeal?.(p.x,p.y,Math.round(p.hp-b)); },
  dreamDrain(f){ const p=this.player; if(p.hp>1)p.hp=Math.max(1,p.hp-p.maxhp*f); },
  dreamRoomFill(){ const r=this._dream,R=r.room; R.done=true; if(R.kind==='nectar'){ if(this.realTex?.('objective_nectar_flower'))this.dreamAdd(this.add.image(R.x,R.y,'objective_nectar_flower').setDisplaySize(170,170).setDepth(R.y)); for(let i=0;i<8;i++){ const a=i*Math.PI/4; this.dreamNectar(R.x+Math.cos(a)*125,R.y+Math.sin(a)*95); } }
    else { const el=R.kind==='elite'; this.dreamPackSpawn({x:R.x,y:R.y,n:el?1:5,elite:el?2:0,mix:DREAM_MIX[r.z],side:true}); if(!el){ const g=this.spawnLoot?.(R.x,R.y,1); if(g)g._mag=false; } } },
  /* ===== ทุกเฟรม (แทนเวฟของ Story) ===== */
  dreamTick(dt){ const r=this._dream,p=this.player,M=DREAM_MAP; if(!r||r.finished||this.state!=='play')return; r.t+=dt; r.zt+=dt;
    if(!r.won)this.dreamDrain(DREAM_STARVE*dt); this.dreamNectarTick(dt);
    { const q=dreamNear(r.S,p.x,p.y,26); if(q)p.setPosition(q.x,q.y); if(r.gate&&!r.gate.open&&p.y<M.gate+62)p.y=M.gate+62; }
    if(r.S.boss){ if(r.won)return; if(!this.boss&&!r.boss){ r.bossT-=dt; if(r.bossT<=0){ r.bossT=8; this.spawnFinalBoss(); } } else if(this.boss){ r.necT=(r.necT||0)+dt; if(r.necT>=DREAM_NECTAR.bossEvery){ r.necT=0; const a=Math.random()*Math.PI*2,d=160+Math.random()*460; this.dreamNectar(Math.cos(a)*d,Math.sin(a)*d); } } this.dreamHud(); return; }
    for(const k of r.packs)if(!k.up&&this.dist(p.x,p.y,k.x,k.y)<DREAM_SPAWN)this.dreamPackSpawn(k);
    if(r.room&&!r.room.done&&this.dist(p.x,p.y,r.room.x,r.room.y)<DREAM_SPAWN)this.dreamRoomFill();
    r.guardT+=dt; if(r.guardT>=.3){ r.guardT=0; const k=r.packs[r.packs.length-1]; if(k?.up&&!k.foes.some(e=>e.active&&e._dmPack===k))this.dreamGateOpenNow(); }
    r.followT-=dt; if(r.followT<=0){ r.followT=DREAM_FOLLOW.every; let awake=0; this.enemies.children.iterate(e=>{ if(e?.active&&!e._dmSleep)awake++; }); if(awake<DREAM_FOLLOW.cap)for(let i=0;i<DREAM_FOLLOW.n;i++){ const y=Math.min(M.start,p.y+880),e=this.dreamPut('fast',dreamCx(r.S.L,y)+(i?70:-70),y); if(e)e.xp*=.5; } }
    if(DREAM_DARK_ON&&r.zt>DREAM_DARK.wait){ r.dark=Math.max(M.guard+460,Math.min(r.dark,M.start+260)-DREAM_DARK.speed*dt); if(!r.warn){ r.warn=true; this.showBanner?.('The dream is fading','Darkness follows you. Keep moving.',2000); } r.darkA?.setPosition(0,r.dark+2).setVisible(true); r.darkB?.setPosition(0,r.dark).setVisible(true); r.darkA?.setDisplaySize(M.cover,260);
      if(p.y>r.dark){ this.dreamDrain(DREAM_DARK.drain*dt); if(r.t-(r.darkAt||-9)>2.5){ r.darkAt=r.t; this.floatText?.(p.x,p.y-60,'Too dark! Go up',0xd9a6ff); } } }
    if(r.gate?.open&&p.y<M.gate-40){ this.dreamZone(r.z+1); return; } this.dreamHud(); },
  dreamHud(force){ const r=this._dream; if(!force&&r.hudT&&r.t-r.hudT<.25)return; r.hudT=r.t||.01; const s=r.S.boss?'👹 Boss':'Zone '+(r.z+1)+'/'+DREAM_ZONES+(r.gate?.open?' · Gate open':''); if(this.timeTxt?.text!==s)this.timeTxt?.setText(s); const b=[0,1,2].map(i=>i<=r.z?'◆':'◇').join(' ─ ')+' ─ 👑'; if(this.waveObjTxt){ if(this.waveObjTxt.text!==b)this.waveObjTxt.setText(b).setColor?.('#ffe9a0'); this.waveObjTxt.setVisible(true); this.waveObjBg?.setVisible(false); this.waveObjBar?.setVisible(false); } },
  dreamArrow(){ const r=this._dream,p=this.player; if(r.S.boss)return null; const G=r.gate; if(G.open)return {x:G.x,y:G.y-90}; const y=Math.max(DREAM_MAP.guard,p.y-620); return {x:dreamCx(r.S.L,y),y}; },
  /* ===== บอส + จบ ===== */
  dreamBossSetup(b){ const r=this._dream; r.boss=true; b.hp*=DREAM_BASE.boss*DREAM_BOSS_LV*DREAM_HP(r.lv)*(r.cards.includes('tyrant')?1.5:1); b.maxhp=b.hp; b.dmg=Math.round(b.dmg*DREAM_BASE.dmg*DREAM_DMG(r.lv)); b.setPosition(0,-230); b.body?.reset?.(0,-230); },
  dreamWin(){ const r=this._dream; if(r.finished||r.won)return; r.won=true; this.mode='reward'; this.player.iframe=99; this.time.delayedCall(1500,()=>{ if(this._dream===r)this.dreamFinish(true); }); },
  dreamFinish(win,why='dead'){ const r=this._dream; if(!r||r.finished)return; if(r.won)win=true; r.finished=true; this.dreamSweep(); const q=dreamData(),C=r.cards,got=[],P={win,lv:r.lv,time:Math.round(r.t)},pan=C.includes('pantry')?1.5:1;
    this.missionEndRun?.(win?'clear':'death'); this.clearChapterCombatWave?.(true); Stats.end(this,win?'win':why); this.state='rushDone'; this._lowHpOn=false; this.lowHpVig?.setAlpha?.(0)?.setVisible?.(false); Sfx.bgmIntense?.(false); if(win)Sfx.clear?.(); else Sfx.dead?.();
    if(win){ if(!this._runBoxes)this._runBoxes=[]; const n=2+(C.includes('volatile')?1:0),ep=.54*(C.includes('elitepack')?1.4:1),lg=.03*(C.includes('elitepack')?1.4:1); for(let i=0;i<n;i++){ const x=Math.random(); this._runBoxes.push(x<lg?'legend':x<lg+ep?'epic':'rare'); } this.sugarStage+=Math.round(110*(1+.1*(r.lv-1))); }
    for(const b of this.openRunBoxes()||[])got.push(b);
    const sugar=Math.round((this.sugarStage||0)*(C.includes('splitter')?1.35:1)); if(!this._sugarDeposited){ this._sugarDeposited=true; Save.addSugar(sugar); } this.sugarStage=0; P.sugar=sugar;
    P.exp=Math.round((this.kills+(win?210:30*r.z))*(this._powerGuide?.reward||1)*(C.includes('restless')?1.5:1)); this.gainCharExp(P.exp); P.thread=0;
    if(win){ q.wins[r.id]=(q.wins[r.id]||0)+1; let th=2+r.lv; if(!q.first[r.lv]){ q.first[r.lv]=1; th+=DREAM_THREAD[r.lv-1]||0; } P.thread=Math.round(th*pan); Save.addThreads(P.thread); if(r.lv===q.max&&q.max<DREAM_LV_MAX){ q.max++; q.lv=q.max; P.open=q.max; }
      if(Math.random()<this.dreamHeirRate(r.lv,C)){ const pool=uniqueForTheme(r.def.stage),u=pool[Math.floor(Math.random()*pool.length)],lv=rollEndgameItemLevel(1,this.endgameDepth()); if(u&&Save.receiveGearInstance(u.id,{isNew:true,itemLevel:lv,chapter:5})){ Save.data.uniqueFound=Save.data.uniqueFound||{}; Save.data.uniqueFound[u.id]=(Save.data.uniqueFound[u.id]||0)+1; P.heir=u; } } }
    P.got=got; r.result=P; Save.save(true); this.dreamClear(); this.time.paused=false; this.physics.pause(); this.player.setVelocity(0,0); this.bossUI?.forEach?.(o=>o.setVisible(false)); this.hudVisible(false); this.pauseUI?.setVisible(false); this.endLock?.(700); this.dreamDrawResult(); },
  dreamClear(){ const r=this._dream; if(!r)return; this.clearDelveMods?.(); this.clearFoes?.(); this.clearBossObjects?.(); r.nectar.forEach(n=>n.o.destroy()); r.nectar=[]; r.objs.forEach(o=>o?.destroy?.()); r.objs=[]; for(const k of ['void','darkA','darkB']){ r[k]?.destroy?.(); r[k]=null; } if(this.textures?.exists?.('dream_void'))this.textures.remove('dream_void'); },
  dreamDrawResult(){ const r=this._dream,P=r?.result,out=this.over; if(!P||!out)return; const w=this.W,h=this.H,pw=Math.min(340,w-24),x=w/2,items=[]; out.removeAll(true); this._overBtns=[];
    items.push(this.resultBackdrop(P.win?'result_victory':'result_defeat'),this.add.rectangle(0,0,w,h,0x12081f,.72).setOrigin(0)); const g=this.add.graphics(); items.push(g);
    const T=(y,t,sz,c,o={})=>{ const q=this.add.text(x,y,t,{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:sz+'px',color:c,align:'center',wordWrap:{width:pw-28}}).setOrigin(.5,0); if(o.fit&&q.width>pw-28)q.setScale((pw-28)/q.width); items.push(q); return q; };
    let y=h*.14; const y0=y-18; T(y,P.win?'Nightmare beaten':'You woke up',25,P.win?'#ffd98a':'#d9b6ff'); y+=36; T(y,r.def.boss+' · Dream Level '+P.lv+' · '+Math.floor(P.time/60)+':'+String(P.time%60).padStart(2,'0'),13,'#e6d6f5',{fit:1}); y+=26; if(!P.win){ T(y,r.S?.boss?'You reached the boss':'You reached Zone '+(r.z+1)+' of '+DREAM_ZONES,13,'#ffcfaf'); y+=24; }
    if(P.open){ T(y,'✦ Dream Level '+P.open+' is open',16,'#8ff0b0'); y+=28; }
    T(y,'🍬 '+P.sugar+'   ·   Hero EXP '+P.exp+(P.thread?'   ·   🧶 '+P.thread:''),14,'#fff1e0',{fit:1}); y+=28;
    if(P.heir){ T(y,'🟣 HEIRLOOM: '+P.heir.emoji+' '+P.heir.name,15,'#e2b8ff',{fit:1}); y+=26; }
    const col={legend:'#ffb84d',epic:'#d59bff',rare:'#8fc9ff'}; for(const b of P.got.slice(0,6)){ T(y,b.emoji+' '+b.name+(b.ilv?' · Item Lv '+b.ilv:''),13,col[b.tier]||'#e8e0ee',{fit:1}); y+=21; } if(P.got.length>6){ T(y,'+'+(P.got.length-6)+' more in your bag',12,'#cbbbd8'); y+=20; }
    y+=20; const btn=(label,color,fn,o)=>{ const z=this._endBtn(items,x,y+24,pw-40,48,color,label,o); this._overBtns.push({...z,fn}); y+=58; },back=a=>()=>{ window.__pendingMenu='dream'; window.__dreamAgain=!!a; this.scene.restart(); };
    btn(P.open?'Try Dream Level '+P.open:P.win?'Dream again':'Try again',0xb8752a,back(true),{primary:true}); btn('Dream Gate',0x5a3a86,back(false));
    g.fillStyle(0x1f0f33,.95).fillRoundedRect(x-pw/2,y0,pw,y-y0+8,20).lineStyle(2,P.win?0xd9a95c:0x8a5bd0,1).strokeRoundedRect(x-pw/2,y0,pw,y-y0+8,20); out.add(items).setVisible(true); }
});
