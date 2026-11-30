#!/usr/bin/env python3
"""A24 story draft-4 voices (26 · overwrite assets/audio/acting) + A26 Taro zap (6) + A27 opening/pick/garden (24) · voices 48k mono · SFX 64k mono.
Prints ready A07_CATALOG JSON for the voice rows."""
import hashlib, json, os, subprocess
B={'audio_story4':26,'audio_a26':6,'audio_a27':24}; cat={}; total=0
for b,n in B.items():
    src='assets/incoming/'+b; rows=json.load(open(src+'/MANIFEST.json')); assert len(rows)==n,(b,len(rows))
    for r in rows:
        p=os.path.join(src,r['file']); d=open(p,'rb').read(); assert len(d)==r['bytes'] and hashlib.sha256(d).hexdigest()==r['sha256'],r['key']
        vo=r['key'].startswith('vo_'); out='assets/audio/acting' if vo else 'assets/audio/sfx/'+('a26' if b=='audio_a26' else 'a27')
        os.makedirs(out,exist_ok=True); dst=f"{out}/{r['key']}.mp3"
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-b:a','48k' if vo else '64k','-ar','44100',dst],check=True); total+=os.path.getsize(dst)
        if vo: cat[r['key']]={'url':dst,'text':r['text'],'role':r.get('role','ruby'),'duration':int(r.get('durationMs') or r['duration'])}
print(sum(B.values()),'files',f'{total/1024:.0f} KB')
json.dump(cat,open('/tmp/a24cat.json','w'),ensure_ascii=False,separators=(',',':'))
