"""Art order 112 (side missions, theme redo) -> WebP at the old paths, keys unchanged.
Run from repo root: python3 scripts/pack-side112.py
- side_a_icons: 480x480 (80 px cells) -> 240x240 (40 px cells, src/04 frame:40 kept) · cell 27 is drawn here (candy-wrapper dashed frame, order group F)
- sc_purify / sc_portal: black background -> luminance alpha (max channel x1.35, unpremultiplied), NORMAL blend in sideCFx
- everything else: same size, WebP q80 (q65 / alpha 80 when the output is still >= 60 KB)
"""
import hashlib, io, json, math, os
from PIL import Image, ImageDraw

SRC = 'assets/incoming/side112'
OUT = {'side_a_': 'assets/art/side_a', 'sb_': 'assets/art/side_b', 'sc_': 'assets/art/side_c'}
rows = json.load(open(f'{SRC}/MANIFEST.json'))
assert len(rows) == 19, len(rows)


def out_path(key):
    for p, d in OUT.items():
        if key.startswith(p):
            return f'{d}/{key}.webp'
    raise KeyError(key)


def lum_alpha(im):
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, _ = px[x, y]
            al = min(255, int(max(r, g, b) * 1.35))
            if al < 8:
                px[x, y] = (0, 0, 0, 0)
                continue
            q = 255 / al
            px[x, y] = (min(255, int(r * q)), min(255, int(g * q)), min(255, int(b * q)), al)
    return im


def wrapper_cell(size=80, ss=4):
    """Empty-slot frame: soft dashed cream/brown candy wrapper (round body + two twisted ends)."""
    S = size * ss
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    cx, cy, r = S / 2, S / 2, S * .25
    col, w = (236, 214, 176, 235), int(S * .035)
    shadow = (92, 58, 40, 150)

    def dashed_arc(off, c):
        n = 14
        for i in range(n):
            a0, a1 = i * 360 / n + 4, i * 360 / n + 360 / n * .62
            d.arc([cx - r + off, cy - r + off, cx + r + off, cy + r + off], a0, a1, fill=c, width=w)

    def wing(sign, off, c):
        x0 = cx + sign * r * .95
        x1 = cx + sign * S * .46
        pts = [(x0 + off, cy - r * .28 + off), (x1 + off, cy - r * .78 + off), (x1 - sign * S * .03 + off, cy + off),
               (x1 + off, cy + r * .78 + off), (x0 + off, cy + r * .28 + off)]
        for i in range(len(pts) - 1):
            a, b = pts[i], pts[i + 1]
            for t in range(3):  # dashed edge: 3 dashes per segment
                t0, t1 = t / 3 + .04, t / 3 + .22
                d.line([(a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0),
                        (a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1)], fill=c, width=w)
        tw = [(x0 + off, cy - r * .28 + off), (x0 + sign * S * .03 + off, cy + off), (x0 + off, cy + r * .28 + off)]
        d.line(tw, fill=c, width=w)

    for off, c in ((ss * 2, shadow), (0, col)):
        dashed_arc(off, c)
        wing(-1, off, c)
        wing(1, off, c)
    return im.resize((size, size), Image.LANCZOS)


def save(im, path):
    data = None
    for q, aq in ((80, 85), (65, 80)):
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
    key = r['key']
    if r.get('background') == 'black':
        im = lum_alpha(im)
    if key == 'side_a_icons':
        assert im.getpixel((3 * 80 + 40, 4 * 80 + 40))[3] == 0, 'cell 27 must be empty'
        im.paste(wrapper_cell(), (3 * 80, 4 * 80))
        im = im.resize((240, 240), Image.LANCZOS)
    n = save(im, out_path(key))
    total += n
    decoded += im.width * im.height * 4
    print(f'{key:14s} {im.width}x{im.height} {n:7d} B')
print(f'total {total} B ({total / 1024:.0f} KB) · decoded {decoded / 2**20:.1f} MiB')
assert total <= 1500000, 'order 112 budget'
