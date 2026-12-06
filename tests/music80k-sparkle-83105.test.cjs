// v8.3.105 owner 6 Dec: (1) music back up from 48k to 80k (re-encoded from the original deliveries; boss themes stay original)
// (2) square glow boxes at the lobby stage-panel corners: codeSheets redrew vfx_lb_sparkle as one big star before TEMPLE_UI cut it into
// 2x2 cells → each cell showed a quarter star with hard square edges. Sheets are now cut into frames first, one star per cell.
const assert=require('node:assert/strict'),fs=require('node:fs');
// average bitrate from MP3 frame headers (CI has no ffprobe)
function kbps(f){ const b=fs.readFileSync(f); let i=0; if(b.toString('latin1',0,3)==='ID3')i=10+((b[6]&127)<<21|(b[7]&127)<<14|(b[8]&127)<<7|(b[9]&127));
  const BR1=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],BR2=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],SR={3:[44100,48000,32000],2:[22050,24000,16000],0:[11025,12000,8000]};
  let bits=0,sec=0,n=0; while(i+4<=b.length){ if(b[i]!==0xff||(b[i+1]&0xe0)!==0xe0){i++;continue;} const ver=(b[i+1]>>3)&3,lay=(b[i+1]>>1)&3,bi=b[i+2]>>4,si=(b[i+2]>>2)&3,pad=(b[i+2]>>1)&1;
    if(ver===1||lay!==1||bi===0||bi===15||si===3){i++;continue;} const br=(ver===3?BR1:BR2)[bi]*1000,sr=SR[ver][si],spf=ver===3?1152:576,len=Math.floor((ver===3?144:72)*br/sr)+pad;
    if(n===0){ const tag=b.toString('latin1',i+4,i+60); if(/Xing|Info/.test(tag)){ i+=len; n=-1; continue; } } bits+=len*8; sec+=spf/sr; n=n<0?1:n+1; i+=len; }
  return sec?bits/sec/1000:0; }
const s=fs.readFileSync('game.js','utf8'),py=fs.readFileSync('scripts/compress-assets.py','utf8');
assert(py.includes("('/bgm/','/story_music/','bgm_')): args=['-b:a','80k']"),'packing rule: music 80k');
const L=JSON.parse(fs.readFileSync('assets/RECOMPRESSED.json','utf8')).files;let n=0;
for(const f in L){ if(!/\/(bgm|story_music)\//.test(f)||!fs.existsSync(f))continue; const br=kbps(f); assert(br>=60,f+' still squashed at '+br.toFixed(1)+'k'); n++; }
assert(n>=50,'music files checked '+n);
assert(s.includes("if(typeof TEMPLE_UI!=='undefined'&&TEMPLE_UI[k]&&!t._tuDone)this.tuFrames?.(k);"),'cut TEMPLE_UI cells before the code redraw');
assert(s.includes("nt._codeTex=true; if(t._tuDone)nt._tuDone=true; for(const q of fr)nt.add(q.f,0,q.x,q.y,q.w,q.h);"),'new texture keeps the cells');
console.log('Music 80k ('+n+' tracks) + lobby sparkle cells 8.3.105 passed');
