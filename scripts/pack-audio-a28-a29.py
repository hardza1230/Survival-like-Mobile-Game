#!/usr/bin/env python3
"""A28 support moves/wheel/Escort (9 SFX) + natural-speed Ruby re-voice (10) · A29 redo of A25/A26/A27 SFX (41, same keys, overwrite)
· A27 part D support unlock (1 SFX + 2 voices). Voices 48k mono → assets/audio/acting · SFX 64k mono. Takes/ and reference/ are not shipped.
Writes /tmp/a28cat.json (A07_CATALOG rows for the voices)."""
import hashlib, json, os, subprocess
B={'audio_a28':19,'audio_a29':41,'audio_a27/support':3}; cat={}; total=0
def sfx_dir(k):
    for p in ('a25','a26','a27','a28'):
        if k.startswith('sfx_'+p+'_'): return 'assets/audio/sfx/'+p
    raise SystemExit('unknown key '+k)
for b,n in B.items():
    src='assets/incoming/'+b; rows=json.load(open(src+'/MANIFEST.json')); assert len(rows)==n,(b,len(rows))
    for r in rows:
        p=os.path.join(src,r['file']); d=open(p,'rb').read(); assert len(d)==r['bytes'] and hashlib.sha256(d).hexdigest()==r['sha256'],r['key']
        vo=r['key'].startswith('vo_'); out='assets/audio/acting' if vo else sfx_dir(r['key'])
        os.makedirs(out,exist_ok=True); dst=f"{out}/{r['key']}.mp3"
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-b:a','48k' if vo else '64k','-ar','44100','-map_metadata','-1',dst],check=True); total+=os.path.getsize(dst)
        if vo: cat[r['key']]={'url':dst,'text':r['text'],'role':r.get('role','ruby'),'duration':int(r.get('durationMs') or r['duration'])}
print(sum(B.values()),'files',f'{total/1024:.0f} KB',len(cat),'voices')
json.dump(cat,open('/tmp/a28cat.json','w'),ensure_ascii=False,separators=(',',':'))
