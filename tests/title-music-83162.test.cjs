// v8.3.162 owner: loading/title music replaced by "Morning at the Mochi Gate" (owner-supplied, ~176 s, 80k, level-matched to the old track).
const fs=require('fs'),assert=require('assert');
const b=fs.readFileSync('assets/audio/story_music/bgm_title.mp3');
assert(b.length>1.4e6&&b.length<2.2e6,'new title track size '+b.length);
assert(b[0]===0x49&&b[1]===0x44&&b[2]===0x33||(b[0]===0xff&&(b[1]&0xe0)===0xe0),'mp3 header');
const h=fs.readFileSync('index.html','utf8');assert(h.includes("new Audio('assets/audio/story_music/bgm_title.mp3')"),'loader plays bgm_title');
assert(fs.existsSync('assets/incoming/audio_title_v2/morning_at_the_mochi_gate.mp3'),'source kept');
console.log('title-music-83162: ok');
