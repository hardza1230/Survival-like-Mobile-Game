/* ---------- v8.3.273 PATCHWORK MONSTER (เจ้าของ 29 ธ.ค. · ใบ 137) ---------- (เมธอดเพิ่มเข้า Game หลังปิดคลาส)
   มอนประหลาดของคุณยาย: 6 ช่อง (หัว แขน ขา ลำตัว หลัง หัวใจ) × 7 ตระกูล (G2_KINDS) ต่อเป็นตัวจากชิ้นที่ใส่จริง · ช่องว่าง = คุณยายเติมชิ้นธรรมดาของด่าน (ไม่เพิ่มรางวัล)
   ช่อง = ท่า · ตระกูล = ผลเสริมของท่านั้น · ออกทีละท่า ทุก KM_GAP วิ · ใช้ร่วมกันทั้งเตาในด่าน (_g2) และภารกิจ grandmasGolem */
const KM_FR={head:0,body:1,arms:2,legs:3,back:4,heart:5},KM_MOVES=['head','arms','legs','back'],KM_OLD={acid:'ant'};
const KM={gap:2.5,gold:.7,ash:.5,help:6,helpN:2,helpMax:6,body:1.2,oven:1.3,pud:3,pudR:46,pudTick:.6,pudDmg:.5,slow:2,shard:6,home:.7,wind:.7,dash:.5,spd:620,wid:44,ring:10};
Object.assign(Game.prototype,{
  kmStage(){ const i=Math.max(0,this.stageIndex|0); return i<5?['ant','drain','chili','frost','oven'][i]:i<10?'garden':'ash'; },
  kmRoll(){ const f=this.kmStage(); if(Math.random()<KM.home)return f; const L=G2_KINDS.filter(k=>k.k!==f); return L[Math.floor(Math.random()*L.length)].k; },
  kmPart(t,f,s){ return {s:s||GOLEM_PARTS[Math.floor(Math.random()*GOLEM_PARTS.length)].k,f:f||this.kmRoll(),t}; },
  /* ชิ้นเก่าในถุง {k,t} → ตระกูลเดิม ระดับเดิม ช่องสุ่ม */
  kmFix(p){ if(p&&p.s&&KM_FR[p.s]!=null&&G2_KINDS.some(k=>k.k===p.f))return p; const k=KM_OLD[p?.k]||p?.k||p?.f; return this.kmPart(Math.max(1,Math.min(3,(p&&p.t)|0||1)),G2_KINDS.some(q=>q.k===k)?k:G2_KINDS[0].k); },
  kmFr(s){ return KM_FR[s]; },
  kmFam(f){ return G2_KINDS.find(k=>k.k===f)||G2_KINDS[0]; },
  kmName(p){ return this.kmFam(p.f).name+' '+GOLEM_PARTS.find(q=>q.k===p.s).name; },
  /* รางวัล: ผลรวมระดับ ÷ 2 (6 ชิ้น Epic = 9 เท่าเพดานเดิม) */
  kmPts(sel){ return sel.reduce((a,p)=>a+p.t,0)/2; },
  /* เลือกให้ครบช่อง: ระดับสูงก่อน · เท่ากันเอาตระกูลที่ยังไม่มี */
  kmBest(inv){ const out=[],fam=new Set(); for(const S of GOLEM_PARTS){ const L=inv.filter(p=>p.s===S.k).sort((a,b)=>b.t-a.t||(fam.has(a.f)?1:0)-(fam.has(b.f)?1:0)); if(L[0]){ out.push(L[0]); fam.add(L[0].f); } } return out; },
  kmFill(sel){ const P={},home=this.kmStage(); for(const S of GOLEM_PARTS){ const p=sel.find(q=>q.s===S.k); P[S.k]=p?{f:p.f,t:p.t,gold:!!p.gold}:{f:home,t:0,fill:true}; } return P; },
  /* ภาพโหลดเฉพาะตระกูลที่ใช้ */
  kmNeed(fams,cb){ const ks=[...new Set(fams)].map(f=>'km_'+f).filter(k=>ASSET_FX[k]); for(const k of ks)this._stagePinned?.add?.(k); const need=ks.filter(k=>!this.realTex?.(k)); if(!need.length)return true; const T=this._kmTry||(this._kmTry={}),now=this.time?.now||0,go=need.filter(k=>!(T[k]>now)); if(!go.length)return false; for(const k of go)T[k]=now+8000; try{ this.ensureGroup?.(k=>go.includes(k),()=>{ for(const k of go)if(this.realTex(k))T[k]=0; cb?.(); },{all:true,fx:true,quiet:true}); }catch(e){} return false; },
  kmIcon(x,y,p,px,fs){ return this.realTex?.('km_'+p.f)?this.add.image(x,y,'km_'+p.f,KM_FR[p.s]).setDisplaySize(px,px):this.add.text(x,y,this.kmFam(p.f).em+GOLEM_PARTS.find(q=>q.k===p.s).em,{fontSize:(fs||Math.round(px*.34))+'px'}).setOrigin(.5); },
  /* ต่อตัวจากชิ้น: จุดต่อตามใบ 137 (หน่วย = ช่อง 256) · parts[slot]={f,t,fill,gold,miss} · สูงรวม ~500 หน่วย */
  kmFigure(parts){ const C=this.add.container(0,0),Q={},rim=[],K=256/ASSET_FX.km_ant.fw,put=(name,s,x,y,ox,oy,sc,flip)=>{ const p=parts[s],key=p&&'km_'+p.f; if(!p||!this.realTex?.(key))return; const mk=m=>{ const q=this.add.image(x,y,key,KM_FR[s]).setOrigin(flip?1-ox:ox,oy).setScale(sc*K*m); if(flip)q.setFlipX(true); C.add(q); return q; };
      if(!p.miss&&(p.t>1||p.gold)){ const r=mk(1.05).setTintFill(p.gold||p.t===3?0xffd166:0xc9a3ff).setAlpha(.6); rim.push([r,name]); } const q=mk(1); q._s=sc*K; if(p.miss)q.setTintFill(0x2a0d0a).setAlpha(.6); Q[name]=q; };
    put('back','back',0,-18,.5,210/256,1); put('legL','legs',-36,78,.5,28/256,.88,true); put('legR','legs',36,78,.5,28/256,.88); put('body','body',0,0,.5,.5,1); put('armL','arms',-74,-40,60/256,44/256,.9,true); put('armR','arms',74,-40,60/256,44/256,.9); put('heart','heart',0,4,.5,.5,.4); put('head','head',0,-84,.5,232/256,.78);
    for(const [r,n] of rim)r._of=Q[n]; return {C,Q,rim:rim.map(r=>r[0])}; },
  /* ท่าขยับ: เดินสลับขา แขนแกว่ง หัวโยก · act = ท่าที่กำลังออก */
  kmPose(F,t,mv,act){ const Q=F.Q,k=act?Math.sin(Math.PI*Math.min(1,act.t/act.d)):0,A=act?.k,sw=Math.sin(t*(mv?9:2.6)),set=(q,a)=>{ if(q)q.angle=a; };
    set(Q.legL,(mv?sw*15:0)+(A==='legs'?18*k:0)); set(Q.legR,(mv?-sw*15:0)+(A==='legs'?18*k:0)); const up=A==='arms'?110*k:A==='legs'?-40*k:0; set(Q.armL,sw*6+up); set(Q.armR,-sw*6-up); set(Q.back,Math.sin(t*2)*3);
    if(Q.back)Q.back.setScale(Q.back._s*(1+(A==='back'?.28*k:0))); if(Q.head){ Q.head.y=-84+Math.sin(t*2.6)*4-(A==='head'?14*k:0); Q.head.angle=Math.sin(t*1.9)*4; Q.head.setScale(Q.head._s*(1+(A==='head'?.18*k:0))); } if(Q.heart)Q.heart.setScale(Q.heart._s*(1+.09*Math.sin(t*6)));
    if(Q.body)Q.body.setScale(Q.body._s*(1+.02*Math.sin(t*2.6)),Q.body._s*(1-.02*Math.sin(t*2.6))); for(const r of F.rim){ const o=r._of; if(o){ r.setPosition(o.x,o.y); r.angle=o.angle; r.setScale(o.scaleX*1.05,o.scaleY*1.05); } } },
  /* ใส่ตัวประกอบทับมอนตัวจริง (hitbox เดิม) · ภาพยังไม่มา = มอนย้อมสีไปก่อน แล้วใส่เมื่อโหลดเสร็จ */
  kmAttach(e,parts,px){ const tag={},fams=Object.values(parts).map(p=>p.f); e._kmTag=tag; const go=()=>{ if(!e.active||e._kmTag!==tag||e._kmRig||!fams.every(f=>this.realTex?.('km_'+f)))return false; const F=this.kmFigure(parts),sc=px/500; this.camWorld(F.C); F.C.setSize?.(300,500); F.C.setScale(sc); const R=Object.assign(F,{e,sc,t:Math.random()*3,act:null,tag}); if(e._artOv?.active)e._artOv.destroy(); e._artOv=F.C; e._kmRig=R; e.setAlpha?.(.01); (this._kmRigs||(this._kmRigs=[])).push(R); this.kmRigTick(0); return true; };
    if(!go())this.kmNeed(fams,go); e._kmGo=go; },
  kmAct(e,k,d){ const R=e?._kmRig; if(R)R.act={k,t:0,d}; },
  kmFrame(dt){ if(!this._kmRigs?.length&&!this._kmPuds?.length)return; if(this.state==='play'){ this.kmPudTick(dt); } this.kmRigTick(this.state==='play'?dt:0); },
  kmRigTick(dt){ const L=this._kmRigs; if(!L?.length)return; this._kmRigs=L.filter(R=>{ const e=R.e,C=R.C; if(!C.active){ if(e._kmRig===R)e._kmRig=null; return false; }
      if(!e.active||e._kmRig!==R||e._kmTag!==R.tag){ if(e._kmRig===R){ e._kmRig=null; if(e._artOv===C)e._artOv=null; e.setAlpha?.(1); } this.kmBreak(R); return false; }
      const vx=e.body?.velocity?.x||0,vy=e.body?.velocity?.y||0,ice=e.frozen>0||e._timeStop; if(!ice){ R.t+=dt; if(R.act&&(R.act.t+=dt)>=R.act.d)R.act=null; this.kmPose(R,R.t,Math.hypot(vx,vy)>12||!!R.run,R.act); }
      if(!!ice!==!!R.ice){ R.ice=!!ice; for(const q of Object.values(R.Q))ice?q.setTint(0x9dd7ff):q.clearTint(); }
      const P=this.player,occ=P&&(e.depth||e.y)>P.depth&&Math.abs(e.x-P.x)<150*R.sc&&e.y-P.y<350*R.sc&&e.y>P.y; C.setPosition(e.x,e.y-15*R.sc).setDepth((e.depth||e.y)+1).setAlpha(occ?.55:1); if(e.alpha>.02)e.setAlpha(.01); return true; }); },
  /* พัง = ชิ้นส่วนกระเด็นแยกกัน */
  kmBreak(R){ const C=R.C; for(const r of R.rim)r.setVisible(false); const L=Object.values(R.Q); if(!L.length||!this.tweens?.add){ C.destroy(); return; } L.forEach((q,i)=>{ const a=i*TAU/L.length-.6; this.tweens.add({targets:q,x:q.x+Math.cos(a)*230,y:{value:q.y+Math.sin(a)*150+120,ease:'Back.in'},angle:q.angle+(i%2?220:-220),alpha:0,duration:620,ease:'Quad.out'}); }); this.tweens.add({targets:C,alpha:{from:1,to:.98},duration:640,onComplete:()=>C.destroy()}); },
  /* โดนปราบ: เรียกก่อนมอนถูกล้างภาพ */
  kmDie(e){ const R=e?._kmRig; e&&(e._kmTag=null); if(!R)return; this._kmRigs=(this._kmRigs||[]).filter(q=>q!==R); e._kmRig=null; if(e._artOv===R.C)e._artOv=null; e._missionDeathArt=true; this._kmG?.clear?.(); if(R.C.active)this.kmBreak(R); },
  kmClear(){ for(const R of this._kmRigs||[]){ const e=R.e; if(e._kmRig===R){ e._kmRig=null; if(e._artOv===R.C)e._artOv=null; e.setAlpha?.(1); } for(const q of Object.values(R.Q))this.tweens?.killTweensOf?.(q); R.C.destroy?.(); } this._kmRigs=[]; for(const q of this._kmPuds||[])q.g?.destroy?.(); this._kmPuds=[]; this._kmG?.clear?.(); },
  /* ===== ท่า ===== */
  kmTick(dt,e,M,dm){ const P=this.player; if(!P||!e?.active||!M?.parts)return; if(M.dash){ this.kmDash(dt,e,M,dm); return; } if(e.frozen>0||e._timeStop)return;
    if(M.re&&(M.re.t-=dt)<=0){ const s=M.re.s; M.re=null; this.kmMove(e,M,s,dm,true); if(M.dash)return; }
    if((M.cd=(M.cd??1.6)-dt)<=0){ const s=KM_MOVES[(M.i=(M.i||0)+1,M.i-1)%KM_MOVES.length]; M.cd=KM.gap*(M.parts[s]?.gold?KM.gold:1); this.kmMove(e,M,s,dm,false); }
    if(M.parts.heart&&(M.help=(M.help??4)-dt)<=0){ M.help=KM.help; this.kmHelp(e,this.kmFam(M.parts.heart.f),KM.helpN); } },
  kmHelp(e,K,n){ const P=this.player; let c=0; this.enemies?.children?.iterate?.(z=>{ if(z&&z.active&&z._g2Minion)c++; }); for(let i=0;i<n&&c<KM.helpMax;i++,c++){ const a=Math.random()*TAU,x=e.x+Math.cos(a)*70,y=e.y+Math.sin(a)*70,m=this.spawnEnemy(K.minion,Math.atan2(y-P.y,x-P.x),Math.max(70,Math.hypot(x-P.x,y-P.y)),true); if(m){ m._g2Minion=true; m.setTint?.(K.c); } } },
  kmMove(e,M,s,dm,again){ const p=M.parts[s],P=this.player; if(!p||!P)return; const f=p.f,K=this.kmFam(f),big=f==='oven'?KM.oven:1,px=P.x,py=P.y,a0=Math.atan2(py-e.y,px-e.x),fire=(a,v)=>{ const b=this.foeShot?.(e.x,e.y,a,v,dm,K.c,.9*big); if(b&&f==='drain')b.frost=KM.slow; return b; },later=(ms,fn)=>this.time?.delayedCall?.(ms,()=>{ if(this.state==='play'&&e.active&&M.live!==false)fn(); });
    this.kmAct(e,s,s==='legs'?KM.wind+KM.dash:.6);
    if(s==='head'){ for(let i=-2;i<=2;i++)fire(a0+i*.18,240); if(f!=='drain')later(550,()=>this.kmFx(f,px,py,40,dm,e)); }
    else if(s==='arms'){ const r=90*big; this.a12?.('lg_golem_slam',.45,.3); this.spawnHazard?.(px,py,r,Math.round(dm*1.4),K.c); later((this.teleMs?.(760)??760)+40,()=>this.kmFx(f,px,py,r,dm,e)); }
    else if(s==='legs')M.dash={w:KM.wind,t:KM.dash,a:a0,f,wid:KM.wid*big,hit:false};
    else if(s==='back'){ const n=KM.ring,gap=Math.floor(Math.random()*n); this.vfxHitRing?.(e.x,e.y,K.c,true); for(let i=0;i<n;i++){ if(i===gap||i===(gap+1)%n)continue; fire(i*TAU/n,200); } if(f!=='drain')later(350,()=>this.kmFx(f,e.x,e.y,60,dm,e)); }
    if(f==='ash'&&!again&&s!=='legs')M.re={s,t:KM.ash}; else if(f==='ash'&&!again)M.dash.re=true; },
  /* ขา = พุ่งชน: เส้นเตือน KM.wind วิ แล้วพุ่งตรง */
  kmDash(dt,e,M,dm){ const D=M.dash,P=this.player,G=this._kmG?.scene?this._kmG:this._kmG=this.camWorld(this.add.graphics().setDepth(3)),R=e._kmRig,K=this.kmFam(D.f),L=KM.spd*KM.dash,c=Math.cos(D.a),s=Math.sin(D.a); G.clear(); if(e.frozen>0||e._timeStop)return; e._hnHold=true;
    if(D.w>0){ D.w-=dt; const k=1-Math.max(0,D.w)/KM.wind,nx=-s*D.wid,ny=c*D.wid,q=l=>[{x:e.x+nx,y:e.y+ny},{x:e.x+c*l+nx,y:e.y+s*l+ny},{x:e.x+c*l-nx,y:e.y+s*l-ny},{x:e.x-nx,y:e.y-ny}]; G.fillStyle(K.c,.16).fillPoints(q(L),true).lineStyle(3,K.c,.85).strokePoints(q(L),true).fillStyle(K.c,.3).fillPoints(q(L*k),true); return; }
    if(R)R.run=true; const st=Math.min(dt,D.t); D.t-=dt; const [nx,ny]=inMapPt(e.x+c*KM.spd*st,e.y+s*KM.spd*st,60); e.setPosition(nx,ny); if(!D.hit&&Math.hypot(P.x-nx,P.y-ny)<D.wid+20){ D.hit=true; this.hurtPlayer?.(Math.round(dm*1.2)); if(D.f==='drain')this.kmSlow(); }
    if(D.t<=1e-6){ e._hnHold=false; if(R)R.run=false; M.dash=null; this.kmFx(D.f==='drain'?'':D.f,nx,ny,D.wid,dm,e); if(D.re)M.re={s:'legs',t:KM.ash}; } },
  kmSlow(){ const P=this.player; this.moveSlowT=Math.max(this.moveSlowT||0,KM.slow); this.floatText?.(P.x,P.y-60,'🌀 Slowed!',0x72e8d1); },
  /* ผลของตระกูล ตรงจุดที่ท่าลง */
  kmFx(f,x,y,r,dm,e){ const P=this.player; if(f==='ant'||f==='chili')this.kmPud(x,y,f,dm); else if(f==='drain'){ if(Math.hypot(P.x-x,P.y-y)<r+16)this.kmSlow(); } else if(f==='frost'){ const a=Math.random()*TAU; for(let i=0;i<KM.shard;i++)this.foeShot?.(x,y,a+i*TAU/KM.shard,190,dm,0x9fe0ff,.7); } else if(f==='garden')this.kmHelp({x,y},this.kmFam('garden'),1); },
  kmPud(x,y,f,dm){ const L=this._kmPuds||(this._kmPuds=[]); if(L.length>=6)return; const c=f==='ant'?[0x7ec92e,0xd8ff7a]:[0xe8501e,0xffc04a],g=this.camWorld(this.add.circle(x,y,KM.pudR,c[0],.45).setStrokeStyle(4,c[1],.9).setDepth(2)); g.setScale(.3); this.tweens?.add?.({targets:g,scale:1,duration:200,ease:'Back.out'}); L.push({x,y,t:KM.pud,n:.35,g,dm:Math.max(1,Math.round(dm*KM.pudDmg))}); },
  kmPudTick(dt){ const P=this.player,L=this._kmPuds; if(!P||!L?.length)return; this._kmPuds=L.filter(q=>{ q.t-=dt; q.n-=dt; if(q.t<=0||!q.g.active){ q.g.destroy(); return false; } if(q.t<.5)q.g.setAlpha(q.t*2); if(q.n<=0&&Math.hypot(P.x-q.x,P.y-q.y)<KM.pudR){ q.n=KM.pudTick; this.hurtPlayer?.(q.dm,.3); } return true; }); }
});
