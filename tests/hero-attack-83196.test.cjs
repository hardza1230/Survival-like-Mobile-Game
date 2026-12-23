// v8.3.196 hero attacks: one foot line, one body size, face the target, one drawn punch per hit, no cut-off art in the repaired sheets.
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('game.js','utf8');
const method=n=>{const m=src.match(new RegExp('\\n  '+n+'\\([^)]*\\)\\s*\\{'));assert(m,n);let i=m.index+m[0].length,d=1;for(;d&&i<src.length;i++){if(src[i]==='{')d++;else if(src[i]==='}')d--;}return src.slice(m.index,i);};
const table=n=>new Function('return '+src.match(new RegExp('const '+n+'=(\\{[^}]*\\})'))[1])();
const FOOT=table('BP_FOOT'),SCALE=table('BP_POSE_SCALE');
assert.equal(SCALE.char_taro_attack,1.25);assert.equal(SCALE.char_sesame_attack,1.22);assert.equal(SCALE.char_mint_gale,1.4);
const ctx=vm.createContext({Math,BP_FOOT:FOOT,ASSET_SHEETS:{char_cocoa_attack:{},char_cocoa_attack__chef:{},char_yuzu_attack__summer:{}}});
const C=vm.runInContext('(class{'+['poseFootY','faceAim','bpPose','updatePose'].map(method).join('\n')+'\n})',ctx);
// 1. every enlarged pose is lifted; a skin uses its own number (and 0 when it needs none)
for(const k of Object.keys(SCALE))if(SCALE[k]>=1.2)assert(FOOT[k]>=7,k+' feet would sink');
const g=new C();assert.equal(g.poseFootY('char_cocoa_attack'),FOOT.char_cocoa_attack);
g._skinTag='chef';assert.equal(g.poseFootY('char_cocoa_attack'),FOOT.char_cocoa_attack__chef);
g._skinTag='summer';assert.equal(g.poseFootY('char_yuzu_attack'),0);
assert(/fw\/2-r\+footY\)\); p\.setOrigin\?\.\(\.5,\.5\+footY\/fw\)/.test(src),'hit circle keeps its place when the picture is lifted');
// 2. facing
const flips=[];g.player={x:100,y:0,setFlipX:v=>flips.push(v)};
g.nearestEnemy=()=>({x:20,y:0});g.faceAim();g.nearestEnemy=()=>({x:180,y:0});g.faceAim();g.nearestEnemy=()=>({x:101,y:50});g.faceAim();g.nearestEnemy=()=>null;g.faceAim();g.faceAim(Math.PI);
assert.deepEqual(flips,[true,false,true]);
assert(/velocity\.x\)>15&&!\(this\._atkFaceT>0\)/.test(src)&&/this\._atkFaceT=wind\+\.2/.test(src));
// 3. one punch = three frames of its own half of the sheet
const seen=(from,len)=>{const q=new C(),out=[];q._hasFrames=true;q.textures={exists:()=>true,get:()=>({frameTotal:9})};q.player={texture:{key:'k'},setFrame:f=>out.push(f)};q.bpPose('k',.32,from,len);for(let i=0;i<9;i++)q.updatePose(1/30);return [...new Set(out)];};
assert.deepEqual(seen(1,3),[1,2,3]);assert.deepEqual(seen(5,3),[5,6,7]);assert.equal(seen(0,0).length,8);
// 4. packed files exist, originals kept
for(const f of fs.readdirSync('assets/incoming/hero_cuts196'))assert(fs.statSync('assets/incoming/hero_cuts196/'+f).size>1000);
assert.equal(fs.readdirSync('assets/incoming/hero_cuts196').length,11);
console.log('hero-attack-83196 PASS');
