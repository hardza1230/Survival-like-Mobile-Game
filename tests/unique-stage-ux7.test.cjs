// UX fix 18: Uniques of Strawberry, Mint, Cocoa and Yuzu show a two-colour ring: grow, hold, shrink, clear centre
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const feel=fs.readFileSync(__dirname+'/../src/29-game-feel.js','utf8'),TAU=Math.PI*2,D=vm.runInNewContext('('+feel.match(/const UQ_STAGE=(\{.*\});/)[1]+')');
const C=vm.runInNewContext('({'+feel.slice(feel.indexOf('  uqStageFx('),feel.indexOf('  bossFarewell('))+'})',{UQ_STAGE:D,TAU,Math});
const mk=(who,o={})=>{const L=[],g=new Proxy({active:true},{get:(q,k)=>k in q?q[k]:(...a)=>{if(k==='destroy')q.active=false;if(k==='clear')L.length=0;L.push([k,...a]);return g;}});return Object.assign(Object.create(C),{L,character:who,state:'play',player:{active:true,x:0,y:0},feelOn:()=>true,camWorld:x=>x,add:{graphics:()=>g},hp:9},o);};
const wide=s=>s.L.find(q=>q[0]==='strokeEllipse')?.[3]||0;
for(const who of ['momo','mint','cocoa','yuzu']){const s=mk(who,{windRushT:1,_yzBuff:{m:{spr:{active:true,x:50,y:0}}}});s.uqStageFx(1);s.uqStageTick(.05);const a=wide(s);s.uqStageTick(.2);const b=wide(s);assert(b>a&&a>0,'grows '+who);
  const near=s.L.filter(q=>/^fill(Ell|Rou)/.test(q[0])&&Math.hypot(q[1]-(who==='yuzu'?50:0),q[2]-14)<b*.25);assert.equal(near.length,0,'clear centre');assert.equal(new Set(s.L.filter(q=>q[0]==='fillStyle').map(q=>q[1])).size,2,'two colours');
  s.uqStageTick(.3);assert.equal(wide(s),b,'holds');s.windRushT=0;s._yzBuff=null;if(D[who].hold)s.uqStageTick(D[who].hold);else s.uqStageTick(.01);s.uqStageTick(.1);assert(!s._uqStage||wide(s)<b,'shrinks');s.uqStageTick(.3);assert.equal(s._uqStage,null);}
assert.equal(mk('taro').uqStageFx(1),null,'Taro keeps the storm');assert.equal(mk('momo',{feelOn:()=>false}).uqStageFx(1),null);{const s=mk('momo');s.uqStageFx(1);s.state='menu';s.uqStageTick(.1);assert.equal(s._uqStage,null);}
assert.equal(src.split('this.uqStageFx?.(this.uniqueLevel||1);').length-1,4,'every cast path');
assert(!feel.slice(feel.indexOf('  uqStageFx('),feel.indexOf('  bossFarewell(')).includes('damage('));console.log('Unique ring passed');
