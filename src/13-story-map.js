/* ---------- v8.3.255 STORY MAPS (docs/STORY_ROUTE_OUTLINE.md) — ผังด่านตามธีม: C1-1 รังมด · C1-2 ท่อน้ำ ----------
   ช่วงของด่านคงเดิม: ลาน 0 = เวฟ 1–2 · ลาน 1 = มินิบอส · ลาน 2 = เวฟ 4–5 · ลาน 3 = บอส · จบช่วง = ทางถัดไปเปิด (ที่ผ่านมาแล้วเดินกลับได้ จนกว่าบอสจะมา)
   ห้อง = เส้นแกน pts + รัศมี r · links[k] = ทางจากห้อง k ไป k+1 (จุดหักเลี้ยวระหว่างทาง) · sides = ห้องแยกสั้น slots[0] = ที่ปกติ [1] = ที่สลับตอนเล่นซ้ำ
   ขนาดห้อง/ทาง ความเร็วในร่องน้ำ ของในห้องแยก = ค่าที่ AI เลือกเอง */
const STORY_MAP_ON=true;
const STORY_MAPS={
  0:{kind:'dirt',hw:190,rooms:[{pts:[[-720,1196]],r:520},{pts:[[680,364]],r:540},{pts:[[-760,-390]],r:540},{pts:[[560,-1180]],r:760}],
    links:[[[-96,906],[56,653]],[[107,-15],[-187,-11]],[[-171,-696]]],
    sides:[{kind:'chest',from:0,ph:0,slots:[[330,1290],[-1600,1250]]},{kind:'acid',from:2,ph:2,slots:[[-1690,-250],[-1250,400]]}],
    names:['','The egg chamber','The food store','The Queen’s chamber']},
  1:{kind:'pipe',hw:220,rooms:[{pts:[[-900,1220],[-620,1220]],r:460},{pts:[[620,390],[900,390]],r:460},{pts:[[-900,-440],[-620,-440]],r:460},{pts:[[370,-1180],[630,-1180]],r:700}],
    links:[[[760,1220]],[[-760,390]],[[-760,-1180]]],sides:[],channel:true,
    names:['','The settling basin','The valve room','The great pit']}
};
const SMAP_CFG={side:215,sideHw:130,chan:55,slow:.8,wait:40,crates:4,acidR:70,acidEvery:.6,chunk:800,texK:.75,margin:26};
function smapMid(R){ const p=R.pts,a=p[0],b=p[p.length-1]; return [(a[0]+b[0])/2,(a[1]+b[1])/2]; }
/* parts = พื้นเดินได้ ติดเลขช่วง ph · N/E = จุดและเส้นทางเดิน · gates[k] = ปากทางที่ปิดไว้จนถึงช่วง k · seal = ประตูที่ปิดตอนบอสมา */
function smapBuild(stage,mirror=false,alt=[],rnd=Math.random){
  const D=STORY_MAPS[stage],s=mirror?-1:1,X=p=>[p[0]*s,p[1]],rooms=D.rooms.map(R=>({pts:R.pts.map(X),r:R.r})),parts=[],N=[],E=[],node=(p,ph)=>N.push({x:p[0],y:p[1],ph})-1;
  const M={stage,kind:D.kind,hw:D.hw,names:D.names,rooms,parts,N,E,links:[],sides:[],gates:[],mirror};
  rooms.forEach((R,k)=>{ const [x,y]=smapMid(R); R.x=x; R.y=y; R.node=node([x,y],k); parts.push({pts:R.pts,r:R.r,ph:k,room:k}); });
  D.links.forEach((w,k)=>{ const ph=k+1,A=rooms[k],B=rooms[k+1],mid=w.map(X),pts=[[A.x,A.y],...mid,[B.x,B.y]],ids=[A.node,...mid.map(p=>node(p,ph)),B.node]; for(let i=1;i<ids.length;i++)E.push([ids[i-1],ids[i],ph]); parts.push({pts,r:D.hw,ph}); M.links.push({pts,ph}); });
  D.sides.forEach((q,i)=>{ const c=X(q.slots[alt[i]?1:0]),A=rooms[q.from],n=node(c,q.ph); E.push([A.node,n,q.ph]); parts.push({pts:[c],r:SMAP_CFG.side,ph:q.ph},{pts:[[A.x,A.y],c],r:SMAP_CFG.sideHw,ph:q.ph}); M.sides.push({kind:q.kind,x:c[0],y:c[1],ph:q.ph}); });
  /* ปากทาง: เดินตามเส้นจนพ้นห้อง */
  const mouth=(pts,room)=>{ const S={parts:[{pts:room.pts,r:room.r}]}; for(let i=1;i<pts.length;i++){ const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l; for(let d=0;d<l;d+=6)if(dreamNear(S,a[0]+ux*d,a[1]+uy*d))return {x:a[0]+ux*(d+34),y:a[1]+uy*(d+34),a:Math.atan2(uy,ux)}; } return null; };
  M.links.forEach((L,k)=>{ M.gates[k+1]={...mouth(L.pts,rooms[k]),hw:D.hw,ph:k+1}; }); { const L=M.links[M.links.length-1]; M.seal={...mouth(L.pts.slice().reverse(),rooms[rooms.length-1]),hw:D.hw}; }
  if(D.channel){ const c=[]; for(const L of M.links)for(const p of L.pts){ const q=c[c.length-1]; if(!q||q[0]!==p[0]||q[1]!==p[1])c.push(p); } c[c.length-1]=[M.seal.x,M.seal.y]; M.channel={parts:[{pts:c,r:SMAP_CFG.chan}]}; }
  M.bumps=D.kind==='dirt'?smapBumps(M,rnd):[]; return M; }
/* พื้นที่เปิดถึงช่วง ph · boss = เหลือห้องบอสห้องเดียว */
function smapShape(M,ph,boss=false){ if(boss){ const k=M.rooms.length-1; return {boss:true,parts:[M.parts[k]]}; }
  const idx=[],N=[]; M.N.forEach((n,i)=>{ if(n.ph<=ph)idx[i]=N.push(n)-1; }); const E=M.E.filter(e=>e[2]<=ph).map(e=>[idx[e[0]],idx[e[1]]]); return {parts:M.parts.filter(p=>p.ph<=ph),L:{N,E,...dreamGraph(N,E)}}; }
/* ขอบดินไม่เรียบ: ก้อนโค้งรอบห้องและอุโมงค์ (ภาพอย่างเดียว พื้นเดินจริงไม่เปลี่ยน) */
function smapBumps(M,rnd){ const B=[],put=(x,y)=>B.push([Math.round(x),Math.round(y),Math.round(30+rnd()*34)]);
  for(const p of M.parts)for(let i=0;i<Math.max(1,p.pts.length-1);i++){ const a=p.pts[i],b=p.pts[i+1]||a,l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(l<1){ const n=Math.round(p.r*TAU/105); for(let k=0;k<n;k++){ const t=(k+rnd()*.6)/n*TAU; put(a[0]+Math.cos(t)*(p.r-12),a[1]+Math.sin(t)*(p.r-12)); } }
    else { const nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l; for(let d=60;d<l;d+=100)for(const s of [-1,1])put(a[0]+(b[0]-a[0])*d/l+nx*s*(p.r-12),a[1]+(b[1]-a[1])*d/l+ny*s*(p.r-12)); } } return B; }
