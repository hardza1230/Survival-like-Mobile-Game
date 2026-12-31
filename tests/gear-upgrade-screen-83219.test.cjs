// v8.3.219 owner: upgrade screen = ingredients → 3 hammer hits → result → +5 mod flip; paid and saved before the scene; tap skips
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {fixture}=require('./forge-fixture.cjs'),{ctx}=fixture({simple:true}),src=fs.readFileSync('game.js','utf8');
ctx.BTN={go:1,pay:2,alt:3,leave:4};
const a=src.indexOf('  gearUpWeakest(it){'),b=src.indexOf('  /* v8.3.220 ใบ 124',a),m=src.slice(a,b);assert(a>0&&b>a);
const U=src.slice(src.indexOf('  gearUpPlan(item,n){'),src.indexOf('\n',src.indexOf('  gearUpgradeN(uid,n,quiet){')));
const it={uid:'u',baseId:'test',slot:'weapon',grade:'epic',itemLevel:60,enhanceLv:4,affixes:[{id:'f_might',t:3,v:12,line:0},{id:'f_precision',t:4,v:1,line:1},{id:'f_deadly_sweet',t:9,v:17,line:2}]};
let texts=[],timers=[],flashes=0,now=1000;
const mk=t=>{const base=Object.assign({active:true,list:[],width:50,height:50,scaleX:1,scaleY:1},t),p=new Proxy(base,{get(o,k){if(k in o||typeof k==='symbol'||k==='then')return o[k];return (...z)=>{if(k==='add')o.list.push(...z.flat());if(k==='removeAll')o.list=[];if(k==='destroy')o.active=false;if(k==='setText')texts.push(z[0]);return p;};}});return p;};
Object.assign(ctx,{Phaser:{Display:{Color:{HexStringToColor:()=>({color:1})}},BlendModes:{ADD:1}},TIER_LABEL:{common:{color:'#fff',name:'C'},epic:{color:'#c9a3ff',name:'Epic'}},gearBaseStats:q=>({attackMin:5+(q.enhanceLv||0),attackMax:9+(q.enhanceLv||0)}),gearBaseStatText:q=>'ATK '+(5+(q.enhanceLv||0))+'-'+(9+(q.enhanceLv||0)),gearAtkNum:String,
  Sfx:{menuCue(){},orderCue(){},back(){},error(){},equipmentEnhance(){}}});
ctx.UP125_KEYS=['up125_bg'];ctx.Save={};Object.assign(ctx.Save,{data:{sugar:3000,settings:{}},gearItem:u=>u==='u'?it:null,currency:()=>ctx.__cr,spendCurrency:(k,n)=>{ctx.__cr-=n;return true;},enhance(){const lv=it.enhanceLv||0;it.enhanceLv=lv+1;return {result:'success',lv:lv+1,ms:ctx.gearMilestones(it,lv,lv+1)};}});ctx.__cr=99;
const g=vm.runInContext('({'+U.replace(/\n  gearUpgradeN/,',\n  gearUpgradeN')+',\n'+m.trimEnd().replace(/\n  (gearUpMerged|gearUpLine|gearUpScreen)\(/g,',\n  $1(')+'})',ctx);
const add=new Proxy({},{get:(_,k)=>(...z)=>{if(k==='text')texts.push(z[2]);return mk({type:k==='image'?'Image':k});}});
Object.assign(g,{W:360,H:780,state:'menu',menu:mk({}),add,tapZones:[],textures:{exists:()=>true},realTex:()=>true,_coverImage:()=>mk({}),bpAnim:()=>true,time:{get now(){return now;},delayedCall:(ms,f)=>{const q={ms,f,remove(){q.off=true;}};timers.push(q);return q;}},tweens:{add(){},killTweensOf(){}},_zone(x,y,w,h,fn){this.tapZones.push({x,y,w,h,fn});},screenFlash(){flashes++;},buildMenuScreen(){this.rebuilt=true;}});
const z=t=>g.tapZones.find(q=>q.tag===t);
g.gearUpScreen('u');assert(z('up_go')&&z('up_5')&&z('up_max')&&z('up_done').back);assert(texts.some(t=>/At \+5 your weakest mod/.test(t)));assert.equal(it.enhanceLv,4,'opening is free');
texts=[];z('up_go').fn();assert.equal(it.enhanceLv,5,'saved before the scene');assert.equal(ctx.Save.data.sugar,2800);assert(z('up_skip')&&!z('up_go'),'only skip while playing');assert.equal(timers.filter(q=>!q.off).length,7,'3 hits (2 steps each) + result');
z('up_skip').fn();assert(z('up_skip'),'accidental double tap does not skip');now+=400;z('up_skip').fn();assert(z('up_go'),'skip → result');assert(timers.every(q=>q.off));assert.equal(flashes,1);assert(texts.some(t=>/^⭐ .*\(was /.test(t)),'raised mod shown');
z('up_go').fn();assert.equal(it.enhanceLv,5,'skip tap can not buy again');now+=300;z('up_go').fn();assert.equal(it.enhanceLv,6);assert.equal(ctx.Save.data.sugar,2560);now+=400;z('up_skip').fn();
ctx.Save.data.sugar=0;now+=300;const s1=it.enhanceLv;z('up_done').fn();assert(g.rebuilt&&!g._gearUpC);g.gearUpScreen('u');z('up_go').fn();assert.equal(it.enhanceLv,s1,'no money, no upgrade');z('up_done').fn();
ctx.Save.data.sugar=99999;ctx.__cr=999;ctx.Save.data.settings.vfx=0;{const l0=it.enhanceLv,s0=ctx.Save.data.sugar;g.gearUpScreen('u',99);assert.equal(it.enhanceLv,l0,'Max on the Equipment page only opens the screen');assert.equal(ctx.Save.data.sugar,s0);}now+=300;assert(texts.some(t=>/^Max \+20 .*🍬\d+/.test(t)),'Max shows its total price');z('up_max').fn();assert.equal(it.enhanceLv,20);assert(z('up_done')&&!z('up_go'),'effects off → straight to the result');
assert.equal(g.gearUpMerged([{line:1,from:1,to:2},{line:1,from:2,to:3}]).length,1);
console.log('gear upgrade screen ok');
