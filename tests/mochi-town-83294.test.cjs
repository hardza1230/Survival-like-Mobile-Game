// v8.3.294 Mochi Garden farm: caps (24 guests / 16 helper sales per 12 h), stage-by-stage unlocks, refund, time, no lost goods
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const town=fs.readFileSync('src/29-game-town.js','utf8'),cfg=fs.readFileSync('src/00-config.js','utf8'),J=x=>JSON.parse(JSON.stringify(x));
let cleared=5;const ctx={Math,JSON,Object,Date,storyCleared:()=>cleared,Save:{data:{}}};vm.createContext(ctx);
const line=n=>cfg.split('\n').find(l=>l.startsWith(n));
vm.runInContext([...cfg.split('\n').filter(l=>/^const GARDEN_/.test(l)),town.slice(0,town.indexOf('Object.assign(Game.prototype'))].join('\n').replace(/^const /gm,'var '),ctx);
const H=36e5,crew=t=>{t.jobs={0:'field',1:'kit',3:'shop',2:'field',4:'kit'};return t;};
// 1) growing: 5 min / 30 min / 2 h, 25% faster with the Well
let t=ctx.townNew(1000);assert.equal(ctx.townSow(t,3,'rice'),true);assert.equal(t.tiles[3].dur,5*60e3);assert.equal(ctx.townSow(t,3,'rice'),false,'taken');assert.equal(ctx.townSow(t,6,'rice'),false,'locked soil');assert.equal(ctx.townSow(t,4,'bean'),false,'beans need C2-1');
t.built=['bean','well'];ctx.townSow(t,4,'bean');assert.equal(t.tiles[4].dur,90*60e3);assert.equal(ctx.TOWN_CROPS.berry.min,30);assert.equal(ctx.TOWN_CROPS.bean.min,120);
ctx.townTick(t,1000+4*60e3);assert.equal(ctx.townCut(t,3),null,'not ripe');ctx.townTick(t,1000+5*60e3);assert.equal(ctx.townCut(t,3),'rice');assert.equal(t.have.rice,5);
t.have.rice=20;assert.equal(ctx.townCut(t,0),null);assert(t.tiles[0],'a full store never eats the crop');
// 2) cooking uses the goods, queue is in order, clock rollback does nothing
t=ctx.townNew(0);t.at=1;t.have={rice:9,berry:4};assert(ctx.townCook(t,'dango'));assert.equal(t.q.kit[0].left,8e3,'first snack is quick');assert(ctx.townCook(t,'bmochi'));assert.equal(t.have.rice,5);assert.equal(t.have.berry,2);ctx.townTick(t,1+8e3+5*60e3);assert.deepEqual(J(t.done.kit),['dango']);const b4=J(t);ctx.townTick(t,5);assert.deepEqual(J(t.q),b4.q);assert.equal(ctx.townTake(t,'kit').length,1);assert.equal(t.have.dango,1);
// 3) helpers need field + kitchen + shop; 12 h away sells at most 16, guests never pass 24 per 12 h
t=ctx.townNew(1);assert.equal(ctx.townEff(t),0);t.jobs={0:'field',1:'kit'};assert.equal(ctx.townEff(t),0);crew(t);t.jobs[2]='field';assert(ctx.townEff(t)>.5&&ctx.townEff(t)<=1);
cleared=15;t=crew(ctx.townNew(1));t.jobs={6:'field',8:'field',1:'kit',13:'kit',3:'shop'};assert.equal(ctx.townEff(t),1);let sold=0,now=1;for(let d=0;d<10;d++){now+=12*H;const n=ctx.townTick(t,now,true);assert(n<=16);sold+=n;assert(t.line<=24);}assert(sold>=150&&sold<=160,'2 stages per 12 h: '+sold);
t=ctx.townNew(1);let g=0;now=1;for(let m=0;m<12*60;m++){now+=60e3;ctx.townTick(t,now);g+=t.line;t.line=0;}assert(g>=29&&g<=30,'6 at the start + 24 per 12 h: '+g);
t=crew(ctx.townNew(1));assert.equal(ctx.townTick(t,1+30*24*H,true),16,'a month away is still one basket');assert(t.have.rice>=3&&t.have.rice<=12);
// 4) a guest is worth 1/8 stage on average
ctx.Save.data={sweepRef:{0:1000,1:1400}};assert.equal(ctx.townStageSugar(),1200);assert.equal(ctx.townStageSugar({}),800);assert.equal(ctx.townStageSugar({0:99999}),2500);
t=ctx.townNew(1);assert.deepEqual(Object.keys(ctx.townGuest(t).want),['dango'],'first guest wants Dango');t.n.serve=1;t.built=['bean','well','tea'];let pay=0;for(let i=0;i<20000;i++){const q=ctx.townGuest(t,Math.random,1200,0);pay+=q.pay;assert(Object.keys(q.want).every(d=>ctx.TOWN_DISHES[d]));}assert(Math.abs(pay/20000/150-1)<.05,'avg '+pay/20000);
// 5) one unlock per stage, and one at a time for players who are already past
cleared=5;t=ctx.townNew(1);assert.equal(ctx.townGift(t),null);cleared=6;assert.equal(ctx.townGift(t).id,'bean');cleared=15;t.built.push('bean');t.sinceGift=0;assert.equal(ctx.townGift(t),null);t.sinceGift=2;assert.equal(ctx.townGift(t).id,'well');assert.deepEqual(J(ctx.TOWN_UNLOCKS.map(u=>u.n)),[6,7,8]);
// 6) old camps and Bloom come back in full; red dot and notification
assert.equal(ctx.townRefund({camp:{pantry:3,grove:5},lv:3}),500+1500+500+1500+4000+10000+300+750);assert.equal(ctx.townRefund({camp:{},lv:1}),0);
assert.equal(ctx.townReady({}),true);cleared=5;t=ctx.townNew(1);t.tiles.fill(null);assert.equal(ctx.townReady({town:t},2),false);ctx.townSow(t,0,'rice');assert.equal(ctx.townReady({town:t},60e3),false);assert.equal(ctx.townReady({town:t},6*60e3),true);assert.equal(t.tiles[0].left,5*60e3,'the red dot check changes nothing');
assert.equal(ctx.townNotifyAt({town:t},1),1+5*60e3);assert.equal(ctx.townNotifyAt({},1),0);
// 7) wiring: lazy art, input goes to the farm first, English text
const s=fs.readFileSync('game.js','utf8');for(const k of ['town_items','town_build','town_soil']){assert(fs.existsSync('assets/art/town/'+k+'.webp'));assert(s.includes("'assets/art/town/"+k+".webp'"));}
assert(s.split('\n').find(l=>l.startsWith('const LAZY_MENU_ART_RE')).includes('|town'));for(const h of ['if(this._town&&this.townDown(p))return;','if(d.town)return this.townMove(p);','if(d.town)return this.townUp(p);'])assert(s.includes(h),h);
console.log('mochi-town-83294 ok');
