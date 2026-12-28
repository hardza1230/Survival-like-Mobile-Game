/* v8.3.264 opening: captions 3-4 match the spoken line; every scene line has its file */
const fs=require('fs'),assert=require('assert'),s=fs.readFileSync('game.js','utf8');
for(const [img,k,cap] of [['sb_p03a','3a','The Crown granted the wish the wrong way.'],['sb_p03b','3b','In one night, everyone became mochi — and mochi never need to eat.']]){
  const line=s.split('\n').find(l=>l.includes("{img:'"+img+"',")&&l.includes('ly:')); assert(line.includes("vo:'vo_story_s00_"+k+"'")&&line.includes("cap:'"+cap+"'"),img);
  assert(s.includes('assets/audio/acting/vo_story_s00_'+k+".mp3',text:'"+cap+"'")); }
for(const k of ['1','2','3','3a','3b','4','5','6','7','8','9','10'])assert(fs.statSync('assets/audio/acting/vo_story_s00_'+k+'.mp3').size>5000,k);
const a=s.indexOf('  heroPickIntro(cont){'),b=s.slice(a,s.indexOf('\n  /* ภาพเบลอ',a)); assert(b.includes('this.stopHubMotion?.(); this.menu.removeAll(true)')&&b.includes('this.tapZones.length=n;')&&b.includes("z.tag='heropick_model'"));
console.log('opening-voice-83264 ok');
