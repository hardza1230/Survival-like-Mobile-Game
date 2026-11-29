#!/usr/bin/env python3
"""Order 100 — Support badges/assist VFX, danger card frame, side-object beacon → assets/art/support100/ (WebP).
Black VFX → luminance alpha (max ×1.35, unpremultiplied). Frames scaled to ≤2× on-screen size."""
import hashlib, json, os
import numpy as np
from PIL import Image
SRC='assets/incoming/support100'; DST='assets/art/support100'; os.makedirs(DST,exist_ok=True)
rows=json.load(open(f'{SRC}/MANIFEST.json')); assert len(rows)==21,len(rows)
# target frame width (on-screen ×2)
FW={'badge':96,'sup100_call':192,'sup100_hit_momo':144,'sup100_hit_mint':112,'sup100_hit_taro':112,'sup100_hit_yuzu':112,'sup100_hit_sesame':160}
tot=0;out=[]
for r in rows:
  p=f"{SRC}/{r['file']}";b=open(p,'rb').read(); assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'],r['key']
  im=Image.open(p).convert('RGBA'); fw,fh=r['frameWidth'],r['frameHeight']
  t=FW.get('badge' if 'badge' in r['key'] else r['key'])
  if t and t<fw: k=t/fw; im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); fw=round(fw*k); fh=round(fh*k)
  if r['background']=='black':
    a=np.asarray(im).astype(np.float32); rgb=a[...,:3]; al=np.minimum(255,rgb.max(-1)*1.35); q=255/np.maximum(al,1)
    rgb=np.minimum(255,rgb*q[...,None]); al[al<8]=0; rgb[al==0]=0
    im=Image.fromarray(np.dstack([rgb,al]).astype(np.uint8),'RGBA')
  dst=f"{DST}/{r['key']}.webp"; im.save(dst,'WEBP',quality=80,alpha_quality=85,method=6)
  if os.path.getsize(dst)>150*1024: im.save(dst,'WEBP',quality=75,alpha_quality=85,method=6)
  s=os.path.getsize(dst); tot+=s; out.append((r['key'],im.width,im.height,fw,fh,r['frameCount'],r['loop'],s))
for o in out: print(*o[:7],o[7]//1024,'KB')
print('total',tot//1024,'KB · decoded',sum(o[1]*o[2]*4 for o in out)/2**20,'MiB')
