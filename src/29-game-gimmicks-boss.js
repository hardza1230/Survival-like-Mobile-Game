/* ---------- v8.3.283 ลูกเล่นบอสใหญ่ Story C1-3 ถึง C3-5 (เจ้าของ 31 ธ.ค.) ----------
   เจ้าของเลือก: จังหวะ 8/15 วิ · แก้ทางได้ = บอสเหนื่อย 2 วิ +25% · แก้ไม่ได้ = ท่าหนัก · ความถี่ท่าเดิมและขั้นต่ำตาม Chapter
   ระยะ/เวลาในแต่ละลูกเล่น (GMK) = AI เลือกเอง · ใช้เฉพาะ Story (_v83Run) ฝัน/Delve/Rift ไม่ถูกแตะ */
const BOSS_GMK={first:8,every:15,rest:3,near:[420,4],aggro:[1,1.2,1.3,1.4],bite:[1,1.4,1.6,2],heal:.003};   // bite คูณ DREAM_HIT 5%/10% → 7/14 · 8/16 · 10/20 · heal ต่อดอกต่อวิ
const bossGmkTier=i=>i<2?0:i<5?1:i<10?2:3;
const BOSS_GMK_LIST={2:['oil'],3:['snow'],4:['bite'],5:['root'],6:['shroom'],7:['dive'],8:['echo'],9:['shades'],10:['lanes'],11:['flowers'],12:['mirror'],13:['pads']};
const BOSS_GMK_FINAL={1:['bite','lanes'],2:['echo','mirror'],3:['pads','shades']};   // C3-5 เปลี่ยนชุดตามเฟส
/* Story ระดับ Hard: สลับลูกเล่นของตัวเองกับลูกเล่นยืม 1 อย่าง (คนละแบบกับของตัวเอง) · C3-5 มี 6 อย่างอยู่แล้ว ไม่เพิ่ม */
const BOSS_GMK_HARD={2:'bite',3:'root',4:'oil',5:'bite',6:'echo',7:'mirror',8:'pads',9:'root',10:'bite',11:'mirror',12:'root',13:'echo'};
/* Root Hollow ชั้น 13+: บอสธรรมดาของชั้นใช้ลูกเล่น 2 อย่างตามรส (บอสชั้น 5/10 มีชุดท่าของตัวเอง ไม่แตะ) */
const BOSS_GMK_DEEP={spicy:['oil','bite'],frosty:['snow','mirror'],sweet:['echo','root'],sour:['pads','echo'],fermented:['root','bite']};
const BOSS_GMK_TEXT={oil:['🛢️ Oil Spill','Make it charge across the oil!'],snow:['☃️ Giant Snowball','Bounce the snowball into the boss!'],bite:['🦷 Floor Bites','Keep moving! Dodge all three bites'],root:['🌱 Root Leash','Run away from the boss to snap it!'],
  shroom:['🍄 Bomb Mushrooms','Pop them before they blow up!'],dive:['🐝 Sky Dive','Dash away when the ring turns red!'],echo:['⏪ Rewind','Do not walk back over your old path!'],shades:['👥 Royal Shadows','Dodge one attack from each shadow!'],
  lanes:['🌾 Harvest Lanes','Move to a lane that is already cut!'],flowers:['🌸 Healing Flowers','Stand in a beam to cut it off!'],mirror:['🪞 Mirror Twin','It moves opposite you. Walk it into the boss!'],pads:['🔐 Vault Lock','Step on 1, 2, 3 in order!']};
const GMK={oil:{n:3,r:66,pour:1.1,wind:1.05,lock:.3,dash:.5,len:620,tries:2,burn:4,grow:1.35},snow:{r0:24,r1:66,sec:8,v:235,steer:.75,arm:2.4,box:150},bite:{n:3,step:1.05,warn:1.05,r:92,hole:8},root:{warn:.6,sec:4,run:240},shroom:{n:3,sec:6,r:205,min:150,max:190},
  dive:{n:3,rise:.55,warn:1.15,r:98},echo:{rec:4,gap:56,max:14,walk:2.4,fuse:.85,r:50},shades:{gap:1.35,warn:1050},lanes:{n:5,warn:1.15,step:1.35},flowers:{n:3,sec:9.5,hold:.6,r:250,w:42,gap:.85},mirror:{sec:7,off:340,touch:40,hit:64},pads:{sec:7,ring:290,r:44,at:175}};
const GMK_SHADES=[['boss_ink816_boss6_rootmother','Rootmother’s Bud','ring',0x9be86b],['boss_ink816_boss7_mycelium_behemoth','Mycelium Behemoth','slam',0xb46cff],['boss_ink816_boss8_hornet_queen','Hornet Queen','dash',0xffc95c],['boss_ink816_boss9_chronobloom_orchid','Chronobloom Orchid','cross',0x8fdcff]];
/* v8.3.287 เจ้าของ 31 ธ.ค. "บอสตีไม่โดน": บอสใหญ่ Story C1-3 ถึง C3-5 · ท่าที่เล็งตัวผู้เล่น 60% เล็งจุดที่กำลังเดินไป อีก 40% เล็งที่ยืน (สุ่มใหม่ทุกจังหวะ)
   วงเตือน .96/.80/.70 วิ ตาม Chapter (tele = บวกจาก 760 ms) · วงใหญ่ขึ้น 25% · max = ดักไกลสุดกี่ px (กัน Dash เหวี่ยงจุดเล็งหลุดจอ · AI เลือก) */
