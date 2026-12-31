
// Phaser 3 None GameConfig.resolution สำหรับ canvas หลัก: สร้าง backing store เป็น physical pixels เอง
const DEVICE_DPR = window.devicePixelRatio||1;
const LOW_MEMORY_DEVICE = Number(navigator.deviceMemory||8)<=4||_lowMemFlag;   // v7.4 + โหมดหน่วยความจำต่ำหลังกราฟิกดับ
// v5.50: คุณภาพกราฟิก (0 Auto · 1 Low · 2 High) — ความละเอียด render มีผลตอนเปิดเกมใหม่
const QUALITY_SETTING=(()=>{try{const d=JSON.parse(localStorage.getItem('mochi_save')||'{}');if(!d||!d.settingsAuto74)return 0;const q=d.settings&&d.settings.quality;return q===0||q===1||q===2?q:0;}catch(e){return 0;}})();
const RENDER_BASE_DPR = Math.max(1, Math.min(DEVICE_DPR, _lowMemFlag?1.5:9, QUALITY_SETTING===1?1.25:QUALITY_SETTING===2?(LOW_MEMORY_DEVICE?2.25:3):1.5));   // v7.8.92 Auto = 1.5 (เดิม 2 · GPU ทำงานลด ~44%)
// v7.0 เล่นบนคอม (ไม่มีจอสัมผัส): บีบเป็นจอแนวตั้งแบบมือถือ 9:16 ตรงกลางจอ แทนการยืดเต็มจอกว้าง
const DESKTOP_FIT=(()=>{ try{ return !window.Capacitor?.isNativePlatform?.()&&!('ontouchstart' in window)&&!(navigator.maxTouchPoints>0); }catch(e){ return false; } })();
/* v8.2.1: Google's store crawler opens the web build at 1024×10000 → WebGL framebuffer 'Incomplete Attachment' crash. Cap the backing canvas at 4096 px a side (real phones/tablets are far below this) */
const MAX_CANVAS_PX=4096;
function capView(v){ const k=RENDER_BASE_DPR; if(v.h*k>MAX_CANVAS_PX)v.h=Math.floor(MAX_CANVAS_PX/k); if(v.w*k>MAX_CANVAS_PX)v.w=Math.floor(MAX_CANVAS_PX/k); return v; }
/* v8.3.127 เจ้าของ (audit 4.4): ขอบปลอดภัยของจอ (รอยบาก/กล้องเจาะจอ/แถบระบบบน Android 15 edge-to-edge)
   อ่าน env(safe-area-inset-*) และตัวแปร --safe-area-inset-* ที่ Capacitor ฉีดให้ ผ่าน div วัด · จำกัดไม่เกิน 12% ของจอ (กันค่าเพี้ยน)
   canvas ทั้งเกมย่อเข้ามาอยู่ในกรอบปลอดภัย (CSS --sa-*) → HUD/เมนู/ฉากเรื่องไม่โดนบังโดยไม่ต้องแก้ layout ทีละหน้า */
let _saProbe=null;
function safeInsets(){ const z={t:0,r:0,b:0,l:0}; try{ const B=document.body; if(!B||!window.getComputedStyle)return z;
    if(!_saProbe||!_saProbe.isConnected){ const d=document.createElement('div'); d.setAttribute('aria-hidden','true');
      d.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;'+['top','right','bottom','left'].map(k=>'padding-'+k+':max(env(safe-area-inset-'+k+',0px),var(--safe-area-inset-'+k+',0px))').join(';');
      B.appendChild(d); _saProbe=d; }
    const cs=getComputedStyle(_saProbe),W=Math.max(1,window.innerWidth),H=Math.max(2,window.innerHeight),px=(v,lim)=>{ const n=parseFloat(v)||0; return n>0?Math.round(Math.min(n,lim)):0; };
    return {t:px(cs.paddingTop,H*.12),r:px(cs.paddingRight,W*.12),b:px(cs.paddingBottom,H*.12),l:px(cs.paddingLeft,W*.12)}; }catch(e){ return z; } }
