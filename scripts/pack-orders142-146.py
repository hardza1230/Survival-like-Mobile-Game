#!/usr/bin/env python3
"""v8.3.298 orders 142, 146 (Mochi town round 2) → WebP."""
from PIL import Image
import hashlib, json, os
IN, OUT = 'assets/incoming/', 'assets/art/'
# source folder → (output folder, {key: output cell or full size})
PACK = {
 'town142': ('town', {'town2_items': (96, 96), 'town2_tree': (168, 210), 'town2_build': (256, 200), 'town2_bee': (48, 48), 'town2_road': (780, 320), 'town2_ground': (1640, 640)}),
 'town146': ('town', {'town2_plots': (256, 200), 'town2_stops': (192, 192), 'town2_cart_run': (256, 200), 'town2_petals': (192, 192), 'town2_smoke': (64, 96)}),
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
print('total', total)
