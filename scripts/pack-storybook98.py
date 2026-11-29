#!/usr/bin/env python3
"""Pack art order 98 (storybook opening) → assets/art/storybook98/*.webp.
Story pages are shown ~360x480 → 2x = 720x960. Paper tile 512. UI pieces keep size."""
import hashlib, json, os
from PIL import Image
SRC='assets/incoming/storybook98'; OUT='assets/art/storybook98'
os.makedirs(OUT, exist_ok=True)
rows=json.load(open(f'{SRC}/MANIFEST.json'))
assert len(rows)==17, len(rows)
SIZE={'sb_paper':(512,512),'sb_frame':(720,960),'sb_divider':(512,64),'sb_dropcap_bg':(160,160)}
tot=0; dec=0
for r in rows:
    p=f"{SRC}/{r['file']}"; b=open(p,'rb').read()
    assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'], r['key']
    im=Image.open(p); alpha=r['background']=='transparent'
    im=im.convert('RGBA' if alpha else 'RGB')
    sz=SIZE.get(r['key'],(720,960))
    if im.size!=sz: im=im.resize(sz, Image.LANCZOS)
    out=f"{OUT}/{r['key']}.webp"
    for q in (80,75):
        im.save(out,'WEBP',quality=q,alpha_quality=85,method=6)
        if os.path.getsize(out)<=150_000: break
    n=os.path.getsize(out); tot+=n; dec+=sz[0]*sz[1]*4
    print(f"{r['key']:14s} {sz[0]}x{sz[1]} q{q} {n/1024:.0f} KB")
print(f'total {tot/1024/1024:.2f} MB · decoded {dec/1024/1024:.1f} MiB (all at once; loaded per page)')