let SAFE_INSETS={t:0,r:0,b:0,l:0};
function viewSize(){
  const I=SAFE_INSETS=safeInsets();
  const width=Math.max(1,window.innerWidth-I.l-I.r),height=Math.max(2,window.innerHeight-I.t-I.b);
  // Wide windows always host a portrait game, including touch and native viewports.
  const fit=width>=height||(DESKTOP_FIT&&width>height*.62);
  const view=capView({w:fit?Math.max(1,Math.round(height*9/16)):width,h:height,fit});
  view.w=Math.min(view.w,view.h-1);
  return view;
}
/* v8.1.164 เจ้าของ (Honor Pad 9): UI เล็กไปบนแท็บเล็ต → ขยาย layout ทั้งเกมตามด้านสั้นของจอ (มือถือ ≤430 = ×1 · 600 = ×1.22 · 800 = ×1.45 สูงสุด) · canvas/GPU เท่าเดิม แค่พิกัด layout เล็กลงแล้วกล้อง zoom ขึ้น · โลกในเกมขนาดเท่าเดิม */
function uiScaleFor(w,h,fit){ if(fit||DESKTOP_FIT)return 1; const s=Math.min(w,h); return Math.max(1,Math.min(1.45,Math.pow(s/430,.6))); }
function applyCanvasFit(view=viewSize()){
  const root=document.documentElement;
  root.classList.toggle('portrait-fit',view.fit);
  try{ const I=SAFE_INSETS,st=root.style; st.setProperty('--sa-t',I.t+'px'); st.setProperty('--sa-r',I.r+'px'); st.setProperty('--sa-b',I.b+'px'); st.setProperty('--sa-l',I.l+'px'); }catch(e){}
  return view;
}
const _vs0=applyCanvasFit();
const UI_SCALE=uiScaleFor(_vs0.w,_vs0.h,_vs0.fit);
const RENDER_DPR=RENDER_BASE_DPR*UI_SCALE;   // layout px → backing px (รวมตัวขยาย UI)
const RENDER_W = Math.max(1,Math.round(_vs0.w*RENDER_BASE_DPR));
const RENDER_H = Math.max(1,Math.round(_vs0.h*RENDER_BASE_DPR));
// Phaser Text มี CanvasTexture แยกและค่าเริ่มต้น resolution 1 จึงต้องเพิ่มตาม DPR เช่นกัน
// v8.3.184 เจ้าของ: ฟอนต์เดียวทั้งเกม + ตัวหนังสือไม่เล็กกว่า 10px (จุดเดียว ครอบทุกหน้า)
const UI_FONT='NunitoUI, sans-serif',UI_MIN_FONT=10;
function uiTextStyle(st){ if(!st)return st; const fam=st.fontFamily==='sans-serif',n=typeof st.fontSize==='number'?st.fontSize:parseFloat(st.fontSize),small=n>0&&n<UI_MIN_FONT; if(!fam&&!small)return st;
  const o=Object.assign({},st); if(fam)o.fontFamily=UI_FONT; if(small)o.fontSize=UI_MIN_FONT+'px'; return o; }
const _textFactory=Phaser.GameObjects.GameObjectFactory.prototype.text;
Phaser.GameObjects.GameObjectFactory.prototype.text=function(x,y,value,style){
  return _textFactory.call(this,x,y,value,uiTextStyle(style)).setResolution(RENDER_DPR);
};
// v8.0.1 เจ้าของ: แท็บล่างต้องอยู่ทุกหน้า → builder ระดับหน้าทุกตัวผ่าน navWrapBuild (เรียกซ้อนใน buildMenuScreen = ทำงานตามเดิม)
const NAV_WRAP=['buildAchievements','buildBazaar','buildBestiary','buildChapterSelect','buildCraftBench','buildMerge','buildDaily','buildDig','buildGear','buildGearInbox','buildHub','buildHubGroup','buildKitchen','buildNews','buildPlayStats','buildRankPerks','buildSettings','buildSkillArchive','buildStageSelect','buildTradeIn','buildUpgrade','buildChars','buildTalents','buildStats','buildLobby','buildWardrobe','buildPatrol','buildRanking','buildHeroes','buildStoryBook','buildDream','buildGate','buildEvent','buildGarden','buildExpedition','buildBossRush'];   /* v8.3.288 บั๊กเจ้าของ: กดปุ่มในหน้า Gumdrops/Enchant/Heart Seed แล้วแท็บล่างหาย ฉากหลังยืด */   // v8.1.71 หน้าใหม่ (Wardrobe/Patrol/Ranks/GM) ลืมใส่ → กดปุ่มในหน้าแล้วแท็บล่างหาย
for(const n of NAV_WRAP){ const f=Game.prototype[n]; if(typeof f==='function')Game.prototype[n]=function(...a){ return this.navWrapBuild(f,a); }; }
/* v8.3.95 เจ้าของ: ล็อก 60 FPS — จอ 90/120Hz เคยวาดเกม 90–120 ครั้ง/วิ (ร้อน → ลดความเร็วตัวเอง → กระตุก)
   ตัวจำกัดของ Phaser ข้ามเฟรมผิดบนจอ 90Hz (เหลือ 45) และจอ 60Hz ที่ rAF แกว่ง (เหลือ 30) → ใช้เวลาเป้าหมายสะสม + ผ่อน 1 ms
   actualFps นับเฉพาะเฟรมที่วาดจริง (ระบบลดเอฟเฟกต์อัตโนมัติ tickPerf อ่านค่านี้) */
