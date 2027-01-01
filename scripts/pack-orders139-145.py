#!/usr/bin/env python3
"""v8.3.296 orders 139, 140, 141, 144, 145 → WebP. Orders 142/143 (town rounds 2-3) are packed when their code lands."""
from PIL import Image
import hashlib, json, os
IN, OUT = 'assets/incoming/', 'assets/art/'
# source folder → (output folder, {key: output cell or full size})
PACK = {
 'gumdrops139': ('gumdrops139', {'ic_lollipop': (128, 128), 'shop_lolli_packs': (128, 128), 'shop_offers': (96, 96)}),
 'town141': ('town', {'town_items': (96, 96), 'town_build': (256, 200), 'town_soil': (128, 96), 'town_ground': (1640, 640), 'town_shop': (780, 84)}),
 'settings144': ('settings144', {'set144_icons': (96, 96)}),
 'power145': ('power145', {'perk145_icons': (64, 64), 'elite145_icons': (64, 64), 'fill145_icons': (96, 96)}),
}
def rows(d):
    m = json.load(open(IN+d+'/MANIFEST.json')); L = m if isinstance(m, list) else next(v for v in m.values() if isinstance(v, list))
    for r in L:
        b = open(IN+d+'/'+os.path.basename(r.get('file') or r['key']+'.png'), 'rb').read()
        assert len(b) == r['bytes'] and hashlib.sha256(b).hexdigest() == r['sha256'], r['key']
    return {r['key']: r for r in L}
total = 0
def save(im, path):
    global total
    os.makedirs(os.path.dirname(path), exist_ok=True); im.save(path, 'WEBP', quality=80, alpha_quality=85, method=6)
    if os.path.getsize(path) >= 60_000: im.save(path, 'WEBP', quality=65, alpha_quality=80, method=6)
    total += os.path.getsize(path); print(path, im.size, os.path.getsize(path))
def cells(d, r):
    im = Image.open(IN+d+'/'+os.path.basename(r.get('file') or r['key']+'.png')).convert('RGBA'); w, h, c = r['frameWidth'], r['frameHeight'], r['columns']
    return [im.crop((i % c*w, i//c*h, i % c*w+w, i//c*h+h)) for i in range(r['frameCount'])], c
for d, (out, keys) in PACK.items():
    R = rows(d); assert set(R) == set(keys), d
    for k, (w, h) in keys.items():
        L, c = cells(d, R[k]); sheet = Image.new('RGBA', (w*c, h*-(-len(L)//c)))
        for i, im in enumerate(L): sheet.paste(im.resize((w, h), Image.LANCZOS), (i % c*w, i//c*h))
        save(sheet, f'{OUT}{out}/{k}.webp')
# 124 cards, one file per stage → one 12-column sheet in MCARDS order
C, R = 128, rows('cards140'); L = [im for i in range(15) for im in cells('cards140', R['mc_s%02d' % i])[0]]; assert len(L) == 124, len(L)
sheet = Image.new('RGBA', (C*12, C*11))
for i, im in enumerate(L): sheet.paste(im.resize((C, C), Image.LANCZOS), (i % 12*C, i//12*C))
save(sheet, OUT+'cards140/mcards.webp'); print('total', total)
