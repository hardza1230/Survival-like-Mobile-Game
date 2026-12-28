/* ---------- v8.3.255 STORY MAPS (docs/STORY_ROUTE_OUTLINE.md) — ผังด่านตามธีม: C1-1 รังมด · C1-2 ท่อน้ำ · C1-3 โรงงาน · C1-4 คุกน้ำแข็ง · C1-5 เตามงกุฎ (v8.3.256) · C2-1 ถึง C2-5 (v8.3.261) · C3-1 ถึง C3-5 (v8.3.262) ----------
   v8.3.256 เจ้าของ: 1 เวฟต่อ 1 ห้อง · ห้อง k = เวฟ k+1 (ห้อง 2 = มินิบอส) · ห้องสุดท้าย = บอส · จบช่วง = ทางถัดไปเปิด (ที่ผ่านมาแล้วเดินกลับได้ จนกว่าบอสจะมา)
   ห้อง = เส้นแกน pts + รัศมี r · links[k] = ทางจากห้อง k ไป k+1 (จุดหักเลี้ยวระหว่างทาง) · sides = ห้องแยกสั้น slots[0] = ที่ปกติ [1] = ที่สลับตอนเล่นซ้ำ
   ขนาดห้อง/ทาง ความเร็วในร่องน้ำ ของในห้องแยก = ค่าที่ AI เลือกเอง */
