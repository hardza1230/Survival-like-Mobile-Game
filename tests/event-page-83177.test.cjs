// v8.3.177 Event page A: tiles, goal chests and shop cards keep every old action, with drawn fallbacks when art is missing
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm'),root=path.join(__dirname,'..'),s=fs.readFileSync(root+'/game.js','utf8');
const method=n=>{const i=s.search(new RegExp('\\n  '+n+'\\('))+1;assert(i>0,n);const e=s.slice(i+3).search(/\n  (?:[a-zA-Z_0-9]+\(.*\)\s*\{|\/[\/*])/);return s.slice(i,i+3+e);};
const names=['evPanel','evText','evBtn','evTile','evIcon','buildEvent'];
function page({art,id='winter',cookies=50,pts=9,got=[1,0,0],gate=true,w=360}){
  const calls=[],obj=()=>new Proxy({width:40,height:12,x:0},{get:(t,k)=>k in t?t[k]:k===Symbol.toPrimitive?()=>0:()=>o2,set:()=>true}),o2=obj();
  const shop=eval(s.match(/const EVENT_SHOP=(\[[\s\S]*?\]);/)[1].replace(/\/\/.*\n/,'\n'));
  const ctx={Math,featureOpen:()=>true,delveBestDepth:()=>7,GATE_ON:gate,hrSeen:()=>true,hrData:()=>({stone:{y:0,r:1,b:0,g:0}}),hrStonesAll:()=>1,jewelReady:()=>false,jewelOpen:()=>true,HR_COLORS:[...'yrbg'].map(k=>({k,em:k})),SIDE_GATES:[],Sfx:{},STAGES:[{boss:'B'}],Save:{data:{}},
    EVENT_GOAL:[3,8,15],EVENT_REWARD:[{sugar:1,gear:'rare',cookie:1},{sugar:1,gear:'epic',cookie:1},{sugar:1,gear:'legend',cookie:1}],EVENT_SHOP:shop,
    Events:{current:()=>({id,emoji:'x',name:'N',desc:'D',short:'S',play:id==='botw'?'botw':'stage'}),data:()=>({pts,got,buy:{epic:2}}),cookies:()=>cookies,daysLeft:()=>2,botwBoss:()=>0,claim:i=>{calls.push('claim'+i);return{sugar:1,gear:'g',ck:1};},buy:i=>{calls.push('buy_'+i);return{name:i};}}};
  const g=new(vm.runInNewContext('(class{'+names.map(method).join('\n')+'})',ctx));
  const zones=[];Object.assign(g,{W:w,H:780,menu:o2,add:{graphics:obj,image:obj,text:obj},textures:{},realTex:()=>art,tuPanel:()=>art?obj():null,tuFrames(){},_coverImage:obj,_screenBg(){},loadEventArt(){},loadEventPageArt(){},loadGateArt(){},drawBadgeDot(){},
    hmRedWallet:()=>({fragments:3,stones:0}),menuToast:m=>calls.push(m),buildMenuScreen(){calls.push('go:'+this.menuScreen);},startBotw(){calls.push('botw');},_fmtTime:String,_zone:(x,y,ww,hh,fn)=>zones.push({x,y,w:ww,h:hh,fn})});
  g.buildEvent();const first=zones.slice();first.forEach(z=>{assert(z.x>=0&&z.x+z.w<=w,'zone inside the screen');z.fn();});
  for(let i=0;i<first.length;i++)for(let j=i+1;j<first.length;j++){const a=first[i],b=first[j];assert(a.x+a.w<=b.x+.01||b.x+b.w<=a.x+.01||a.y+a.h<=b.y+.01||b.y+b.h<=a.y+.01,'zones '+i+'/'+j+' overlap');}
  return calls;
}
for(const art of [true,false]){
  const c=page({art});
  assert(!c.includes('claim0')&&c.includes('claim1')&&!c.includes('claim2'),'only a reached, unclaimed goal pays');
  for(const k of ['go:stage','go:gate','go:mouthEvent','go:recipes','buy_sugar','buy_thread'])assert(c.includes(k),k);
  assert(!c.includes('buy_epic')&&!c.includes('buy_legend')&&c.some(t=>/Epic gear.*sold out/.test(t))&&c.some(t=>/Legend gear.*need/.test(t)));
  assert(page({art,id:'botw',w:393}).includes('botw'));assert(!page({art,gate:false}).includes('go:gate'));
}
const keys=eval(s.match(/const EVENT_PAGE_KEYS=(\[.*?\]);/)[1]);for(const k of keys)assert(new RegExp('\\b'+k+":'assets/").test(s),k+' registered');
for(const m of s.match(/const WEEK_EVENTS=\[[\s\S]*?\n(?=const EVENT_GOAL)/)[0].match(/\{id:.*\}/g))assert(/short:'/.test(m),'short text');
console.log('event-page ok');
