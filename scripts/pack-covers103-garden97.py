#!/usr/bin/env python3
"""Order 103 covers (overwrite the old files at the same paths/keys) + order 97 Mochi Garden → assets/art/garden97/."""
import hashlib, json, os
from PIL import Image
def rows(b):
    m=json.load(open(f'assets/incoming/{b}/MANIFEST.json'))
    for r in m:
        d=open(f"assets/incoming/{b}/{r['file']}",'rb').read(); assert len(d)==r['bytes'] and hashlib.sha256(d).hexdigest()==r['sha256'],r['key']
    return m
def save(im,dst):
    im.save(dst,'WEBP',quality=80,alpha_quality=85,method=6)
    if os.path.getsize(dst)>150*1024: im.save(dst,'WEBP',quality=75,alpha_quality=85,method=6)
    print(dst,im.size,os.path.getsize(dst)//1024,'KB')
OUT={'chapter1_cover':('assets/ui/chapter1_cover.webp',(768,512)),'chapter2_cover':('assets/ui/chapter2_cover.webp',(1152,768)),'chapter3_cover':('assets/art/menu_stage_cards/chapter3_cover.webp',(768,512)),'story_final_hunger':('assets/story/final_hunger.webp',(1152,768))}
for r in rows('covers103'):
    dst,sz=OUT[r['replaces']]; save(Image.open('assets/incoming/covers103/'+r['file']).convert('RGB').resize(sz,Image.LANCZOS),dst)
os.makedirs('assets/art/garden97',exist_ok=True)
FW={'gd97_helpers':64,'gd97_cards':384,'gd97_camp':64,'tile_garden':96}
for r in rows('mochi_garden97'):
    im=Image.open('assets/incoming/mochi_garden97/'+r['file']); im=im.convert('RGB' if r['background']=='opaque' else 'RGBA'); k=FW[r['key']]/r['frameWidth']
    if k!=1: im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    save(im,f"assets/art/{'menu_buttons' if r['key']=='tile_garden' else 'garden97'}/{r['key']}.webp")