const STORY_MAP_ON=true;
/* ห้องเหลี่ยม: แถวเส้นแกนซ้อนกัน (ws = ครึ่งความกว้างของแต่ละแถว) ห่างกัน ≤ 180 → inMapPt ขอบ 130 ยังเต็มห้อง */
function smapRows(cx,cy,h,ws){ const P=[],n=ws.length-1; ws.forEach((w,i)=>{ const y=cy-h+2*h*i/n,s=i%2?1:-1; P.push([cx+s*w,y],[cx-s*w,y]); }); return {pts:P,r:230}; }
/* ห้องหกเหลี่ยม: เดินเส้นตามขอบและเส้นทแยงของหกเหลี่ยมรัศมี q */
function smapHex(cx,cy,q){ const v=[0,1,2,3,4,5].map(i=>[Math.round(cx+Math.cos(i*TAU/6)*q),Math.round(cy+Math.sin(i*TAU/6)*q)]); return {pts:[0,1,2,3,4,5,0,3,1,4,2,5].map(i=>v[i]),r:q>400?230:150}; }
const STORY_MAPS={
  0:{kind:'dirt',hw:190,rooms:[{pts:[[-1420,1440]],r:470},{pts:[[-20,1300]],r:470},{pts:[[1380,1410]],r:500},{pts:[[1390,130]],r:480},{pts:[[-330,-30]],r:500},{pts:[[330,-1290]],r:660}],
    links:[[[-900,1560],[-560,1220]],[[430,1160],[800,1440]],[[1250,760]],[[900,-20],[560,240]],[[-700,-480],[-480,-960]]],
    sides:[{kind:'chest',from:0,ph:0,slots:[[-1500,640],[-1690,640]]},{kind:'acid',from:4,ph:4,slots:[[-1180,-140],[-1180,60]]}],
    names:['','The digging hall','The egg chamber','The food store','The nursery','The Queen’s chamber']},
  1:{kind:'pipe',hw:210,rooms:[{pts:[[-1240,1480],[-1000,1480]],r:430},{pts:[[1000,1480],[1240,1480]],r:430},{pts:[[1000,410],[1240,410]],r:450},{pts:[[-1240,410],[-1000,410]],r:430},{pts:[[-1240,-660],[-1000,-660]],r:430},{pts:[[540,-1190],[800,-1190]],r:690}],
    links:[[],[],[],[],[[-1120,-1480]]],sides:[],channel:'water',
    names:['','The long drain','The settling basin','The valve room','The pump room','The great pit']},
  2:{kind:'belt',hw:210,rooms:[smapRows(-1380,1420,200,[230,230,230]),smapRows(0,1420,200,[250,250,250]),smapRows(1380,1420,220,[250,250,250,250]),smapRows(1380,410,180,[230,230,230]),smapRows(1380,-560,200,[230,230,230]),smapRows(-190,-1230,330,[670,670,670,670,670])],
    links:[[],[],[],[],[[1380,-1230]]],sides:[{kind:'chili',from:3,ph:3,slots:[[300,410],[-100,410]]}],channel:'belt',
    names:['','The packing line','The belt yard','The stove row','The spice loft','The great griddle']},
  3:{kind:'ice',hw:200,rooms:[{pts:[[-570,1685],[570,1685]],r:235},{pts:[[-570,1135],[570,1135]],r:235},{pts:[[-570,550],[570,550]],r:270},{pts:[[-570,-35],[570,-35]],r:235},{pts:[[-570,-585],[570,-585]],r:235},smapRows(0,-1420,290,[420,640,780,640,420])],
    links:[[],[],[],[],[]],sides:[{kind:'chest',from:1,ph:1,slots:[[1230,1135],[1230,1135]]},{kind:'foes',from:1,ph:1,slots:[[-1230,1135],[-1230,1135]]},{kind:'foes',swap:'chest',from:3,ph:3,slots:[[-1230,-35],[-1230,-35]]},{kind:'jars',swap:'foes',from:4,ph:4,slots:[[1230,-585],[1230,-585]]}],
    names:['','The cell block','The guard hall','The deep freeze','The last cells','The golem yard']},
  4:{kind:'oven',hw:200,rooms:[{pts:[[-1440,1440]],r:450},{pts:[[130,1500]],r:440},{pts:[[1480,760]],r:460},{pts:[[1470,-660]],r:450},{pts:[[90,-1490]],r:450},{pts:[[70,0],[190,0]],r:620}],
    links:[[[-640,1620]],[[860,1560]],[[1660,60]],[[1140,-1300]],[[-800,-1620],[-1420,-1200],[-1560,-300],[-1200,60]]],sides:[],channel:'ember',
    names:['','The tasting table','The banquet hall','The oven balcony','The candle hall','The oven mouth']},
  /* v8.3.261 บท 2 = 6 เวฟ → 7 ห้อง (ห้อง 7 = บอส) */
  5:{kind:'c21',hw:190,organic:true,trick:'cap',rooms:[{pts:[[-1480,1480]],r:430},{pts:[[-60,1420],[60,1480]],r:410},{pts:[[1450,1420]],r:480},{pts:[[1460,170],[1500,290]],r:420},{pts:[[260,240]],r:430},{pts:[[-1120,-60],[-1010,20]],r:420},{pts:[[60,-1270]],r:660}],
    links:[[[-960,1700],[-560,1240]],[[560,1660],[880,1240]],[[1660,780]],[[880,40]],[[-260,460],[-560,160]],[[-1300,-660],[-880,-1120]]],
    sides:[{kind:'chest',from:5,ph:5,slots:[[-1680,560],[-1700,520]]},{kind:'jars',swap:'foes',from:3,ph:3,slots:[[1660,-560],[1660,-560]]}],
    names:['','The mossy glade','The mantis den','The spore grove','The old vat','The root arch','The bud’s hollow']},
  6:{kind:'c22',hw:200,organic:true,trick:'lamp',rooms:[{pts:[[1380,1560],[1540,1440]],r:390},{pts:[[260,1500],[420,1420]],r:390},{pts:[[-1020,1360],[-860,1460]],r:450},{pts:[[-1500,240],[-1400,140]],r:400},{pts:[[-240,220],[-80,300]],r:410},{pts:[[1300,60],[1440,160]],r:420},{pts:[[240,-1240],[420,-1300]],r:640}],
    links:[[[900,1640]],[[-280,1560]],[[-1560,840]],[[-820,60]],[[620,440]],[[1560,-520],[1240,-1120]]],
    sides:[{kind:'chest',from:3,ph:3,slots:[[-1480,-720],[-1480,-720]]},{kind:'foes',swap:'jars',from:4,ph:4,slots:[[-560,-500],[-560,-500]]}],channel:'shallow',
    names:['','The reed islet','The sunken mound','The spore nest','The drowned pillars','The last islet','The breathing marsh']},
  7:{kind:'c23',hw:180,trick:'hive',rooms:[[-760,1490,300],[760,1490,300],[1500,330,300],[0,330,300],[-1500,330,300],[-1120,-900,300],[620,-1190,540]].map(q=>smapHex(...q)),
    links:[[],[],[],[],[],[]],
    sides:[{kind:'jars',swap:'chest',from:2,ph:2,slots:[[1640,-540],[1640,-540]]},{kind:'chest',swap:'foes',from:4,ph:4,slots:[[-1640,1230],[-1640,1230]]}],
    names:['','The wax hall','The stinger cell','The nectar store','The cocoon cells','The royal walk','The queen’s comb']},
  8:{kind:'c24',hw:190,trick:'season',floors:['rain','pod','honey','pod','rain','ice'],rooms:[smapRows(0,1600,130,[230,230,230]),smapRows(-1440,1260,240,[270,270,270,270]),smapRows(-1440,-560,260,[290,290,290,290]),smapRows(0,-1590,130,[330,330,330]),smapRows(1440,-560,240,[270,270,270,270]),smapRows(1440,1000,240,[270,270,270,270]),smapRows(0,0,390,[400,400,400,400,400,400])],
    links:[[],[],[[-1440,-1480]],[[1440,-1480]],[],[[200,1000]]],sides:[],
    seasons:[null,0xff9ec4,0x8fe36a,null,0xff9a4a,0x9fdcff,null],
    names:['','The spring house','The summer house','The clock gallery','The autumn house','The winter house','The four-season heart']},
  9:{kind:'c25',hw:200,organic:true,trick:'torch',rooms:[{pts:[[1500,-1220]],r:420},{pts:[[1500,20]],r:410},{pts:[[1440,1430]],r:470},{pts:[[-60,1540],[60,1540]],r:400},smapRows(0,610,170,[170,170,170]),smapRows(0,-290,150,[170,170,170]),{pts:[[-60,-1360],[60,-1360]],r:600}],
    links:[[],[],[],[],[],[]],
    sides:[{kind:'foes',swap:'chest',from:4,ph:4,slots:[[-960,610],[-960,610]]},{kind:'chest',swap:'foes',from:5,ph:5,slots:[[-960,-290],[-960,-290]]}],
    names:['','The thorn walk','The knight’s post','The root gate','The lower steps','The upper steps','The living throne']},
  /* บท 3 = 7 เวฟ → 8 ห้อง (มินิบอส = ห้อง 4 · ห้อง 8 = บอส) */
  10:{kind:'c31',trick:'scare',hw:180,organic:true,rooms:[{pts:[[-1400,1660],[-700,1660]],r:250},{pts:[[700,1660],[1400,1660]],r:250},{pts:[[700,950],[1400,950]],r:250},{pts:[[-1400,930],[-650,930]],r:270},{pts:[[-1400,200],[-700,200]],r:250},{pts:[[700,200],[1400,200]],r:250},{pts:[[700,-520],[1400,-520]],r:250},{pts:[[-60,-1370],[60,-1370]],r:570}],
    links:[[],[],[],[],[],[],[[1330,-1080]]],
    sides:[{kind:'chest',from:4,ph:4,slots:[[-1050,-520],[-1050,-520]]}],
    names:['','The second furrow','The burnt barn','The scarecrow row','The seed rows','The dry well','The last furrow','The harvest ground']},
  11:{kind:'c32',trick:'hole',hw:180,organic:true,rooms:[{pts:[[-1450,1520]],r:400},{pts:[[0,1540]],r:390},{pts:[[1450,1500]],r:410},{pts:[[820,430]],r:450},{pts:[[-560,460]],r:400},{pts:[[-1500,-340]],r:390},{pts:[[-1330,-1520]],r:400},{pts:[[640,-1160]],r:680}],
    links:[[[-720,1660]],[[720,1420]],[[1500,820]],[[150,560]],[[-1130,220]],[[-1600,-920]],[[-600,-1640]]],
    sides:[{kind:'jars',swap:'foes',from:3,ph:3,slots:[[1700,-120],[1700,-120]]},{kind:'chest',swap:'foes',from:4,ph:4,slots:[[-560,-420],[-560,-420]]}],
    names:['','The picking path','The windfall yard','The old stump','The basket row','The worm hollow','The high branch','The hollow heart']},
  12:{kind:'c33',trick:'glass',hw:180,rooms:[smapRows(-1400,1520,170,[200,200,200]),smapRows(0,1520,170,[200,200,200]),smapRows(1400,1520,170,[200,200,200]),smapRows(1400,400,190,[230,230,230,230]),smapRows(0,400,170,[200,200,200]),smapRows(-1400,400,190,[230,230,230,230]),smapRows(-1400,-740,170,[200,200,200]),smapRows(0,-1230,420,[240,420,500,500,420,240])],
    links:[[],[],[],[],[],[],[[-1180,-1230]]],
    sides:[{kind:'chest',swap:'foes',from:3,ph:3,slots:[[1400,-740],[1400,-740]]}],
    names:['','The potting hall','The east wing','The sentinel dome','The fountain court','The west wing','The mirror hall','The shattered dome']},
  13:{kind:'c34',trick:'key',hw:170,rooms:[{pts:[[-1500,1740],[-620,1740]],r:235},{pts:[[420,1740],[1260,1740]],r:235},{pts:[[1740,1130],[1740,300]],r:235},{pts:[[1690,-640],[1690,-1560]],r:290},{pts:[[820,-1740],[-820,-1740]],r:235},{pts:[[-1740,-1540],[-1740,-560]],r:235},{pts:[[-1740,280],[-1740,1130]],r:235},smapRows(0,0,400,[560,560,560,560,560,560])],
    links:[[],[[1740,1740]],[],[[1690,-1740]],[[-1740,-1740]],[],[]],
    sides:[{kind:'chest',swap:'foes',from:1,ph:1,slots:[[620,1050],[620,1050]]},{kind:'foes',swap:'chest',from:4,ph:4,slots:[[0,-1060],[0,-1060]]}],
    names:['','The second lock','The east archive','The keeper’s post','The rune gallery','The west archive','The last lock','The seed vault']},
  14:{kind:'c35',trick:'seed',hw:190,organic:true,rooms:[{pts:[[-1500,1640],[-1300,1640]],r:320},{pts:[[-90,1640],[90,1640]],r:320},{pts:[[1300,1640],[1500,1640]],r:320},{pts:[[720,740],[880,740]],r:380},{pts:[[-880,740],[-720,740]],r:360},{pts:[[-640,-170]],r:360},{pts:[[640,-170]],r:360},{pts:[[-70,-1270],[70,-1270]],r:640}],
    links:[[],[],[[1500,1060]],[],[],[],[[1180,-760]]],
    sides:[{kind:'chest',swap:'foes',from:3,ph:3,slots:[[1700,300],[1700,300]]},{kind:'foes',swap:'chest',from:4,ph:4,slots:[[-1700,300],[-1700,300]]}],
    names:['','The fallen banners','The candle steps','The crown guard','The golden roots','The west terrace','The east terrace','The First Tree']}
};
const SMAP_CFG={side:215,sideHw:130,chan:55,slow:.8,belt:62,beltFast:1.3,beltRun:120,wait:40,crates:4,foes:3,acidR:70,acidEvery:.6,chunk:800,gateMs:480,texK:.75,margin:26};
/* v8.3.261 ลูกเล่นประจำด่านบท 2 (เจ้าของอนุมัติ 28 ธ.ค.) · ช่วยผู้เล่นอย่างเดียว ไม่มีอันไหนทำร้ายเรา
   cap เห็ดเด้ง 260 หน่วย ไม่โดนดาเมจตอนลอย พักจุดละ 3 วิ · lamp แตะแล้วน้ำแห้ง 10 วิ · hive ผึ้ง 3 ตัว 8 วิ ผลัดกันต่อยวินาทีละครั้ง ครั้งละ 30% ของดาเมจต่อวินาทีของฮีโร่
   season ใบไม้ผลิฟื้น 3% ต่อดอก / ร้อนดาเมจ +15% / ใบไม้ร่วงวิ่ง +15% / หนาวมอนช้า 15% · torch จุดได้อันละ -5% เลือดบอส */
