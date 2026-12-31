// Title screen: the logo stays above the sign-in buttons on every size, normal phones keep the old spot
const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('src/21-game-menu-hub.js','utf8'),i=s.indexOf('let logoW=Math.min(w*.86,460)'),code=s.slice(i,s.indexOf('this.startHubAmbience(h*.5);',i));
const at=(w,h)=>new Function('w','h','Cloud',code+';return {top:logoY-logoH/2,bottom:logoY+logoH/2,y1,logoY};')(w,h,{enabled:()=>true,isGoogle:()=>false});
for(const [w,h] of [[320,568],[360,640],[390,844],[412,915],[500,700],[900,600],[844,390]]){const r=at(w,h);assert(r.bottom<=r.y1-9.9&&r.top>=0,w+'x'+h+' '+JSON.stringify(r));}
assert.equal(at(390,844).logoY,844*.62);console.log('title logo ok');
