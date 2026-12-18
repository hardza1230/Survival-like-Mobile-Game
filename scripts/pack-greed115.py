"""Art order 115 (Greed cards + Cursed Oath) -> assets/art/greed115/*.webp.
Run from repo root: python3 scripts/pack-greed115.py
- 7 card icons 256 -> 128 (card art ~60 px) · HUD icon 64 -> 36 (shown ~18 px)
- 3 VFX sheets on black -> luminance alpha (max channel x1.35, unpremultiplied, < 8 transparent), NORMAL blend in game
WebP q80 / alpha 85 (q65 / alpha 80 when the output is still >= 60 KB), wire-art 2b."""
import hashlib, io, json, os
import numpy as np
from PIL import Image

BATCH, COUNT = 'greed115', 11
SRC, OUT = f'assets/incoming/{BATCH}', f'assets/art/{BATCH}'
rows = json.load(open(f'{SRC}/MANIFEST.json'))
assert len(rows) == COUNT, len(rows)
os.makedirs(OUT, exist_ok=True)
SIZE = {'gr115_hud_greed': 36}


def lum_alpha(im):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    al = np.minimum(255, a.max(axis=2) * 1.35)
    q = np.where(al >= 8, 255 / np.maximum(al, 1), 0)[..., None]
    rgb = np.minimum(255, a * q)
    al = np.where(al >= 8, al, 0)
    return Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), 'RGBA')


def save(im, path):
    for q, aq in ((80, 85), (75, 85), (65, 80)):
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=q, alpha_quality=aq, method=6)
        data = buf.getvalue()
        if len(data) < 60000:
            break
    open(path, 'wb').write(data)
    return len(data)


total = decoded = 0
for r in rows:
    path = f"{SRC}/{os.path.basename(r['file'])}"
    raw = open(path, 'rb').read()
    assert len(raw) == r['bytes'] and hashlib.sha256(raw).hexdigest() == r['sha256'], r['key']
    im = Image.open(path).convert('RGBA')
    assert im.size == (r['width'], r['height']), r['key']
    k = r['key']
    if r.get('background') == 'black':
        im = lum_alpha(im)
    elif r['frameCount'] == 1:
        s = SIZE.get(k, 128)
        im = im.resize((s, s), Image.LANCZOS)
    n = save(im, f'{OUT}/{k}.webp')
    total += n
    decoded += im.width * im.height * 4
    print(f'{k:24s} {im.width}x{im.height} {r["frameCount"]:2d}f {n:7d} B')
print(f'total {total} B ({total / 1024:.0f} KB) · decoded {decoded / 2**20:.1f} MiB')
