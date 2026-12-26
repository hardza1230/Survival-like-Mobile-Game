// v8.3.163 owner phone QA: Clear the Fog covered the whole screen in solid white. RenderTexture.draw ignores its alpha argument for Game Objects
// (Phaser batchGameObject uses the object's own alpha) → the 9 puff brushes were drawn at alpha 1. The brush alpha is now set before drawing and reset after.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const src=fs.readFileSync('game.js','utf8');
function method(name){const at=src.indexOf('\n  '+name+'(');assert(at>=0,name);const tail=src.slice(at+2);const next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);return tail.slice(0,next?next.index:undefined);}
const C=/const CLEANAIR_V3=[^\n;]*;/.exec(src)[0].replace(/^const /,"var ");const ctx=vm.createContext({Math});vm.runInContext(C,ctx);
const K=vm.runInContext('class K{'+method('cleanAirV2Fog')+'}K',ctx);
const draws=[],brush={alpha:1,setPosition(){return this;},setScale(){return this;},setOrigin(){return this;},setAlpha(a){this.alpha=a;return this;}};
const rt={scene:1,_q:ctx.FOG_RES,width:999,height:999,setVisible(){},setPosition(){},clear(){},fill(col,a){this.fillA=a;},draw(o,x,y,a){draws.push(o.alpha);},erase(){}};
const s=Object.assign(new K(),{cameras:{main:{worldView:{x:0,y:0,width:390,height:844}}},add:{renderTexture:()=>rt},_cleanAirFogRT:rt,_fogBrush:brush,camWorld:o=>o,time:{now:1000},textures:{exists:()=>true}});
const c={v3:true,puffs:Array.from({length:9},(_,i)=>({x:i/9,y:.5,s:1,v:.01,ph:i}))};
s.cleanAirV2Fog(c,[],ctx.FOG_ALPHA);
assert.equal(draws.length,9,'9 puffs drawn');
for(const a of draws)assert(a>0&&a<.5,'puff drawn see-through, not solid white (alpha '+a+')');
assert.equal(brush.alpha,1,'brush alpha restored for hole erasing');
assert(rt.fillA<=.35,'base fog stays thin');
console.log('fog-puff-alpha-83163: Clear the Fog puffs drawn at '+draws[0].toFixed(2)+' alpha, brush reset passed');
