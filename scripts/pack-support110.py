#!/usr/bin/env python3
"""Order 110 — support fight shots (6 heroes) + Cocoa hit → assets/art/support110/ (WebP).
Black VFX → luminance alpha (max ×1.35, unpremultiplied). Shots shown ~28 px → packed 32 px/frame; hit ~56 px → 112 px/frame."""
import hashlib, json, os
import numpy as np
from PIL import Image
SRC='assets/incoming/support110'; DST='assets/art/support110'; os.makedirs(DST,exist_ok=True)
rows=json.load(open(f'{SRC}/MANIFEST.json')); assert len(rows)==7,len(rows)
tot=0;dec=0
for r in rows:
  p=f"{SRC}/{r['file']}";b=open(p,'rb').read(); assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'],r['key']
  assert r['frameCount']==6 and r['columns']==3, r['key']
  im=Image.open(p).convert('RGBA'); fw=r['frameWidth']; t=32 if 'shot' in r['key'] else 112
  k=t/fw; im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
  a=np.asarray(im).astype(np.float32); rgb=a[...,:3]; al=np.minimum(255,rgb.max(-1)*1.35); q=255/np.maximum(al,1)
  rgb=np.minimum(255,rgb*q[...,None]); al[al<8]=0; rgb[al==0]=0
  im=Image.fromarray(np.dstack([rgb,al]).astype(np.uint8),'RGBA')
  dst=f"{DST}/{r['key']}.webp"; im.save(dst,'WEBP',quality=80,alpha_quality=85,method=6)
  s=os.path.getsize(dst); tot+=s; dec+=im.width*im.height*4
  print(r['key'],im.size,'frame',t,s//1024,'KB')
print('total',tot//1024,'KB · decoded',round(dec/2**20,3),'MiB')
