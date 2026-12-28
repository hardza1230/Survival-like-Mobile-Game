/* v8.3.255–256 ผังด่าน C1-1 ถึง C1-5 + ค่าพลังแนะนำชุดใหม่ */
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const R=f=>fs.readFileSync(f,'utf8'),cfg=R('src/00-config.js'),box={Math,Number,TAU:Math.PI*2,WORLD:4000,console};vm.createContext(box);
const inMap=cfg.match(/var SMAP=null;[^\n]*\n(function inMapPt[^\n]*)/)[1];
const dream=R('src/12-dream.js');
vm.runInContext('var SMAP=null;\n'+inMap+'\n'+dream+'\n'+R('src/13-story-map.js')+'\nthis.api={smapBuild,smapShape,smapMid,STORY_MAPS,SMAP_CFG,inMapPt,dreamNear,dreamRoute,set:v=>{SMAP=v;}};',box);
const A=box.api,pd=(p,a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/(x*x+y*y||1)));return Math.hypot(p[0]-a[0]-x*t,p[1]-a[1]-y*t);},cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),seg=(p,q,a,b)=>cr(p,q,a)*cr(p,q,b)<0&&cr(a,b,p)*cr(a,b,q)<0?0:Math.min(pd(p,a,b),pd(q,a,b),pd(a,p,q),pd(b,p,q));
const segs=P=>P.length>1?P.slice(1).map((q,i)=>[P[i],q]):[[P[0],P[0]]],gap=(P,Q)=>{let m=1e9;for(const a of segs(P))for(const b of segs(Q))m=Math.min(m,seg(...a,...b));return m;};
for(const st of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])for(const mir of [false,true])for(const alt of [[],[1,1],[0,1]]){
  const M=A.smapBuild(st,mir,alt),tag=st+'/'+mir+'/'+alt;
  // ทุกส่วนอยู่ในโลก
  for(const p of M.parts)for(const [x,y] of p.pts)assert(Math.abs(x)+p.r<=1990&&Math.abs(y)+p.r<=1990,tag+' in world '+x+','+y+','+p.r);
  // ห้องไม่ชนกัน (เหลือกำแพงอย่างน้อย 40)
  const rooms=[...M.rooms,...M.sides.map(s=>({pts:[[s.x,s.y],[s.x,s.y]],r:A.SMAP_CFG.side}))];
  for(let i=0;i<rooms.length;i++)for(let j=0;j<i;j++)assert(gap(rooms[i].pts,rooms[j].pts)>=rooms[i].r+rooms[j].r+40,tag+' rooms apart '+i+','+j);
  // ทางของช่วงหลังไม่ทะลุห้องที่ไม่ได้ต่อกัน
  M.links.forEach((L,k)=>M.rooms.forEach((r,j)=>{ if(j===k||j===k+1)return; assert(gap(L.pts,r.pts)>r.r+M.hw+20,tag+' link '+k+' clear of room '+j); }));
  // ช่วง k: เดินถึงห้อง k และห้องถัดไปยังปิด
  const N=M.rooms.length; assert.equal(N,st<5?6:st<10?7:8,'one room per wave + boss');
  for(let k=0;k<N;k++){ const S=A.smapShape(M,k); assert(S.L.D.flat().every(Number.isFinite),tag+' connected '+k); assert(!A.dreamNear(S,M.rooms[k].x,M.rooms[k].y,60)); if(k<N-1)assert(A.dreamNear(S,M.rooms[k+1].x,M.rooms[k+1].y),tag+' next room closed');
    // เดินตามลูกศรจากห้องแรกถึงห้อง k ได้จริง
    if(mir&&alt.length)continue; // กระจกซ้าย–ขวา = ทางเดินเดียวกัน เดินเต็มแค่ชุดเดียว
    let x=M.rooms[0].x,y=M.rooms[0].y,n=0,w; const T=M.rooms[k]; while(Math.hypot(T.x-x,T.y-y)>60&&n++<2000){ if(n%4===1)w=A.dreamRoute(S,x,y,T.x,T.y)||T; const d=Math.hypot(w.x-x,w.y-y)||1; x+=(w.x-x)/d*16; y+=(w.y-y)/d*16; const q=A.dreamNear(S,x,y,26); if(q){x=q.x;y=q.y;} } assert(n<2000,tag+' walk to '+k); }
  assert(M.gates.filter(Boolean).length===N-1&&M.seal.x!=null);
  // ห้องเต็มทุกจุด: ขอบใน 130 ไม่มีรูกลางห้อง
  for(const r of M.rooms){ const xs=r.pts.map(p=>p[0]),S={parts:[r]}; for(let x=Math.min(...xs);x<=Math.max(...xs);x+=40)if(r.pts.length>2)assert(!A.dreamNear(S,x,r.y,130),tag+' room is solid'); }
  if(st===2)assert(M.channel.kind==='belt'&&M.channel.parts[0].pts.length===5); if(st===3)assert(M.sides.filter(s=>s.kind==='chest').length>=1&&M.sides.length===4);
  const B=A.smapShape(M,N-1,true); assert(B.boss&&B.parts.length===1);
  for(let k=1;k<N;k++)assert(A.dreamNear(A.smapShape(M,k-1),M.gates[k].x,M.gates[k].y),tag+' gate sits outside the open area');
  // จุดเกิด/ภารกิจอยู่ในพื้นที่เปิดเสมอ
  const S1=A.smapShape(M,1); A.set(S1); for(let i=0;i<400;i++){ const p=A.inMapPt((Math.random()-.5)*4000,(Math.random()-.5)*4000,120); assert(!A.dreamNear(S1,p[0],p[1],118)); } assert.deepStrictEqual([...A.inMapPt(-Infinity,Infinity)],[-1920,1920]); A.set(null);
}
assert.deepStrictEqual([...A.inMapPt(5000,-5000)],[1920,-1920]);
// ครั้งแรกผังตายตัว · เล่นซ้ำค่อยสลับ
const G=R('src/29-game-story-map.js'); assert(/smapBuild\(i,replay&&R\(\),replay\?/.test(G)); assert(!/[฀-๿]/.test((G.match(/'[^'\n]*'/g)||[]).join('')));
// พลังแนะนำ
const s10=R('src/10-stages-bosses-story.js'),pw=vm.runInNewContext(s10.match(/const STAGE_POWER=[^\n]*\nfunction stageRecommendedPower[^\n]*/)[0]+';stageRecommendedPower');
assert.deepStrictEqual([...Array(15).keys()].map(i=>pw(i)),[140,200,260,350,500,700,950,1100,1300,1600,1700,1900,2100,2800,3400]);
assert.deepStrictEqual([pw(0,2),pw(0,3),pw(14,2),pw(14,3)],[200,280,4930,6800]);
// จุดเชื่อมในเกม
const game=R('game.js'); for(const h of ["this.smapStart?.(i)","this.smapOpen?.(w);   /*","this.mode='miniWarning';this.smapOpen?.(w)","this.smapOpen?.(st.waves)","this.smapWait?.('mini',","this.smapWait?.('boss',","this.smapSeal?.()","this.smapBossAt?.('mini')","this.smapBossAt?.('boss')"])assert(game.includes(h),h);
assert(!/Phaser\.Math\.Clamp\([^)]*,-lim,lim\)[^;]*,-lim,lim\)/.test(R('src/24-game-missions.js')),'missions use inMapPt');
console.log('story-map-83255 OK');
