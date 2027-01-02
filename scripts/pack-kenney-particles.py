#!/usr/bin/env python3
"""v8.3.299 Kenney Particle Pack 1.1 (CC0) → one 9-cell sheet of small particles."""
from PIL import Image
import os
IN, OUT, C = 'assets/incoming/kenney_particles/', 'assets/art/kenney_particles/', 128
CELLS = ['star_06', 'star_07', 'star_04', 'smoke_07', 'smoke_08', 'symbol_01', 'star_09', 'scorch_01', 'flame_05']
sheet = Image.new('RGBA', (C*len(CELLS), C))
for i, k in enumerate(CELLS):
    im = Image.open(IN+k+'.png').convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 10 else 0); b = a.getbbox()
    tight = k in ('symbol_01', 'flame_05')
    r = max(256-b[0], b[2]-256, 256-b[1], b[3]-256)+4 if not tight else max(b[2]-b[0], b[3]-b[1])//2+6
    cx, cy = (256, 256) if not tight else ((b[0]+b[2])//2, (b[1]+b[3])//2)
    im = im.crop((cx-r, cy-r, cx+r, cy+r)).resize((C, C), Image.LANCZOS)
    # the heart fades out at the bottom: lift its alpha so the shape reads at ~14 px
    if k == 'symbol_01': im.putalpha(im.getchannel('A').point(lambda v: min(255, v*3)))
    if k.startswith('smoke'): im.putalpha(im.getchannel('A').point(lambda v: min(255, int(v*1.7))))
    w = Image.new('RGBA', im.size, (255, 255, 255, 0)); w.putalpha(im.getchannel('A')); im = w   # pure white: the game tints it
    sheet.paste(im, (i*C, 0))
os.makedirs(OUT, exist_ok=True); p = OUT+'kp_particles.webp'; sheet.save(p, 'WEBP', quality=80, alpha_quality=85, method=6); print(p, sheet.size, os.path.getsize(p))
