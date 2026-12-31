#!/usr/bin/env python3
"""One Sugar icon: the red candy with gold stripes (hero roster ic_candy) also becomes the in-run HUD icon."""
from PIL import Image
im=Image.open('assets/art/hero_roster_ui/ic_candy.webp').convert('RGBA').resize((32,32),Image.LANCZOS)
im.save('assets/art/hud/hud_ic_sugar.webp',lossless=True,method=6)
