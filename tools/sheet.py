#!/usr/bin/env python3
"""One command from a phone photo to a print-ready biometric sheet.

    uv run --with pillow tools/sheet.py PHOTO --doc turkey/residence-permit --name azaliia [--count 8]

Writes into --out (default photos/processed/<name>/):
  <name>_<doc>_digital.jpg   exact digital size, under the spec's file limit
  <name>_<doc>_print.png     one photo at print size, 300 dpi
  <name>_<doc>_A4.pdf        A4 sheet, photos abutting in a grid with cut marks; print at 100 %

The spec comes from https://visayes.app/specs.json (the site's own source of truth), cached next to
this script, so the numbers here and on the site cannot drift apart. Geometry:
  - background: tools/rembg-vision (Apple Vision person segmentation, composited on white)
  - chin and eyes: tools/face-geom (Apple Vision face landmarks)
  - crown: first row above the eyes where the hair covers a quarter of the face width
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / "tools"
SPECS_URL = "https://visayes.app/specs.json"
SPECS_CACHE = TOOLS / "specs.cache.json"
DPI = 300
A4_MM = (210, 297)


def mm(v: float) -> int:
    return round(v / 25.4 * DPI)


def load_specs() -> list[dict]:
    try:
        req = urllib.request.Request(SPECS_URL, headers={"User-Agent": "visa-photo-cli"})
        data = urllib.request.urlopen(req, timeout=10).read()
        SPECS_CACHE.write_bytes(data)
    except OSError as e:
        if not SPECS_CACHE.exists():
            sys.exit(f"cannot fetch {SPECS_URL} and no cache: {e}")
        print(f"offline, using cached specs ({e})", file=sys.stderr)
        data = SPECS_CACHE.read_bytes()
    d = json.loads(data)
    return d["documents"] if isinstance(d, dict) and "documents" in d else d


def find_spec(specs: list[dict], doc: str) -> dict:
    country, _, document = doc.partition("/")
    hits = [s for s in specs if s["country"] == country and (not document or s["document"] == document)]
    if len(hits) != 1:
        keys = sorted(f"{s['country']}/{s['document']}" for s in specs)
        sys.exit(f"--doc {doc!r} matched {len(hits)}; one of:\n  " + "\n  ".join(keys))
    s = hits[0]
    if not s.get("print_mm") or not s.get("face"):
        sys.exit(f"{doc}: the spec publishes no print size or face geometry")
    return s


def tool(name: str) -> Path:
    exe = TOOLS / name
    if not exe.exists():
        subprocess.run(
            ["swiftc", "-O", "-o", str(exe), str(exe.with_suffix(".swift")),
             "-framework", "Vision", "-framework", "AppKit", "-framework", "CoreImage"],
            check=True,
        )
    return exe


def crown_y(img: Image.Image, geom: dict) -> int:
    """First row above the eyes where non-white pixels span a quarter of the face box."""
    g = img.convert("L")
    x0, w = int(geom["box_x"]), int(geom["box_w"])
    px = g.load()
    for y in range(0, int(geom["eye_y"])):
        dark = sum(1 for x in range(x0, x0 + w, 4) if px[x, y] < 235)
        if dark * 4 >= w / 4:
            return y
    sys.exit("crown not found: is the background white?")


def crop_to_spec(img: Image.Image, geom: dict, spec: dict) -> Image.Image:
    face = spec["face"]
    ratio = spec["print_mm"]["width"] / spec["print_mm"]["height"]
    top, chin = crown_y(img, geom), geom["chin_y"]
    head = chin - top
    ch = head / (face["head_height_percent"] / 100)  # crop height so the head is the stated share
    cw = ch * ratio
    y0 = top - ch * face["top_margin_percent"] / 100
    x0 = geom["face_cx"] - cw / 2
    eye_from_bottom = (y0 + ch - geom["eye_y"]) / ch * 100
    print(f"head {face['head_height_percent']}% of frame, crown margin {face['top_margin_percent']}%, "
          f"eye line {eye_from_bottom:.1f}% from bottom (spec {face['eye_line_from_bottom_percent']}%)")
    if abs(eye_from_bottom - face["eye_line_from_bottom_percent"]) > 6:
        print("WARNING: eye line is off the spec by more than 6 points; check the face", file=sys.stderr)
    if x0 < 0 or y0 < 0 or x0 + cw > img.width or y0 + ch > img.height:
        # Pad with white instead of failing: the background is white already.
        pad = int(max(cw, ch))
        img = ImageOps.expand(img, border=pad, fill="white")
        x0, y0 = x0 + pad, y0 + pad
    return img.crop((round(x0), round(y0), round(x0 + cw), round(y0 + ch)))


def save_digital(photo: Image.Image, spec: dict, path: Path) -> None:
    d = spec["digital_px"]
    im = photo.resize((d["width"], d["height"]), Image.Resampling.LANCZOS)
    limit = spec["file"]["max_size_kb"] * 1024
    for q in range(95, 40, -5):
        im.save(path, "JPEG", quality=q, dpi=(DPI, DPI))
        if path.stat().st_size <= limit:
            return
    sys.exit(f"cannot get {path.name} under {limit // 1024} KB")


def a4_sheet(photo: Image.Image, spec: dict, count: int) -> Image.Image:
    """Photos abut in a grid, so every cut is one straight line across the block."""
    pw, ph = mm(spec["print_mm"]["width"]), mm(spec["print_mm"]["height"])
    W, H = mm(A4_MM[0]), mm(A4_MM[1])
    margin = mm(8)
    cols = min(count, (W - 2 * margin) // pw)
    rows = min(-(-count // cols), (H - 2 * margin) // ph)
    sheet = Image.new("RGB", (W, H), "white")
    tile = photo.resize((pw, ph), Image.Resampling.LANCZOS)
    x0 = (W - cols * pw) // 2
    y0 = margin
    for i in range(min(count, cols * rows)):
        r, c = divmod(i, cols)
        sheet.paste(tile, (x0 + c * pw, y0 + r * ph))
    d = ImageDraw.Draw(sheet)
    grey, mark = (90, 90, 90), mm(6)
    # Hairline grid between photos, and crop marks in the margin to aim the knife.
    for c in range(cols + 1):
        x = x0 + c * pw
        d.line([(x, y0), (x, y0 + rows * ph)], fill=(225, 225, 225), width=1)
        d.line([(x, y0 - mark), (x, y0 - mm(1))], fill=grey, width=2)
        d.line([(x, y0 + rows * ph + mm(1)), (x, y0 + rows * ph + mark)], fill=grey, width=2)
    for r in range(rows + 1):
        y = y0 + r * ph
        d.line([(x0, y), (x0 + cols * pw, y)], fill=(225, 225, 225), width=1)
        d.line([(x0 - mark, y), (x0 - mm(1), y)], fill=grey, width=2)
        d.line([(x0 + cols * pw + mm(1), y), (x0 + cols * pw + mark, y)], fill=grey, width=2)
    pm = spec["print_mm"]
    d.text((x0, y0 + rows * ph + mark + mm(2)),
           f"{spec['country']}/{spec['document']}  {pm['width']}x{pm['height']} mm  "
           f"print at 100 % (actual size), no fit-to-page", fill=grey,
           font=ImageFont.load_default(size=mm(3)))
    return sheet


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("photo", type=Path)
    ap.add_argument("--doc", required=True, help="country/document from specs.json, e.g. turkey/residence-permit")
    ap.add_argument("--name", required=True)
    ap.add_argument("--count", type=int, help="photos on the A4 sheet (default: spec's per-sheet x2)")
    ap.add_argument("--out", type=Path)
    a = ap.parse_args()

    spec = find_spec(load_specs(), a.doc)
    out = a.out or ROOT / "photos" / "processed" / a.name
    out.mkdir(parents=True, exist_ok=True)
    stem = f"{a.name}_{spec['country']}-{spec['document']}"

    with tempfile.TemporaryDirectory() as tmp:
        src = Path(tmp) / "src.png"
        ImageOps.exif_transpose(Image.open(a.photo)).convert("RGB").save(src)
        cut = Path(tmp) / "cut.png"
        subprocess.run([str(tool("rembg-vision")), str(src), str(cut), "accurate"], check=True,
                       capture_output=True)
        geom = json.loads(subprocess.run([str(tool("face-geom")), str(cut)], check=True,
                                         capture_output=True, text=True).stdout)
        img = Image.open(cut).convert("RGB")

    photo = crop_to_spec(img, geom, spec)
    save_digital(photo, spec, out / f"{stem}_digital.jpg")
    pm = spec["print_mm"]
    photo.resize((mm(pm["width"]), mm(pm["height"])), Image.Resampling.LANCZOS).save(
        out / f"{stem}_print.png", dpi=(DPI, DPI))
    # Default: one full row more than the spec asks for, never a ragged last row.
    count = a.count or spec.get("photos_per_sheet", 2) + 2
    a4_sheet(photo, spec, count).save(out / f"{stem}_A4.pdf", "PDF", resolution=DPI)
    print(f"{count} photos {pm['width']}x{pm['height']} mm -> {out}")


if __name__ == "__main__":
    main()
