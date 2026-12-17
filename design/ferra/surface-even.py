#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow>=11", "numpy>=2"]
# ///
"""surface-even.py <master.png> <out.png> <width> [r,g,b [contrast]]

Turns a generated material photograph into a Monografie surface that covers a
whole chapter without repeating:

1. Scale it to the given width.
2. Divide out the low-frequency light (a wide Gaussian blur) and restore the
   mean color, so the grain stays and the studio's falloff goes.
3. Optionally move the mean to a target color and soften the contrast, so a
   pale plate stays light enough for ink.
"""
import sys

import numpy as np
from PIL import Image, ImageFilter

src, out, width = sys.argv[1], sys.argv[2], int(sys.argv[3])
target = [float(v) for v in sys.argv[4].split(",")] if len(sys.argv) > 4 else None
contrast = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0

img = Image.open(src).convert("RGB")
img = img.resize((width, round(img.height * width / img.width)), Image.Resampling.LANCZOS)
a = np.asarray(img, dtype=np.float64)
low = np.asarray(img.filter(ImageFilter.GaussianBlur(width / 8)), dtype=np.float64)
goal = np.array(target) if target else a.reshape(-1, 3).mean(axis=0)
even = a / np.maximum(low, 1) * goal
even = np.clip(goal + (even - goal) * contrast, 0, 255)
Image.fromarray(even.round().astype(np.uint8)).save(out)
print(out)
