#!/usr/bin/env python3
"""v8.3.293 card portraits: first frame of art already in the game → one 12x11 sheet (112 px cells, 124 used).
Cell order = MCARDS in src/11-wave-objectives.js: per stage its monsters, then miniboss, then boss.
Order 140 replaces this sheet with real card art on the same key."""
from PIL import Image
import glob, os, re
src = ''.join(open(f, encoding='utf8').read() for f in sorted(glob.glob('src/0[3-5]-*.js')))
M = [  # sheet keys per stage, same order as MCARD_MOBS
 'e_ant_worker_animated e_ant_scout_animated e_ant_soldier_animated e_ant_spitter_animated e_ant_drone_animated e_acid_animated e_ant_scout_animated@5 e_ant_soldier_animated@5',
 'e_drain_slime_animated e_drain_dasher_animated e_drain_caster_animated e_drain_bomber_animated e_drain_tank_animated e_drain_slime_animated@6',
 'e_fire_ember_animated e_fire_chili_animated e_fire_grinder_animated e_fire_bomber_animated e_fire_golem_animated',
 'e_ice_wisp_animated e_ice_shard_animated e_ice_caster_animated e_ice_bomber_animated e_ice_guardian_animated',
 'e_void_crumb_animated e_crown_ripper_animated e_banquet_eye_animated e_maw_truffle_animated e_royal_oven_sentinel_animated',
 'c21_sprout_animated c21_vine_hunter_animated c21_spore_lantern_animated c21_fruit_pod_animated c21_root_beetle_animated c21_thorn_oracle_animated',
 'c22_drifter_animated c22_hopper_animated c22_sniper_animated c22_mold_sac_animated c22_bulwark_animated c22_oracle_animated c22_sporeling_animated',
 'c23_drone_animated c23_dartwing_animated c23_pollen_sniper_animated c23_honey_bomb_animated c23_wax_guard_animated c23_choir_moth_animated c23_grub_animated',
 'c24_budling_animated c24_sunscarab_animated c24_leafblade_animated c24_frostbell_animated c24_stormfruit_animated c24_equinox_animated c24_season_wisp_animated c24_bloom_sprout_animated',
 'c25_rootling_animated c25_thorn_charger_animated c25_bramble_assassin_animated c25_sap_oracle_animated c25_seed_bomb_animated c25_bark_guard_animated c25_root_choir_animated',
] + [' '.join(f'c3{n}_m_{r}' for r in 'basic fast shooter bomber tank siege'.split()) for n in range(1, 6)]
B = 'boss_ink816_'
MINI = [B+'mb1', B+'mb2', B+'mb3', B+'mb4', B+'mb5_banquet_executioner', B+'mb6_sporewarden', B+'mb7_fungal_juggernaut', B+'mb8_royal_stinger', B+'mb9_season_keeper', 'mb10_ancient_root_knight'] + [f'{B}c3_mini{n}' for n in range(1, 6)]
BOSS = [B+'boss1', B+'boss2', B+'boss3', B+'boss4', B+'boss5_sovereign', B+'boss6_rootmother', B+'boss7_mycelium_behemoth', B+'boss8_hornet_queen', B+'boss9_chronobloom_orchid', B+'boss10_true_rootmother'] + [f'{B}c3_boss{n}' for n in range(1, 6)]
C = 112
KEYS = [k for i, m in enumerate(M) for k in m.split()+[MINI[i], BOSS[i]]]
assert len(KEYS) == 124, len(KEYS)
sheet = Image.new('RGBA', (C*12, C*11))
for i, key in enumerate(KEYS):
    k, _, n = key.partition('@')
    m = re.search(r"[\s,{]"+k+r":\s*\{\s*url:'([^']+)',\s*frame:(\d+)", src); assert m, k
    im = Image.open(m[1]).convert('RGBA'); fr = int(m[2]); n = int(n or 0); cols = im.width//fr
    im = im.crop((n % cols*fr, n//cols*fr, n % cols*fr+fr, n//cols*fr+fr))
    box = im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox(); assert box, key; im = im.crop(box)
    z = (C-8)/max(im.size); im = im.resize((max(1, round(im.width*z)), max(1, round(im.height*z))), Image.LANCZOS)
    sheet.alpha_composite(im, (i % 12*C+(C-im.width)//2, i//12*C+(C-im.height)//2))
out = 'assets/art/cards140/mcards.webp'
sheet.save(out, 'WEBP', quality=65, alpha_quality=80, method=6)
print(out, os.path.getsize(out), sheet.size)