/* v8.3.261 เจ้าของ: เดินผ่านของในฉากแล้วมีมอนโผล่ · 3 ตัวเท่ามอนเฝ้าห้องแยก (SMAP_CFG.foes) · สั่นเตือน .6 วิ · จุดละครั้ง ห้องละ 1 ยกเว้นห้องแรกกับห้องบอส */
const SMAP_AMBUSH={0:'nest_hole',1:'drain_grate',2:'stove_furnace',3:'ice_cage',4:'hunger_seal',5:'dec_c21_root',6:'dec_c22_bone_twig',7:'dec_c23_dead_bee_shell',8:'dec_c24_broken_pot',9:'dec_c25_skull_nut',10:'dec_c31_ash_pile',11:'dec_c32_hollow_apple',12:'dec_c33_pot_shard',13:'dec_c34_sealed_jar',14:'dec_c35_banner_scrap',r:125,warn:.6,w:112};
const SMAP_TRICK={cap:{n:2,r:54,jump:260,air:.55,cd:3,hit:140,push:150},lamp:{r:62,sec:10},hive:{r:64,bees:3,sec:8,every:1,pow:.3,reach:420},season:{heal:.03,flowers:3,pow:1.15,spd:1.15,foe:.85},torch:{rooms:[3,4,5],r:82,sec:1.5,cut:.05},
  /* v8.3.262 บท 3 (เจ้าของอนุมัติ 28 ธ.ค.): scare หุ่นไล่กาล่อมอนรอบ 400 นาน 5 วิ · hole โพรงคู่ พัก 4 วิ · glass โล่กัน 1 ครั้ง มีได้ไม่เกิน 1 · key กุญแจ 3 ดอก (ห้อง 2 5 6) เปิดกล่องในห้อง 7 · seed เมล็ดแสง 3 เม็ด (ห้อง 5–7) ฟื้น 10% ตอนเลือดต่ำกว่า 30% ในห้องบอส เว้นเม็ดละ 2 วิ */
  scare:{r:66,sec:5,reach:400},hole:{r:44,cd:4},glass:{r:62},key:{rooms:[1,4,5],box:6,r:62},safe:{r:78},seed:{rooms:[4,5,6],r:62,heal:.1,low:.3,gap:2}};