const FPS_CAP=60;
try{ const _sv=JSON.parse(localStorage.getItem('mochi_save')||'{}'); if(_sv&&_sv.settings&&_sv.settings.fps===30)FPS_CAP_SET=30; }catch(e){}
function fpsCapStep(t,rate){ this.now=t; const e=Math.max(0,t-this.lastTime); this.rawDelta=e; this.time+=e; this.lastTime=t; this.frame++;
  if(t>=this.nextFpsUpdate)this.updateFPS(t);
  if(this._capNext==null||this._capNext<t-rate)this._capNext=t;
  if(t<this._capNext-1)return false;
  this._capNext+=rate; let d=t-(this._capLast??(t-rate)); this._capLast=t; if(this.smoothStep)d=this.smoothDelta(d); this.delta=d; this.framesThisSecond++; this.callback(t,d); return true; }
/* v8.3.199 สั่งค่าข้อความซ้ำค่าเดิม = ไม่ต้องวาดใหม่ · Phaser วาด canvas + ส่งภาพขึ้น GPU ใหม่ทุกครั้งที่เรียก setColor/setWordWrapWidth/… แม้ค่าเดิม (HUD เรียกทุกเฟรม) */
function textStyleSkipSame(P){ if(!P||P._mmSkip)return; P._mmSkip=true;
  const w=(fn,same)=>{ const o=P[fn]; if(typeof o==='function')P[fn]=function(...a){ return this.parent&&same(this,a)?this.parent:o.apply(this,a); }; };
  w('setColor',(s,a)=>typeof a[0]==='string'&&s.color===a[0]); w('setFill',(s,a)=>typeof a[0]==='string'&&s.color===a[0]);
  w('setBackgroundColor',(s,a)=>s.backgroundColor===a[0]); w('setResolution',(s,a)=>s.resolution===a[0]); w('setAlign',(s,a)=>s.align===(a[0]===undefined?'left':a[0]));
  w('setMaxLines',(s,a)=>s.maxLines===(a[0]||0)); w('setWordWrapWidth',(s,a)=>s.wordWrapWidth===a[0]&&!!s.wordWrapUseAdvanced===!!a[1]); }
textStyleSkipSame(Phaser.GameObjects?.TextStyle?.prototype);
if(FPS_CAP>0&&Phaser.Core?.TimeStep?.prototype)Phaser.Core.TimeStep.prototype.stepLimitFPS=function(t){ return fpsCapStep.call(this,t,1000/fpsCapNow()); };
/* Perf: Phaser 3.80 cuts EVERY arc of a Graphics into 100 pieces, whatever its size, and runs a full polygon triangulation (earcut) on every fill, every frame.
   A 4 px rounded corner = 100 points, one HP bar = 400 points. That was ~3/4 of the drawing time of a frame (HUD panels, HP bars, ring, liquid bars).
   Same commands, same colours, same order. Only the working method changes:
   A) the number of pieces follows the size on screen: an arc never strays more than GFX_ARC_ERR of one physical pixel from the true circle (max 100 pieces, like Phaser)
   B) a convex shape (rounded box, circle, pie up to half a turn) is cut as a fan, which covers exactly the same pixels · any other shape still goes to Phaser's earcut */
