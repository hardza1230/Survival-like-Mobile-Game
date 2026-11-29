#!/usr/bin/env python3
"""A25 — support assist, mission cards, side objects: 17 SFX (64k mono) + 6 voices (48k mono) → assets/audio/sfx/a25/."""
import hashlib, json, os, subprocess
SRC='assets/incoming/audio_a25'; DST='assets/audio/sfx/a25'
rows=json.load(open(f'{SRC}/MANIFEST.json')); assert len(rows)==23,len(rows)
os.makedirs(DST,exist_ok=True); total=0
for r in rows:
    p=os.path.join(SRC,r['file']); b=open(p,'rb').read()
    assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'],r['key']
    dst=os.path.join(DST,r['key']+'.mp3'); br='48k' if r['key'].startswith('vo_') else '64k'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-b:a',br,'-ar','44100',dst],check=True)
    total+=os.path.getsize(dst)
print(len(rows),'files',f'{total/1024:.0f} KB')
