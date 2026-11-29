#!/usr/bin/env python3
"""Pack art order 99 (layered scroll-story opening) → assets/art/scrollstory99/*.webp.
Layers are 720x960 canvases; transparent layers are trimmed to their content and the
offset printed as SS99_BOX for game.js. Black-bg VFX → luminance alpha (max x1.35, unpremultiply)."""
import hashlib, json, os
import numpy as np
from PIL import Image
SRC='assets/incoming/scrollstory99'; OUT='assets/art/scrollstory99'; os.makedirs(OUT, exist_ok=True)
rows=json.load(open(f'{SRC}/MANIFEST.json')); assert len(rows)==38, len(rows)
def save(im,out):
    for q in (80,75):
        im.save(out,'WEBP',quality=q,alpha_quality=85,method=6)
        if os.path.getsize(out)<=150_000: break
    return os.path.getsize(out)
box={}; tot=0; fx=[]
for r in rows:
    p=f"{SRC}/{r['file']}"; b=open(p,'rb').read()
    assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'], r['key']
    im=Image.open(p).convert('RGBA'); out=f"{OUT}/{r['key']}.webp"
    if r['layer']=='fx':
        a=np.asarray(im).astype(np.float32); rgb=a[...,:3]; mx=rgb.max(axis=2); al=np.clip(mx*1.35,0,255)
        un=np.where(al[...,None]>0, np.clip(rgb*255/np.maximum(al[...,None],1),0,255), 0); al=np.where(al<8,0,al)
        im=Image.fromarray(np.dstack([un,al]).astype(np.uint8),'RGBA')
        im=im.resize((im.width//2,im.height//2),Image.LANCZOS)   # soft watercolor VFX: half resolution
        n=save(im,out); fx.append(r)
    elif r['background']=='opaque':
        n=save(im.convert('RGB'),out)
    else:
        bb=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox() or (0,0,1,1)
        x0,y0,x1,y1=bb; x0=max(0,x0-2); y0=max(0,y0-2); x1=min(im.width,x1+2); y1=min(im.height,y1+2)
        n=save(im.crop((x0,y0,x1,y1)),out); box[r['key']]=[x0,y0,x1-x0,y1-y0]
    tot+=n; print(f"{r['key']:22s} {n/1024:6.0f} KB")
print(f'total {tot/1024/1024:.2f} MB')
print('SS99_BOX='+json.dumps(box,separators=(',',':')))
for r in fx: print(f"  {r['key']}:{{url:'assets/art/scrollstory99/{r['key']}.webp',fw:{r['frameWidth']//2},fh:{r['frameHeight']//2},frames:{r['frameCount']},rate:14,anchor:'center'{',loop:true' if r.get('loop') else ''}}},")
