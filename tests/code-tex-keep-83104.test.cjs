// v8.3.104 owner: black box with green border in the Store APK. Loaders treated code-drawn VFX textures (vfx_glow/ring/line, _codeTex)
// as boot placeholders, removed them and reloaded the file; codeGenericTex then swapped the file back every second → objects created in
// that gap got Phaser's __MISSING texture (black box, green border). Loaders must keep _codeTex textures.
const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('game.js','utf8');
assert(s.includes("const t=this.textures.get(k); return !!t._codeTex||!(t.getSourceImage() instanceof HTMLCanvasElement); };"),'preloadAll keeps code textures');
assert.equal(s.split("const real=k=>this.textures.exists(k)&&(!!this.textures.get(k)._codeTex||!(this.textures.get(k).getSourceImage() instanceof HTMLCanvasElement));").length-1,2,'ensureGroup + retry keep code textures');
assert(s.includes("if(!(src instanceof HTMLCanvasElement)||this.textures.get(k)._codeTex)return; this.texSafeRemove(k); }"),'ensureDeferred keeps code textures');
assert(!/real=k=>this\.textures\.exists\(k\)&&!\(this\.textures\.get\(k\)\.getSourceImage\(\) instanceof HTMLCanvasElement\)/.test(s),'no loader left with the old check');
// behaviour: a _codeTex canvas counts as real, a plain canvas placeholder does not
function HTMLCanvasElement(){} const mk=(canvas,code)=>({_codeTex:code,getSourceImage:()=>canvas?new HTMLCanvasElement():{}});
const T={a:mk(true,true),b:mk(true,false),c:mk(false,false)},self={textures:{exists:k=>k in T,get:k=>T[k]}};
const real=new Function('HTMLCanvasElement','return function(k){ return this.textures.exists(k)&&(!!this.textures.get(k)._codeTex||!(this.textures.get(k).getSourceImage() instanceof HTMLCanvasElement)); }')(HTMLCanvasElement).bind(self);
assert(real('a')&&!real('b')&&real('c')&&!real('z'));
console.log('Code textures kept by loaders 8.3.104: no __MISSING black boxes passed');
