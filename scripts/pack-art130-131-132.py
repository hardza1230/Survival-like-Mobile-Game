#!/usr/bin/env python3
"""Pack art orders 130 (Playstyle icons), 131 group D (Dream Gate frame + zone gate) and 132 (story map walls, delivered stages).
Rows that have no code yet (131 dreams, 134 materials) stay in assets/incoming until their systems are approved. Sources are verified, never edited."""
import hashlib, io, json, os, re
from PIL import Image

D131 = {'dr_gate_frame', 'dr_zone_gate'}
total = decoded = 0


def size(k, im):
    if k.startswith('ps118_'):
        return 96 if '_field_' in k else 160
    if k == 'dr_gate_frame':
        return 520
    if k == 'dr_zone_gate' or k.endswith('_gate'):
        return im.width
    if k.endswith('_wall') or k.endswith('_edge'):
        return 256
    return im.width  # _set: 256 px frames, shown 80-130 px


for batch, out in (('playstyle130', 'playstyle118'), ('dream131', 'dream131'), ('story_maps132', 'story_maps132')):
    for r in json.load(open(f'assets/incoming/{batch}/MANIFEST.json')):
        k = r['key']
        if batch == 'dream131' and k not in D131:
            continue
        raw = open(f'assets/incoming/{batch}/{k}.png', 'rb').read()
        assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], k
        im = Image.open(io.BytesIO(raw))
        opaque = r['background'] == 'opaque'
        im = im.convert('RGB' if opaque else 'RGBA')
        w = size(k, im)
        if w != im.width:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        os.makedirs(f'assets/art/{out}', exist_ok=True)
        p = f'assets/art/{out}/{k}.webp'
        b = io.BytesIO()
        im.save(b, 'WEBP', quality=80, alpha_quality=85, method=6)
        if b.tell() >= 60000:
            b = io.BytesIO()
            im.save(b, 'WEBP', quality=65, alpha_quality=80, method=6)
        open(p, 'wb').write(b.getvalue())
        total += b.tell()
        decoded += im.width * im.height * 4
        print(f"  {k}:'{p}',")
print(f'total {total / 1e3:.0f} KB, decoded {decoded / 1048576:.1f} MiB')
