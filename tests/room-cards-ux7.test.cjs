const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
// v8.3.290 เจ้าของ: การ์ดสถานการณ์เปิดทีละใบเมื่อเข้าห้อง · ภารกิจรอง = เลือก 1 ใน 3 ใบคว่ำ
const has=(s,m)=>assert(src.includes(s),m||s);
has("if(this._missionDeal?.preview)this.time.delayedCall(700,",'no 7-card deal at the start of a Story stage');
has("if(!this.sideDeal?.(d,o))this.sideAsk(d,o); return; }",'three cards first, plain popup as fallback');
assert(src.indexOf("if(this.smapWalkTick?.())return;")<src.indexOf("this.sitCardTick?.();"),'the card waits until the hero is in the room');
const S=vm.runInNewContext('(class{'+['sitCardQueue','sitCardTick','sideOffer'].map(method).join('\n')+'})',{Math,Set});
const g=Object.assign(new S(),{_c1Combat:{waveSits:{0:{hint:'Dodge'}}},_missionDeal:{preview:true,labels:{0:{name:'A'},1:{name:'B'}}},add:{container(){}},camUI(){},shown:[],freed:0,state:'play',waveIndex:0,sitCardPrep(d,go){this.go=go;return true;},sitCardFree(){this.freed++;},sitCardShow(q){this.shown.push(q.lab.name+':'+q.hint);}});
assert.equal(g.sitCardQueue(0),true); g.sitCardTick(); assert.equal(g.shown.length,0,'waits for its picture'); g.go(); g.state='levelup'; g.sitCardTick(); assert.equal(g.shown.length,0,'not under the level cards'); g.state='play'; g.sitCardTick(); g.sitCardTick(); assert.equal(g.shown.join(),'A:Dodge','one card, once');
g.sitCardQueue(1); g.go(); g.sitCardTick(); assert.equal(g.shown.length,1); assert.equal(g.freed,1,'a card for another wave is dropped'); assert.equal(g.sitCardQueue(4),false,'no card = old banner'); g._c1Combat.delve=true; assert.equal(g.sitCardQueue(0),false,'Delve unchanged');
const P=['a','b','c','d'].map(mission=>({mission})),mk=n=>Object.assign(new S(),{sidePool:()=>P.slice(0,n).concat({g2:true}),sideRollDeck:(l)=>[l[Math.floor(Math.random()*l.length)]]}),pos=new Set();
for(let i=0;i<300;i++){ const o=mk(4).sideOffer(P[0]); assert.equal(new Set(o.map(m=>m.mission)).size,3,'three different missions'); assert(o.includes(P[0])&&!o.some(m=>m.g2)); pos.add(o.indexOf(P[0])); }
assert.equal(pos.size,3,'shuffled'); assert.equal(mk(2).sideOffer(P[0]).length,3,'C1-2 knows two missions, one repeats'); assert.equal(mk(1).sideOffer(P[0]),null,'C1-1 has one mission: plain popup');
console.log('Room cards: one situation card per room, side missions pick 1 of 3');
