// v8.3.57 order 100 + A25: support badges/VFX, danger card frame, side-object beacon, card/support/side sounds
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');const s=fs.readFileSync('game.js','utf8');
for(const [dir,n] of [['assets/incoming/support100',21],['assets/incoming/audio_a25',23]]){ const m=JSON.parse(fs.readFileSync(dir+'/MANIFEST.json','utf8')); assert.equal(m.length,n,dir);
  for(const r of m){ const b=fs.readFileSync(dir+'/'+r.file); assert.equal(b.length,r.bytes,r.key); assert.equal(crypto.createHash('sha256').update(b).digest('hex'),r.sha256,r.key);
    const out=dir.includes('audio')?'assets/audio/sfx/a25/'+r.key+'.mp3':'assets/art/support100/'+r.key+'.webp'; assert(fs.existsSync(out),out); if(!dir.includes('audio'))assert.equal(fs.readFileSync(out).slice(0,4).toString(),'RIFF',out);
    assert(s.includes("'"+out+"'"),'literal url '+out); } }
assert(s.includes("if(/^(?:sup100|cb100|so100)_/.test(k))return 'stage';"),'stage-lazy, not boot');
assert(s.includes("'cb100_danger_frame','cb100_danger_flip'")&&s.includes("if(idx<5)keys.push('so100_beacon','so100_ping');")&&s.includes("keys.push('sup100_badge_'+su,'sup100_call'"),'stage art keys (support only for the chosen hero)');
assert(s.includes("bk=this.supArt('sup100_badge_',id),img=cut?ui(this.add.image(mx(0),by,ck).setOrigin(mir?1:0,.5).setFlipX(mir).setDisplaySize(bh*1.55*512/192,bh*1.55).setDepth(99992)):this.textures.exists(bk)?ui(this.add.image(mx(W*.22),by,bk)"),'v8.3.63 badge in the support cut-in (char sprite fallback)');
assert(s.includes("Sfx.playFile?.('vo_a25_sup_'+id,.55,1)")&&s.includes("VoiceActing.busy?.()"),'voice every assist, not over Ruby');
assert(s.includes("if(this.realTex?.('cb100_danger_frame')&&this.bpAnim?.('cb100_danger_frame'))"),'danger frame art with graphics fallback');
assert(s.includes("snd(danger(i)?'sfx_a25_card_danger':'sfx_a25_card_flip_'+(i%3+1))"),'card sounds');
assert(s.includes("this.add.sprite(x,y+40,'so100_beacon',0)")&&s.includes("'sfx_a25_side_ping'")&&s.includes("'sfx_a25_side_found'"),'side beacon + sounds');
console.log('support100 art ok');