const BOSS_LEAD={chance:.6,tele:[200,200,40,-60],haz:1.25,max:200};
Object.assign(Game.prototype,{
  bossHazMul(){ return this.storyBossTier()?BOSS_LEAD.haz:1; },
  /* จุดที่บอสเล็ง · ในเฟรมเดียวกันได้จุดเดิมเสมอ (ท่าที่วางหลายวงเป็นรูปจะไม่เพี้ยน) */
  bossAim(b){ const p=this.player,T=this.storyBossTier(); if(!T||!b?.isBoss)return p; const at=this.elapsed||0; let q=this._bossAimQ; if(q&&q.at===at&&q.b===b)return q;
    q=this._bossAimQ={at,b,x:p.x,y:p.y}; const v=p.body?.velocity,sp=v?Math.hypot(v.x,v.y):0; if(sp<40||Math.random()>=BOSS_LEAD.chance)return q;
    const d=Math.min(BOSS_LEAD.max,sp*(760+BOSS_LEAD.tele[T])/1000),e=this.gmkIn(p.x+v.x/sp*d,p.y+v.y/sp*d); q.x=e.x; q.y=e.y; return q; },
  storyBossTier(){ return this._v83Run&&!this._dream&&this.mode==='boss'?bossGmkTier(this.stageIndex|0):0; },
  storyBite(){ return BOSS_GMK.bite[this.storyBossTier()]; },
  gmkDeep(){ return this.mode==='boss'&&!!this.delveTrickOn?.()&&delveDeep(this._amapNode); },
  gmkList(b){ const i=this.stageIndex|0; if(this.recipeMode)return this.gmkDeep()?BOSS_GMK_DEEP[this.delveTrickOn()]:null; if(i===14)return BOSS_GMK_FINAL[b.phase3?3:b.phase2?2:1]; const L=BOSS_GMK_LIST[i],x=L&&this.storyHard?.()&&BOSS_GMK_HARD[i]; return x?[...L,x]:L; },
  /* true = บอสกำลังใช้ลูกเล่น (หยุดท่าอื่นทั้งหมด) */
  bossGimmick(b,dt){ if(!b?.isBoss||!b.active||b.delveBoss||b._pinnacleArt||this._pinnacleRun||this._inTutorial||this.state!=='play'||!(this.storyBossTier()||this.gmkDeep()))return false;
    let G=b._gmk; if(!G||G.ep!==this._bossEpoch){ G=b._gmk={ep:this._bossEpoch,wait:BOSS_GMK.first,cur:null,i:0,seen:{},path:[],pt:0,win:0,n:0}; b._gmkHold=0; if([9,14].includes(this.stageIndex))this.gmkLoadShades(); }
    this.gmkPath(G,dt); G.wait-=dt; const q=G.cur;
    if(!q){ if(G.wait>0||b._big||b._arenaBusy||(b._phaseInvuln||0)>0||b._phaseGateLocked||b._fogCharge||b.frozen>0||b.knock>0)return false; if(G.wait>-BOSS_GMK.near[1]&&this.dist(this.player.x,this.player.y,b.x,b.y)>BOSS_GMK.near[0])return false;   /* รอให้บอสเข้ามาในจอก่อน ไม่เกิน 4 วิ */
      const L=this.gmkList(b); if(!L)return false; G.wait=BOSS_GMK.every; this.gmkStart(b,G,L[G.i++%L.length]); return true; }
    q.t+=dt; b._mechNext=Math.max(b._mechNext||0,(this.elapsed||0)+BOSS_GMK.rest); b._bigT=Math.min(b._bigT||0,6); let r; try{ r=this['gmk_'+q.id](b,q,dt); }catch(e){ console.warn('gimmick',q.id,e); r='end'; }
    if(r||q.t>16)this.gmkEnd(b,G,r||'end'); return true; },
  gmkStart(b,G,id){ const T=BOSS_GMK_TEXT[id],mk=d=>this.arenaFx(this.camWorld(this.add.graphics().setDepth(d))),p=this.player,q=G.cur={id,t:0,g:mk(3),o:mk(89000),own:[],px:p.x,py:p.y,bx:b.x,by:b.y,hurt:false}; G.n++; b._gmkHold=this._bossEpoch; b.setVelocity?.(0,0); b._podShield=0;
    if(!G.seen[id]){ G.seen[id]=true; this.showBanner?.(T[0],T[1],1700); this.floatText?.(p.x,p.y-64,T[1],0xffe08a); } else this.floatText?.(b.x,b.y-(b.displayHeight||120)*.6,T[0],0xffe08a); if(typeof Sfx!=='undefined')Sfx.orderCue?.('arena_warn',.3,.5); this.bossInkPose?.(b,2,900,'wind'); this['gmk_'+id+'0']?.(b,q,G); },
  gmkEnd(b,G,r){ const q=G.cur; G.cur=null; b._gmkHold=0; for(const o of [q.g,q.o,...q.own])if(o?.active)o.destroy(); this['gmk_'+q.id+'9']?.(b,q); if(b.body&&!b.body.enable)b.body.enable=true; b.setVisible?.(true); if(q.air)b._phaseInvuln=0; G.wait=Math.max(G.wait,BOSS_GMK.rest+2); b._bigT=Math.min(b._bigT||0,6);
    if(r==='win'&&b.active){ G.win++; if(typeof Sfx!=='undefined')Sfx.orderCue?.('arena_shield_break',.4,.4); this.screenShake?.(160,.006); this.queenTired(b); } else b.atkCd=Math.max(b.atkCd||0,1); },
  gmkOwn(q,o){ q.own.push(o); return this.arenaFx(o); },
  gmkIn(x,y,m=60){ const q=typeof inMapPt==='function'?inMapPt(x,y,m):[x,y]; return {x:q[0],y:q[1]}; },
  /* โดนได้ทุก .8 วิ · มอนสะกิดก่อน (iframe สั้น) ไม่ช่วยให้รอด แต่ Dash รอดได้ · must = หมดเวลา โดนแน่ */
  gmkHit(b,q,must){ const p=this.player; if(q.t-(q.hitAt??-9)<.8)return; if(must?p.iframe<=.45:p.iframe<=.2&&!(this.dashTime>0))p.iframe=0; if(p.iframe>0)return; q.hitAt=q.t; q.hurt=true; this.dkHurt(b,true); p.iframe=Math.max(p.iframe||0,.6);   /* ไม่ให้ตัวบอสชนซ้ำทันที */ },
  gmkBoom(b,q,x,y,r,col){ this.codeShock?.(x,y,r*1.25,col,{depth:4,flat:.9,rings:2,dust:8,dur:380}); this.screenShake?.(140,.007); const p=this.player; if(this.dist(p.x,p.y,x,y)<r+4)this.gmkHit(b,q); },
  gmkPut(b,x,y){ b.setPosition(x,y); b.body?.reset?.(x,y); },
  gmkRing(g,x,y,r,k,col){ g.fillStyle(col,.14+.22*k).fillCircle(x,y,r).fillStyle(col,.2).fillCircle(x,y,Math.max(2,r*k)); g.lineStyle(4,col,.95).strokeCircle(x,y,r); },
  gmkPool(b,x,y,r,sec,col,grow=1){ const s=this.arenaFx(this.camWorld(this.add.circle(x,y,r,col,.42).setStrokeStyle(4,col,.95).setDepth(2))); if(grow>1)this.tweens.add({targets:s,scale:grow,duration:sec*500}); this.tweens.add({targets:s,alpha:0,delay:sec*1000-350,duration:350,onComplete:()=>s.destroy()});
    let t=0,k=0; this.arenaTick(dt=>{ if(!s.active||!b.active)return false; t+=dt; k-=dt; if(t>=sec-.2)return false; const p=this.player; if(this.dist(p.x,p.y,x,y)<r*(s.scaleX||1)){ this.moveSlowT=Math.max(this.moveSlowT||0,.3); if(k<=0){ k=.5; this.hurtPlayer(Math.max(1,Math.round((b.dmg||20)*.25)),.3); } } return true; }); },
  gmkPath(G,dt){ if(![8,14].includes(this.stageIndex)&&!(this.gmkList(this.boss||{})||[]).includes('echo'))return; G.pt-=dt; if(G.pt>0)return; G.pt=.12; const p=this.player; G.path.push([p.x,p.y]); if(G.path.length>GMK.echo.rec/.12)G.path.shift(); },
  gmkGhost(q,x,y,tint,a=.75){ const p=this.player,s=this.gmkOwn(q,this.camWorld(this.add.image(x,y,p.texture.key,p.frame?.name).setOrigin(p.originX??.5,p.originY??.5).setScale(p.scaleX,p.scaleY).setAlpha(a).setTint(tint).setDepth(y))); return s; },
  gmkText(q,x,y,t,size=26){ return this.gmkOwn(q,this.camWorld(this.add.text(x,y,t,{fontFamily:'NunitoUI, sans-serif',fontStyle:'bold',fontSize:size+'px',color:'#ffffff',stroke:'#1a0f24',strokeThickness:5}).setOrigin(.5).setDepth(89001))); },
  gmkLoadShades(){ const miss=GMK_SHADES.map(s=>s[0]).filter(k=>!this.realTex?.(k)); if(!miss.length||!this.ensureGroup)return; try{ this.ensureGroup(k=>miss.includes(k),()=>{},{all:true,quiet:true}); }catch(e){} },

  /* C1-3 น้ำมัน: ล่อให้พุ่งเหยียบ = ลื่น · พลาดครบ = น้ำมันติดไฟลาม */
  gmk_oil0(b,q){ const C=GMK.oil,p=this.player,a=Math.atan2(p.y-b.y,p.x-b.x),d=Math.max(180,Math.min(300,this.dist(p.x,p.y,b.x,b.y))); q.oil=[-.7,.7,Math.PI*.9].map(o=>this.gmkIn(b.x+Math.cos(a+o)*d*.8,b.y+Math.sin(a+o)*d*.8,C.r)); q.k=-C.pour; q.try=0; q.a=a; },   /* ไม่มีแอ่งบนเส้นตรงหาตัว = ต้องล่อ */
  gmk_oil(b,q,dt){ const C=GMK.oil,p=this.player,g=q.g,u=Math.min(1,q.t/C.pour); g.clear(); for(const o of q.oil){ g.fillStyle(0x140a18,.92).fillEllipse(o.x,o.y,C.r*2*u,C.r*1.6*u).lineStyle(4,0xffc04a,.95).strokeEllipse(o.x,o.y,C.r*2*u,C.r*1.6*u).fillStyle(0xffb040,.35).fillEllipse(o.x-C.r*.3*u,o.y-C.r*.25*u,C.r*.7*u,C.r*.3*u); } q.k+=dt; if(q.k<0)return;
    if(q.k<C.wind){ if(q.k<C.wind-C.lock)q.a=Math.atan2(p.y-b.y,p.x-b.x); q.len=null; const e=this.gmkIn(b.x+Math.cos(q.a)*C.len,b.y+Math.sin(q.a)*C.len,50),l=q.k/C.wind; g.lineStyle(56,0xff5a3a,.16+.22*l).lineBetween(b.x,b.y,e.x,e.y).lineStyle(4,0xffd0a0,.4+.6*l).lineBetween(b.x,b.y,e.x,e.y); q.x0=b.x; q.y0=b.y; q.e=e; return; }
    if(!q.go){ q.go=true; this.bossInkPose?.(b,3,480,'strike'); if(typeof Sfx!=='undefined')Sfx.dash?.(); } const v=Math.min(1,(q.k-C.wind)/C.dash); this.gmkPut(b,q.x0+(q.e.x-q.x0)*v,q.y0+(q.e.y-q.y0)*v); if(this.dist(p.x,p.y,b.x,b.y)<64)this.gmkHit(b,q);
    if(q.oil.some(o=>this.dist(o.x,o.y,b.x,b.y)<C.r+10)){ this.floatText?.(b.x,b.y-70,'Slipped!',0xffb040); this.queenSq?.(b,1.25,.7,120); return 'win'; }
    if(v>=1){ q.go=false; q.k=-.25; if(++q.try>=C.tries){ for(const o of q.oil)this.gmkPool(b,o.x,o.y,C.r,C.burn,0xff6a2a,C.grow); return 'end'; } } },

  /* C1-4 ลูกหิมะ: โตขึ้น เด้งในกรอบน้ำแข็ง · เด้งแล้วชนบอส = ชนะ */
  gmk_snow0(b,q){ const V=this.arenaView(),m=26,B=GMK.snow.box; q.R={x0:Math.min(V.x+m,b.x-B),x1:Math.max(V.x+V.w-m,b.x+B),y0:Math.min(V.y+90,b.y-B),y1:Math.max(V.y+V.h-90,b.y+B)}; const p=this.player,a=Math.atan2(p.y-b.y,p.x-b.x); q.a=a; q.x=b.x; q.y=b.y; q.hits=0; },
  gmk_snow(b,q,dt){ const C=GMK.snow,p=this.player,g=q.g,R=q.R,k=Math.min(1,q.t/C.sec),r=C.r0+(C.r1-C.r0)*k; g.clear().lineStyle(5,0xbfeaff,.55).strokeRect(R.x0,R.y0,R.x1-R.x0,R.y1-R.y0);
    if(q.t<.7){ this.gmkRing(g,b.x,b.y,60,q.t/.7,0x9fe0ff); return; } let hit=false; const want=Math.atan2(p.y-q.y,p.x-q.x),da=Math.atan2(Math.sin(want-q.a),Math.cos(want-q.a)); if(q.hits)q.a+=Math.max(-C.steer*dt,Math.min(C.steer*dt,da));
    let vx=Math.cos(q.a),vy=Math.sin(q.a); q.x+=vx*C.v*dt; q.y+=vy*C.v*dt; if(q.x<R.x0+r&&vx<0||q.x>R.x1-r&&vx>0){ vx=-vx; hit=true; } if(q.y<R.y0+r&&vy<0||q.y>R.y1-r&&vy>0){ vy=-vy; hit=true; } const m=this.gmkIn(q.x,q.y,r); if(!hit&&this.dist(m.x,m.y,q.x,q.y)>2){ const l=Math.hypot(m.x-q.x,m.y-q.y),nx=(m.x-q.x)/l,ny=(m.y-q.y)/l,d=vx*nx+vy*ny; if(d<0){ vx-=2*d*nx; vy-=2*d*ny; hit=true; } q.x=m.x; q.y=m.y; }
    if(hit){ q.a=Math.atan2(vy,vx); q.hits++; if(q.t>=C.arm)q.big=true; this.screenShake?.(70,.003); this.spawnDust?.(q.x,q.y); } const o=q.o; o.clear().fillStyle(0x1a2a3a,.28).fillEllipse(q.x,q.y+r*.75,r*1.8,r*.7).fillStyle(0xe9f8ff,1).fillCircle(q.x,q.y,r).lineStyle(4,0x6bb4dc,1).strokeCircle(q.x,q.y,r); const s=q.t*5; o.fillStyle(0xb8def2,1).fillCircle(q.x+Math.cos(s)*r*.5,q.y+Math.sin(s)*r*.5,r*.2).fillCircle(q.x+Math.cos(s+2.4)*r*.55,q.y+Math.sin(s+2.4)*r*.55,r*.14);
    if(this.dist(p.x,p.y,q.x,q.y)<r+14){ this.gmkHit(b,q); this.codeShock?.(q.x,q.y,r*2,0x9fe0ff,{dust:10}); return 'fail'; }
    { const d=this.dist(b.x,b.y,q.x,q.y),R2=r+(b.body?.halfWidth||50)*.9; if(!q.big&&d<R2){ const nx=(q.x-b.x)/(d||1),ny=(q.y-b.y)/(d||1),n=Math.cos(q.a)*nx+Math.sin(q.a)*ny; if(n<0){ q.a=Math.atan2(Math.sin(q.a)-2*n*ny,Math.cos(q.a)-2*n*nx); this.spawnDust?.(q.x,q.y); } return; } }   /* ลูกยังเล็ก = เด้งออกจากบอส · ต้องเด้งขอบอีกครั้งหลัง arm วิ ถึงนับชนะ */
    if(q.big&&this.dist(b.x,b.y,q.x,q.y)<r+(b.body?.halfWidth||50)*.9){ this.floatText?.(b.x,b.y-70,'Bonk!',0x9fe0ff); this.codeShock?.(q.x,q.y,r*2.4,0x9fe0ff,{dust:12}); return 'win'; } if(q.t>C.sec+.7)return 'end'; },

  /* C1-5 กัดพื้นตามรอยเท้า 3 ครั้ง เหลือหลุม · หลบครบ = ชนะ */
  gmk_bite0(b,q){ q.L=[]; q.next=.25; },
  gmk_bite(b,q){ const C=GMK.bite,p=this.player,g=q.g; g.clear(); if(q.L.length<C.n&&q.t>=q.next){ q.next+=C.step; q.L.push({x:p.x,y:p.y,t:q.t}); } let left=C.n-q.L.length;
    for(const h of q.L){ if(h.done)continue; const k=(q.t-h.t)/C.warn; if(k<1){ left++; this.gmkRing(g,h.x,h.y,C.r,k,WARN_RED); g.lineStyle(8,0x1a0f24,.7).strokeCircle(h.x,h.y,C.r).lineStyle(4,WARN_RED,1).strokeCircle(h.x,h.y,C.r).lineStyle(1.5,0xffffff,.8).strokeCircle(h.x,h.y,C.r-4); g.fillStyle(0xffffff,.9); for(let i=0;i<10;i++){ const a=i*TAU/10,R=C.r*(1.05-.35*k),w=.16; g.fillTriangle(h.x+Math.cos(a-w)*R,h.y+Math.sin(a-w)*R,h.x+Math.cos(a+w)*R,h.y+Math.sin(a+w)*R,h.x+Math.cos(a)*(R-26),h.y+Math.sin(a)*(R-26)); } }
      else { h.done=true; this.gmkBoom(b,q,h.x,h.y,C.r,0xff4d6d); this.gmkPool(b,h.x,h.y,C.r*.8,C.hole,0x5a1a6a); } } if(!left)return q.hurt?'fail':'win'; },

  /* C2-1 รากโยง: วิ่งออกห่างสะสมให้ขาดใน 4 วิ */
  gmk_root0(b,q){ q.run=0; q.lx=q.px; q.ly=q.py; q.d=this.dist(this.player.x,this.player.y,b.x,b.y); },
  gmk_root(b,q,dt){ const C=GMK.root,p=this.player,d=this.dist(p.x,p.y,b.x,b.y),g=q.g,u=Math.min(1,q.t/C.warn),t=q.t-C.warn; if(t>0&&(q.w=(q.w??.2)-dt)<=0){ q.w=.2; const v=p.body?.velocity,X=p.x+(p.x-b.x)/(d||1)*24,Y=p.y+(p.y-b.y)/(d||1)*24,m=this.gmkIn(X,Y,24),wall=v&&Math.hypot(v.x,v.y)>60&&this.dist(m.x,m.y,X,Y)>4; q.run+=Math.min(120,Math.max(d-q.d,this.dist(p.x,p.y,q.lx,q.ly)*.5,wall?36:0)); q.d=d; q.lx=p.x; q.ly=p.y; }   /* ติดขอบห้อง: ออกแรงดึงหรือวิ่งเลาะก็ขาดได้ */
     const k=Math.min(1,q.run/C.run),n=9,wx=-(p.y-b.y)/(d||1),wy=(p.x-b.x)/(d||1); g.clear(); let X=b.x,Y=b.y;
    for(let i=1;i<=n;i++){ const f=i/n*u,s=i===n?0:Math.sin(i*1.9+q.t*7)*(12*(1-k)+3),x=b.x+(p.x-b.x)*f+wx*s,y=b.y+(p.y-b.y)*f+wy*s; g.lineStyle(13-7*k,0x3a2412,1).lineBetween(X,Y,x,y).lineStyle(6-3*k,k>.65?0xffe08a:0x7ec85a,1).lineBetween(X,Y,x,y); X=x; Y=y; }
    if(t>0){ g.lineStyle(5,0x1a0f24,.6).strokeCircle(p.x,p.y,34).lineStyle(4,k>.65?0xffe08a:0x9be86b,1); g.beginPath(); g.arc(p.x,p.y,34,-Math.PI/2,-Math.PI/2+TAU*(1-Math.min(1,t/C.sec))); g.strokePath(); }
    if(k>=1){ this.floatText?.(p.x,p.y-50,'Snap!',0x9be86b); this.vfxHitRing?.(p.x,p.y,0x9be86b,true); return 'win'; } if(t>=C.sec){ this.gmkHit(b,q,true); this.moveSlowT=Math.max(this.moveSlowT||0,1); return 'fail'; } },

  /* C2-2 เห็ดระเบิด: เป็นมอนจริงให้ทุกอาวุธตีได้ */
  gmk_shroom0(b,q){ const C=GMK.shroom,p=this.player,a0=Math.random()*TAU; q.L=[]; for(let i=0;i<C.n;i++){ const a=a0+i*TAU/C.n,r=C.min+Math.random()*(C.max-C.min),s=this.gmkIn(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,70),e=this.spawnEnemy('normal'); if(!e)continue; e.setPosition(s.x,s.y); e.body?.reset?.(s.x,s.y); e._gmkHold=this._bossEpoch; e._gmkQ=q; e.setTint?.(0xd9a6ff); q.L.push({e,x:s.x,y:s.y}); } },
  gmk_shroom(b,q){ const C=GMK.shroom,g=q.g,k=Math.min(1,q.t/C.sec); g.clear(); let live=0; for(const m of q.L){ if(m.pop)continue; if(!m.e.active||m.e._gmkQ!==q){ m.pop=true; this.vfxHitRing?.(m.x,m.y,0xd9a6ff,true); continue; } live++; g.lineStyle(3,0xb46cff,.5+.4*Math.abs(Math.sin(q.t*(3+9*k)))).strokeCircle(m.x,m.y,C.r); g.fillStyle(0xb46cff,.12+.24*k).fillCircle(m.x,m.y,C.r*k); }
    if(!live)return q.L.length?'win':'end'; if(k>=1){ for(const m of q.L)if(!m.pop)this.gmkBoom(b,q,m.x,m.y,C.r,0xb46cff); return 'fail'; } },
  gmkShroomTarget(q,maxD,x,y){ let best=null,bd=maxD*maxD; for(const m of q.L||[]){ const e=m.e; if(m.pop||!e?.active||e._gmkQ!==q)continue; const d=(e.x-x)**2+(e.y-y)**2; if(d<=bd){ bd=d; best=e; } } return best; },
  gmk_shroom9(b,q){ for(const m of q.L||[]){ const e=m.e; if(e?._gmkQ!==q)continue; e._gmkQ=null; e._gmkHold=0; if(e.active){ if(e.tintColor)e.setTint(e.tintColor); else e.clearTint?.(); } } },

  /* C2-3 บินหาย เหลือเงา ดิ่ง 3 ครั้ง · ครั้งสุดท้ายเหนื่อยเสมอ */
  gmk_dive0(b,q){ q.n=0; q.k=-GMK.dive.rise; q.x=b.x; q.y=b.y; this.hornetQueenPose?.(b,2,600); },
  gmk_dive(b,q,dt){ const C=GMK.dive,p=this.player,g=q.g,o=q.o; q.k+=dt; g.clear(); o.clear(); if(q.k<0){ this.gmkPut(b,q.x,q.y-Math.pow(1+q.k/C.rise,2)*620); return; } if(!q.up){ q.up=true; if(b.body)b.body.enable=false; }
    b.setPosition(q.x,q.y-1500); b.setVisible(false); b._phaseInvuln=.2; q.air=true;   /* อยู่บนฟ้า = ไม่โดนดาเมจต่อเนื่อง */
     const k=q.k/C.warn; if(k<.68){ const s=Math.min(1,dt*7); q.x+=(p.x-q.x)*s; q.y+=(p.y-q.y)*s; } if(k<1){ g.fillStyle(0x120818,.25+.35*k).fillEllipse(q.x,q.y,C.r*(1.1+.9*k),C.r*(.55+.45*k)); g.lineStyle(4,k<.68?0xffc95c:0xff4d6d,1).strokeCircle(q.x,q.y,C.r); return; }
    const c=this.gmkIn(q.x,q.y,50); if(b.body)b.body.enable=true; b.setVisible(true); b._phaseInvuln=0; q.air=false; this.gmkPut(b,c.x,c.y); this.hornetQueenPose?.(b,3,420); this.gmkBoom(b,q,q.x,q.y,C.r,0xffc95c); this.queenSq?.(b,1.2,.75,90); q.up=false; q.x=c.x; q.y=c.y; q.k=-C.rise; if(++q.n>=C.n)return q.hurt?'fail':'win'; },   /* เจ้าของ 31 ธ.ค.: หลบครบทุกครั้งเท่านั้นบอสถึงเหนื่อย */

  /* C2-4 ย้อนเวลา: เงาเดินซ้ำทางเดิม แล้วระเบิดตามรอย */
  gmk_echo0(b,q,G){ const C=GMK.echo,L=[]; for(const s of G.path){ const l=L[L.length-1]; if(!l||this.dist(l.x,l.y,s[0],s[1])>=C.gap)L.push({x:s[0],y:s[1]}); } q.L=L.slice(-C.max); if(!q.L.length)q.L=[{x:q.px,y:q.py}]; q.step=C.walk/q.L.length; q.L.forEach((s,i)=>s.at=.5+(i+1)*q.step); q.s=this.gmkGhost(q,q.L[0].x,q.L[0].y,0xffe08a); },
  gmk_echo(b,q){ const C=GMK.echo,g=q.g,f=Math.max(0,Math.min(q.L.length-1,(q.t-.5)/q.step)),i=Math.floor(f),A=q.L[i],B=q.L[i+1]||A,u=f-i; g.clear(); if(q.s?.active)q.s.setPosition(A.x+(B.x-A.x)*u,A.y+(B.y-A.y)*u).setFlipX(B.x<A.x).setAlpha(q.t>.5+C.walk?.25:.8); let left=0;
    g.lineStyle(3,0xffe08a,.5); for(let j=1;j<q.L.length;j++)if(!q.L[j-1].done)g.lineBetween(q.L[j-1].x,q.L[j-1].y,q.L[j].x,q.L[j].y);
    for(const s of q.L){ if(s.done)continue; left++; const k=(q.t-s.at)/C.fuse; if(k<0){ g.fillStyle(0xffe08a,.7).fillCircle(s.x,s.y,6); continue; } if(k<1)this.gmkRing(g,s.x,s.y,C.r,k,0xffd166); else { s.done=true; this.gmkBoom(b,q,s.x,s.y,C.r,0xffd166); } } if(!left)return q.hurt?'fail':'win'; },

  /* C2-5 เงาบอส C2 ออกท่าคนละครั้ง */
  gmk_shades0(b,q){ q.i=0; q.L=[]; q.A=Math.random()*TAU; },
  gmk_shades(b,q){ const C=GMK.shades,p=this.player,ms=this.teleMs(C.warn)/1000,g=q.g; g.clear(); if(q.i<GMK_SHADES.length&&q.t>=.4+q.i*C.gap){ const S=GMK_SHADES[q.i++],a=q.A+q.i*2.4,s=this.gmkIn(p.x+Math.cos(a)*200,p.y+Math.sin(a)*200,70),K=[S[0],b.texture.key].find(k=>this.realTex?.(k)),m={k:S[2],c:S[3],t:q.t,x:s.x,y:s.y,a:Math.atan2(p.y-s.y,p.x-s.x)};
      if(K){ m.s=this.gmkOwn(q,this.camWorld(this.add.image(s.x,s.y-30,K,K===S[0]?8:b.frame?.name).setDisplaySize(210,210).setTint(S[3]).setAlpha(.25).setDepth(s.y))); m.s.setFlipX(p.x<s.x); this.tweens.add({targets:m.s,alpha:.85,duration:260}); } m.n=this.gmkText(q,s.x,s.y+72,S[1],15); q.L.push(m); }
    let left=GMK_SHADES.length-q.i; const seg=(X,Y,a,l,w)=>{ const c=Math.cos(a),s=Math.sin(a),u=Math.max(-l,Math.min(l,(p.x-X)*c+(p.y-Y)*s)); return Math.hypot(p.x-X-c*u,p.y-Y-s*u)<w; };
    for(const m of q.L){ if(m.done)continue; left++; const k=Math.min(1,(q.t-m.t)/ms),line=(a,l0,l1,w)=>{ const c=Math.cos(a),s=Math.sin(a); g.lineStyle(w*2,m.c,.14+.22*k).lineBetween(m.x+c*l0,m.y+s*l0,m.x+c*l1,m.y+s*l1).lineStyle(4,0xffffff,.3+.6*k).lineBetween(m.x+c*l0,m.y+s*l0,m.x+c*l1,m.y+s*l1); };
      if(k<1){ if(m.k==='slam')this.gmkRing(g,m.x,m.y,190,k,m.c); else if(m.k==='dash')line(m.a,0,560,42); else if(m.k==='cross'){ line(m.a,-460,460,34); line(m.a+Math.PI/2,-460,460,34); } else g.lineStyle(6,m.c,.9).strokeCircle(m.x,m.y,30+60*k); continue; }
      m.done=true; if(m.s?.active){ if(m.k==='dash')this.tweens.add({targets:m.s,x:m.x+Math.cos(m.a)*560,y:m.y+Math.sin(m.a)*560,alpha:0,duration:300}); else this.tweens.add({targets:m.s,alpha:0,duration:340}); } if(m.n?.active)m.n.destroy();
      if(m.k==='slam')this.gmkBoom(b,q,m.x,m.y,190,m.c); else if(m.k==='dash'){ if(seg(m.x+Math.cos(m.a)*280,m.y+Math.sin(m.a)*280,m.a,280,56))this.gmkHit(b,q); } else if(m.k==='cross'){ this.screenFlash?.(m.c,.15,140); if(seg(m.x,m.y,m.a,460,46)||seg(m.x,m.y,m.a+Math.PI/2,460,46))this.gmkHit(b,q); }
      else { const n=12,was=this._bsChild; this._bsChild=true; try{ for(let j=0;j<n;j++){ const s=this.foeShot(m.x,m.y,m.a+(j+.5)*TAU/n,220,Math.round((b.dmg||20)*.5),m.c,1.1); if(s)s._bossHit=true; } }finally{ this._bsChild=was; } } }
    if(!left&&q.i>=GMK_SHADES.length){ q.out=q.out||q.t; if(q.t>q.out+.35)return q.hurt?'fail':'win'; } },

  /* C3-1 เกี่ยวทีละแถว: แถวที่เกี่ยวแล้วปลอดภัย */
  gmk_lanes0(b,q){ const V=this.arenaView(),C=GMK.lanes,p=this.player; q.hz=V.h>V.w; q.len=Math.max(V.w,V.h)*.75+200; q.w=Math.min(170,(q.hz?V.h:V.w)/C.n); q.c=(q.hz?p.y:p.x)-q.w*C.n/2; q.cx=p.x; q.cy=p.y; for(const e of [q.c+10,q.c+q.w*C.n-10]){ const m=q.hz?this.gmkIn(p.x,e,20).y:this.gmkIn(e,p.y,20).x; q.c+=m-e; }   /* เลื่อนแถวให้อยู่ในห้อง */
    q.cut=[]; q.cur=-1; q.at=.35; },
  gmk_lanes(b,q){ const C=GMK.lanes,p=this.player,g=q.g,at=Math.max(0,Math.min(C.n-1,Math.floor(((q.hz?p.y:p.x)-q.c)/q.w))),rect=(i,col,a)=>{ g.fillStyle(col,a); if(q.hz)g.fillRect(q.cx-q.len,q.c+i*q.w+2,q.len*2,q.w-4); else g.fillRect(q.c+i*q.w+2,q.cy-q.len,q.w-4,q.len*2); }; g.clear(); for(let i=0;i<C.n;i++)if(i!==q.cur)rect(i,q.cut.includes(i)?0x7ee08a:0xe0b04a,q.cut.includes(i)?.2:.1);
    if(q.cur<0){ if(q.t<q.at)return; const L=[...Array(C.n).keys()].filter(i=>!q.cut.includes(i)); if(!L.length)return q.hurt?'fail':'win'; q.cur=L.includes(at)?at:L[Math.floor(Math.random()*L.length)]; q.at=q.t+C.warn; }
    const k=1-Math.max(0,q.at-q.t)/C.warn; rect(q.cur,0xff4d3a,.18+.3*k); if(q.t<q.at)return; const i=q.cur,m=q.c+(i+.5)*q.w; q.cut.push(i); q.cur=-1; q.at=q.t+C.step-C.warn; if(typeof Sfx!=='undefined')Sfx.orderCue?.('arena_scythe',.4,.4); this.screenShake?.(160,.008);
    const f=this.arenaFx(this.camWorld(this.add.rectangle(q.hz?q.cx:m,q.hz?m:q.cy,q.hz?q.len*2:q.w,q.hz?q.w:q.len*2,0xffe9b0,.8).setDepth(89000))); this.tweens.add({targets:f,alpha:0,duration:220,onComplete:()=>f.destroy()}); if(at===i)this.gmkHit(b,q); },

  /* C3-2 ดอกไม้ฮีลบอส: ยืนขวางเส้น .6 วิ = ดอกปิด · ปิดครบ = ชนะ */
  gmk_flowers0(b,q){ const C=GMK.flowers,p=this.player,a0=Math.atan2(p.y-b.y,p.x-b.x); let best=-1; for(let i=0;i<12;i++){ const a=a0+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/6,L=[-1,0,1].map(o=>Object.assign(this.gmkIn(b.x+Math.cos(a+o*C.gap)*C.r,b.y+Math.sin(a+o*C.gap)*C.r,50),{k:0})),d=Math.min(...L.map(f=>this.dist(f.x,f.y,b.x,b.y)),...[0,1,2].map(j=>this.dist(L[j].x,L[j].y,L[(j+1)%3].x,L[(j+1)%3].y))); if(d>best+12){ best=d; q.L=L; } if(best>C.r*.85)break; } q.h=0; },   /* ใกล้ขอบห้อง: หมุนหามุมที่ดอกไม่ถูกดันมาอยู่ใต้ตัวบอส */
  gmk_flowers(b,q,dt){ const C=GMK.flowers,p=this.player,g=q.g,on=q.t>.8; g.clear(); let live=0; for(const f of q.L){ if(f.done){ g.fillStyle(0x6a5a6a,.8).fillCircle(f.x,f.y,12); continue; } live++; const dx=f.x-b.x,dy=f.y-b.y,u=Math.max(.12,Math.min(1,((p.x-b.x)*dx+(p.y-b.y)*dy)/(dx*dx+dy*dy||1))),cut=on&&Math.hypot(p.x-b.x-dx*u,p.y-b.y-dy*u)<C.w;
        if(cut)f.k+=dt;   /* โดนมอนดันหลุดแล้วกลับมาต่อได้ ไม่นับถอยหลัง */ g.lineStyle(on?12:4,cut?0xffffff:0xff8fc0,on?.4:.3).lineBetween(f.x,f.y,cut?p.x:b.x,cut?p.y:b.y).lineStyle(on?4:2,0xffd0e6,.9).lineBetween(f.x,f.y,cut?p.x:b.x,cut?p.y:b.y); g.fillStyle(0xff7ab4,1); for(let i=0;i<5;i++){ const a=i*TAU/5+q.t; g.fillCircle(f.x+Math.cos(a)*16,f.y+Math.sin(a)*16,12); } g.fillStyle(0xffe08a,1).fillCircle(f.x,f.y,10); if(f.k>0){ g.lineStyle(5,0xffffff,1); g.beginPath(); g.arc(f.x,f.y,36,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,f.k/C.hold)); g.strokePath(); }
        if(on&&!cut&&!b._phaseGateLocked){ b.hp=Math.min(b.maxhp,b.hp+b.maxhp*BOSS_GMK.heal*dt); q.h+=BOSS_GMK.heal*dt; }   /* เลือดชนเส้นเฟสแล้วห้ามฮีล ไม่งั้นไม่เข้าเฟสและอมตะตลอด */ if(f.k>=C.hold){ f.done=true; this.vfxHitRing?.(f.x,f.y,0xff8fc0,true); this.floatText?.(f.x,f.y-40,'Cut off!',0xffd0e6); } }
    if(!live)return 'win'; if(q.t>=C.sec+.8){ if(q.h>0)this.popDmg?.('+'+Math.max(1,Math.round(q.h*100))+'% HP',b.x,b.y-70,false); this.codeShock?.(b.x,b.y,300,0xff8fc0,{depth:4,flat:.9,rings:2,dust:8}); this.gmkHit(b,q,true); return 'fail'; } },

  /* C3-3 เงากระจกเดินสวนทาง: พาไปชนบอส */
  gmk_mirror0(b,q){ const C=GMK.mirror,p=this.player,a=Math.atan2(p.y-b.y,p.x-b.x); let best=null; for(const s of [1.57,-1.57,1.1,-1.1,2.2,-2.2]){ const T=this.gmkIn(b.x+Math.cos(a+s)*C.off,b.y+Math.sin(a+s)*C.off,40),w={x:p.x+T.x-b.x,y:p.y+T.y-b.y},m=this.gmkIn(w.x,w.y,40),e=this.dist(m.x,m.y,w.x,w.y)+Math.max(0,280-this.dist(T.x,T.y,b.x,b.y))+Math.max(0,110-this.dist(T.x,T.y,p.x,p.y)); if(!best||e<best.e-1)best={T,e}; } q.T=best.T; q.s=this.gmkGhost(q,q.T.x,q.T.y,0xa8ecff,.85); },
  gmk_mirror(b,q){ const C=GMK.mirror,p=this.player,x=q.T.x+q.px-p.x,y=q.T.y+q.py-p.y,g=q.g,k=Math.min(1,q.t/C.sec); if(q.s?.active)q.s.setPosition(x,y).setFlipX(!p.flipX).setDepth(y); g.clear().lineStyle(4,0xa8ecff,.9).strokeCircle(x,y,C.touch*.8).lineStyle(3,0xa8ecff,.3).lineBetween(x,y,b.x,b.y).lineStyle(4,0xffe08a,.6+.4*Math.sin(q.t*8)).strokeCircle(b.x,b.y,C.hit); g.lineStyle(5,0xffffff,.9); g.beginPath(); g.arc(x,y,C.touch*.8+8,-Math.PI/2,-Math.PI/2+TAU*(1-k)); g.strokePath();
    if(q.t>.5&&this.dist(p.x,p.y,x,y)<C.touch){ this.gmkHit(b,q); this.vfxHitRing?.(x,y,0xa8ecff,true); return 'fail'; } if(this.dist(x,y,b.x,b.y)<C.hit){ this.floatText?.(b.x,b.y-70,'Shattered!',0xa8ecff); this.codeShock?.(x,y,130,0xa8ecff,{dust:12}); return 'win'; }
    if(k>=1){ this.codeShock?.(x,y,130,0xa8ecff,{dust:12}); this.gmkHit(b,q,true); return 'fail'; } },

  /* C3-4 ล็อกห้อง: เหยียบ 1-2-3 ตามลำดับ */
  gmk_pads0(b,q){ const C=GMK.pads,p=this.player,c=this.gmkIn(p.x,p.y,120),bad=(x,y)=>{ let hit=this.dist(x,y,b.x,b.y)<130; this.solidProps?.children?.iterate?.(o=>{ if(o?.active&&this.dist(o.x,o.y,x,y)<85)hit=true; }); return hit; }; q.c=c; q.L=[]; q.i=0;
    for(let i=0;i<24&&q.L.length<3;i++){ const a=i*2.399+q.px,r=C.at*(i<12?1:.75),s=this.gmkIn(c.x+Math.cos(a)*r,c.y+Math.sin(a)*r,45); if(q.L.some(o=>this.dist(o.x,o.y,s.x,s.y)<115)||(i<18&&bad(s.x,s.y)))continue; q.L.push(s); } q.L.forEach((s,i)=>s.n=this.gmkText(q,s.x,s.y,String(i+1))); },
  gmk_pads(b,q){ const C=GMK.pads,p=this.player,g=q.g,c=q.c,k=Math.min(1,q.t/C.sec),d=this.dist(p.x,p.y,c.x,c.y); if(!q.L.length)return 'end'; if(d>C.ring-18){ const u=(C.ring-18)/d; p.setPosition(c.x+(p.x-c.x)*u,c.y+(p.y-c.y)*u); } g.clear().fillStyle(0xff4d3a,.03+.16*k*k).fillCircle(c.x,c.y,C.ring).lineStyle(9,0x5a4420,1).strokeCircle(c.x,c.y,C.ring).lineStyle(4,k>.7?0xff6a4d:0xffd166,1).strokeCircle(c.x,c.y,C.ring);
    q.L.forEach((s,i)=>{ const on=i<q.i,now=i===q.i; g.fillStyle(on?0x4fc06a:now?0xffd166:0x4a4058,now?.75+.2*Math.sin(q.t*9):.75).fillCircle(s.x,s.y,C.r).lineStyle(4,on?0xbff5c8:0xffffff,now?1:.5).strokeCircle(s.x,s.y,C.r); }); const s=q.L[q.i]; if(this.dist(p.x,p.y,s.x,s.y)<C.r+8){ q.i++; this.vfxHitRing?.(s.x,s.y,0xffd166,true); if(typeof Sfx!=='undefined')Sfx.select?.(); if(q.i>=q.L.length)return 'win'; }
    if(k>=1){ this.codeShock?.(c.x,c.y,C.ring,0xff6a4d,{depth:4,flat:.95,rings:3,dust:14}); this.screenShake?.(280,.014); this.gmkHit(b,q,true); return 'fail'; } },
});
