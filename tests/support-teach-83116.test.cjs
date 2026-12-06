// v8.3.116 owner 6 Dec: Ruby teaches Main/Support in 3 steps the first time Heroes opens after the Support unlocks (voice A35)
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const m=/const SUPPORT_TEACH_LINES=(\[[^\]]+\]);/.exec(s);assert(m,'lines');const LINES=JSON.parse(JSON.stringify(vm.runInNewContext(m[1])));assert.equal(LINES.length,3);
// every line has its Ruby voice with the exact same text
LINES.forEach((t,i)=>{ const k='vo_ruby_guide_support_'+(i+1); assert(s.includes('"'+k+'":{"url":"assets/audio/acting/'+k+'.mp3","text":'+JSON.stringify(t)+',"role":"ruby"'),k); assert(fs.existsSync('assets/audio/acting/'+k+'.mp3'),k+' file'); });
const man=JSON.parse(fs.readFileSync('assets/incoming/audio_a35/MANIFEST.json','utf8'));assert.deepEqual(man.map(r=>r.text),LINES,'manifest matches');
assert(s.includes('this.menu.setVisible(true); this.time?.delayedCall?.(450,()=>this.supportTeach?.());'),'hooked in Heroes');
const SUPPORT_KIT={momo:{},mint:{},cocoa:{}},CHARACTERS={momo:{},mint:{},cocoa:{}};
// supportTeach reads Save/Sfx/heroRevealed as globals → run in a context that has them
function run(d,zones,open=true){ const ctx={SUPPORT_KIT,CHARACTERS,FIGHTER_PLAYTEST_ALL:false,Sfx:{select(){}},Save:{data:d,supportOpen:()=>open,supportHero:main=>d.support&&d.support!==main?d.support:null,save(){}}};
  const C=vm.runInNewContext('const SUPPORT_TEACH_LINES='+m[1]+';class K{'+method('supportTeach')+'};K',ctx),k=new C(),guides=[];
  Object.assign(k,{state:'menu',menuScreen:'char',tapZones:zones,rebuilt:0,rubyGuide:(l,done,o)=>guides.push({l,done,o}),buildMenuScreen(){ this.rebuilt++; }}); return {k,guides}; }
{ const d={character:'momo',chars:['momo','mint','cocoa'],settings:{}};
  const {k,guides}=run(d,[{tag:'char_momo'},{tag:'char_mint'},{tag:'char_cocoa'}]);
  k.supportTeach(); assert.equal(guides.length,1); assert.equal(guides[0].o.target,'char_mint','step 1 points at another hero'); assert.equal(guides[0].l[0],LINES[0]);
  guides[0].done(); assert.equal(k._heroPreview,'mint'); assert.equal(k._supTeach,2); assert.equal(k.rebuilt,1);
  k.tapZones=[{tag:'char_momo'},{tag:'hero_support'}]; k.supportTeach(); assert.equal(guides[1].o.target,'hero_support','step 2 points at Support button'); assert.equal(guides[1].l[0],LINES[1]);
  guides[1].done(); assert.equal(d.support,'mint','Ruby sets the Support'); assert.equal(k._supTeach,3);
  k.supportTeach(); assert.equal(guides[2].l[0],LINES[2]); assert.equal(guides[2].o.target,'hero_support'); guides[2].done(); assert.equal(d.supTaught,1,'done once');
  k.supportTeach(); assert.equal(guides.length,3,'never again'); }
// locked, already has a Support, Ruby off, other tab → no tutorial (already-set players are marked taught)
{ const d={character:'momo',chars:['momo','mint'],settings:{}}; const {k,guides}=run(d,[{tag:'char_mint'}],false); k.supportTeach(); assert.equal(guides.length,0); assert(!d.supTaught); }
{ const d={character:'momo',chars:['momo','mint'],support:'mint',settings:{}}; const {k,guides}=run(d,[{tag:'char_mint'}]); k.supportTeach(); assert.equal(guides.length,0); assert.equal(d.supTaught,1); }
{ const d={character:'momo',chars:['momo','mint'],settings:{noRuby:true}}; const {k,guides}=run(d,[{tag:'char_mint'}]); k.supportTeach(); assert.equal(guides.length,0); }
{ const d={character:'momo',chars:['momo','mint'],settings:{}}; const {k,guides}=run(d,[{tag:'char_mint'}]); k._heroesTab='talents'; k.supportTeach(); assert.equal(guides.length,0); }
console.log('support-teach-83116 ok');
