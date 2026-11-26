"""Pack the eight painted wing pairs. The game animates the original halves."""
import hashlib
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/incoming/wardrobe_wings"
OUT = ROOT / "assets/art/wardrobe_wings"
WINGS = ("cream", "sugar", "ruby", "rainbow", "butterfly", "honeycomb", "matcha", "midnight")
WIDTH, HEIGHT, PIVOT_Y = 288, 256, 154


def pack():
    OUT.mkdir(exist_ok=True)
    source = Image.open(SOURCE / "original.png")
    assert source.mode == "RGBA" and source.getchannel("A").getextrema() == (0, 255)
    records, checks = [], []
    for i, name in enumerate(WINGS):
        left, top = i % 4, i // 4
        cell = source.crop((round(left * source.width / 4), round(top * source.height / 2),
                            round((left + 1) * source.width / 4), round((top + 1) * source.height / 2)))
        center = cell.width // 2
        alpha = cell.getchannel("A")
        solid = alpha.point(lambda a: 255 if a >= 128 else 0)
        bounds = solid.getbbox()
        assert bounds and not solid.crop((center - 2, 0, center + 2, cell.height)).getbbox(), name
        # Find the attachment height near the seam. Keep both halves at identical scale.
        root = solid.crop((center - 22, 0, center + 22, cell.height)).getbbox()
        assert root, name
        anchor_y = (root[1] + root[3]) / 2
        scale = min(132 / max(center, cell.width - center),
                    (PIVOT_Y - 12) / max(1, anchor_y - bounds[1]),
                    (HEIGHT - PIVOT_Y - 12) / max(1, bounds[3] - anchor_y))
        art = cell.resize((round(cell.width * scale), round(cell.height * scale)), Image.Resampling.LANCZOS)
        frame = Image.new("RGBA", (WIDTH, HEIGHT))
        frame.paste(art, (WIDTH // 2 - round(center * scale), PIVOT_Y - round(anchor_y * scale)))
        key = f"cos_wing_{name}_paint"
        path = OUT / f"{key}.webp"
        frame.save(path, "WEBP", quality=80, method=6, alpha_quality=90)
        packed = Image.open(path).convert("RGBA").getchannel("A")
        assert packed.size == (WIDTH, HEIGHT) and packed.getextrema() == (0, 255), name
        solid = packed.point(lambda a: 255 if a >= 128 else 0)
        bounds = solid.getbbox()
        assert bounds, name
        margin = min(bounds[0], bounds[1], WIDTH - bounds[2], HEIGHT - bounds[3])
        assert margin >= 6, name
        assert solid.crop((0, 0, WIDTH // 2, HEIGHT)).getbbox(), name
        assert solid.crop((WIDTH // 2, 0, WIDTH, HEIGHT)).getbbox(), name
        checks.append(dict(key=key, alpha=True, minOpaqueMarginPx=margin, bothPanels=True, passed=True))
        records.append(dict(key=key, file=path.relative_to(ROOT).as_posix(), width=WIDTH, height=HEIGHT,
                            pivot=[WIDTH // 2, PIVOT_Y], bytes=path.stat().st_size,
                            sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
    (SOURCE / "MANIFEST.json").write_text(json.dumps(records, indent=2) + "\n", encoding="utf-8")
    lines = [json.dumps(check) for check in checks]
    (SOURCE / "QA_REPORT.json").write_text("[\n  " + ",\n  ".join(lines) + "\n]\n", encoding="utf-8")
    print(f"Packed {len(records)} transparent wing pairs ({sum(r['bytes'] for r in records):,} bytes).")


if __name__ == "__main__":
    pack()
