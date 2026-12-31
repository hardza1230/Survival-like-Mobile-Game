// UX fix 13: monster debris is pale and gone fast, so it does not read as an orange bullet
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const C=vm.runInNewContext('(class{'+method('mochiChunks')+'})',{Math,Save:{data:{settings:{}}},document:{},vfxMid:()=>false});const g=new C(),tint=[],tw=[];
Object.assign(g,{textures:{exists:()=>true},camWorld:o=>o,tweens:{add:t=>tw.push(t)},add:{image:()=>{const o={active:true,setTint(c){tint.push(c);return o;},setScale:()=>o,setDepth:()=>o,destroy(){}};return o;}}});
g.mochiChunks(0,0,0xff7a20,false);assert.equal(tint.length,4);for(const c of tint)for(const s of [16,8,0])assert(((c>>s)&255)>=165,'pale');
tw.filter(t=>t.onComplete).forEach(t=>t.onComplete());const f=tw.filter(t=>t.alpha===0);assert.equal(f.length,4);assert(f.every(t=>t.delay+t.duration<=300));console.log('Pale short monster debris passed');
