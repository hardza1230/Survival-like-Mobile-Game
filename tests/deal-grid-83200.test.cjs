// v8.3.200 owner: pre-stage cards are dealt 3 per row with bigger cards (six in one row was 49×69 px on a 360 px phone, names ran off the card)
const fs=require('fs'),assert=require('assert'),vm=require('vm');const src=fs.readFileSync(__dirname+'/../game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert.ok(i>0,n);const r=/\n  [A-Za-z_$][\w$]*\(/g;r.lastIndex=i+4;const x=r.exec(src);return src.slice(i,x?x.index:undefined).replace(/\n  \/\*[^\n]*$/,'');};
const o=vm.runInNewContext('var DEAL_NAME_PX=13,DEAL_CARD_W=76;(new (class{'+m('missionDealLayout')+m('dealNameFit')+'})())',{Math});
for(const [W,H] of [[320,568],[360,640],[360,780],[393,852],[412,915],[800,1280],[780,360]])for(const n of [7,6,5])for(const n2 of [0,3])for(const btn of [false,true]){
  const q=o.missionDealLayout(W,H,n,n2,btn),id=[W,H,n,n2,btn].join();
  const R=[];for(let i=0;i<n;i++)R.push([q.P(i),q.PY(i)]);for(let i=0;i<n2;i++)R.push([q.P2(i),q.cy2]);
  for(const [x,y] of R){assert.ok(x-q.cw/2>=8&&x+q.cw/2<=W-8,'inside width '+id);assert.ok(y-q.chh/2>0,'inside top '+id);if(H>=568)assert.ok(y+q.chh/2<=H,'inside bottom '+id);}
  for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++)assert.ok(Math.abs(R[a][0]-R[b][0])>=q.cw||Math.abs(R[a][1]-R[b][1])>=q.chh,'no overlap '+id);
  if(btn&&H>=568){const low=Math.max(...R.map(r=>r[1]))+q.chh/2;assert.ok(q.btnY-20>low,'buttons under the cards '+id);assert.ok(q.btnY+17+28+22<=H,'Start fits '+id);}
}
const std=o.missionDealLayout(360,780,6,3,false);assert.deepEqual([std.cw,std.chh],[76,93],'owner size on a 360 px phone (v8.3.220: 104 -> 76)');
const t={px:13,get width(){return this.px*8;},get height(){return this.px*3;},setFontSize(v){this.px=v;}};assert.equal(o.dealNameFit(t,96,36),12);assert.equal(o.dealNameFit(t,10,10),9,'never under 9 px');
const D=m('missionDealShow');assert.ok(/DEAL_CARD_W=76/.test(src));assert.ok(D.includes('ny=()=>chh*(tight()?.1:.19),nh=()=>chh*(tight()?.39:.31)'),'small cards give long names three lines');assert.equal(D.split('this.dealNameFit(nm,').length-1,2,'wave and side names are fitted');
console.log('deal grid 8.3.200 ok');
