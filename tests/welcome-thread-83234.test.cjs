// v8.3.234 owner: Welcome Gift after C1-1, First Pack THB 19 (once), more Thread from play
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),src=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
let day='2026-12-26'; const mk=()=>({tutorialDone:true,stageMastery:{},threads:0,sugar:0,lollipops:0});
const Save={data:mk(),save(){},threads(){return this.data.threads||0;},addThreads(n){this.data.threads+=n;},spendThreads(n){if(this.threads()<n)return false;this.data.threads-=n;return true;},addSugar(n){this.data.sugar+=n;},
  lollipops(){return this.data.lollipops||0;},addLollipops(n){this.data.lollipops+=n;},spendLollipops(n){if(this.lollipops()<n)return false;this.data.lollipops-=n;return true;}};
const ctx={Math,Date,Object,window:{},ASSET_IMAGES:{},Save,localDayKey:o=>{ const d=new Date(day+'T12:00Z'); d.setUTCDate(d.getUTCDate()+(o||0)); return d.toISOString().slice(0,10); }};
vm.createContext(ctx); const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
vm.runInContext(cut('const IAP_PACKS=','const COS_FIT={')+cut('const STREAK_FREEZE_WEEK=','/* v8.3.85 เจ้าของ: แจ้งเตือน')+';Object.assign(this,{Iap,Cos,Welcome,WELCOME_GIFT,FIRST_PACK,Streak,DAY_WIN_THREAD,DQ_WEEK_THREAD});',ctx);
const {Iap,Cos,Welcome,Streak}=ctx;
// Welcome Gift: not before C1-1, exactly once, hat worn when the slot is free
assert.strictEqual(Welcome.ready(),false); assert.strictEqual(Welcome.claim(),null); Save.data.stageMastery[0]=true; assert.strictEqual(Welcome.ready(),true);
let r=Welcome.claim(); assert.deepStrictEqual([r.item.id,r.thread,r.sugar],['hat_cat_ears',50,300]); assert.ok(Cos.owns('hat_cat_ears')); assert.strictEqual(Cos.equipped('hat').id,'hat_cat_ears');
assert.strictEqual(Welcome.claim(),null); assert.deepStrictEqual([Save.data.threads,Save.data.sugar],[50,300]);
// already owns the hat: its price comes back as Thread, the worn hat is not swapped
Save.data=mk(); Save.data.stageMastery[0]=true; Save.data.threads=400; assert.ok(Cos.buy('hat_cat_ears')&&Cos.buy('hat_frog')); r=Welcome.claim(); assert.strictEqual(r.item,null); assert.strictEqual(r.thread,250); assert.strictEqual(Save.data.threads,250); assert.strictEqual(Cos.equipped('hat').id,'hat_frog');
Save.data=mk(); Save.data.tutorialDone=false; Save.data.stageMastery[0]=true; assert.strictEqual(Welcome.ready(),false);
// First Pack: once, Lollipops + hat, never Thread or Sugar; an owned crown becomes the next hat
Save.data=mk(); assert.strictEqual(ctx.FIRST_PACK.price,'THB 19'); assert.ok(Iap.firstOffer()); assert.strictEqual(Iap.firstItem().id,'hat_sugar_crown'); assert.strictEqual(Iap.grant('first_pack'),80); assert.ok(Cos.owns('hat_sugar_crown'));
assert.strictEqual(Iap.grant('first_pack'),0,'a restored purchase pays nothing twice'); assert.strictEqual(Iap.firstOffer(),false); assert.deepStrictEqual([Save.lollipops(),Save.data.threads,Save.data.sugar],[80,0,0]);
Save.data=mk(); Save.data.threads=200; Cos.buy('hat_sugar_crown'); const next=Iap.firstItem(); assert.ok(next&&next.slot==='hat'&&next.id!=='hat_sugar_crown'); Iap.grant('first_pack'); assert.ok(Cos.owns(next.id));
Save.data=mk(); for(const c of Cos.shop('hat'))Cos.data().own[c.id]=1; assert.strictEqual(Iap.firstOffer(),false,'no offer without a hat to give');
let res; Save.data=mk(); Iap.buy('first_pack',(ok,why)=>res=[ok,why]); assert.deepStrictEqual([...res],[false,'unavailable']); assert.ok(/const IAP_ENABLED = false/.test(src),'still hidden until Play Billing');
// Thread from play: first win of the day, stage levels, full Daily week, Cookie Shop
Save.data=mk(); assert.strictEqual(Streak.tick().thr,30); assert.strictEqual(Streak.tick(),null); assert.strictEqual(Save.data.threads,30); day='2026-12-27'; Streak.tick(); assert.strictEqual(Save.data.threads,60);
const B=eval(src.match(/const BOSS_BOMB=(\[.*?\]),STORY_HARD/)[1]); assert.deepStrictEqual(B.slice(1).map(q=>q.thread),[2,4,10]);
assert.ok(ctx.DQ_WEEK_THREAD===100&&src.includes('DailyQ.week().got=1; Save.addThreads(DQ_WEEK_THREAD);')); assert.ok(src.includes("name:'15 Weave Thread',cost:15,max:3")&&src.includes("else if(id==='thread')Save.addThreads(15);"));
// popup: waits for the lessons, goes before Daily Login
const i=src.indexOf('\n  welcomePopup('),m=src.slice(i,src.indexOf('\n  rankTeach(',i)); vm.runInContext('this.G=class{'+m+'}',ctx); const G=o=>Object.assign(new ctx.G(),{state:'menu',menuScreen:'hub',time:{delayedCall(){G.n++;}}},o); G.n=0;
Save.data=mk(); assert.strictEqual(G().welcomePopup(),false); Save.data.stageMastery[0]=true; for(const b of [{_rubyTalk:1},{_featBusy:1},{_loginC:{active:true}},{_chestOpen:1}]){ const g=G(b); assert.strictEqual(g.welcomePopup(),true); assert.strictEqual(g.welcomePopup(),true); } assert.strictEqual(G.n,4,'one retry timer each');
Save.data.gearTut=1; assert.strictEqual(G().welcomePopup(),true); assert.strictEqual(Save.data.welcomeGift,undefined); assert.strictEqual(G({menuScreen:'bazaar'}).welcomePopup(),false); assert.ok(src.includes('if(this.welcomePopup?.())return; const hold='));
console.log('Welcome Gift, First Pack and Thread sources ok');
