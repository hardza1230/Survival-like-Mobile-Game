// v8.3.114 owner 6 Dec: Grandma’s Table crash "Cannot read properties of null (reading 'cut')" — gpCard called setText on the
// ring label after sigClear destroyed it · popup cards drew their background over the dish name and cost
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const s=fs.readFileSync('game.js','utf8');
function method(name){const at=s.indexOf('  '+name+'('),tail=s.slice(at+1),next=/\n  [A-Za-z_]\w*\([^\n]*\)\s*\{/.exec(tail);assert(at>=0&&next,name);return s.slice(at,at+1+next.index);}
const K=vm.runInNewContext('class K{'+method('gpCard')+'};K',{});
{ const k=new K(); let n=0; const dead={setText(){ throw new TypeError("Cannot read properties of null (reading 'cut')"); }};   // destroyed text: scene undefined
  assert.doesNotThrow(()=>k.gpCard({phase:'table',tribute:12,card:dead}),'destroyed label is skipped');
  assert.doesNotThrow(()=>k.gpCard({phase:'table',tribute:12}),'no label');
  const live={scene:{},setText(t){ n++; this.t=t; }}; k.gpCard({phase:'table',tribute:12,card:live}); assert.equal(n,1); assert(live.t.includes('12')); }
// popup: card background + serving plate + emoji join the layer before the name/cost texts, so the texts sit on top
{ const p=method('gpPopup'),i=p.indexOf('_l=L.add([g,plate,em,ic].filter(Boolean))'),j=p.indexOf('nm=T(x,y+10');
  assert(i>0&&j>i&&p.indexOf('pr=T(x,y+32')>j,'background, plate and art below name and price'); assert(!p.includes("13,'#ffe08a'); L.add([g,em])"),'no late add'); }
console.log('grandma-card-83114 ok');
