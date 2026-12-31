// UX fix 26: VFX Mid shows clearly less than High
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const Save={data:{settings:{}}},ctx=vm.createContext({Save,Math,FX_PER_FRAME:6,PERF:{lvl:0}});vm.runInContext(src.match(/function vfxMid\(\)[^\n]+/)[0],ctx);
const C=vm.runInContext('(class{'+method('_emit')+method('fxOk')+'})',ctx),n=v=>{Save.data.settings.vfx=v;let e=0,f=0;const g=new C();g.game={loop:{frame:1}};g._emit({emitParticleAt:(x,y,k)=>e=k},0,0,null,8);for(let i=0;i<20;i++)if(g.fxOk())f++;return [e,f];};
assert.deepEqual(n(2),[8,6]);assert.deepEqual(n(undefined),[8,6]);assert.deepEqual(n(1),[4,3]);assert(method('drawShotTrails').includes('vfx??2)>1&&'));console.log('VFX Mid is half of High passed');
