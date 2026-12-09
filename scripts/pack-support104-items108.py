#!/usr/bin/env python3
"""Art orders 104 (Support cut-ins, action sheets, landing dust) + 108 (field items, Grandma dishes, tornado, decoy doll) → WebP.
wire-art §2b: ≤ 2× on-screen size. 104: cut-in 1024×384 → 512×192 (shown ~240×90) · act 12 × 192 → 160 cells (shown ~80) ·
dust 8 × 256×128 → 128×64 cells (shown ~110), luminance alpha. 108: icons 128 → 96 (shown ≤ 48) · doll 160 kept (shown 72 → 144 ≈) ·
tornado 8 × 192 → 160 cells (shown ~130), luminance alpha."""
import hashlib, json, os
import numpy as np
from PIL import Image
JOBS = [('assets/incoming/support104', 'assets/art/support104', 13), ('assets/incoming/items108', 'assets/art/items108', 12)]
def lum(im):
    a = np.asarray(im.convert('RGBA')).astype(np.float32); rgb = a[..., :3]; al = np.minimum(255, rgb.max(axis=2) * 1.35)
    q = 255 / np.maximum(al, 1); out = np.dstack([np.minimum(255, rgb * q[..., None]), al]); out[al < 8] = 0
    return Image.fromarray(out.astype(np.uint8), 'RGBA')
def cells(im, fw, fh, n, cols, nw, nh):
    out = Image.new('RGBA', (nw * cols, nh * ((n + cols - 1) // cols)), (0, 0, 0, 0))
    for i in range(n):
        c = im.crop(((i % cols) * fw, (i // cols) * fh, (i % cols + 1) * fw, (i // cols + 1) * fh)).resize((nw, nh), Image.LANCZOS)
        out.paste(c, ((i % cols) * nw, (i // cols) * nh))
    return out
grand = 0
for src, dst, count in JOBS:
    os.makedirs(dst, exist_ok=True); rows = json.load(open(src + '/MANIFEST.json')); rows = rows if isinstance(rows, list) else rows['assets']
    assert len(rows) == count, (src, len(rows)); total = 0
    for m in rows:
        p = os.path.join(src, m['file']); d = open(p, 'rb').read()
        assert len(d) == m['bytes'] and hashlib.sha256(d).hexdigest() == m['sha256'], m['key']
        im = Image.open(p).convert('RGBA'); assert im.size == (m['width'], m['height']), m['key']
        if m['background'] == 'black': im = lum(im)
        k = m['key']; fw, fh, n, cols = m['frameWidth'], m['frameHeight'], m['frameCount'], m['columns']
        if k.startswith('sup104_cutin_'): im = im.resize((512, 192), Image.LANCZOS)
        elif k.startswith('sup104_act_'): im = cells(im, fw, fh, n, cols, 160, 160)
        elif k == 'sup104_dust': im = cells(im, fw, fh, n, cols, 128, 64)
        elif k.startswith(('ic_fi_', 'ic_gp_')): im = im.resize((96, 96), Image.LANCZOS)
        elif k == 'vfx_fi_tornado': im = cells(im, fw, fh, n, cols, 160, 160)
        out = f'{dst}/{k}.webp'
        def save(q, aq): im.save(out, 'WEBP', quality=q, alpha_quality=aq, method=6); return os.path.getsize(out)
        sz = save(80, 85)
        if sz > 150 * 1024: sz = save(75, 85)
        if sz >= 60 * 1024: sz = save(65, 80)
        total += sz; print(f'{k:22s} {sz // 1024:4d} KB  {im.size[0]}x{im.size[1]}')
    print(f'{dst}: {total / 1024:.0f} KB'); grand += total
print(f'total {grand / 1024:.0f} KB')