const GFX_ARC_ERR=.02;
function gfxArcSteps(r,sweep,scale){ const R=Math.abs(r)*scale; if(!(R>0)||!Number.isFinite(R))return 100; const e=Math.min(1,GFX_ARC_ERR/R),n=Math.ceil(Math.abs(sweep)/(2*Math.acos(1-e))); return Math.max(4,Math.min(100,n||4)); }
// flat [x,y,…] · one turning direction and at most one turn around = convex
function gfxConvex(p,n){ let px=0,py=0,has=false,sign=0,fx=0,fy=0,cx=0,cy=0,ax=0,ay=0,first=true;
  for(let i=0;i<=n;i++){ let dx,dy; if(i<n){ const a=i*2,b=((i+1)%n)*2; dx=p[b]-p[a]; dy=p[b+1]-p[a+1]; if(Math.abs(dx)<1e-7&&Math.abs(dy)<1e-7)continue; }
    else{ if(first)return true; dx=ax; dy=ay; }
    if(first){ first=false; ax=dx; ay=dy; }
    if(has){ const z=px*dy-py*dx,l=Math.sqrt((px*px+py*py)*(dx*dx+dy*dy)); if(Math.abs(z)>1e-6*l){ if(sign&&(z>0)!==(sign>0))return false; sign=z>0?1:-1; } else if(px*dx+py*dy<0)return false; }
    const sx=dx>1e-7?1:dx<-1e-7?-1:0,sy=dy>1e-7?1:dy<-1e-7?-1:0; if(sx){ if(cx&&sx!==cx)fx++; cx=sx; } if(sy){ if(cy&&sy!==cy)fy++; cy=sy; }
    px=dx; py=dy; has=true; }
  return fx<=2&&fy<=2; }
