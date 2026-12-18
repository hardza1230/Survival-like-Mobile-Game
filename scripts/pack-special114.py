"""Art order 114 (Fog Wraith / Golden Thief / Shadow Twin) -> assets/art/special114/*.webp.
Run from repo root: python3 scripts/pack-special114.py
Frame sheets keep the delivered frame size and grid (160/192 ~ 2x on-screen 72-100 px).
WebP q80 / alpha 85 (q65 / alpha 80 when the output is still >= 60 KB), wire-art 2b."""
import hashlib, io, json, os
from PIL import Image

BATCH, COUNT = 'special114', 9
SRC, OUT = f'assets/incoming/{BATCH}', f'assets/art/{BATCH}'
rows = json.load(open(f'{SRC}/MANIFEST.json'))
assert len(rows) == COUNT, len(rows)
os.makedirs(OUT, exist_ok=True)


def save(im, path):
    for q, aq in ((80, 85), (75, 85), (65, 80)):
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=q, alpha_quality=aq, method=6)
        data = buf.getvalue()
        if (q == 80 and len(data) <= 150000 and len(data) < 60000) or (q == 75 and len(data) < 60000):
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
    assert r['frameWidth'] * r['columns'] == r['width'], r['key']
    n = save(im, f"{OUT}/{r['key']}.webp")
    total += n
    decoded += im.width * im.height * 4
    print(f"{r['key']:30s} {im.width}x{im.height} {r['frameCount']:2d}f {n:7d} B")
print(f'total {total} B ({total / 1024:.0f} KB) · decoded {decoded / 2**20:.1f} MiB')
