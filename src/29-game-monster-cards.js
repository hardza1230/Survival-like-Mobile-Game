/* ===== v8.3.292 การ์ดมอนสเตอร์ · v8.3.293 มอนทุกตัว 124 ใบ (แทน Gumdrop · เจ้าของอนุมัติ 31 ธ.ค. · docs/CARDS_WARDROBE_PLAN.md) =====
   ข้อมูลการ์ดกับกระเป๋าอยู่ใน src/11 (MCARDS, mcard*) · ไฟล์นี้ = ผลในสนาม การดรอป และหน้า Upgrade → Cards
   สถานะในรอบอยู่ที่ player._cs (สร้างใหม่ทุกครั้งที่ applyMeta) · การ์ดที่ใช้งาน = player._cards {id:จำนวน} */
const MCARD_FX={antN:20,antDmg:.10,antSec:3,empDmg:.15,empSec:6,stick:.6,igni:.15,spreadN:2,spreadR:170,chillR:170,chillSec:1.5,chillCd:8,chillMul:.5,near:140,nearDmg:.08,far:300,farDmg:.08,sameMax:.08,sameStep:.01,stillSec:2,stillHp:.005,xpN:50,xpSpd:.08,xpSec:3,critN:10,uqSpd:.10,uqSec:4,uqFree:.10,dashR:58,dashDmg:2,ashSec:1.5,ashGuard:.10,sugar:.03,sugarMax:5,lowDmg:.12,shieldSec:10,shieldHp:.04,roomHp:.08,lowGuard:.10,eliteHp:.03,boomP:.05,boomR:90,boomDmg:3,revive:.25,eliteDmg:.06,miniDmg:.12,burnDmg:.12,slowDmg:.12,exeDmg:.15,exeHp:.25,firstDmg:.25,stillGuard:.10,uq50:50,roomHeal:.05,eliteSh:.06,hurtDmg:.12,hurtSec:4};
/* มอนที่คลื่นของด่านไม่ปล่อยออกมาเอง ใช้การ์ดร่วมกับตัวที่หน้าตาคล้ายกัน ครึ่งต่อครึ่ง: ลำดับมอนที่ฆ่า → ลำดับการ์ดอีกใบ (Soldier→Siege · Spitter→Bomber · Dasher→Scout · Foam→Loose Pipe) */
const MCARD_TWIN={0:{2:7,3:4,6:1},1:{0:5}};
Object.assign(Game.prototype,{
  cardN(id){ return this.player?._cards?.[id]||0; },
  cardHeal(n,show){ const p=this.player; if(!(n>0)||p.hp<=0||p.hp>=p.maxhp||this.recipeHas?.('noheal')||this.ultActive?.()?.noHeal)return 0; n=Math.min(n*(this.pactHealMul?.()??1),p.maxhp-p.hp); n=this.healCap?.(n)??n; p.hp+=n; if(show&&n>=1)this.popHeal?.(p.x,p.y,n); return n; },
  cardSay(t,col=0xffe08a){ const p=this.player; this.floatText?.(p.x,p.y-64,'🃏 '+t,col); },
  /* ดาเมจตามจังหวะของการ์ด ⚔ (คูณก่อนคริ) */
  cardDmg(e){ const p=this.player,K=p._cards,c=p._cs,X=MCARD_FX,t=this.elapsed||0; let m=1; if(!K||!c)return 1;
    if(K.m0&&t<c.antT)m*=1+X.antDmg*K.m0; if(K.b0&&t<c.empT)m*=1+X.empDmg;
    if(K.m4||K.m11){ const d=this.dist(e.x,e.y,p.x,p.y); if(K.m4&&d<X.near)m*=1+X.nearDmg*K.m4; if(K.m11&&d>X.far)m*=1+X.farDmg*K.m11; }
    if(K.m5){ const now=this.time?.now||0; e._cdhN=now-(e._cdhT??-1e9)<3000?Math.min(X.sameMax/X.sameStep,(e._cdhN||0)+1):0; e._cdhT=now; m*=1+X.sameStep*e._cdhN*K.m5; }
    if(K.b11&&p.hp<p.maxhp*.5)m*=1+X.lowDmg;
    if(K.n1&&(e.isBoss||e.isMini||e.isElite))m*=1+X.eliteDmg*K.n1; if(K.s0&&(e.isMini||e.isElite))m*=1+X.miniDmg; if(K.s2&&(e._burnT||0)>0)m*=1+X.burnDmg; if(K.s3&&this.cardSlowed(e))m*=1+X.slowDmg;
    if(K.s4&&e.maxhp>0&&e.hp<e.maxhp*X.exeHp)m*=1+X.exeDmg; if(K.s5&&!e._cdFirst){ e._cdFirst=true; m*=1+X.firstDmg; } if(K.s14&&t<c.hurtT)m*=1+X.hurtDmg; return m; },
  cardSlowed(e){ const n=this.time?.now||0; return (e.frozen||0)>0||(e._chill>0&&n-(e._chillAt??-1e9)<2500)||(e._glacierBrittleUntil||0)>n||(e._cdSlow||0)>n; },
  cardCrit(e,a){ const p=this.player,K=p._cards,c=p._cs; if(!c)return a; if(K.m2&&Math.random()<MCARD_FX.igni*K.m2)this.infusionOnHit?.(e,a,'spicy'); if(K.b7&&++c.crits>=MCARD_FX.critN){ c.crits=0; a*=2; this.floatText?.(e.x,e.y-60,'👑 ×2',0xffd166); } return a; },
  cardGuard(){ const p=this.player,K=p?._cards; if(!K)return 1; const X=MCARD_FX,t=(this.elapsed||0)-(this._lastDashAt??-99); return (K.b1&&p.hp<p.maxhp*.4?1-X.lowGuard:1)*(K.m10&&t>=0&&t<X.ashSec?1-X.ashGuard*K.m10:1)*(K.s9&&this.cardStill()?1-X.stillGuard:1); },
  cardStill(){ const v=this.player.body?.velocity; return !!v&&v.x*v.x+v.y*v.y<100; },
  /* โล่การ์ด: กินดาเมจก่อนเลือด · คืนดาเมจที่เหลือ */
  cardShield(dmg){ const c=this.player?._cs; if(!(c?.sh>0)||!(dmg>0))return dmg; const a=Math.min(dmg,c.sh); c.sh-=a; this.vfxHitRing?.(this.player.x,this.player.y,0x8fd8ff,false); return dmg-a; },
  cardGiveShield(k){ const p=this.player,n=p.maxhp*k; if(n<=(p._cs.sh||0))return; p._cs.sh=n; this.cardSay('Shield '+Math.round(n),0x9fe0ff); },
  cardHurt(){ const p=this.player,K=p._cards,c=p._cs,X=MCARD_FX,t=this.elapsed||0; if(!c)return; c.calm=t; if(K.s14)c.hurtT=t+X.hurtSec; if(!K.m3||t<c.chillAt)return; c.chillAt=t+X.chillCd; const until=(this.time?.now||0)+X.chillSec*K.m3*1000;
    this.enemies.children.iterate(e=>{ if(e&&e.active&&!e.isBoss&&!e.isMini&&this.dist(e.x,e.y,p.x,p.y)<X.chillR)e._cdSlow=until; }); this.vfxHitRing?.(p.x,p.y,0x9fe8ff,true); },
  cardSpd(){ const c=this.player?._cs; return c&&(this.elapsed||0)<c.xpT?1+MCARD_FX.xpSpd*(this.player._cards.m7||0):1; },
  cardOrb(){ const c=this.player?._cs; if(!c||!this.player._cards.m7||++c.xp<MCARD_FX.xpN)return; c.xp=0; c.xpT=(this.elapsed||0)+MCARD_FX.xpSec; this.cardSay('Honey rush',0xffd84d); },
  cardUnique(){ const p=this.player,K=p?._cards,c=p?._cs,X=MCARD_FX; if(!c)return; if(K.m8){ if(!(c.uqM>1)){ c.uqM=1+X.uqSpd*K.m8; p.cdMul=(p.cdMul||1)/c.uqM; } c.uqT=(this.elapsed||0)+X.uqSec; } if(K.b8&&Math.random()<X.uqFree){ this.uniqueCd=0; this.cardSay('Unique is ready again!',0xffb8e8); } },
  cardTick(dt){ const p=this.player,K=p?._cards,c=p?._cs,X=MCARD_FX,t=this.elapsed||0; if(!c||this._inTutorial)return;
    const room=this._smap?this._smap.ph:this.waveIndex; if(c.room==null){ c.room=room; c.calm=t; } else if(room!==c.room){ c.room=room; if(K.b3)this.cardGiveShield(X.roomHp); if(K.s11)this.cardHeal(p.maxhp*X.roomHeal,true); if(K.b10&&c.rooms<X.sugarMax){ const a=1+X.sugar*c.rooms; c.rooms++; p.sugarFindMul=(p.sugarFindMul||1)*(1+X.sugar*c.rooms)/a; this.cardSay('Sugar +'+Math.round(X.sugar*c.rooms*100)+'%',0xffc2dc); } }
    if(K.m1&&this.moveSlowT>0)this.moveSlowT=Math.max(0,this.moveSlowT-dt*(1/Math.pow(X.stick,K.m1)-1));
    if(c.uqM>1&&t>=c.uqT){ p.cdMul*=c.uqM; c.uqM=1; }
    if(K.m13&&t-c.calm>=X.shieldSec){ c.calm=t; this.cardGiveShield(X.shieldHp*K.m13); }
    if(K.b5){ c.still=this.cardStill()?c.still+dt:0; if(c.still>=X.stillSec)this.cardHeal(p.maxhp*X.stillHp*dt); }
    if(K.m9&&this.dashTime>0&&t-(this._lastDashAt??-9)<.6){ if(c.dashAt!==this._lastDashAt){ c.dashAt=this._lastDashAt; c.dashHit=new Set(); } const hit=[]; this.enemies.children.iterate(e=>{ if(e&&e.active&&e.hp>0&&!c.dashHit.has(e)&&this.dist(e.x,e.y,p.x,p.y)<X.dashR+(e.isBoss||e.isMini?30:0))hit.push(e); }); for(const e of hit){ c.dashHit.add(e); this.damage(e,this.relicDmg(X.dashDmg)*K.m9,e.x,e.y); } }
    if(K.b9&&this.character!=='cocoa'){ if(this.dashReady){ if(c.spare<1&&(c.spareT-=dt)<=0)c.spare=1; } else if(c.spare>0&&!(this.dashTime>0)){ c.spare=0; c.spareT=this.dashCdMax||1.1; this.dashReady=true; this.dashCd=0; } } },   /* Cocoa มีชาร์จของตัวเอง → cocoaDashMax +1 */
  /* ฆ่ามอน: ผลการ์ด + ลุ้นการ์ดดรอป (เรียกก่อน killEnemy ล้างสถานะไฟ) */
  cardKill(e){ const p=this.player,K=p?._cards,c=p?._cs,X=MCARD_FX,t=this.elapsed||0; if(c){
      if(K.m0&&++c.kills>=X.antN){ c.kills=0; c.antT=t+X.antSec; this.cardSay('Damage up',0xffb070); }
      if(e.isElite||e.isMini){ if(K.b0){ c.empT=t+X.empSec; this.cardSay('Royal rage',0xffb070); } if(K.b4)this.cardHeal(p.maxhp*X.eliteHp,true); if(K.s12)this.cardGiveShield(X.eliteSh); }
      if(K.s10&&++c.kills50>=X.uq50){ c.kills50=0; this.uniqueCd=Math.max(0,(this.uniqueCd||0)-1); }
      if(K.m6&&!(this._cdHealAt>t&&this._cdHealAt-t<1)){ this._cdHealAt=t+.45; this.cardHeal(K.m6); }
      if(K.b2&&e._burnT>0&&e._burnDps>0){ let n=X.spreadN; const d=e._burnDps; this.enemies.children.iterate(o=>{ if(n>0&&o&&o!==e&&o.active&&o.hp>0&&!(o._burnT>0)&&this.dist(o.x,o.y,e.x,e.y)<X.spreadR){ n--; this.applyBurn(o,d,d); } }); }
      if(K.m14&&!e.isBoss&&Math.random()<X.boomP*K.m14){ const x=e.x,y=e.y; this.time?.delayedCall?.(0,()=>{ if(this.state==='play')this.explodeAt(x,y,X.boomR,this.relicDmg(X.boomDmg)); }); } }
    this.cardDrop(e); },
  /* การ์ดของมอนตัวนี้: C1-1 ดูตามชนิด ด่านอื่นดูตามชื่อ · มอนพิเศษที่ไม่มีการ์ด = สุ่มจากมอนของด่าน */
  cardOf(e,si){ const L=MCARDS.filter(C=>C.si===si&&mcardMob(C)),k=si===0?['basic','fast','tank','shooter','bomber','acid','dasher','siege'].indexOf(this.bestiaryKey?.(e)):L.findIndex(C=>C.n===e.roleName),w=MCARD_TWIN[si]?.[k]; if(w!=null&&Math.random()<.5)return L[w].id; return (L[k]||L[Math.floor(Math.random()*L.length)]).id; },
  cardDrop(e){ if(this._inTutorial)return null; const si=Math.max(0,Math.min(14,this.stageIndex|0)),side=this._gateRun||this._dream||this._pinnacleRun; let id=null;
    if(e.isBoss){ if(side||e.delveBoss||!mcardOpen())return null; id=mcardBossRoll(si); }
    else if(e.isMini){ if(!side&&Math.random()<MCARD_MINI_P)id='s'+si; }
    else if(Math.random()<MCARD_MOB_P*(this._dream&&typeof DREAM_CROWD!=='undefined'?DREAM_CROWD.drop:1))id=this.cardOf(e,si);
    if(!id||!mcardOpen())return null; mcardAdd(id); this.cardFound(id); return id; },
  cardFound(id){ const C=mcard(id); Sfx.chest?.(); this.time?.delayedCall?.(400,()=>this.showBanner?.('🃏 '+C.n+' Card!',C.tx+' · Upgrade → Cards',2600)); },
  /* Hunger Crack และบอส Rift: ลุ้นการ์ดมอนสุ่ม 1 ใบ */
  cardSide(){ if(!mcardOpen()||Math.random()>=MCARD_SIDE_P)return null; const L=MCARDS.filter(mcardMob),id=L[Math.floor(Math.random()*L.length)].id; mcardAdd(id); this.cardFound(id); return id; },
  cardRevive(){ const p=this.player,c=p?._cs; if(!c||!p._cards.b14||c.revived)return false; c.revived=true; p.hp=Math.round(p.maxhp*MCARD_FX.revive); if(p.body)p.body.enable=true; p.iframe=2.2; this.clearFoes?.(); this.screenFlash?.(0xffe08a,.5,420); Sfx.clear?.(); this.showBanner?.('🃏 First Planter','Back up with '+Math.round(MCARD_FX.revive*100)+'% HP · once per run',1800); return true; },

  /* ---------- หน้า Upgrade → Cards ---------- */
  cardFace(x,y,w,h,id,o={}){ const C=mcard(id),g=this.add.graphics(),l=x-w/2,t=y-h/2,edge=o.sel?0xffffff:C.boss?0xffd166:C.mini?0xd9b8ff:C.t==='a'?0xff8f6b:0x7fb8ff,ah=h-(o.small?0:22);
    g.fillStyle(0x0c0716,.6).fillRoundedRect(l,t+2,w,h,o.small?6:9).fillStyle(C.t==='a'?0x4a2632:0x253a56,1).fillRoundedRect(l,t,w,h,o.small?6:9).lineStyle(o.sel?3:C.boss||C.mini?2.2:1.5,edge,o.dim&&!o.sel?.45:1).strokeRoundedRect(l,t,w,h,o.small?6:9); this.menu.add(g);
    const s=Math.min(w-6,ah-4); let a; if(this.realTex?.('mcards')){ a=this.add.image(x,t+ah/2+1,'mcards',mcardFrame(id)).setDisplaySize(s,s); if(o.dim)a.setTint(0x1a1426).setAlpha(.75); } else a=this.add.text(x,t+ah/2+1,C.t==='a'?'⚔️':'🛡️',{fontSize:Math.round(s*.5)+'px'}).setOrigin(.5).setAlpha(o.dim?.4:1); this.menu.add(a);
    if(!o.small){ const L=this.cardName(C.n),c=o.dim?'#9a8cab':'#ffffff'; L.forEach((q,i)=>this.evText(x,t+h-12+(i-(L.length-1)/2)*10,q,10,c,{oy:.5,fit:w-6})); } if(o.n>1||o.in){ const T=(o.in?'✓':'')+(o.n>1?'×'+o.n:''); this.evText(x+w/2-4,t+9,T,11,'#ffe08a',{ox:1,oy:.5,sh:1}); } },
  /* ชื่อยาว = 2 บรรทัดที่สมดุลที่สุด */
  cardName(n){ if(n.length<12)return [n]; let b=null; for(let i=1;i<n.length-1;i++)if(n[i]===' '||n[i]==='-'){ const q=n[i]==='-'?[n.slice(0,i+1),n.slice(i+1)]:[n.slice(0,i),n.slice(i+1)],m=Math.max(q[0].length,q[1].length); if(!b||m<b.m)b={q,m}; } return b?b.q:[n]; },
  cardTabs(cell,x,y,cur,fn){ [0,1,2].forEach(k=>cell(x+k*37,y,35,28,'Ch '+(k+1),k===cur,()=>fn(k),k===cur?0xffdc99:undefined)); },
  loadCardArt(){ if(this._mcArt||this.realTex?.('mcards')||!this.ensureGroup)return; this._mcArt=true; try{ this.ensureGroup(k=>k==='mcards',()=>{ if(this.state==='menu'&&this.menuScreen==='gate'&&this._seedPage==='jewel')this.buildMenuScreen(); },{all:true,quiet:true,fx:true}); }catch(e){ this._mcArt=false; } },
  buildCardPage(T,cell,y,w){ const x=this.W/2,W=sideWallet(),S=GEAR_SLOTS.find(s=>s.slot===this._jewSlot)||GEAR_SLOTS[0],kind=mcardKind(S.slot),cap=mcardCap(S.slot),row=W.cslots[S.slot]; this.loadCardArt(); this._cardCell=cell;
    if(W.cback){ const b=W.cback; delete W.cback; Save.save(); this.menuToast?.('Gumdrops became cards'+(b.sugar?' · 🍬 '+b.sugar:'')+(b.pick?' · '+b.pick+' free card pick'+(b.pick>1?'s':''):''),'#a8edc6'); }
    this.upgHead(x,y+48,w,'Gear slots',()=>this.pageHelp('Monster Cards',['Rare and Epic gear has 1 card slot. Legend and higher gear has 2.',['⚔ Attack cards: weapon, gloves, ring','#ffb59b'],['🛡 Guard cards: armor, boots, amulet','#a9d0ff'],'Every monster, miniboss and boss has a card. Up to 2 monster cards with the same effect (they add up). 1 of each miniboss and boss card.','Taking a card out is free. Cards stay when you change gear.','3 spare copies of a monster card = 1 monster card you pick.',['Every monster: 1 in 6,000 to drop its own card. Miniboss: 1%. Story boss: 1%, sure after 100 wins without it. Hunger Crack and Rift boss: 5% for a random monster card.','#ffe08a']]));
    GEAR_SLOTS.forEach((s,i)=>{ const n=mcardCap(s.slot),p=this.upgSlot(cell,x,y+96,w,i,s,s.label,s.slot===S.slot,!n,()=>{ this._jewSlot=s.slot; this._cardPage=0; if(mcardKind(s.slot)!==kind)this._cardSel=null; this.buildGate(); });
      for(let k=0;k<2;k++){ const id=W.cslots[s.slot][k],px=p.x-6+k*24; if(id)this.cardFace(px,p.y,22,27,id,{small:true,dim:k>=n}); else { const g=this.add.graphics(); g.lineStyle(1.4,k<n?0xffd27a:0x6b5a7c,k<n?.9:.5).strokeRoundedRect(px-10.5,p.y-13,21,26,5); this.menu.add(g); this.evText(px,p.y,k<n?'+':'🔒',k<n?13:9,k<n?'#ffd27a':'#8d7f9c',{oy:.5}); } } });
    const all=MCARDS.filter(C=>C.t===kind),own=C=>W.cards[C.id]||0,placed=C=>mcardPlaced(W,C.id),ch=this._cardCh||0,L=all.filter(C=>Math.floor(C.si/5)===ch).sort((a,b)=>(own(b)+placed(b)>0)-(own(a)+placed(a)>0)),pages=Math.ceil(L.length/10),pg=this._cardPage=Math.max(0,Math.min(pages-1,this._cardPage||0));
    this.evText(x-w/2+6,y+208,(kind==='a'?'⚔ Attack ':'🛡 Guard ')+all.filter(C=>own(C)+placed(C)>0).length+'/'+all.length,13,'#ffe08a',{ox:0,oy:.5,sh:1,fit:w-228});
    this.cardTabs(cell,x+w/2-196,y+208,ch,k=>{ this._cardCh=k; this._cardPage=0; this.buildGate(); });
    this.evText(x+w/2-49,y+208,(pg+1)+'/'+pages,12,'#d9c9ee',{oy:.5}); [[-1,'‹',x+w/2-76],[1,'›',x+w/2-20]].forEach(([d,t,bx])=>cell(bx,y+208,32,28,t,false,()=>{ this._cardPage=(pg+d+pages)%pages; this.buildGate(); }));
    const sel=mcard(this._cardSel)?.t===kind?this._cardSel:row.find(Boolean)||L.find(C=>own(C)>0)?.id||L[0].id,cw=w/5;
    L.slice(pg*10,pg*10+10).forEach((C,i)=>{ const cx=x+(i%5-2)*cw,cy=y+263+Math.floor(i/5)*80; this.cardFace(cx,cy,cw-6,74,C.id,{dim:own(C)+placed(C)<1,sel:C.id===sel,n:own(C),in:placed(C)>0}); this._zone(cx-cw/2,cy-39,cw,78,()=>{ this._cardSel=C.id; Sfx.select?.(); this.buildGate(); }); this.tapZones[this.tapZones.length-1].tag='mcard_'+C.id; });
    const C=mcard(sel),si=C.si,solo=!mcardMob(C),at=row.indexOf(C.id),have=own(C)>0;
    this.evText(x,y+394,C.tx,13,have||placed(C)?'#ffffff':'#cbb8e0',{oy:.5,fit:w-10});
    this.evText(x,y+411,C.n+' · '+(C.boss?'Boss ':C.mini?'Miniboss ':'')+STAGE_LABEL(si)+(C.boss&&!have&&!placed(C)&&(W.cpity[si]|0)?' · '+W.cpity[si]+'/'+MCARD_PITY+' wins':''),11,'#cbb8e0',{oy:.5,fit:w-10});
    const pow=()=>heroPower(Save.data.character||'momo',null),free=W.cpick>0,can3=!solo&&own(C)>=MCARD_TRADE,twin=mcardFits(W,S.slot,C.id)?-1:row.slice(0,cap).findIndex(q=>q&&mcard(q).fx===C.fx),full=!have||(twin<0&&!mcardFits(W,S.slot,C.id)),name=at>=0?'Take out':!cap?'Needs Rare gear':!have?(placed(C)?'No spare copy':'Not found yet'):full?solo?'Max 1 of this card':'Max 2 of this effect':twin>=0||row.slice(0,cap).every(Boolean)?'Swap in':'Put in '+S.label;
    cell(x-w/4,y+437,w/2,38,name,at>=0||(cap>0&&have&&!full),()=>{ const p0=pow(),put=at<0; let k=at; if(put){ k=twin>=0?twin:row.slice(0,cap).findIndex(q=>!q); if(k<0)k=cap-1; } if(!mcardSet(S.slot,k,put?C.id:null)){ Sfx.error?.(); return; } this._cardSel=C.id; this.buildGate(); const p1=pow(); this.menuToast((put?C.n+' card in':'Card out')+(p1!==p0?' · Power '+p0+' → '+p1:'')); if(put)this.sideCFx?.('side_c_socket',x+(GEAR_SLOTS.indexOf(S)%3-1)*w/3+20,y+87+Math.floor(GEAR_SLOTS.indexOf(S)/3)*66,48,true); },0x97fff3); this.tapZones[this.tapZones.length-1].tag='mcard_put';
    cell(x+w/4,y+437,w/2,38,free?'Pick a free card · '+W.cpick:'Trade '+MCARD_TRADE+' for a pick',free||can3,()=>{ if(!free&&!can3){ this.menuToast(solo?'Only monster cards can be traded':'Need '+MCARD_TRADE+' spare '+C.n+' cards','#ff9bb5'); return; } this._cardPick={from:free?null:C.id,to:null}; this.buildGate(); },0xffdc99); this.tapZones[this.tapZones.length-1].tag='mcard_trade';
    if(this._cardPick)this.cardPickPanel(); this.menu.setVisible(true); },
  /* เลือกการ์ดมอน 1 ใบ (แลก 3 ใบ หรือสิทธิ์จาก Gumdrop Lv3) */
  cardPickPanel(){ const P=this._cardPick,W=this.W,H=this.H,w=Math.min(W-20,400),cw=(w-16)/5,h=Math.min(H-20,450),x=W/2,t=(H-h)/2,g=this.add.graphics(),ch=P.ch||0,A=MCARDS.filter(C=>mcardMob(C)&&Math.floor(C.si/5)===ch),pages=Math.ceil(A.length/15),pg=P.pg=Math.min(pages-1,P.pg||0),L=A.slice(pg*15,pg*15+15),rh=(h-178)/3; g.fillStyle(0x07040c,.85).fillRect(0,0,W,H).fillStyle(0x241a30,1).fillRoundedRect(x-w/2,t,w,h,18).lineStyle(2.5,0xffd166,1).strokeRoundedRect(x-w/2,t,w,h,18); this.menu.add(g); this.tapZones=[]; this._zone(0,0,W,H,()=>{},'none');
    this.evText(x,t+20,P.from?'3 × '+mcard(P.from).n+' → pick 1 card':'Free pick · choose 1 card',15,'#ffe08a',{oy:.5,fit:w-20});
    const cell=this._cardCell; if(cell){ this.cardTabs(cell,x-w/2+30,t+52,ch,k=>{ P.ch=k; P.pg=0; this.buildGate(); }); this.evText(x+w/2-65,t+52,(pg+1)+'/'+pages,12,'#d9c9ee',{oy:.5}); [[-1,'‹',x+w/2-98],[1,'›',x+w/2-32]].forEach(([d,q,bx])=>cell(bx,t+52,36,30,q,false,()=>{ P.pg=(pg+d+pages)%pages; this.buildGate(); })); }
    L.forEach((C,i)=>{ const cx=x+(i%5-2)*cw,cy=t+72+rh*(Math.floor(i/5)+.5); this.cardFace(cx,cy,cw-5,rh-5,C.id,{sel:P.to===C.id,n:sideWallet().cards[C.id]||0}); this._zone(cx-cw/2,cy-rh/2,cw,rh,()=>{ P.to=C.id; Sfx.select?.(); this.buildGate(); }); this.tapZones[this.tapZones.length-1].tag='mpick_'+C.id; });
    this.evText(x,t+h-88,P.to?(mcard(P.to).t==='a'?'⚔ ':'🛡 ')+mcard(P.to).tx+' · '+STAGE_LABEL(mcard(P.to).si):'Tap a card to read it',12,'#ffffff',{oy:.5,fit:w-20});
    [['Back',x-w/4+4,0x51415c,()=>{ this._cardPick=null; this.buildGate(); },'mpick_back'],['Get this card',x+w/4-4,P.to?0x2f8f5b:0x4a3a55,()=>{ if(!P.to||!mcardTake(P.from,P.to)){ Sfx.error?.(); return; } this._cardPick=null; this._cardSel=P.to; this._cardCh=Math.floor(mcard(P.to).si/5); this._cardPage=0; if(mcardKind(this._jewSlot||'weapon')!==mcard(P.to).t)this._jewSlot=mcard(P.to).t==='a'?'weapon':'armor'; Sfx.chest?.(); this.buildGate(); this.menuToast('🃏 '+mcard(P.to).n+' card','#a8edc6'); },'mpick_ok']].forEach(([s,cx,c,fn,tag])=>{ const b=this.add.graphics(); b.fillStyle(c,1).fillRoundedRect(cx-w/4+10,t+h-60,w/2-20,42,12); this.menu.add(b); this.evText(cx,t+h-39,s,14,'#ffffff',{oy:.5}); this._zone(cx-w/4+10,t+h-60,w/2-20,42,fn); this.tapZones[this.tapZones.length-1].tag=tag; }); },
});