function gfxInstall(P){ const G=P?.GameObjects?.Graphics?.prototype,U=P?.Renderer?.WebGL?.Utils,calcM=P?.GameObjects?.GetCalcMatrix,TM=P?.GameObjects?.Components?.TransformMatrix;
  if(!G||G._mmGfx||P.VERSION!=='3.80.1'||typeof G.renderWebGL!=='function'||!U?.getTintAppendFloatAlpha||!calcM||!TM)return false; G._mmGfx=G.renderWebGL;   // the original, kept for comparison
  const tint=U.getTintAppendFloatAlpha,stack=[],cur=new TM(),flat=[],TAU2=Math.PI*2,pt=(x,y,width)=>({x,y,width});
  const fill=(pipe,pts,f,d,plain)=>{ const n=pts.length; if(!plain||n<3||typeof pipe.batchTri!=='function'){ pipe.batchFillPath(pts,f,d); return; }
    flat.length=0; for(let i=0;i<n;i++)flat.push(pts[i].x,pts[i].y); if(!gfxConvex(flat,n)){ pipe.batchFillPath(pts,f,d); return; }
    pipe.renderer.pipelines.set(pipe); const m=pipe.calcMatrix; d.multiply(f,m); const t=pipe.fillTint.TL; pipe.currentShader.set1i('uRoundPixels',false);
    const x0=m.getX(flat[0],flat[1]),y0=m.getY(flat[0],flat[1]); let x1=m.getX(flat[2],flat[3]),y1=m.getY(flat[2],flat[3]);
    for(let i=2;i<n;i++){ const x2=m.getX(flat[i*2],flat[i*2+1]),y2=m.getY(flat[i*2],flat[i*2+1]); if((x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)!==0)pipe.batchTri(null,x0,y0,x1,y1,x2,y2,0,0,1,1,t,t,t,2); x1=x2; y1=y2; } };
  G.renderWebGL=function(renderer,src,camera,parentMatrix){ const p=src.commandBuffer,N=p.length; if(!N)return;
    camera.addToRenderList(src); const c=renderer.pipelines.set(src.pipeline,src); renderer.pipelines.preBatch(src);
    const d=calcM(src,camera,parentMatrix).calc,f=cur.loadIdentity(),alpha=camera.alpha*src.alpha,FT=c.fillTint,ST=c.strokeTint,base=Math.max(Math.hypot(d.a,d.b),Math.hypot(d.c,d.d)); let scale=base,lw=1,open=true,plain=true,paths=[],C=null;
    for(let i=0;i<N;i++)switch(p[i]){
      case 1: paths.length=0; C=null; open=true; break;                                              // BEGIN_PATH
      case 2: open=false; if(C&&C.length)C.push(C[0]); break;                                         // CLOSE_PATH
      case 8: for(let k=0;k<paths.length;k++)fill(c,paths[k],f,d,plain); break;                        // FILL_PATH
      case 9: for(let k=0;k<paths.length;k++)c.batchStrokePath(paths[k],lw,open,f,d); break;           // STROKE_PATH
      case 6: { lw=p[++i]; const col=p[++i],t=tint(col,p[++i]*alpha); ST.TL=t; ST.TR=t; ST.BL=t; ST.BR=t; break; }   // LINE_STYLE
      case 7: { const col=p[++i],t=tint(col,p[++i]*alpha); FT.TL=t; FT.TR=t; FT.BL=t; FT.BR=t; plain=true; break; }  // FILL_STYLE
      case 21: { const a=p[++i]*alpha,b=p[++i]*alpha,e=p[++i]*alpha,g=p[++i]*alpha; FT.TL=tint(p[++i],a); FT.TR=tint(p[++i],b); FT.BL=tint(p[++i],e); FT.BR=tint(p[++i],g); plain=false; break; }
      case 22: { lw=p[++i]; const a=p[++i]*alpha; ST.TL=tint(p[++i],a); ST.TR=tint(p[++i],a); ST.BL=tint(p[++i],a); ST.BR=tint(p[++i],a); break; }
      case 0: { const x=p[++i],y=p[++i],r=p[++i],a0=p[++i]; let sw=p[++i]-a0; const ccw=p[++i],over=p[++i];   // ARC
        if(ccw){ if(sw<-TAU2)sw=-TAU2; else if(sw>0)sw=sw%TAU2-TAU2; } else if(sw>TAU2)sw=TAU2; else if(sw<0)sw=TAU2+sw%TAU2;
        const st=over?.01:1/gfxArcSteps(r,sw,scale); let k=0; if(!C){ C=[pt(x+Math.cos(a0)*r,y+Math.sin(a0)*r,lw)]; paths.push(C); k=st; }
        for(;k<1+over-1e-9;k+=st){ const a=sw*k+a0; C.push(pt(x+Math.cos(a)*r,y+Math.sin(a)*r,lw)); }
        const a=a0+sw; C.push(pt(x+Math.cos(a)*r,y+Math.sin(a)*r,lw)); break; }
      case 3: c.batchFillRect(p[++i],p[++i],p[++i],p[++i],f,d); break;
      case 10: c.batchFillTriangle(p[++i],p[++i],p[++i],p[++i],p[++i],p[++i],f,d); break;
      case 11: c.batchStrokeTriangle(p[++i],p[++i],p[++i],p[++i],p[++i],p[++i],lw,f,d); break;
      case 4: if(C)C.push(pt(p[++i],p[++i],lw)); else{ C=[pt(p[++i],p[++i],lw)]; paths.push(C); } break;
      case 5: C=[pt(p[++i],p[++i],lw)]; paths.push(C); break;
      case 14: stack.push(f.copyToArray()); break;
      case 15: f.copyFromArray(stack.pop()); scale=base*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)); break;
      case 16: { const x=p[++i],y=p[++i]; f.translate(x,y); break; }
      case 17: { const x=p[++i],y=p[++i]; f.scale(x,y); scale=base*Math.max(Math.hypot(f.a,f.b),Math.hypot(f.c,f.d)); break; }
      case 18: f.rotate(p[++i]); break; }
    renderer.pipelines.postBatch(src); };
  return true; }
