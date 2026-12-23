#!/usr/bin/env python3
"""v8.3.196 repair of hero sheets that were sliced through the art.

The old slicer cut at a fixed cell width, so a glove / burst / boot that crossed the line ended up
in the neighbouring frame. Nothing is redrawn: each stray piece is moved back to the frame it came
from, feet are put on one line, and frames drawn at two sizes are brought to one size.
Originals: assets/incoming/hero_cuts196/. Run again any time (always starts from the originals)."""
import os
from collections import deque
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..')
SRC = os.path.join(ROOT, 'assets/incoming/hero_cuts196')
F = 128


def load(name):
    im = np.array(Image.open(os.path.join(SRC, name)).convert('RGBA')).astype(np.float32)
    im[..., :3] *= im[..., 3:] / 255  # premultiplied: pieces can be added and scaled without dark rims
    cols = im.shape[1] // F
    return [im[r * F:r * F + F, c * F:c * F + F].copy() for r in range(im.shape[0] // F) for c in range(cols)], cols


def save(frames, cols, out, q=88):
    rows = len(frames) // cols
    o = np.zeros((rows * F, cols * F, 4), np.float32)
    for i, f in enumerate(frames):
        r, c = divmod(i, cols)
        o[r * F:r * F + F, c * F:c * F + F] = f
    a = o[..., 3:]
    o[..., :3] = np.where(a > 0, o[..., :3] * 255 / np.maximum(a, 1e-3), 0)
    p = os.path.join(ROOT, out)
    Image.fromarray(np.clip(o + .5, 0, 255).astype(np.uint8)).save(p, 'WEBP', quality=q, alpha_quality=95, method=6)
    print(f'{out}: {os.path.getsize(p)} B')


def comps(mask):
    """8-connected components as boolean masks."""
    seen = np.zeros_like(mask)
    out = []
    for y, x in zip(*np.where(mask)):
        if seen[y, x]:
            continue
        m = np.zeros_like(mask)
        q = deque([(y, x)])
        seen[y, x] = m[y, x] = True
        while q:
            cy, cx = q.popleft()
            for ny in range(max(0, cy - 1), min(F, cy + 2)):
                for nx in range(max(0, cx - 1), min(F, cx + 2)):
                    if mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = m[ny, nx] = True
                        q.append((ny, nx))
        out.append(m)
    return out


def grow(m, allow, n):
    for _ in range(n):
        q = np.pad(m, 1)
        m = m | (allow & (q[:-2, 1:-1] | q[2:, 1:-1] | q[1:-1, :-2] | q[1:-1, 2:]))
    return m


def take(f, x0=0, x1=F, y0=0, y1=F, thr=70):
    """Cut every solid piece that lies completely inside the box (plus its own soft rim) out of f and return it."""
    piece = np.zeros_like(f)
    a = f[..., 3]
    solid = a > thr
    box = np.zeros((F, F), bool)
    box[y0:y1, x0:x1] = True
    stay = np.zeros((F, F), bool)
    go = np.zeros((F, F), bool)
    for m in comps(solid):
        (go if box[m].all() else stay)[m] = True
    rim = (a > 0) & ~solid & box & ~grow(stay, (a > 0) & ~solid, 1)
    go = grow(go, rim, 12)
    # soft dust that belongs to nothing solid
    for m in comps((a > 0) & ~go):
        if box[m].all():
            go |= m
    piece[go] = f[go]
    f[go] = 0
    return piece


def split(f, x):
    """Straight split for a piece whose tip touches the character: everything left of column x."""
    piece = f.copy()
    piece[:, x:] = 0
    f[:, :x] = 0
    return piece


def shift(f, dx=0, dy=0):
    o = np.zeros_like(f)
    h = o[max(0, dy):F + min(0, dy), max(0, dx):F + min(0, dx)]
    h[:] = f[max(0, -dy):F + min(0, -dy), max(0, -dx):F + min(0, -dx)]
    return o


def over(a, b):
    return a + b * (1 - a[..., 3:] / 255)


def scale(f, s, foot):
    """Resize around (centre, foot line)."""
    n = round(F * s)
    im = np.stack([np.array(Image.fromarray(f[..., k]).resize((n, n), Image.LANCZOS)) for k in range(4)], -1)
    im = np.clip(im, 0, 255)
    im[..., :3] = np.minimum(im[..., :3], im[..., 3:])
    o = np.zeros_like(f)
    x = (F - n) // 2
    y = round(foot - foot * s)
    o[y:y + n, x:x + n] = im[:min(n, F - y)]
    return o


def fade(f, left=0, right=0):
    """Soft end for an effect that really has no more art, instead of a straight cut."""
    xs = np.where((f[..., 3] > 8).any(0))[0]
    g = np.ones(F, np.float32)
    for i in range(left):
        g[xs[0] + i] *= (i + .5) / left
    for i in range(right):
        g[xs[-1] - i] *= (i + .5) / right
    return f * g[None, :, None]


def foot(f, thr=60):
    return int(np.where((f[..., 3] > thr).any(1))[0].max()) + 1


# Cocoa basic punch: cell pitch 90. Glove and burst pieces of 2/5/6 were left in 3/6/7; second row 16 px higher.
f, c = load('char_cocoa_attack_sheet.webp')
for a, piece in ((2, take(f[3], x1=30)), (5, split(f[6], 30)), (6, take(f[7], x1=30))):
    f[a] = over(f[a], shift(piece, 90))
take(f[6], x1=37, y0=60)
for i in range(8):
    f[i] = shift(f[i], 0, 117 - foot(f[i]))
save(f, c, 'assets/char_cocoa_attack_sheet.webp')

f, c = load('char_cocoa_attack__chef.webp')
split(f[6], 32), take(f[7], x1=30)
g = [foot(x) for x in f]
for i in range(4, 8):
    f[i] = shift(f[i], 0, g[0] - g[i])
save(f, c, 'assets/art/skins69/cocoa/char_cocoa_attack__chef.webp')

# Momo: pitch 112. The strawberry of 4 and the front hand of the dash were in frame 5.
for n, dx, out in (('momo_attack_8f.webp', 111, 'assets/characters/momo_v2/momo_attack_8f.webp'), ('momo_dash_8f.webp', 110, 'assets/characters/momo_v2/momo_dash_8f.webp')):
    f, c = load(n)
    f[4] = over(f[4], shift(take(f[5], x1=24), dx))
    save(f, c, out)

# Taro: pitch 120; frames 0/6/7 were drawn 25% bigger than 1-5.
f, c = load('taro_attack_sheet.webp')
f[4] = fade(shift(over(shift(f[4], -6), shift(take(f[5], x1=16), 114)), 0), right=3)
take(f[3], x1=8)
for i in (0, 6, 7):
    f[i] = scale(f[i], .8, 122)
save(f, c, 'assets/characters/taro_attack_sheet.webp')

f, c = load('char_taro_attack__star.webp')
for i in (0, 6, 7):
    f[i] = scale(f[i], .85, foot(f[i]))
save(f, c, 'assets/art/skins69/taro/char_taro_attack__star.webp')

# Sesame: pitch 120; hair of 3 was in 2, halo and shards of 4 were in 5; 0/7 bigger than 1-6.
f, c = load('sesame_attack_sheet.webp')
take(f[1], x0=112)
hair = take(f[2], x0=100)
f[3] = fade(over(shift(f[3], 16), shift(hair, -104)), right=22)
f[4] = fade(over(shift(f[4], -4), shift(take(f[5], x1=24), 116)), right=4)
for i in (0, 7):
    f[i] = scale(f[i], .82, 122)
save(f, c, 'assets/characters/sesame_attack_sheet.webp')

# Yuzu: slivers of the next cell, two effects that end in a straight cut.
f, c = load('yuzu_attack_sheet.webp')
take(f[1], x0=117)
f[2] = fade(f[2], left=4, right=5)
f[5] = fade(f[5], right=4)
save(f, c, 'assets/characters/yuzu_attack_sheet.webp')

# Mint lance: bursts of 4/5 end in a straight cut; the tip of 5 was behind Mint in 6 (blue only, hair is green).
f, c = load('char_mint_attack_sheet.webp')
f[4] = fade(f[4], right=7)
f[5] = fade(f[5], right=8)
g = f[6]
al = np.maximum(g[..., 3], 1)
r_, g_, b_ = (g[..., k] / al for k in range(3))
tip = (g[..., 3] > 0) & ((b_ > g_ * 1.02) | ((r_ > .7) & (b_ > .78)))   # blue burst + its white core (hair is green)
tip[:, 42:] = tip[:46] = tip[84:] = False
tip = grow(tip, (np.arange(F)[None, :] < 44) & (np.arange(F)[:, None] > 45) & (np.arange(F)[:, None] < 85), 2)
tip[:, :22] = True
g[tip] = 0
hair = shift(f[3], 17)                              # same hair, same size: fills what the burst had covered
hair[:, 48:] = hair[:46] = hair[85:] = 0
f[6] = over(g, hair)
save(f, c, 'assets/char_mint_attack_sheet.webp')

# Mint gale: cut under the skirt; the boots of 0-3 were at the top of 4-7 (pitch 120), side pieces pitch 90.
f, c = load('char_mint_gale_sheet.webp')
boots = [take(f[i + 4], y1=20) for i in range(4)]
f[5] = over(f[5], shift(take(f[6], x1=36, y0=30, y1=88), 90))
f[6] = over(f[6], shift(take(f[7], x1=26, y0=80), 90))
for i in range(4):
    f[i] = over(shift(f[i], 0, -11), shift(boots[i], 0, 109))
for i in range(4, 8):
    f[i] = shift(f[i], 0, 3)
save(f, c, 'assets/char_mint_gale_sheet.webp')

# Mint snow run: slivers of the neighbour cell, hair ends that touch the frame edge.
f, c = load('char_mint_run__snow.webp')
take(f[4], x0=122), take(f[5], x1=3), take(f[5], x0=125), take(f[9], x1=3)
for i in (5, 6, 9):
    f[i] = fade(f[i], left=3)
save(f, c, 'assets/art/skins69/mint/char_mint_run__snow.webp')
