"""Apply the matte-glass alpha treatment to the business-card PNGs.

The source renders in <root>/business_cards/ are RGBA PNGs where the card
is already cut out against a transparent background. For each card:
1. Take the existing alpha channel as the card silhouette; erode it 1px
   and feather slightly to remove any residual background fringe.
2. Set per-pixel alpha: dark card body ~80% (matte glass — the background
   video subtly shows through), bright highlights (gold/white lettering)
   ramp up to 100% for legibility.
3. Crop tightly to the silhouette and write an RGBA PNG to
   site/public/business_cards/ (same filenames).

The originals in <root>/business_cards/ are left untouched.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]  # project root (smartcard.kz/)
SRC = ROOT / "business_cards"
DST = ROOT / "site" / "public" / "business_cards"

CARDS = ["aurora", "echo", "meridian", "nexus", "prism", "volt"]

# --- tuning knobs -------------------------------------------------------
ERODE_PX = 1            # pull mask in from the edge (kills halo fringe)
FEATHER_PX = 0.8        # gaussian blur on mask edge for anti-aliasing
BODY_ALPHA = 0.80       # alpha of the dark card body
LUMA_LO, LUMA_HI = 90.0, 200.0  # luma ramp from BODY_ALPHA up to 1.0


def process(name: str) -> tuple[int, int]:
    img = Image.open(SRC / f"{name}_card.png").convert("RGBA")
    rgba_in = np.asarray(img, dtype=np.float32)
    rgb = rgba_in[..., :3]
    src_alpha = rgba_in[..., 3]
    luma = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)

    # 1) silhouette from the source alpha, eroded + feathered
    mask = Image.fromarray(src_alpha.astype(np.uint8), "L")
    mask = mask.filter(ImageFilter.MinFilter(2 * ERODE_PX + 1))
    mask = mask.filter(ImageFilter.GaussianBlur(FEATHER_PX))
    edge = np.asarray(mask, dtype=np.float32) / 255.0

    # 2) luminance-dependent alpha: dark body at BODY_ALPHA,
    #    bright lettering/highlights ramp to fully opaque
    t = np.clip((luma - LUMA_LO) / (LUMA_HI - LUMA_LO), 0.0, 1.0)
    alpha = (BODY_ALPHA + (1.0 - BODY_ALPHA) * t) * edge

    rgba = np.dstack([rgb, alpha * 255.0]).astype(np.uint8)

    # 3) tight crop to the visible silhouette
    ys, xs = np.where(rgba[..., 3] > 8)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    out = Image.fromarray(rgba[y0:y1, x0:x1], "RGBA")

    DST.mkdir(parents=True, exist_ok=True)
    out.save(DST / f"{name}_card.png", optimize=True)
    return out.size


if __name__ == "__main__":
    for name in CARDS:
        w, h = process(name)
        print(f"{name}_card.png -> {w}x{h}")
