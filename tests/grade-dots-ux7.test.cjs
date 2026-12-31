// UX fix 12: gear slots show 1–4 dots by grade, so Rare and Legend differ by more than colour
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const C=vm.runInNewContext('(class{'+method('gearRarityFx')+'})',{Math,gearGrade:i=>i.grade,gradeRank:g=>['start','common','rare','epic','legend','mythic'].indexOf(g),TIER_LABEL:{common:{color:'#fff'}},Phaser:{Display:{Color:{HexStringToColor:()=>({color:1})}}}});
const dots=(grade,w)=>{const g=new C(),c=[];g.textures={exists:()=>false};g.add={graphics:()=>({fillStyle(){},fillCircle(x,y,r){c.push([x,y,r]);}})};g.gearRarityFx({grade},10,20,w,w,{add(){}});for(const [x,y,r] of c)assert(x-r>10&&x+r<10+w&&y+r<=20+w,'inside the slot');return c.length/2;};
for(const w of [48,60,90])assert.deepEqual(['start','common','rare','epic','legend','mythic'].map(q=>dots(q,w)),[0,1,2,3,4,4]);console.log('Grade dots passed');
