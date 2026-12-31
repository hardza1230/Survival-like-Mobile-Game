#!/usr/bin/env python3
"""v8.3.292 monster-card portraits: first frame of art already in the game → one 6x5 sheet (128 px cells).
Cell = stage*2 (monster) or stage*2+1 (boss). Order 140 replaces this sheet with real card art on the same key."""
from PIL import Image
import os
A = 'assets/art/'
SRC = [
 (A+'ch1_ants/worker_sheet.webp', 'assets/generated/boss1_green_ant_queen_sheet.webp'), (A+'ch1_drain/slime_sheet.webp', 'assets/generated/boss2_clogmaw_sheet.webp'), (A+'ch1_fire/chili_sheet.webp', 'assets/boss3_sheet.webp'),
 (A+'ch1_ice/wisp_sheet.webp', 'assets/boss4_sheet.webp'), ('assets/art/monster_batch6/s5_royal_oven_sentinel_sheet.webp', 'assets/boss5_sovereign_sheet.webp'),
 (A+'ch2_canopy/c21_vine_hunter_sheet.webp', 'assets/boss6_rootmother_sheet.webp'),
 (A+'motion-phase4/ch2_mycelium__c22_sporeling_sheet.webp', 'assets/boss7_mycelium_behemoth_sheet.webp'),
 (A+'late_monsters129/c23_drone.webp', 'assets/boss8_hornet_queen_sheet.webp'),
 (A+'late_monsters129/c24_season_wisp.webp', 'assets/boss9_chronobloom_orchid_sheet.webp'),
 (A+'motion-phase4/ch2_root__c25_thorn_charger_sheet.webp', 'assets/boss10_true_rootmother_sheet.webp'),
 (A+'ch3_enemies/c3_e_basic_walk.webp', A+'ch3_bosses/c3_boss1.webp'), (A+'ch3_enemies/c3_e_shooter_walk.webp', A+'ch3_bosses/c3_boss2.webp'),
 (A+'ch3_enemies/c3_e_fast_walk.webp', A+'ch3_bosses/c3_boss3.webp'), (A+'ch3_enemies/c3_e_tank_walk.webp', A+'ch3_bosses/c3_boss4.webp'),
 (A+'ch3_enemies/c3_e_bomber_walk.webp', A+'ch3_bosses/c3_boss5.webp')]

FR = {(384, 384): 96, (512, 512): 128, (512, 128): 128, (256, 256): 256}
GEN = {'assets/generated/boss1_green_ant_queen_sheet.webp': 160}
C = 128
sheet = Image.new('RGBA', (C*6, C*5))
for i, f in enumerate(x for p in SRC for x in p):
    im = Image.open(f).convert('RGBA'); fr = GEN.get(f) or FR.get(im.size, 256)
    im = im.crop((0, 0, fr, fr)); box = im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox(); im = im.crop(box)
    k = (C-10)/max(im.size); im = im.resize((max(1, round(im.width*k)), max(1, round(im.height*k))), Image.LANCZOS)
    sheet.alpha_composite(im, (i % 6*C+(C-im.width)//2, i//6*C+(C-im.height)//2))
os.makedirs(A+'cards140', exist_ok=True); out = A+'cards140/mcards.webp'
sheet.save(out, 'WEBP', quality=65, alpha_quality=80, method=6)
print(out, os.path.getsize(out), sheet.size)
