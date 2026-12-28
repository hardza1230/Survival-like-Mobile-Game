// v8.3.243 owner: Ruby teaches each thing once per save, never again
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const a=fs.readFileSync('src/23-game-run-waves.js','utf8'),b=fs.readFileSync('src/24-game-missions.js','utf8');
const cut=(s,from,to)=>{ const i=s.indexOf(from); assert(i>=0,from); return s.slice(i,s.indexOf(to,i)); };
const ctx=vm.createContext({Save:{data:{},n:0,save(){this.n++;}},RUBY_TIPS:{hunt:{say:'full',short:'short'}},console});
vm.runInContext('class G{'+cut(a,'  rubyTip(key','  rubyOnce(key')+cut(a,'  rubyLater(delay','   /* v8.1.89')+'} this.G=G',ctx);
const mk=()=>{ const g=new ctx.G(); g.q=[]; g.said=[]; g.on=true; g.time={delayedCall:(d,f)=>g.q.push(f)}; g.rubyOn=()=>g.on; g.rubySay=t=>g.said.push(t); g.run=()=>{ const q=g.q; g.q=[]; q.forEach(f=>f()); }; return g; };
let g=mk(); g.on=false; g.rubyTip('hunt'); g.run(); assert.deepEqual(g.said,[]); assert(!ctx.Save.data.rubySeen.hunt,'a card screen in the way does not use up the lesson');
g.on=true; g.run(); assert.deepEqual(g.said,['full']); assert(g._tipNew.hunt&&ctx.Save.n>0);
for(let i=0;i<4;i++){ g=mk(); g.rubyTip('hunt'); g.run(); assert.deepEqual(g.said,[],'taught once'); }
ctx.Save.data={rubySeen:{hunt:2}}; g=mk(); g.rubyTip('hunt'); g.run(); assert.deepEqual(g.said,[],'old saves stay quiet too');
ctx.Save.data={}; g=mk(); g.on=false; g.rubyTip('hunt'); for(let i=0;i<30;i++)g.run(); assert.equal(g.q.length,0,'retries stop');
assert(b.includes('(run[type]||seen[type]))return; const tg='),'the camera lesson runs once per save');
assert(b.includes("(d.counterTaught||0)>=1")); assert(b.includes("if((this._tipNew||{})[wo._huntPhase?'huntClear':wo.type])this.rubySay("),'reminders only in the run that taught it');
console.log('ruby-teach-once-83243: ok');
