/* v8.3.284 เมนูด้วยคีย์บอร์ด (เว็บ/คอม): ลูกศรหรือ WASD = เลื่อนกรอบ · Enter/Space = กด · Esc = ย้อนกลับ
   กดผ่าน pointer ของเกมเอง → ได้เสียง ล็อกกดซ้ำ และกติกาทุกอย่างเหมือนนิ้วแตะ · กรอบโผล่เฉพาะตอนใช้คีย์บอร์ด */
const KEY_DIRS={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
Object.assign(Game.prototype,{
  keyZones(){ const st=this.state; return (st==='menu'?this.tapZones:st==='paused'?this._pauseBtns:st==='dead'||st==='rushDone'?this._overBtns:st==='summary'?this._summaryBtns:st==='epilogue'?this._epilogueBtns:st==='rewardChoice'?this._rewardBtns:st==='rolling'?this._rollBtns
    :st==='levelup'?(this.lvlCards||[]).map(c=>({x:c.left,y:c.top,w:c.right-c.left,h:c.bottom-c.top,fn(){}})):null)||[]; },
  keyScroll(){ return this.state==='menu'?this._mScroll||0:0; },
  /* จุดที่แตะแล้วโดนปุ่มนี้จริง (บางปุ่มมีปุ่มเล็กซ้อนอยู่ข้างบน) · โดนบังหมด = null */
  keyPoint(z,L){ const menu=this.state==='menu',back=menu&&L.find(q=>q.back),inside=(q,x,y)=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h;
    for(const fy of [.5,.25,.75,.08,.92])for(const fx of [.5,.25,.75,.06,.94]){ const x=z.x+z.w*fx,y=z.y+z.h*fy; let hit=back&&inside(back,x,y)?back:null; if(!hit)for(let i=0;i<L.length;i++){ const q=L[menu?L.length-1-i:i]; if(inside(q,x,y)){ hit=q; break; } } if(hit===z)return {x,y}; } return null; },
  keyFocusZone(L){ const f=this._keyFocus; if(!f||f.st!==this.state||f.scr!==(this.state==='menu'?this.menuScreen:null))return null; if(L.includes(f.z))return f.z;
    let best=null,bd=24; for(const z of L){ const d=Math.hypot(z.x+z.w/2-f.x,z.y+z.h/2-f.y); if(d<bd){ bd=d; best=z; } } return best; },
  keyFocusSet(z){ this._keyFocus=z?{z,x:z.x+z.w/2,y:z.y+z.h/2,st:this.state,scr:this.state==='menu'?this.menuScreen:null}:null;
    if(z&&this.state==='menu'&&this._mScrollMax>0&&z.fixedY==null){ const top=z.y-(this._mScroll||0); if(top<70||top+z.h>this.H-90){ this._mVelocity=0; this.setMenuScroll(z.y+z.h/2-this.H/2); } } this.keyRingDraw(); },
  keyRingDraw(){ const f=this._keyFocus; let g=this._keyRing; if(!f){ if(g?.active)g.setVisible(false); return; } if(!g?.active)g=this._keyRing=this.camUI(this.add.graphics().setScrollFactor(1).setDepth(99990));
    const z=f.z,x=Math.max(3,z.x-3),y=Math.max(3,z.y-this.keyScroll()-3),w=Math.min(this.W-3,z.x+z.w+3)-x,h=Math.min(this.H-3,z.y-this.keyScroll()+z.h+3)-y; g.clear().setVisible(w>0&&h>0); f.sc=this.keyScroll();
    if(w>0&&h>0)g.lineStyle(5,0x1a0f24,.9).strokeRoundedRect(x,y,w,h,Math.min(12,h/2)).lineStyle(3,0xffe08a,1).strokeRoundedRect(x,y,w,h,Math.min(12,h/2)); },
  /* หน้าวาดใหม่ = เกาะปุ่มเดิมถ้ายังอยู่ · เปลี่ยนหน้า = ซ่อนกรอบ */
  keyRingTick(){ const f=this._keyFocus; if(!f)return; const L=this.keyZones(),z=this.keyFocusZone(L); if(!z){ this.keyFocusSet(null); return; } if(z!==f.z||f.sc!==this.keyScroll()){ f.z=z; f.x=z.x+z.w/2; f.y=z.y+z.h/2; this.keyRingDraw(); } },
  keyTap(x,y){ const p={x:x*RENDER_DPR,y:y*RENDER_DPR,id:-79}; this.input.emit('pointerdown',p); this.input.emit('pointerup',p); },
  keyNav(k){ const el=typeof document!=='undefined'&&document.activeElement; if(this._adBusy||el&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName||''))return false;
    const go=k==='Enter'||k==='NumpadEnter'||k==='Space',dir=KEY_DIRS[k],over=this._mc||this._rubyTalk?.active||this._rubyEntry?.active||this._bookSkip;
    if(k==='Escape'){ if(this.state!=='menu'||over||this.menuScreen==='title'||(this.menuScreen||'hub')==='hub')return false; this.keyFocusSet(null); this.handleBackKey(); return true; }
    if(k==='Space'&&(this.state==='levelup'||this.state==='dead'||this.state==='rewardChoice'))return false;   /* ในสนาม Space = Dash คนกดรัวอยู่ก่อนแล้ว: ห้ามเลือกการ์ด/ชุบ/รางวัลให้เอง (ใช้ Enter) */
    if(!go&&!dir)return false;
    if(!over&&!this._keyBound){ this._keyBound=true; this.input.on('pointerdown',p=>{ if(p.id!==-79&&this._keyFocus)this.keyFocusSet(null); }); this.events?.once?.('shutdown',()=>{ this._keyBound=false; this._keyFocus=null; this._keyRing=null; }); }
    const all=this.keyZones(); if(over||!all.length){ if(go&&this.state!=='startskill'){ const z=this.state==='menu'&&all.length===1?all[0]:null; if(z)this.keyTap(z.x+z.w/2,z.y+z.h/2-this.keyScroll()); else this.keyTap(this.W/2,this.H*.6); } return go; }
    const L=all.filter(z=>typeof z.fn==='function'&&z.w>0&&z.h>0&&this.keyPoint(z,all)); if(!L.length)return false; const cur=this.keyFocusZone(L);
    if(go){ if(!cur&&this.state==='menu'&&this.menuScreen==='title'){ const z=L.find(q=>q.tag==='title_start'); if(z){ const c=this.keyPoint(z,all); this.keyTap(c.x,c.y); return true; } }
      if(!cur){ this.keyFocusSet(L.find(z=>!z.back)||L[0]); return true; } const c=this.keyPoint(cur,all); this.keyTap(c.x,c.y-this.keyScroll()); return true; }
    if(!cur){ this.keyFocusSet(L.find(z=>!z.back)||L[0]); return true; }
    /* ปุ่มถัดไปในทิศที่กด: ใกล้สุดก่อน และให้ปุ่มที่อยู่แนวเดียวกันชนะ */
    const cx=cur.x+cur.w/2,cy=cur.y+cur.h/2; let best=null,bs=1e9; for(const z of L){ if(z===cur)continue; const dx=z.x+z.w/2-cx,dy=z.y+z.h/2-cy,f=dx*dir[0]+dy*dir[1],side=Math.abs(dir[0]?dy:dx); if(f<=2)continue;
      const lap=dir[0]?Math.min(z.y+z.h,cur.y+cur.h)-Math.max(z.y,cur.y):Math.min(z.x+z.w,cur.x+cur.w)-Math.max(z.x,cur.x),s=f+side*(lap>0?.4:2.5); if(s<bs){ bs=s; best=z; } }
    if(best){ this.keyFocusSet(best); Sfx.select?.(); } return true; }
});
