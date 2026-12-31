// Dream result: every button stays on small screens, the material glow is behind the text, darkness covers the screen below
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const src=fs.readFileSync('src/29-game-dream.js','utf8');
const i=src.indexOf('  dreamDrawResult(){'),body=src.slice(i,src.indexOf('\n});',i));
const o=()=>new Proxy({width:100,height:20,displayHeight:20},{get:(t,k)=>k in t?t[k]:(...a)=>P,set:(t,k,v)=>(t[k]=v,true)}),P=o();
const ctx=vm.createContext({Math,window:{},DREAM_ZONES:3});vm.runInContext('this.G={'+body+'}',ctx);
const draw=(W,H)=>{const box=[];const g=Object.assign({},ctx.G,{W,H,over:o(),scene:{restart(){}},resultBackdrop:()=>P,add:new Proxy({},{get:(t,k)=>k==='container'?(x,y)=>{const c={x,y,s:1,setScale(s){this.s=s;return this;},add(){}};box.push(c);return c;}:()=>P}),
  dreamResultMats(){return 82;},_endBtn:(it,cx,cy,bw,bh)=>({x:cx-bw/2,y:cy-bh/2,w:bw,h:bh}),_dream:{def:{boss:'The First Wish'},z:2,result:{win:true,lv:3,time:312,open:4,sugar:1240,exp:480,thread:9,cur:{glaze:3,transmute:2,crown:1},heir:{emoji:'',name:'Crown'},got:Array.from({length:8},()=>({emoji:'',name:'Blade',ilv:60}))}}});g.dreamDrawResult();return {b:g._overBtns,box};};
for(const [w,h] of [[320,568],[360,640],[375,667],[390,844]]){const r=draw(w,h);assert.equal(r.b.length,2);for(const b of r.b)assert(b.y>=0&&b.y+b.h<=h&&b.x>=0&&b.x+b.w<=w,w+'x'+h+' '+JSON.stringify(b));if(h===844)assert.equal(r.box.length,0,'normal phones look the same');}
{const s=draw(320,568),c=s.box[0],b=s.b[1];assert(Math.abs(c.x+c.s*160-160)<.01&&b.h<48&&b.h>38,'tap area is scaled with the picture');}
assert(/bm_drop_glow'\); items\.splice\(3,0,s\)/.test(fs.readFileSync('src/29-game-dream-bosses.js','utf8')),'glow behind the text');
assert(src.includes('Math.max(2600,(this.cameras.main.worldView?.bottom||0)-r.dark+300)'),'darkness reaches below the screen');
console.log('dream result ok');
