// v8.3.243 owner: new Root Hollow map — 2–3 rooms per floor, no crossing tunnels, old progress keeps its floor, terrain baked into one canvas
const assert=require('node:assert/strict'),fs=require('node:fs'),s=fs.readFileSync('game.js','utf8');
const pick=re=>{const m=s.match(re);assert(m,String(re));return m[0];};
const code=[pick(/function mulberry32[^\n]*(\n[^\n]*?\})?/),pick(/const AMAP_ADJ=[^\n]*/),pick(/const AMAP_FLAVORS=\[[\s\S]*?\];/),pick(/\/\/ v6\.30 Mochi Delve[\s\S]*?function delveMul[^\n]*/)].join('\n');
const mk=data=>new Function('Save','RECIPE_TIER_MAX','RECIPE_MODS',code+'\nreturn {delveRow,delveLinks,amapNode,amapOpen,amapCleared,amapNext,delveSave,delveDeepest,delveDoors};')({data},16,[{id:'a',play:1},{id:'b',play:1},{id:'c',play:1},{id:'d',play:1},{id:'e',play:1}]);
const A=mk({atlasMapVer:3,delve:{clears:{},best:0}}),X=id=>+id.split(',')[0];
let three=0,cross=0,stuck=0;const fl=new Set();
for(let d=1;d<=100;d++){ const row=A.delveRow(d); if(d%10===0)assert.equal(row.length,1,'boss floor '+d); else { assert(row.length>=2&&row.length<=3,'floor '+d+' has '+row.length); if(row.length===3)three++; }
  if(d<=10)row.forEach(n=>fl.add(A.amapNode(n.id).flavor.id));
  const {E,dead}=A.delveLinks(d); for(const a of E)for(const b of E)if((X(a[0])-X(b[0]))*(X(a[1])-X(b[1]))<0)cross++; if(row.every(n=>dead.has(n.id)))stuck++;
  if(!dead.has(row[0].id))assert(A.delveDoors(row[0].id).length>=1,'doors '+d); }
assert(three>=15,'some floors have 3 rooms: '+three); assert.equal(cross,0,'tunnels never cross'); assert.equal(stuck,0); assert(fl.size>=4,'first 10 floors show '+fl.size+' flavours');
for(const best of [1,9,13,20,37,64]){ const data={atlasMapVer:3,delvePts:7,delve:{clears:{'0,1':1,'9,1':2,['-3,'+best]:1},best}},M=mk(data),dv=M.delveSave();
  assert.equal(dv.best,best,'best floor kept'); assert.equal(M.delveDeepest(),best,'open down to floor '+best); for(let d=1;d<=best;d++)assert.equal(M.delveRow(d).filter(n=>M.amapCleared(n.id)).length,1,'one path '+d);
  const nx=M.amapNext(); assert.equal(M.amapNode(nx).d,best+1,'next room is one floor deeper'); assert.equal(data.delvePts,7); dv.clears[nx]=1; M.delveSave(); assert(dv.clears[nx],'migrates once'); }
const src=fs.readFileSync('src/21-game-menu-hub.js','utf8'),band=src.slice(src.indexOf('  atlasBand(){'),src.indexOf('  atlasRing(){'));
assert(band.includes('createCanvas(key')&&band.includes('this.textures.remove(key)'),'one canvas, freed with the image'); assert(!/zoom in|frontier|atlasZoomAt/.test(src),'no zoom buttons');
assert(src.includes("'Cinder Maw practice · free',()=>this.hmRedEnter('delve')")&&src.indexOf('Cinder Maw practice')>src.indexOf('buildHungerMouthEvent(){'),'practice lives on the Hunger’s Mouth page');
console.log('Root Hollow map: 2–3 rooms, no crossings, '+fl.size+' flavours early, old floors kept passed');
