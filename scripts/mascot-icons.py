#!/usr/bin/env python3
"""Generate transparent PNG icons, favicon.ico and manifest.webmanifest from
lib/mascot/spec.json.

The mascot spec is the single source of truth for the brand character: the site
header and the live tab icon draw the same shapes at runtime
(lib/mascot/draw.ts), and this script rasterises them for the static icon files.

Run:  python3 scripts/mascot-icons.py
Adds no dependencies beyond Pillow.
"""
import json
import os
import sys

from PIL import Image, ImageDraw

SS = 4  # supersampling factor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPEC_PATH = os.path.join(ROOT, "lib", "mascot", "spec.json")
DEFAULT_OUT = os.path.join(ROOT, "public", "brand", "mascot")


def hex_rgba(color, opacity=1.0):
    color = color.lstrip("#")
    if len(color) == 6:
        color += "ff"
    r, g, b, a = (int(color[i : i + 2], 16) for i in (0, 2, 4, 6))
    return (r, g, b, int(round(a * opacity)))


def draw_shape(d, shape, scale, blink=1.0):
    t = shape.get("type")
    fill = hex_rgba(shape["fill"], shape.get("opacity", 1.0)) if shape.get("fill") else None
    stroke = hex_rgba(shape["stroke"], shape.get("opacity", 1.0)) if shape.get("stroke") else None
    width = max(1, int(round(shape.get("width", 0) * scale)))

    if t == "ellipse":
        box = [
            (shape["cx"] - shape["rx"]) * scale,
            (shape["cy"] - shape["ry"]) * scale,
            (shape["cx"] + shape["rx"]) * scale,
            (shape["cy"] + shape["ry"]) * scale,
        ]
        if fill:
            d.ellipse(box, fill=fill)
        if stroke:
            d.ellipse(box, outline=stroke, width=width)
    elif t == "circle":
        box = [
            (shape["cx"] - shape["r"]) * scale,
            (shape["cy"] - shape["r"]) * scale,
            (shape["cx"] + shape["r"]) * scale,
            (shape["cy"] + shape["r"]) * scale,
        ]
        if fill:
            d.ellipse(box, fill=fill)
        if stroke:
            d.ellipse(box, outline=stroke, width=width)
    elif t == "roundrect":
        box = [
            shape["x"] * scale,
            shape["y"] * scale,
            (shape["x"] + shape["w"]) * scale,
            (shape["y"] + shape["h"]) * scale,
        ]
        if fill:
            d.rounded_rectangle(box, radius=shape.get("r", 0) * scale, fill=fill)
        if stroke:
            d.rounded_rectangle(box, radius=shape.get("r", 0) * scale, outline=stroke, width=width)
    elif t == "polygon":
        points = [(x * scale, y * scale) for x, y in shape["points"]]
        if fill:
            d.polygon(points, fill=fill)
        if stroke:
            d.line(points + [points[0]], fill=stroke, width=width, joint="curve")
    elif t == "arc":
        box = [
            (shape["cx"] - shape["rx"]) * scale,
            (shape["cy"] - shape["ry"]) * scale,
            (shape["cx"] + shape["rx"]) * scale,
            (shape["cy"] + shape["ry"]) * scale,
        ]
        d.arc(box, shape["start"], shape["end"], fill=stroke, width=width)
    elif t == "eye":
        cx, cy, rx, ry = shape["cx"], shape["cy"], shape["rx"], shape["ry"]
        ry_eff = max(0.6, ry * blink)
        d.ellipse(
            [(cx - rx) * scale, (cy - ry_eff) * scale, (cx + rx) * scale, (cy + ry_eff) * scale],
            fill=hex_rgba(shape.get("fill", "#10233e"), shape.get("opacity", 1.0)),
        )
        if blink > 0.5:
            hr = shape.get("hr", min(rx, ry) * 0.26)
            hx = shape.get("hx", cx - rx * 0.28)
            hy = shape.get("hy", cy - ry * 0.34)
            d.ellipse(
                [(hx - hr) * scale, (hy - hr) * scale, (hx + hr) * scale, (hy + hr) * scale],
                fill=hex_rgba(shape.get("highlight", "#ffffff"), 0.92),
            )
    else:
        raise SystemExit(f"unknown shape type: {t}")


def render(spec, size, blink=1.0):
    view_box = spec.get("viewBox", 120)
    image = Image.new("RGBA", (size * SS, size * SS), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    scale = (size * SS) / view_box
    for shape in spec["shapes"]:
        draw_shape(draw, shape, scale, blink)
    return image.resize((size, size), Image.LANCZOS)


def dib_frame(image):
    """32-bit BMP (DIB) frame with an alpha channel, as ICO expects it."""
    import struct

    width, height = image.size
    pixels = image.load()
    header = struct.pack("<IiiHHIIiiII", 40, width, height * 2, 1, 32, 0, width * height * 4, 0, 0, 0, 0)
    body = bytearray()
    for y in range(height - 1, -1, -1):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            body += bytes((b, g, r, a))
    mask_row = ((width + 31) // 32) * 4
    body += bytes(mask_row * height)
    return header + bytes(body)


def write_ico(path, images):
    import struct

    frames = [dib_frame(image) for image in images]
    offset = 6 + 16 * len(frames)
    directory = struct.pack("<HHH", 0, 1, len(frames))
    entries = bytearray()
    for image, frame in zip(images, frames):
        size = image.size[0]
        entries += struct.pack(
            "<BBBBHHII", size if size < 256 else 0, size if size < 256 else 0, 0, 0, 1, 32, len(frame), offset
        )
        offset += len(frame)
    with open(path, "wb") as handle:
        handle.write(directory + bytes(entries) + b"".join(frames))


def main():
    out_dir = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_OUT
    with open(SPEC_PATH, encoding="utf-8") as handle:
        spec = json.load(handle)
    os.makedirs(out_dir, exist_ok=True)
    sizes = {16: "favicon-16x16.png", 32: "favicon-32x32.png", 48: "favicon-48x48.png", 180: "apple-touch-icon.png", 192: "icon-192.png", 512: "icon-512.png"}
    rendered = {}
    for size, name in sizes.items():
        rendered[size] = render(spec, size)
        rendered[size].save(os.path.join(out_dir, name), optimize=True)
    write_ico(os.path.join(out_dir, "favicon.ico"), [rendered[16], rendered[32], rendered[48]])
    manifest = {
        "name": spec["name"],
        "short_name": spec["name"],
        "icons": [
            {"src": "icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
        ],
    }
    with open(os.path.join(out_dir, "manifest.webmanifest"), "w", encoding="utf-8") as handle:
        json.dump(manifest, handle, ensure_ascii=False, indent=2)
        handle.write("\n")
    print(f"mascot icons written to {out_dir}")


if __name__ == "__main__":
    main()