function smapMid(R){ const xs=R.pts.map(p=>p[0]),ys=R.pts.map(p=>p[1]); return [(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2]; }
/* v8.3.259 เจ้าของ: สิ่งกีดขวางปิดไม่เต็มช่อง → วัดพื้นจริงสองข้างประตู ถ้ากว้างกว่าอุโมงค์ (ทางโค้งตรงปากห้อง) ให้หามุม/จุดใกล้ปากทางที่แคบสุด แล้ววางกลางช่อง hw = ครึ่งความกว้างจริง */
function smapGate(M,pts,m,hw){ const S={parts:M.parts},side=(x,y,a,s)=>{ let d=0; while(d<900&&!dreamNear(S,x-Math.sin(a)*s*d,y+Math.cos(a)*s*d))d+=8; return d; },fit=(x,y,a)=>{ const l=side(x,y,a,-1),r=side(x,y,a,1),o=(r-l)/2; return {x:x-Math.sin(a)*o,y:y+Math.cos(a)*o,a,hw:(l+r)/2}; };
  const b0=fit(m.x,m.y,m.a); if(b0.hw<=hw+12)return {...m,hw}; let best=b0,bc=b0.hw*2,skip=true,go=0;
  for(let i=1;i<pts.length;i++){ const p=pts[i-1],q=pts[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]),ux=(q[0]-p[0])/l,uy=(q[1]-p[1])/l; for(let d=0;d<l&&go<=280;d+=20){ const x=p[0]+ux*d,y=p[1]+uy*d; if(skip&&Math.hypot(x-m.x,y-m.y)>22)continue; skip=false; for(let t=-60;t<=60;t+=6){ const g=fit(x,y,Math.atan2(uy,ux)+t*Math.PI/180),c=g.hw*2+go*.9+Math.abs(t)*.6; if(c<bc){ bc=c; best=g; } } go+=20; } }
  return best; }
