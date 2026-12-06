// v8.3.105 owner 6 Dec: (1) music back up from 48k to 80k (re-encoded from the original deliveries; boss themes stay original)
// (2) square glow boxes at the lobby stage-panel corners: codeSheets redrew vfx_lb_sparkle as one big star before TEMPLE_UI cut it into
// 2x2 cells → each cell showed a quarter star with hard square edges. Sheets are now cut into frames first, one star per cell.
const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process');
const s=fs.readFileSync('game.js','utf8'),py=fs.readFileSync('scripts/compress-assets.py','utf8');
assert(py.includes("('/bgm/','/story_music/','bgm_')): args=['-b:a','80k']"),'packing rule: music 80k');
const L=JSON.parse(fs.readFileSync('assets/RECOMPRESSED.json','utf8')).files;let n=0;
for(const f in L){ if(!/\/(bgm|story_music)\//.test(f)||!fs.existsSync(f))continue; const br=+cp.execFileSync('ffprobe',['-v','error','-show_entries','format=bit_rate','-of','csv=p=0',f]).toString().trim(); assert(br>=60000,f+' still squashed at '+br); n++; }
assert(n>=50,'music files checked '+n);
assert(s.includes("if(typeof TEMPLE_UI!=='undefined'&&TEMPLE_UI[k]&&!t._tuDone)this.tuFrames?.(k);"),'cut TEMPLE_UI cells before the code redraw');
assert(s.includes("nt._codeTex=true; if(t._tuDone)nt._tuDone=true; for(const q of fr)nt.add(q.f,0,q.x,q.y,q.w,q.h);"),'new texture keeps the cells');
console.log('Music 80k ('+n+' tracks) + lobby sparkle cells 8.3.105 passed');
