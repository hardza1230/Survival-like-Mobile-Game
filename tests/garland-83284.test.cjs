// v8.3.284: the winter garland hangs in the two corners on wide screens
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
const G=new Function('Events','return class{'+m('lobbyFestival')+'}')({open:()=>true,festival:()=>true});
const run=w=>{const o=[];const g=Object.assign(new G(),{W:w,H:900,realTex:k=>k==='lb_ev_winter_garland',menu:{add(){}},add:{image:(x)=>{const q={x,width:840,height:140,setOrigin(a){q.o=a;return q;},setDisplaySize(a){q.dw=a;return q;},setCrop(...a){q.c=a;}};o.push(q);return q;}}});g.lobbyFestival();return o;};
{const o=run(360);assert.equal(o.length,1);assert.equal(o[0].dw,360);assert(!o[0].c);}
{const [L,R]=run(800);assert.deepEqual([L.x,L.o,L.c],[0,0,[0,0,420,140]]);assert.deepEqual([R.x,R.o,R.c],[800,1,[420,0,420,140]]);assert(L.dw/2<=210);}
console.log('garland-83284 ok');
