#!/usr/bin/env python3
"""Shrink oversized garden photos in images/ without changing filenames.

Photos wider/taller than MAX_EDGE are scaled down and re-saved as progressive
JPEG. Orientation from the camera's EXIF tag is applied to the pixels, so photos
stay upright. Photos already under both limits are left alone, so it is safe to
re-run after adding new photos.

Requires Pillow (pip install pillow). Run from the repo root:
  python3 scripts/optimize-garden-photos.py
"""
import os
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
MAX_EDGE = 1600
QUALITY = 82
MIN_BYTES = 400 * 1024  # leave small files alone

total_before = total_after = changed = 0
for p in sorted((ROOT / "images").iterdir()):
    if p.suffix.lower() not in {".jpg", ".jpeg"}:
        continue
    before = p.stat().st_size
    with Image.open(p) as im:
        im = ImageOps.exif_transpose(im)
        too_big = max(im.size) > MAX_EDGE
        if not too_big and before <= MIN_BYTES:
            continue
        im = im.convert("RGB")
        if too_big:
            im.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
        tmp = p.with_name(p.name + ".tmp")
        im.save(tmp, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    after = tmp.stat().st_size
    if after < before:
        os.replace(tmp, p)
        total_before += before; total_after += after; changed += 1
        print(f"{p.name}: {before//1024} KB -> {after//1024} KB  {im.size[0]}x{im.size[1]}")
    else:
        tmp.unlink()
print(f"{changed} photos shrunk: {total_before//1024//1024} MB -> {total_after//1024//1024} MB")
