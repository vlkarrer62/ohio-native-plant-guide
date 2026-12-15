#!/usr/bin/env python3
"""Convert botanical plate PNGs to the compact JPGs the pages load.

Every plant page looks for images/<slug>-plate.jpg. Plates are usually generated
as ~3 MB PNGs; this converts any images/*-plate.png to a ~400 KB progressive JPG
(quality 88, visually identical for these illustrations) and removes the PNG.
Pixel dimensions are unchanged, so the lightbox keeps its full zoom detail.

Requires Pillow (pip install pillow). Run from the repo root:
  python3 scripts/optimize-plates.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
QUALITY = 88

done = 0
for png in sorted((ROOT / "images").glob("*-plate.png")):
    jpg = png.with_suffix(".jpg")
    with Image.open(png) as im:
        if im.mode in ("RGBA", "LA", "P"):
            rgba = im.convert("RGBA")
            flat = Image.new("RGB", rgba.size, "white")
            flat.paste(rgba, mask=rgba.split()[3])
            im = flat
        else:
            im = im.convert("RGB")
        im.save(jpg, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    print(f"{png.name}: {png.stat().st_size // 1024} KB -> {jpg.name} {jpg.stat().st_size // 1024} KB")
    png.unlink()
    done += 1
print(f"{done} plate(s) converted")