gfxInstall(Phaser);
grayInstall(Phaser.Renderer?.WebGL?.WebGLRenderer?.prototype);
window.__g = new Phaser.Game({
  type: Phaser.AUTO,
  backgroundColor: '#3a3355',
  scale: {
    mode: Phaser.Scale.NONE,
    autoCenter: Phaser.Scale.NO_CENTER,
    width: RENDER_W,
    height: RENDER_H,
  },
  fps: FPS_CAP>0?{ limit:FPS_CAP }:undefined,
  physics: { default:'arcade', arcade:{ gravity:{y:0}, debug:false } },
  render: { antialias:true, antialiasGL:(!LOW_MEMORY_DEVICE&&QUALITY_SETTING!==1&&(QUALITY_SETTING===2||!_isAndroid)), roundPixels:false, powerPreference:'high-performance' },
  loader: { timeout: 120000 },   // v6.49.6: ไฟล์ที่ค้าง (เน็ตหลุด) error แทนค้างตลอด → loader ยิง 'complete' ได้
  scene: [Boot, Opening, Game],
});
// v6.91 กราฟิก (WebGL) ดับเพราะหน่วยความจำเต็ม → จอขาวแต่เสียงยังเล่น: เซฟแล้วรีโหลดเอง
(function(){ const hook=()=>{ const cv=window.__g&&window.__g.canvas; if(!cv){setTimeout(hook,500);return;}
  cv.addEventListener('webglcontextlost',e=>{ try{e.preventDefault();}catch(_){} try{ const g=window.__g.scene.getScene('Game'); Tele.ev('gfx_lost',{screen:g.menuScreen||null,state:g.state||null,stage:g.stageIndex??null,mb:Math.round(g.texMB?.()||0)}); }catch(_){}   /* v8.3.178 เก็บจุดที่กราฟิกดับ */ try{Save.save(true);}catch(_){} try{localStorage.setItem('mochi_ctx_lost',String(Date.now())); localStorage.setItem('mochi_lowmem','1'); localStorage.setItem('mochi_lowmem_note','1');}catch(_){}
    try{ const d=document.createElement('div'); d.style.cssText='position:fixed;inset:0;z-index:99999;background:#1b1424;color:#ffe08a;display:flex;align-items:center;justify-content:center;font:bold 16px sans-serif;text-align:center;padding:24px'; d.textContent='Graphics memory ran out — reloading in low-memory mode…'; document.body.appendChild(d); }catch(_){}
    setTimeout(()=>location.reload(),1200); },false); };
  hook(); })();
// ปรับขนาดตอนหมุนจอ/เปลี่ยนขนาด — debounce กันค่าเพี้ยนช่วงหมุน + อ่านค่าจริงหลังหมุนเสร็จ
let _rzT=null;
// A browser/changing orientation can report a momentary sliver instead of the playable viewport.
function resizeViewUsable(v){ return v.w>=200&&v.h>=320; }
function _applyResize(){ const g=window.__g; if(!g||!g.scale)return;
  const oldInsets=SAFE_INSETS,v=viewSize(); if(!resizeViewUsable(v)){SAFE_INSETS=oldInsets;return;}
  applyCanvasFit(v); g.scale.resize(Math.round(v.w*RENDER_BASE_DPR),Math.round(v.h*RENDER_BASE_DPR)); g.scale.refresh(); }
function _scheduleResize(){ clearTimeout(_rzT); _rzT=setTimeout(_applyResize,160); _applyResize(); }
window.addEventListener('resize', _scheduleResize);
window.addEventListener('orientationchange', ()=>{ setTimeout(_applyResize,60); setTimeout(_applyResize,300); setTimeout(_applyResize,600); });
if(window.visualViewport)window.visualViewport.addEventListener('resize',_scheduleResize);
/* v8.3.127: Capacitor ฉีดค่าขอบปลอดภัยหลังหน้าโหลด และ immersive mode ซ่อนแถบช้ากว่าเปิดแอปเล็กน้อย → ตรวจซ้ำ ถ้าค่าเปลี่ยนค่อยปรับขนาด */
for(const ms of [400,1200,3000]){ setTimeout(()=>{ const a=SAFE_INSETS,b=safeInsets(); if(a.t!==b.t||a.b!==b.b||a.l!==b.l||a.r!==b.r)_applyResize(); },ms); }
// v7.9.47 ปุ่มย้อนกลับของมือถือ: APK (Capacitor App plugin) ใช้ backButton · เบราว์เซอร์ใช้ history.pushState + popstate
(function(){ const scn=()=>{ try{ return window.__g&&window.__g.scene.getScene('Game'); }catch(e){ return null; } };
  const exitApp=()=>{ try{ const A=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App; if(A&&A.exitApp){A.exitApp();return true;} }catch(e){} return false; };
  try{ const A=window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;
    if(A&&A.addListener){ A.addListener('backButton',()=>{ const s=scn(); let r=true; try{ r=s?s.handleBackKey():true; }catch(e){} if(r==='exit')exitApp(); }); return; } }catch(e){}
  try{ if(!window.history||!history.pushState)return; history.pushState({mm:1},'');
    window.addEventListener('popstate',()=>{ const s=scn(); let r=true; try{ r=s?s.handleBackKey():true; }catch(e){} if(r==='exit'){ if(!exitApp())history.back(); return; } history.pushState({mm:1},''); }); }catch(e){}
})();
