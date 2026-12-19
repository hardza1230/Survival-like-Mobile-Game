"""Art order 117 (situation card faces, 50 cells) -> assets/art/sitcards117/*.webp.
Run from repo root: python3 scripts/pack-sitcards117.py
Cells 256 -> 192 (largest on screen ~115 px when a dealt card is enlarged; 2x cap = 230).
Cell order = MANIFEST `cells` (SIT_CARD_ART in src/11 reads them by index).
WebP q80 / alpha 85 (q75 > 150 KB, q65 / alpha 80 when still >= 60 KB), wire-art 2b."""
import hashlib, io, json, os
from PIL import Image

BATCH, CELL = 'sitcards117', 192
SRC, OUT = f'assets/incoming/{BATCH}', f'assets/art/{BATCH}'
rows = json.load(open(f'{SRC}/MANIFEST.json'))
assert [r['key'] for r in rows] == ['sc117_common', 'sc117_rare', 'sc117_epic'], rows
assert sum(len(r['cells']) for r in rows) == 50
os.makedirs(OUT, exist_ok=True)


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
    assert im.size == (r['width'], r['height']) and r['frameCount'] == len(r['cells']), r['key']
    cols, fw = r['columns'], r['frameWidth']
    rws = r['height'] // r['frameHeight']
    out = Image.new('RGBA', (cols * CELL, rws * CELL), (0, 0, 0, 0))
    for i in range(r['frameCount']):
        x, y = i % cols, i // cols
        cell = im.crop((x * fw, y * fw, (x + 1) * fw, (y + 1) * fw)).resize((CELL, CELL), Image.LANCZOS)
        out.paste(cell, (x * CELL, y * CELL))
    n = save(out, f"{OUT}/{r['key']}.webp")
    total += n
    decoded += out.width * out.height * 4
    print(f"{r['key']:14s} {out.width}x{out.height} {r['frameCount']:2d} cells {n:7d} B")
print(f'total {total} B ({total / 1024:.0f} KB) · decoded {decoded / 2**20:.1f} MiB')
