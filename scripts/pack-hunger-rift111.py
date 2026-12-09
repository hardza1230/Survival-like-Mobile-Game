#!/usr/bin/env python3
"""Art order 111 Hunger Rift → assets/art/hunger_rift111/*.webp (wire-art §2b).
Bosses 4 (8 × 320 cells, shown ~230 px) · icons 8 × 96 · floors 4 × 512 tiles (shown at 0.8) · honey pool 256 ·
lava 12 / shard 8 / roots 8 × 192 on black → luminance alpha · Rift header 720×240 (shown 360×120). Sizes are ≤ 2× on screen, so no resize."""
import hashlib, json, os
import numpy as np
from PIL import Image
SRC = 'assets/incoming/hunger_rift111'; DST = 'assets/art/hunger_rift111'
os.makedirs(DST, exist_ok=True)
rows = json.load(open(SRC + '/MANIFEST.json')); assert len(rows) == 14, len(rows)
total = dec = 0
for m in rows:
    p = os.path.join(SRC, m['file']); d = open(p, 'rb').read()
    assert len(d) == m['bytes'] and hashlib.sha256(d).hexdigest() == m['sha256'], m['key']
    im = Image.open(p); assert im.size == (m['width'], m['height']), m['key']
    if m['background'] == 'opaque': im = im.convert('RGB')
    else:
        im = im.convert('RGBA')
        if m['background'] == 'black':
            a = np.asarray(im).astype(np.float32); rgb = a[..., :3]; al = np.minimum(255, rgb.max(axis=2) * 1.35)
            q = 255 / np.maximum(al, 1); out = np.dstack([np.minimum(255, rgb * q[..., None]), al]); out[al < 8] = 0
            im = Image.fromarray(out.astype(np.uint8), 'RGBA')
    dst = f"{DST}/{m['key']}.webp"
    def save(q, aq):
        kw = dict(quality=q, method=6)
        if im.mode == 'RGBA': kw['alpha_quality'] = aq
        im.save(dst, 'WEBP', **kw); return os.path.getsize(dst)
    n = save(80, 85)
    if n > 150 * 1024: n = save(75, 85)
    if n >= 60 * 1024: n = save(65, 80)
    total += n; dec += m['width'] * m['height'] * 4
    print(f"{m['key']:20s} {n // 1024:4d} KB  {m['width']}x{m['height']}  {m['frameCount']}f {m['background']}")
print(f'total {total / 1024:.0f} KB shipped · decoded {dec / 1048576:.1f} MiB (one colour in a run ≈ {(1280*640+512*512+768*576)*4/1048576:.1f} MiB max)')