/* parts = พื้นเดินได้ ติดเลขช่วง ph · N/E = จุดและเส้นทางเดิน · gates[k] = ปากทางที่ปิดไว้จนถึงช่วง k · seal = ประตูที่ปิดตอนบอสมา */
function smapBuild(stage,mirror=false,alt=[],rnd=Math.random){
  const D=STORY_MAPS[stage],s=mirror?-1:1,X=p=>[p[0]*s,p[1]],rooms=D.rooms.map(R=>({pts:R.pts.map(X),r:R.r})),parts=[],N=[],E=[],node=(p,ph)=>N.push({x:p[0],y:p[1],ph})-1;
  const M={stage,kind:D.kind,hw:D.hw,names:D.names,rooms,parts,N,E,links:[],sides:[],gates:[],mirror};
  rooms.forEach((R,k)=>{ const [x,y]=smapMid(R); R.x=x; R.y=y; R.node=node([x,y],k); parts.push({pts:R.pts,r:R.r,ph:k,room:k}); });
  D.links.forEach((w,k)=>{ const ph=k+1,A=rooms[k],B=rooms[k+1],mid=w.map(X),pts=[[A.x,A.y],...mid,[B.x,B.y]],ids=[A.node,...mid.map(p=>node(p,ph)),B.node]; for(let i=1;i<ids.length;i++)E.push([ids[i-1],ids[i],ph]); parts.push({pts,r:D.hw,ph}); M.links.push({pts,ph}); });
  D.sides.forEach((q,i)=>{ const c=X(q.slots[alt[i]?1:0]),A=rooms[q.from],n=node(c,q.ph); E.push([A.node,n,q.ph]); parts.push({pts:[c],r:SMAP_CFG.side,ph:q.ph},{pts:[[A.x,A.y],c],r:SMAP_CFG.sideHw,ph:q.ph}); M.sides.push({kind:alt[i]&&q.swap||q.kind,x:c[0],y:c[1],ph:q.ph}); });
  /* ปากทาง: เดินตามเส้นจนพ้นห้อง */
  const mouth=(pts,room)=>{ const S={parts:[{pts:room.pts,r:room.r}]}; for(let i=1;i<pts.length;i++){ const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l; for(let d=0;d<l;d+=6)if(dreamNear(S,a[0]+ux*d,a[1]+uy*d))return {x:a[0]+ux*(d+34),y:a[1]+uy*(d+34),a:Math.atan2(uy,ux)}; } return null; };
  M.links.forEach((L,k)=>{ M.gates[k+1]={...smapGate(M,L.pts,mouth(L.pts,rooms[k]),D.hw),ph:k+1}; }); { const L=M.links[M.links.length-1],q=L.pts.slice().reverse(); M.seal=smapGate(M,q,mouth(q,rooms[rooms.length-1]),D.hw); }
  /* น้ำตื้น: เฉพาะช่วงทางที่พ้นห้อง เต็มความกว้างทาง */
  if(D.channel==='shallow'){ const out=(p,k)=>[rooms[k],rooms[k+1]].every(R=>dreamNear({parts:[{pts:R.pts,r:R.r}]},p[0],p[1])); M.water=M.links.map((L,k)=>{ const w=[]; for(let i=1;i<L.pts.length;i++){ const a=L.pts[i-1],b=L.pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]); for(let d=0;d<l;d+=20){ const p=[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l]; if(out(p,k))w.push(p); } } const n=w.length,cut=Math.min(5,Math.floor((n-1)/2)); return {pts:w.slice(cut,n-cut),r:D.hw,ph:k+1,dry:0}; }); }
  else if(D.channel){ const c=[]; for(const L of M.links)for(const p of L.pts){ const q=c[c.length-1]; if(!q||q[0]!==p[0]||q[1]!==p[1])c.push(p); } c[c.length-1]=[M.seal.x,M.seal.y]; M.channel={kind:D.channel,parts:[{pts:c,r:D.channel==='ember'?9:SMAP_CFG.chan}]};
    if(D.channel==='belt'){ const a=M.gates[1],b=mouth(M.links[3].pts.slice().reverse(),rooms[4]); M.channel.parts=[{pts:[[a.x,a.y],...rooms.slice(1,4).map(R=>[R.x,R.y]),[b.x,b.y]],r:SMAP_CFG.belt}]; } }
  M.organic=D.kind==='dirt'||!!D.organic; M.trick=D.trick||null; M.floors=D.floors||null; M.bumps=M.organic?smapBumps(M,rnd):[]; return M; }
