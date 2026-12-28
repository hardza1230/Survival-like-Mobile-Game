/* ---------- v8.3.246 DREAM GATE (docs/NIGHTMARE_DESIGN.md §12–14) — โหมดหลักหลังจบ Story ---------- */
const DREAM_LV_MAX=3,DREAM_ZONES=3,DREAM_SLOT_AT=[1,4,8],DREAM_THREAD=[20,40,70],DREAM_HEIR=[.08,.12,.18];   // ตัวอย่างเปิด Dream Level 1–3
const DREAM_HP=lv=>Math.pow(1.2,lv-1),DREAM_DMG=lv=>Math.pow(1.1,lv-1);
/* ฐาน Dream Level 1 = มอน/บอส C3-5 Easy → แปลงจากเส้นโค้งของด่าน C2-3 */
const DREAM_BASE={hp:45.172/5.945,dmg:3.433/1.736,boss:159/13.73};
const DREAM_BOSS_LV=.55;   // เลือดบอสเทียบ C3-5: ผู้เล่นมาถึงที่ Lv ~22–25 (Story มาถึง ~28)
const DREAM_XP=[740,980,1250];   // EXP ต่อโซน (ฝูงหลัก) · รวม Elite affix + ห้องแยก + มอนไล่หลัง = ถึงบอสราว Lv 22–25
const DREAM_DARK_ON=true,DREAM_DARK={wait:20,speed:60,drain:.06};   // ความมืด: เริ่มวินาทีที่ 20 · px/วิ · เลือดหายต่อวิเมื่ออยู่ในนั้น
const DREAM_STARVE=.01,DREAM_NECTAR={heal:.03,rate:.7,elite:3,cap:40,bossEvery:4};
const DREAM_WAKE=430,DREAM_SPAWN=1050,DREAM_FOLLOW={every:9,n:2,cap:14};
const DREAM_MAP={hw:430,r:320,pass:120,start:1460,gate:-1430,guard:-1070,arena:760,cover:5600,tex:1280};
const DREAM_LIST=[
  {id:'hornet',stage:7,boss:'Hornet Queen',place:'The Royal Hive',art:'boss_ink816_boss8_hornet_queen',floor:'floor_c23',rule:'Starving',ruleText:'Your HP drains. Pick up nectar to heal.'},
  {id:'banquet',boss:'The Last Guest',place:'The Endless Banquet',rule:'Served Hot',ruleText:'A dish lands. Eat it first, or a foe will.',soon:true},
  {id:'lullaby',boss:'The Lullaby Moth',place:'The Lullaby Garden',rule:'Hush',ruleText:'Slow lullaby waves. Dash through one to run fast.',soon:true},
  {id:'hollow',boss:'The First Wish',place:'The Hollow Crown',rule:'Leftovers',ruleText:'EXP left on the floor feeds the boss.',soon:true}
];
/* room = ห้องแยกที่การ์ดใบนี้พาไปเจอ */
const DREAM_CARDS=[
  {id:'elitepack',name:'Elite Parade',art:'elite_duo',desc:'Every pack brings an Elite',gain:'Epic/Legend +40%',room:'elite'},
  {id:'twinboss',name:'Bodyguard',art:'juggernaut',desc:'The boss brings a giant Elite',gain:'Heirloom chance +50%',room:'elite'},
  {id:'splitter',name:'Splitting Jelly',art:'splitters',desc:'Foes split into 2 when they die',gain:'Sugar +35%',room:'chest'},
  {id:'restless',name:'Restless Floor',art:'boiling_floor',desc:'Stand still for 1 second and you burn',gain:'Hero EXP +50%',room:'nectar'},
  {id:'haste',name:'Sugar Rush',art:'stampede',desc:'Foes move 30% faster',gain:'Run EXP +30%',room:'chest'},
  {id:'pantry',name:'Empty Pantry',art:'last_stand',desc:'Healing is cut in half',gain:'Thread +50%',room:'chest'},
  {id:'volatile',name:'Volatile',art:'minefield',desc:'Some foes explode when they die',gain:'+1 Gear',room:'chest'},
  {id:'tyrant',name:'Glutton Boss',art:'fortress',desc:'Boss HP +50%',gain:'Item Lv +5',room:'elite'}
];
const DREAM_ROOMS=['nectar','chest','elite'];
function dreamCard(id){ return DREAM_CARDS.find(c=>c.id===id)||null; }
function dreamSlots(lv){ return DREAM_SLOT_AT.filter(n=>lv>=n).length; }
/* เซฟ: max = ชั้นสูงสุดที่เปิด · lv/cards/at = ชุดล่าสุด · wins = ชนะต่อความฝัน · first = ชั้นที่รับ Thread ครั้งแรกแล้ว */
function dreamData(d=Save.data){ const q=d.dream&&typeof d.dream==='object'?d.dream:(d.dream={}); q.max=Math.max(1,Math.min(DREAM_LV_MAX,q.max|0||1)); q.lv=Math.max(1,Math.min(q.max,q.lv|0||q.max));
  q.cards=(Array.isArray(q.cards)?q.cards:[]).filter((c,i,a)=>dreamCard(c)&&a.indexOf(c)===i).slice(0,dreamSlots(q.lv)); q.wins=q.wins||{}; q.first=q.first||{}; q.at=Math.max(0,Math.min(DREAM_LIST.length-1,q.at|0)); return q; }
