// v8.3.284: tutorial card title stays inside, spotlight keeps the bottom bar
const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('game.js','utf8');
const m=n=>{const i=src.indexOf('\n  '+n+'(');assert(i>0,n);let k=src.indexOf('\n',i+1);while(src.startsWith('\n    ',k))k=src.indexOf('\n',k+1);return src.slice(i+3,k);};
assert(m('drawCoachBubble').includes('if(title.width*1.08>tw)title.setScale(tw/1.08/title.width)')&&m('drawCoachBubble').includes('title.scale*1.08'));
const rect=[],g0=()=>{const o=new Proxy({},{get:(t,k)=>k==='fillRect'?(...a)=>{rect.push(a);return o;}:()=>o});return o;},G=new Function('NAV_H','return class{'+m('drawSpotlight')+'}')(72);let nav=0,top=0;
const mk=o=>Object.assign(new G(),{W:360,H:708,menuScreen:'upgrade',tapZones:['only'],drawNavBar(s,h){nav++;assert.equal(h,780);this.tapZones.push('nav');},menu:{bringToTop(){top++;}},add:{graphics:g0,text:g0},tweens:{add(){}}},o);
{const g=mk({_inMenuBuild:true,_navOn:true});g.drawSpotlight({add(){}},40,300,200,50,'x');assert.equal(nav,1);assert.equal(top,1);assert.deepEqual(g.tapZones,['only'],'the bar stays locked');assert.equal(rect[1][1]+rect[1][3],780,'the shade covers the bar');}
{rect.length=0;const g=mk({H:780});g.drawSpotlight({add(){}},40,300,200,50,'x');assert.equal(nav,1);assert.equal(rect[1][1]+rect[1][3],780);}
console.log('coach-fit-83284 ok');
