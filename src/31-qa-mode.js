/* v8.3.282 เจ้าของ: โหมด QA สำหรับบอทเทส · เปิดด้วย ?qa=1 ที่ท้าย URL เท่านั้น (เกมปกติไม่ทำอะไรเลย)
   ข้ามหน้า title เอง · ปุ่มบน canvas ถูกสะท้อนเป็นปุ่ม HTML จริงที่กดได้ด้วยชื่อ · ไม่มีสูตรโกง: เรียกปุ่มเดิมของเกมเท่านั้น
   window.qa.state() · qa.list() · qa.press('play') · qa.tap(x,y) (พิกัด layout ของเกม) · สถิติถูกติดป้าย qa_bot */
function qaModeOn(){ try{ return new URLSearchParams(location.search).get('qa')==='1'; }catch(e){ return false; } }
function qaName(s){ return String(s||'').replace(/\s+/g,' ').trim().slice(0,60); }
/* ชื่อปุ่ม = tag ของเกม → label → ข้อความที่วาดอยู่ในกรอบปุ่ม → ลำดับ · ชื่อซ้ำเติม #2 */
function qaZoneText(root,z){ const out=[]; const walk=(o,ox,oy,d)=>{ if(!o||d>6||o.visible===false)return; const x=ox+(o.x||0),y=oy+(o.y||0);
    if(o.type==='Text'){ if(o.text&&x>=z.x&&x<=z.x+z.w&&y>=z.y&&y<=z.y+z.h)out.push(o.text); return; } if(o.list)for(const k of o.list)walk(k,x,y,d+1); };
  for(const k of root?.list||[])walk(k,0,0,0); return qaName(out.join(' ')); }
function qaButtons(g){ if(!g)return []; const out=[],seen={},add=(name,fn)=>{ name=qaName(name)||'button '+(out.length+1); const n=seen[name]=(seen[name]||0)+1; out.push({name:n>1?name+' #'+n:name,press:fn}); };
  const zones=(L,root)=>{ for(const z of L||[])if(z&&typeof z.fn==='function')add(z.tag||(z.back?'back':'')||z.label||qaZoneText(root,z),()=>z.fn()); },st=g.state;
  if(st==='menu')zones(g.tapZones,g.menu);
  else if(st==='paused')zones(g._pauseBtns,g.pauseUI);
  else if(st==='dead'||st==='rushDone')zones(g._overBtns,g.over);
  else if(st==='summary')zones(g._summaryBtns,g.over);
  else if(st==='epilogue')zones(g._epilogueBtns,g.over);
  else if(st==='rolling')zones(g._rollBtns,g.over);
  else if(st==='rewardChoice')zones(g._rewardBtns,g.over);
  else if(st==='levelup'){ (g.lvlCards||[]).forEach((c,i)=>add('card '+(i+1)+': '+(c.title||''),()=>{ const x=(c.left+c.right)/2,y=(c.top+c.bottom)/2; g.levelCardReadyAt=0; g.pickCardAt(x,y); if(g.state==='levelup'&&g._pendingCardConfirm===c)g.pickCardAt(x,y); })); }
  else if(st==='play'){ for(const [n,k] of [['dash','dashBtn'],['unique','uniqueBtn'],['support','supBtn'],['pause','pauseBtn']]){ const b=g[k]; if(b?.visible)add(n,()=>qaTap(g,b.x,b.y)); } }
  add('tap screen',()=>qaTap(g,g.W/2,g.H*.6)); return out; }
function qaTap(g,x,y){ const p={x:x*RENDER_DPR,y:y*RENDER_DPR,id:-88}; g.input.emit('pointerdown',p); setTimeout(()=>{ try{ g.input.emit('pointerup',p); }catch(e){} },60); }
function qaState(g){ if(!g)return {state:'loading'}; const p=g.player,o={state:g.state||'loading'}; if(g.state==='menu')o.screen=g.menuScreen; else Object.assign(o,{stage:(g.stageIndex|0)+1,mode:g.mode||null,wave:(g.waveIndex|0)+1,level:g.level||1,kills:g.kills||0,hp:p&&p.maxhp?Math.round(p.hp)+'/'+Math.round(p.maxhp):null,boss:g.boss?.active&&g.boss.maxhp?Math.round(100*g.boss.hp/g.boss.maxhp)+'%':null}); return o; }
function qaModeStart(){ window.__qaBot=true; const scene=()=>{ try{ return window.__g?.scene?.isActive('Game')?window.__g.scene.getScene('Game'):null; }catch(e){ return null; } };
  const shown=id=>{ const e=document.getElementById(id); return !!e&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).opacity!=='0'; };
  const qa=window.qa={ state:()=>({...qaState(scene()),loading:shown('game-loader')}), list:()=>qaButtons(scene()).map(b=>b.name),
    press(name){ const L=qaButtons(scene()),q=qaName(name).toLowerCase(),b=L.find(x=>x.name.toLowerCase()===q)||L.find(x=>x.name.toLowerCase().includes(q)); if(!q||!b)return false; b.press(); setTimeout(draw,120); return b.name; },
    tap(x,y){ const g=scene(); if(!g)return false; qaTap(g,+x,+y); return true; } };
  const box=document.createElement('section'); box.id='qa-panel'; box.setAttribute('aria-label','QA controls');
  box.style.cssText='position:fixed;left:0;top:0;z-index:100000;width:176px;max-height:100vh;overflow:auto;background:rgba(15,10,24,.88);color:#fff;font:12px/1.35 sans-serif;padding:6px;box-sizing:border-box';
  const hd=document.createElement('button'),info=document.createElement('div'),list=document.createElement('div'); hd.type='button'; hd.textContent='QA mode · hide'; info.id='qa-state'; info.style.cssText='margin:6px 0;word-break:break-word'; list.id='qa-buttons';
  hd.onclick=()=>{ const h=list.hidden=!list.hidden; info.hidden=h; box.style.width=h?'auto':'176px'; hd.textContent=h?'QA mode · show':'QA mode · hide'; }; box.append(hd,info,list); document.body.appendChild(box);
  /* คลิกในแผงต้องไม่ทะลุไปโดน canvas */ for(const t of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','keydown'])box.addEventListener(t,e=>e.stopPropagation(),{passive:true});
  let last=''; function draw(){ const S=qa.state(),L=S.loading?[]:qa.list(),txt=Object.entries(S).filter(([,v])=>v!=null&&v!==false).map(([k,v])=>k+': '+v).join(' · '); if(info.textContent!==txt)info.textContent=txt;
    const key=JSON.stringify(L); if(key===last)return; last=key; const f=document.activeElement?.dataset?.qa; list.replaceChildren(...L.map(n=>{ const b=document.createElement('button'); b.type='button'; b.textContent=n; b.dataset.qa=n; b.style.cssText='display:block;width:100%;margin:2px 0;padding:6px;text-align:left;background:#3a2b4c;color:#fff;border:1px solid #6d536d;border-radius:6px;font:inherit'; b.onclick=()=>qa.press(n); return b; })); if(f)[...list.children].find(b=>b.dataset.qa===f)?.focus(); }
  let titleAt=0; setInterval(()=>{ try{ if(shown('entry-skip'))window.GameLoader?.skipIntro?.(); const S=qa.state();
      if(S.state==='menu'&&S.screen==='title'&&!S.loading&&Date.now()-titleAt>4000&&qa.list().includes('title_start')){ titleAt=Date.now(); qa.press('title_start'); }
      draw(); }catch(e){} },500); }
if(qaModeOn())qaModeStart();