/* พื้นที่เปิดถึงช่วง ph · boss = เหลือห้องบอสห้องเดียว */
function smapShape(M,ph,boss=false){ if(boss){ const k=M.rooms.length-1; return {boss:true,parts:[M.parts[k]]}; }
  const idx=[],N=[]; M.N.forEach((n,i)=>{ if(n.ph<=ph)idx[i]=N.push(n)-1; }); const E=M.E.filter(e=>e[2]<=ph).map(e=>[idx[e[0]],idx[e[1]]]); return {parts:M.parts.filter(p=>p.ph<=ph),L:{N,E,...dreamGraph(N,E)}}; }
/* ขอบดินไม่เรียบ: ก้อนโค้งรอบห้องและอุโมงค์ (ภาพอย่างเดียว พื้นเดินจริงไม่เปลี่ยน) */
function smapBumps(M,rnd){ const B=[],put=(x,y)=>B.push([Math.round(x),Math.round(y),Math.round(30+rnd()*34)]);
  for(const p of M.parts)for(let i=0;i<Math.max(1,p.pts.length-1);i++){ const a=p.pts[i],b=p.pts[i+1]||a,l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(l<1){ const n=Math.round(p.r*TAU/105); for(let k=0;k<n;k++){ const t=(k+rnd()*.6)/n*TAU; put(a[0]+Math.cos(t)*(p.r-12),a[1]+Math.sin(t)*(p.r-12)); } }
    else { const nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l; for(let d=60;d<l;d+=100)for(const s of [-1,1])put(a[0]+(b[0]-a[0])*d/l+nx*s*(p.r-12),a[1]+(b[1]-a[1])*d/l+ny*s*(p.r-12)); } } return B; }
