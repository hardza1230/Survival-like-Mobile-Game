// UX fix 19: boss farewell plays in full the first time, 1.2 s later on
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),src=fs.readFileSync(__dirname+'/../game.js','utf8');
const method=n=>{const a=src.indexOf('\n  '+n+'(')+1;assert(a>0,n);const e=/\n  (?:[A-Za-z_$][\w$]*\(|\/[/*])/.exec(src.slice(a+3));return src.slice(a,a+3+e.index).replace(/,\s*$/,'');};
const Save={data:{}},FEEL={farewell:vm.runInNewContext('('+src.match(/farewell:(\{[^}]+\})/)[1]+')')};
const C=vm.runInNewContext('(class{'+method('bossFarewell')+'})',{Save,FEEL,Math,BOSS_STORIES:[{release:'Bye'},{release:'So long'}],STAGES:[{boss:'A'},{boss:'B'}],A07_CATALOG:{v:{duration:4000}},VoiceActing:{lookup:()=>'v'}}),g=new C();g.scenesOn=()=>true;
g.stageIndex=0;let s=g.bossFarewell();assert.equal(s.key,'v');assert.equal(s.ms,4550);assert(!s.again);Save.data.farewellSeen=1;s=g.bossFarewell();assert.equal(s.ms,1200);assert.equal(s.key,null);g.stageIndex=1;assert.equal(g.bossFarewell().ms,4550,'per boss');
assert(method('bossFarewellShow').includes('if(!say.again&&!red){ Save.data.farewellSeen='));console.log('Short repeat farewell passed');
