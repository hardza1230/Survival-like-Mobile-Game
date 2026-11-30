#!/usr/bin/env python3
"""Pack art orders 101 + 102 (cinematic story layers C1–C3, ending, Delve) → assets/art/cinestory101|102/*.webp.
Same pipeline as pack-scrollstory99.py: transparent layers trimmed (offset → CF_BOX), black VFX → luminance alpha at half resolution.
Writes scripts/cinestory_meta.json (boxes, layer lists, fx) for the scene table in src/10."""
import hashlib, json, os
import numpy as np
from PIL import Image
def save(im,out):
    for q in (80,75):
        im.save(out,'WEBP',quality=q,alpha_quality=85,method=6)
        if os.path.getsize(out)<=150_000: break
    return os.path.getsize(out)
box={}; meta={'layers':[],'fx':[]}; tot=0
for b,n in (('cinestory101',40),('cinestory102',48)):
    SRC='assets/incoming/'+b; OUT='assets/art/'+b; os.makedirs(OUT,exist_ok=True)
    rows=json.load(open(f'{SRC}/MANIFEST.json')); assert len(rows)==n,(b,len(rows))
    for r in rows:
        p=f"{SRC}/{r['file']}"; d=open(p,'rb').read(); assert len(d)==r['bytes'] and hashlib.sha256(d).hexdigest()==r['sha256'],r['key']
        im=Image.open(p).convert('RGBA'); out=f"{OUT}/{r['key']}.webp"
        if r['layer']=='fx':
            a=np.asarray(im).astype(np.float32); rgb=a[...,:3]; mx=rgb.max(axis=2); al=np.clip(mx*1.35,0,255)
            un=np.where(al[...,None]>0,np.clip(rgb*255/np.maximum(al[...,None],1),0,255),0); al=np.where(al<8,0,al)
            im=Image.fromarray(np.dstack([un,al]).astype(np.uint8),'RGBA').resize((im.width//2,im.height//2),Image.LANCZOS)
            sz=save(im,out); meta['fx'].append({'key':r['key'],'url':out,'fw':r['frameWidth']//2,'fh':r['frameHeight']//2,'frames':r['frameCount'],'loop':bool(r.get('loop'))})
        elif r['background']=='opaque': sz=save(im.convert('RGB'),out)
        else:
            bb=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox() or (0,0,1,1)
            x0,y0,x1,y1=bb; x0=max(0,x0-2); y0=max(0,y0-2); x1=min(im.width,x1+2); y1=min(im.height,y1+2)
            sz=save(im.crop((x0,y0,x1,y1)),out); box[r['key']]=[x0,y0,x1-x0,y1-y0]
        if r['layer']!='fx': meta['layers'].append({k:r.get(k) for k in ('key','scene','panel','layer','order','pairOf')}|{'url':out})
        tot+=sz
print(f'total {tot/1024/1024:.2f} MB')
meta['box']=box; json.dump(meta,open('scripts/cinestory_meta.json','w'),indent=0)
