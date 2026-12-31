// v8.3.125 owner picks after the audit: boss/mini contact i-frame 1.0 s + stronger push · strict stage-art loads 12 in parallel · Sesame comic shot 4 voiced
const fs=require('fs'),rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.error('FAIL '+m);}};
const s08=rd('08-economy-gear-shop.js'),s20=rd('20-game-core-hud.js'),s28=rd('28-game-combat-enemies.js'),s05=rd('05-assets-audio-loading.js'),s10=rd('10-stages-bosses-story.js');
ok(/const STRICT_LOAD_PARALLEL=12;/.test(s08),'strict parallel = 12');
ok(/const BIG_TOUCH_IFRAME=1\.0,BIG_TOUCH_PUSH=780;/.test(s08),'boss touch constants');
ok(s20.includes('this.load.maxParallelDownloads=typeof STRICT_LOAD_PARALLEL!=="undefined"?STRICT_LOAD_PARALLEL:12;'),'ensureGroup uses strict cap');
const t=s28.slice(s28.indexOf('  touchEnemy(player,e){'));const body=t.slice(0,t.indexOf('\n  mxReset'));
ok(body.includes('const bigTouch=!!(e.isBoss||e.isMini); if(bigTouch)e._bump=1; this.player.iframe=bigTouch?BIG_TOUCH_IFRAME:0.6*HURT_IFRAME_MUL;'),'boss/mini touch i-frame');
ok(body.includes('const kb=bigTouch?BIG_TOUCH_PUSH:260;this.player.setVelocity(Math.cos(ang)*kb,Math.sin(ang)*kb); this.dashTime=0.12;'),'boss/mini touch push, swarm unchanged');
ok(body.indexOf('const bigTouch')<body.indexOf('const kb=bigTouch'),'bigTouch defined before push');
const line='Sesame steps free of the glass, ready to weave the elements into spells.';
ok(s10.includes("'Sesame','"+line+"'"),'s10 caption unchanged');
ok(s05.includes('"vo_story_s10_4":{"url":"assets/audio/acting/vo_story_s10_4.mp3","text":"'+line+'","role":"ruby"'),'s10_4 voice in catalog with exact caption');
ok(fs.existsSync(__dirname+'/../assets/audio/acting/vo_story_s10_4.mp3'),'s10_4 file exists');
if(bad)process.exit(1);console.log('owner-audit-83125: ok');
