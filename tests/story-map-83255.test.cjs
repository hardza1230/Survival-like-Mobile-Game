/* v8.3.255 ผังด่าน C1-1 รังมด · C1-2 ท่อน้ำ + ค่าพลังแนะนำชุดใหม่ */
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const R=f=>fs.readFileSync(f,'utf8'),cfg=R('src/00-config.js'),box={Math,Number,TAU:Math.PI*2,WORLD:4000,console};vm.createContext(box);
const inMap=cfg.match(/var SMAP=null;[^\n]*\n(function inMapPt[^\n]*)/)[1];
const dream=R('src/12-dream.js');
vm.runInContext('var SMAP=null;\n'+inMap+'\n'+dream+'\n'+R('src/13-story-map.js')+'\nthis.api={smapBuild,smapShape,smapMid,STORY_MAPS,SMAP_CFG,inMapPt,dreamNear,dreamRoute,set:v=>{SMAP=v;}};',box);
const A=box.api,seg=(p,q,a,b)=>{let m=1e9;for(let i=0;i<=60;i++)for(let j=0;j<=60;j++)m=Math.min(m,Math.hypot(p[0]+(q[0]-p[0])*i/60-a[0]-(b[0]-a[0])*j/60,p[1]+(q[1]-p[1])*i/60-a[1]-(b[1]-a[1])*j/60));return m;};
for(const st of [0,1])for(const mir of [false,true])for(const alt of [[],[1,1],[0,1]]){
  const M=A.smapBuild(st,mir,alt),tag=st+'/'+mir+'/'+alt;
  // ทุกส่วนอยู่ในโลก
  for(const p of M.parts)for(const [x,y] of p.pts)assert(Math.abs(x)+p.r<=1990&&Math.abs(y)+p.r<=1990,tag+' in world '+x+','+y+','+p.r);
  // ห้องไม่ชนกัน (เหลือกำแพงอย่างน้อย 40)
  const rooms=[...M.rooms.map(r=>({pts:[r.pts[0],r.pts[r.pts.length-1]],r:r.r})),...M.sides.map(s=>({pts:[[s.x,s.y],[s.x,s.y]],r:A.SMAP_CFG.side}))];
  for(let i=0;i<rooms.length;i++)for(let j=0;j<i;j++)assert(seg(...rooms[i].pts,...rooms[j].pts)>=rooms[i].r+rooms[j].r+40,tag+' rooms apart '+i+','+j);
  // ทางของช่วงหลังไม่ทะลุห้องที่ไม่ได้ต่อกัน
  M.links.forEach((L,k)=>M.rooms.forEach((r,j)=>{ if(j===k||j===k+1)return; for(let i=1;i<L.pts.length;i++)assert(seg(L.pts[i-1],L.pts[i],r.pts[0],r.pts[r.pts.length-1])>r.r+M.hw+20,tag+' link '+k+' clear of room '+j); }));
  // ช่วง k: เดินถึงห้อง k และห้องถัดไปยังปิด
  for(let k=0;k<4;k++){ const S=A.smapShape(M,k); assert(S.L.D.flat().every(Number.isFinite),tag+' connected '+k); assert(!A.dreamNear(S,M.rooms[k].x,M.rooms[k].y,60)); if(k<3)assert(A.dreamNear(S,M.rooms[k+1].x,M.rooms[k+1].y),tag+' next room closed');
    // เดินตามลูกศรจากห้องแรกถึงห้อง k ได้จริง
    let x=M.rooms[0].x,y=M.rooms[0].y,n=0; const T=M.rooms[k]; while(Math.hypot(T.x-x,T.y-y)>60&&n++<2000){ const w=A.dreamRoute(S,x,y,T.x,T.y)||T,d=Math.hypot(w.x-x,w.y-y)||1; x+=(w.x-x)/d*16; y+=(w.y-y)/d*16; const q=A.dreamNear(S,x,y,26); if(q){x=q.x;y=q.y;} } assert(n<2000,tag+' walk to '+k); }
  assert(M.gates.filter(Boolean).length===3&&M.seal.x!=null);
  const B=A.smapShape(M,3,true); assert(B.boss&&B.parts.length===1);
  for(const k of [1,2,3])assert(A.dreamNear(A.smapShape(M,k-1),M.gates[k].x,M.gates[k].y),tag+' gate sits outside the open area');
  // จุดเกิด/ภารกิจอยู่ในพื้นที่เปิดเสมอ
  A.set(A.smapShape(M,1)); for(let i=0;i<400;i++){ const p=A.inMapPt((Math.random()-.5)*4000,(Math.random()-.5)*4000,120); assert(!A.dreamNear(A.smapShape(M,1),p[0],p[1],118)); } assert.deepStrictEqual([...A.inMapPt(-Infinity,Infinity)],[-1920,1920]); A.set(null);
}
assert.deepStrictEqual([...A.inMapPt(5000,-5000)],[1920,-1920]);
// ครั้งแรกผังตายตัว · เล่นซ้ำค่อยสลับ
const G=R('src/29-game-story-map.js'); assert(/smapBuild\(i,replay&&R\(\),replay\?/.test(G)); assert(!/[฀-๿]/.test((G.match(/'[^'\n]*'/g)||[]).join('')));
// พลังแนะนำ
const s10=R('src/10-stages-bosses-story.js'),pw=vm.runInNewContext(s10.match(/const STAGE_POWER=[^\n]*\nfunction stageRecommendedPower[^\n]*/)[0]+';stageRecommendedPower');
assert.deepStrictEqual([...Array(15).keys()].map(i=>pw(i)),[140,200,260,350,500,700,950,1100,1300,1600,1700,1900,2100,2800,3400]);
assert.deepStrictEqual([pw(0,2),pw(0,3),pw(14,2),pw(14,3)],[200,280,4930,6800]);
// จุดเชื่อมในเกม
const game=R('game.js'); for(const h of ["this.smapStart?.(i)","this.smapOpen?.(1)","this.smapOpen?.(2)","this.smapOpen?.(3)","this.smapWait?.(1,","this.smapWait?.(3,","this.smapSeal?.()","this.smapBossAt?.(1)","this.smapBossAt?.(3)"])assert(game.includes(h),h);
assert(!/Phaser\.Math\.Clamp\([^)]*,-lim,lim\)[^;]*,-lim,lim\)/.test(R('src/24-game-missions.js')),'missions use inMapPt');
console.log('story-map-83255 OK');
