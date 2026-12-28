// v8.3.243 owner: no names borrowed from Path of Exile in any text the player can read (keys, saves and assets keep their old ids)
const assert=require('node:assert/strict'),fs=require('node:fs');
const OLD=/\bDelve\b|\bAtlas\b|ATLAS|Pinnacle|PINNACLE|Breach|\bbreach(es)?\b(?!_)|Ultimatum|Delirium|(?<!Crit )\bSplinters?\b(?! (Seed|kills))|\bsplinters\b|\bAbyss\b|\bLegion\b|\bJewels?\b|\bSocket(ed)?\b|\biLv\b|Implicit|\bLeague\b|Recipe Maps|UNIQUE · (?!EVOLVE)|Hunger’s Domain|Expedition/;
const TOK=/\/\*[\s\S]*?\*\/|(?<![:'"\\/])\/\/[^\n]*|'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g,bad=[];
let n=0; for(const f of [...fs.readdirSync('src').filter(f=>f.endsWith('.js')).map(f=>'src/'+f),'index.html'])for(const m of fs.readFileSync(f,'utf8').matchAll(TOK)){
  const t=m[0]; if(t[0]==='/')continue; const b=t.slice(1,-1); if(/^[\w.:\/\-$]*$/.test(b)&&!/^[A-Z][a-z]+$/.test(b)||b.includes('assets/'))continue; n++; if(OLD.test(b))bad.push(f+': '+b.slice(0,120)); }
assert(n>5000,'scanned '+n); assert.deepEqual(bad,[],'old names still visible');
const g=fs.readFileSync('game.js','utf8'); for(const w of ["'Root Hollow'",'Mission Cookbook','Hollow Guardian','The Grabber','Sugar Crown Dare','HEIRLOOM · ','Gumdrops'])assert(g.includes(w),w);
console.log('No borrowed names in '+n+' visible strings passed');
