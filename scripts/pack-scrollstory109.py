#!/usr/bin/env python3
"""Order 109 — redrawn opening panel 3 layers (ss_p03_people / ss_p03_mochi) → same WebP paths as order 99.
Trim transparent edges (same as pack-scrollstory99.py) and print the new SS99_BOX rows."""
import hashlib, json, os
from PIL import Image
SRC='assets/incoming/scrollstory109'; OUT='assets/art/scrollstory99'
rows=json.load(open(f'{SRC}/MANIFEST.json')); assert len(rows)==2, len(rows)
box={}
for r in rows:
    p=f"{SRC}/{r['file']}"; b=open(p,'rb').read()
    assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'], r['key']
    im=Image.open(p).convert('RGBA'); assert im.size==(720,960), im.size
    bb=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox() or (0,0,1,1)
    x0,y0,x1,y1=bb; x0=max(0,x0-2); y0=max(0,y0-2); x1=min(im.width,x1+2); y1=min(im.height,y1+2)
    out=f"{OUT}/{r['key']}.webp"; c=im.crop((x0,y0,x1,y1))
    for q in (80,75):
        c.save(out,'WEBP',quality=q,alpha_quality=85,method=6)
        if os.path.getsize(out)<=150_000: break
    box[r['key']]=[x0,y0,x1-x0,y1-y0]; print(f"{r['key']:16s} {os.path.getsize(out)/1024:6.0f} KB")
print(json.dumps(box,separators=(',',':')))
