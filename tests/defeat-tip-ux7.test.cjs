// UX fix 6: the defeat page says how to avoid the thing that killed you, in the Power row when Power did not change
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index);};
const C=vm.runInNewContext('(class{'+method('buildOver')+method('deathReason')+'})',{Math,window:{},STAGES:[{name:'C1-1'}],DIFFS:[{name:'Easy'}],COLORS:{pink:1,grape:2},BTN:{go:1,leave:2,pay:3,alt:4}});
for(const [W,H] of [[390,844],[360,640]])for(const [b,a] of [[136,136],[136,140]]){ const g=new C(),texts=[],btns=[];
  const o=()=>{const q={setOrigin:()=>q,setDisplaySize:()=>q,setTint:()=>q};return q;};
  Object.assign(g,{W,H,elapsed:65,kills:9,level:3,stageIndex:0,_dmgBy:{boss:9,swarm:1},_deathPowerBefore:b,_deathPowerAfter:a,over:{removeAll(){},add(){},setVisible(){}},endLock(){},resultBackdrop:o,textures:{exists:()=>true},add:{image:o,rectangle:o,text:(x,y,t)=>{texts.push(t);return o();}},powerStatus:()=>({label:'P'}),powerAdvice:()=>({text:'adv',screen:'upgrade'}),_endBtn:(box,cx,cy,w,h,c,t)=>{btns.push({t,top:cy-h/2,bot:cy+h/2});return {};}});
  g.buildOver();const tip=texts.some(t=>t.includes('red circles')),power=texts.includes('⚡ Power');assert.equal(tip,b===a);assert.equal(power,b!==a);
  const ad=btns.find(q=>/REVIVE/.test(q.t)),hub=btns.find(q=>/Back to Hub/.test(q.t));assert(hub.top-ad.bot>=16,'gap '+(hub.top-ad.bot));assert(Math.max(...btns.map(q=>q.bot))<=H,'fits '+W+'x'+H);}
console.log('Defeat page: advice for the cause of death, 16 px between Revive and Back to Hub passed');
