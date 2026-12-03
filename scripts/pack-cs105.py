#!/usr/bin/env python3
"""Order 105 — Combat Situations (30 new) + Side Missions (Mirror Path, Last Light, Golem Ready) -> assets/art/cs105/ (WebP).
Black VFX -> luminance alpha (max * 1.35, unpremultiplied). Preserves exact frame grids."""
import hashlib, json, os
import numpy as np
from PIL import Image

SRC = 'assets/incoming/cs105'
DST = 'assets/art/cs105'
os.makedirs(DST, exist_ok=True)

rows = json.load(open(f'{SRC}/MANIFEST.json', encoding='utf-8'))
assert len(rows) == 9, len(rows)

tot = 0
out = []
for r in rows:
    p = f"{SRC}/{r['file']}"
    b = open(p, 'rb').read()
    assert len(b) == r['bytes'] and hashlib.sha256(b).hexdigest() == r['sha256'], r['key']
    im = Image.open(p).convert('RGBA')
    fw, fh = r['frameWidth'], r['frameHeight']
    if r['background'] == 'black':
        a = np.asarray(im).astype(np.float32)
        rgb = a[..., :3]
        al = np.minimum(255, rgb.max(-1) * 1.35)
        q = 255 / np.maximum(al, 1)
        rgb = np.minimum(255, rgb * q[..., None])
        al[al < 8] = 0
        rgb[al == 0] = 0
        im = Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), 'RGBA')
    dst = f"{DST}/{r['key']}.webp"
    im.save(dst, 'WEBP', quality=82, alpha_quality=86, method=6)
    if os.path.getsize(dst) > 150 * 1024:
        im.save(dst, 'WEBP', quality=75, alpha_quality=85, method=6)
    s = os.path.getsize(dst)
    tot += s
    out.append((r['key'], im.width, im.height, fw, fh, r['frameCount'], r['loop'], s))

for o in out:
    print(*o[:7], o[7] // 1024, 'KB')
print('total', tot // 1024, 'KB · decoded', round(sum(o[1] * o[2] * 4 for o in out) / 2**20, 2), 'MiB')
