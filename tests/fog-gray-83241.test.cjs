// v8.3.241 Flavourless turns the world black and white instead of covering the screen with fog
const assert=require('assert'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),s=fs.readFileSync(path.join(R,'game.js'),'utf8'),phaser=fs.readFileSync(path.join(R,'phaser.min.js'),'utf8');
const fn=n=>{ const i=s.indexOf('function '+n+'('); assert(i>=0,n); let d=0,j=s.indexOf('{',s.indexOf(')',i)); for(;j<s.length;j++){ if(s[j]==='{')d++; else if(s[j]==='}'&&!--d)break; } return s.slice(i,j+1); };
const G=new Function([ 'grayShaderSource','grayInstall','graySet','graySelf'].map(fn).join('\n')+'\nreturn {grayShaderSource,grayInstall,graySet,graySelf};')();
// the three sprite shaders of the shipped Phaser build all take the new value (phones use SINGLE)
for(const n of ['SINGLE','MOBILE','MULTI']){ const m=new RegExp('\\["#define SHADER_NAME PHASER_'+n+'_FS"[\\s\\S]*?\\]\\.join').exec(phaser); assert(m,n); const src=JSON.parse(m[0].slice(0,-5)).join('\n'),out=G.grayShaderSource(src); assert(/uniform float uGray;/.test(out)&&/mix\(color\.rgb, vec3\(dot/.test(out)&&/outTintEffect > 1\.5/.test(out)&&/varying float outTintEffect/.test(out),n); }
assert.equal(G.grayShaderSource('#define SHADER_NAME OTHER\ngl_FragColor = color;'),'#define SHADER_NAME OTHER\ngl_FragColor = color;');
{ const p={createProgram:(v,f)=>f}; assert(G.grayInstall(p)); assert(!G.grayInstall(p),'installed once'); assert(!G.grayInstall(undefined)); }
// one switch per camera, no work while nothing changes, and the program in use comes back
{ const log=[],sh=n=>({program:n,set1f:(u,k)=>log.push(n+k)}),M=sh('multi'),S=sh('single'),r={setProgram:p=>log.push('use '+p),pipelines:{current:{currentShader:S},flush:()=>log.push('flush'),get:n=>n==='MultiPipeline'?{shaders:[M]}:n==='MobilePipeline'?{shaders:[S]}:null}};
  G.graySet(r,0); assert.deepEqual(log,[]); G.graySet(r,1); assert.deepEqual(log,['flush','multi1','single1','use single']); G.graySet(r,1); assert.equal(log.length,4); G.graySet(null,1); }
{ const o={tintFill:false}; G.graySelf(o,true); assert.equal(o.tintFill,3); G.graySelf(o,false); assert.equal(o.tintFill,false); o.tintFill=true; G.graySelf(o,true); assert.equal(o.tintFill,true,'a white hit flash stays'); }
for(const t of ["grayInstall(Phaser.Renderer?.WebGL?.WebGLRenderer?.prototype);","'postrender',()=>graySet(this.game?.renderer,0)","this.fogGray(c,1)","y=this._progY??(this._pad||0)+HUD_ROWS.progress","this._progY=Math.max((this._pad||0)+HUD_ROWS.progress,bottom+14)"])assert(s.includes(t),t);
console.log('fog-gray-83241: ok');
