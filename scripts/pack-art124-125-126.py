"""Art orders 124 (mission charms), 125 (Upgrade Forge), 126 (mission popups) -> game WebP.
Run from repo root: python3 scripts/pack-art124-125-126.py
- charms: pieces 256 -> 64, charms 256 -> 96 · forge: hammer 300, anvil 480, background 720x1560, VFX luminance alpha (384 -> 288 per frame)
- popups: header scenes 1024x448 -> 720x315, icons 256 -> 96
- pop126_frame: 2 cells of 256 (full frame / border only, to lay over the header scene) · pop126_card: 3 cells trimmed to the plate, 288x120
WebP q80 / alpha 85 (q75 above 150 KB, q65 / alpha 80 from 60 KB), wire-art 2b."""
import hashlib, io, json, os
from collections import deque
import numpy as np
from PIL import Image

BATCH = {'charms124': 16, 'upgrade125': 7, 'mission_popup126': 31}


def save(im, path):
    for q, aq in ((80, 85), (75, 85), (65, 80)):
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=q, alpha_quality=aq, method=6)
        if len(buf.getvalue()) < 60000:
            break
    open(path, 'wb').write(buf.getvalue())
    return len(buf.getvalue())


def lum_alpha(im):
    a = np.asarray(im.convert('RGB')).astype(float)
    al = np.clip(a.max(2) * 1.35, 0, 255)
    al[al < 8] = 0
    rgb = np.where(al[..., None] > 0, np.clip(a * 255 / np.maximum(al, 1)[..., None], 0, 255), 0)
    return Image.fromarray(np.dstack([rgb, al]).astype(np.uint8), 'RGBA')


def border_only(im):
    """Remove the dark middle (connected to the centre), keep border and flowers."""
    a = np.asarray(im).copy()
    dark = a[..., :3].max(2) < 96
    h, w = dark.shape
    seen, q = np.zeros((h, w), bool), deque([(h // 2, w // 2)])
    while q:
        y, x = q.popleft()
        if 0 <= y < h and 0 <= x < w and dark[y, x] and not seen[y, x]:
            seen[y, x] = True
            q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    a[seen] = 0
    return Image.fromarray(a, 'RGBA')


def convert(key, im):
    L = Image.LANCZOS
    if key.startswith('ch124_'):
        n = 64 if '_frag_' in key else 96
        return im.resize((n, n), L)
    if key == 'up125_hammer':
        return im.resize((300, 300), L)
    if key == 'up125_anvil':
        return im.resize((480, 240), L)
    if key == 'up125_bg':
        return im.convert('RGB').resize((720, 1560), L)
    if key.startswith('vfx_up125_'):
        im = lum_alpha(im)
        return im.resize((1152, 864), L) if im.width == 1536 else im
    if key == 'pop126_frame':
        out = Image.new('RGBA', (512, 256))
        out.paste(im.resize((256, 256), L), (0, 0))
        out.paste(border_only(im).resize((256, 256), L), (256, 0))
        return out
    if key == 'pop126_card':
        out = Image.new('RGBA', (864, 120))
        for i in range(3):
            c = im.crop((i * 384, 0, i * 384 + 384, 160))
            c = c.crop(c.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox())
            out.paste(c.resize((288, 120), L), (i * 288, 0))
        return out
    if im.width == 1024:
        return im.convert('RGB').resize((720, 315), L)
    return im.resize((96, 96), L)


total = dec = 0
for batch, count in BATCH.items():
    src, dst = f'assets/incoming/{batch}', f'assets/art/{batch}'
    os.makedirs(dst, exist_ok=True)
    rows = json.load(open(f'{src}/MANIFEST.json'))
    rows = rows if isinstance(rows, list) else rows['assets'] if 'assets' in rows else rows['files']
    assert len(rows) == count, (batch, len(rows))
    for r in rows:
        data = open(f"{src}/{os.path.basename(r['file'])}", 'rb').read()
        assert len(data) == r['bytes'] and hashlib.sha256(data).hexdigest() == r['sha256'], r['key']
        im = convert(r['key'], Image.open(io.BytesIO(data)).convert('RGBA'))
        n = save(im, f"{dst}/{r['key']}.webp")
        total += n
        dec += im.width * im.height * 4
        print(f"{r['key']:26} {im.width}x{im.height} {n}")
print(f'total {total / 1e6:.2f} MB WebP, {dec / 1048576:.1f} MiB decoded')