/* รูปทรงด่าน = เส้น+รัศมี (แคปซูล) รวมกัน · จุดอยู่ในพื้นเมื่อห่างเส้นใดเส้นหนึ่งไม่เกินรัศมี */
/* v8.3.246 ผังสุ่มทุกโซนทุกครั้งที่เข้า (เจ้าของ: "สุ่ม layout เหมือน poe") · L={ys,xs,sy,dir,packs} · ทางขึ้นเสมอ ไม่ตัดกัน ความยาวคุมไว้ใกล้กันทุกผัง
   ช่วงเริ่มกับช่วงประตูเป็นทางตรงเสมอ · ผังที่ห้องแยกทับทางหรือยาว/สั้นเกิน ถูกทิ้งแล้วสุ่มใหม่ */
const DREAM_LAY={ys:[1520,1180,420,-380,-1120,-1560],step:[380,1250],xMax:1150,len:[3350,4150],room:740,tries:80};
function dreamCx(L,y){ const Y=L.ys,X=L.xs,n=Y.length-1; if(y>=Y[0])return X[0]; if(y<=Y[n])return X[n]; let i=0; while(i<n-1&&y<Y[i+1])i++; const t=(Y[i]-y)/(Y[i]-Y[i+1]); return X[i]+(X[i+1]-X[i])*(1-Math.cos(t*Math.PI))/2; }
function dreamLine(L){ const pts=[]; for(let y=DREAM_MAP.start+60;y>=-1560;y-=70)pts.push([dreamCx(L,y),y]); return pts; }
function dreamLayout(rnd=Math.random){ const A=DREAM_LAY,M=DREAM_MAP,n=A.ys.length; let L=null;
  for(let k=0;k<A.tries;k++){ const xs=[Math.round((rnd()-.5)*1800)]; xs.push(xs[0]); while(xs.length<n-1){ const x=xs[xs.length-1],d=A.step[0]+rnd()*(A.step[1]-A.step[0]),g=rnd()<.5?-1:1; xs.push(Math.round(Math.max(-A.xMax,Math.min(A.xMax,Math.abs(x+g*d)<=A.xMax?x+g*d:x-g*d)))); } xs.push(xs[n-2]);
    L={ys:A.ys,xs,sy:Math.round(620-rnd()*1240),dir:rnd()<.5?-1:1,packs:Array.from({length:5},()=>[Math.round((rnd()-.5)*140),Math.round((rnd()-.5)*320)])};
    const pts=dreamLine(L); let len=0; for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); if(len<A.len[0]||len>A.len[1])continue;
    const ok=d=>{ const rx=dreamCx(L,L.sy)+d*(M.hw+M.r+90); return Math.abs(rx)+M.r<=1950&&pts.every(q=>Math.hypot(q[0]-rx,q[1]-L.sy)>=A.room); }; if(ok(L.dir))return L; if(ok(-L.dir)){ L.dir=-L.dir; return L; } }
  return {ys:A.ys,xs:[-300,-300,300,-300,300,300],sy:420,dir:1,packs:[[0,-110],[0,110],[0,-110],[0,110],[0,-110]]}; }   // กันพลาด: ผังสำรองตายตัว
function dreamShape(z,L){ const M=DREAM_MAP; if(z>=DREAM_ZONES)return {boss:true,parts:[{pts:[[0,0]],r:M.arena}]};
  L=L||dreamLayout(); const pts=dreamLine(L),sy=L.sy,cx=dreamCx(L,sy),rx=cx+L.dir*(M.hw+M.r+90);
  return {L,pts,side:{x:rx,y:sy},parts:[{pts,r:M.hw},{pts:[[cx,sy],[rx,sy]],r:M.pass},{pts:[[rx,sy]],r:M.r}]}; }
function dreamNear(S,x,y,m=0){ let best=null; for(const q of S.parts){ const P=q.pts,r=q.r-m; for(let i=0;i<Math.max(1,P.length-1);i++){ const a=P[i],b=P[i+1]||a,vx=b[0]-a[0],vy=b[1]-a[1],L=vx*vx+vy*vy,t=L?Math.max(0,Math.min(1,((x-a[0])*vx+(y-a[1])*vy)/L)):0,px=a[0]+vx*t,py=a[1]+vy*t,d=Math.hypot(x-px,y-py),o=d-r; if(o<=0)return null; if(!best||o<best.o)best={o,x:px+(x-px)/d*r,y:py+(y-py)/d*r}; } } return best; }   // null = อยู่ในพื้นแล้ว
/* ฝูงมอนต่อโซน: 5 ฝูงตามทาง + ฝูงเฝ้าประตู (ตัวสุดท้าย) */
const DREAM_MIX=[['basic','basic','fast','basic','fast'],['basic','shooter','fast','basic','tank','shooter'],['tank','shooter','bomber','fast','basic','dasher']];
function dreamPacks(z,cards=[],L){ const M=DREAM_MAP,out=[]; for(let i=0;i<6;i++){ const g=i===5,[jy,jx]=L.packs[i]||[0,0],y=g?M.guard:930-i*400+jy,n=5+Math.min(2,z+(g?1:0)); out.push({x:dreamCx(L,y)+(g?0:jx),y,guard:g,n,elite:g||cards.includes('elitepack')?1:0,mix:DREAM_MIX[z]}); } return out; }
function dreamRoom(z,cards=[]){ const c=dreamCard(cards[z]); return c?c.room:DREAM_ROOMS[z]; }
