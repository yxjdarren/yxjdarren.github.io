#!/usr/bin/env python3
"""Build a fast, self-contained static homepage from the published source parts.

The source parts are retained for recoverability and backwards compatibility.
This script writes a normal index.html, extracts embedded data URIs into
cacheable assets, and defers images below the hero.
"""

from __future__ import annotations

import base64
import hashlib
import io
import re
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
PARTS = [ROOT / f"page.part{i}.html" for i in range(3)]
ASSET_DIR = ROOT / "assets" / "optimized"
ASSET_URL = "/assets/optimized/"
DATA_URI = re.compile(r"data:([^;,\s\"')]+);base64,([A-Za-z0-9+/=]+)")
IMG_TAG = re.compile(r"<img\b[^>]*>", re.IGNORECASE)


def resize_for_web(data: bytes, mime: str) -> tuple[bytes, str]:
    """Reduce oversized inline images while keeping diagrams and logos crisp."""
    if mime not in {"image/png", "image/webp", "image/jpeg"}:
        return data, mime
    try:
        with Image.open(io.BytesIO(data)) as source:
            image = source.copy()
            width, height = image.size
            if mime == "image/png" and width <= 300 and height <= 300:
                # Small university seals display at 28–44 CSS pixels.
                image.thumbnail((96, 96), Image.Resampling.LANCZOS)
                output = io.BytesIO()
                image.save(output, format="PNG", optimize=True)
                return output.getvalue(), "image/png"

            if mime == "image/png":
                # The larger PNG is a scientific figure. Lossless WebP keeps
                # fine labels while typically shrinking it substantially.
                output = io.BytesIO()
                image.save(output, format="WEBP", lossless=True, method=6)
                return output.getvalue(), "image/webp"

            if width > 2200:
                image.thumbnail((2200, 10000), Image.Resampling.LANCZOS)
            elif width > 1500:
                image.thumbnail((1500, 10000), Image.Resampling.LANCZOS)

            if mime == "image/jpeg" and image.mode not in {"RGB", "L"}:
                image = image.convert("RGB")
            output = io.BytesIO()
            image.save(output, format="WEBP", quality=80, method=6)
            return output.getvalue(), "image/webp"
    except Exception as error:
        print(f"Keeping original {mime} image ({len(data)} bytes): {error}")
    return data, mime


def extension_for(mime: str) -> str:
    return {
        "font/ttf": "ttf",
        "image/svg+xml": "svg",
        "image/png": "png",
        "image/webp": "webp",
        "image/jpeg": "jpg",
    }.get(mime, "bin")


def main() -> None:
    existing_parts = all(path.exists() for path in PARTS)
    if existing_parts:
        document = "".join(path.read_text(encoding="utf-8") for path in PARTS)
    else:
        document = (ROOT / "index.html").read_text(encoding="utf-8")

    ASSET_DIR.mkdir(parents=True, exist_ok=True)
    extracted: dict[str, tuple[str, int]] = {}

    def extract(match: re.Match[str]) -> str:
        original_mime = match.group(1)
        original = base64.b64decode(match.group(2))
        optimized, mime = resize_for_web(original, original_mime)
        digest = hashlib.sha256(optimized).hexdigest()[:16]
        ext = extension_for(mime)
        filename = f"{digest}.{ext}"
        target = ASSET_DIR / filename
        if not target.exists():
            target.write_bytes(optimized)
        extracted[filename] = (mime, len(optimized))
        return ASSET_URL + filename

    document = DATA_URI.sub(extract, document)
    document = document.replace(
        "fonts, including any derivative works, can be bundled, embedded, \n",
        "fonts, including any derivative works, can be bundled, embedded,\n",
    )

    image_number = 0

    def defer_image(match: re.Match[str]) -> str:
        nonlocal image_number
        tag = match.group(0)
        image_number += 1
        # Keep the three small institution marks and the portrait immediately
        # available. All other images sit lower on the long homepage.
        attrs = re.sub(r"\s+(?:loading|decoding|fetchpriority)=\"[^\"]*\"", "", tag, flags=re.I)
        if image_number <= 4:
            if image_number == 4:
                return attrs[:-1] + ' loading="eager" decoding="async" fetchpriority="high">'
            return attrs[:-1] + ' loading="eager" decoding="async">'
        return attrs[:-1] + ' loading="lazy" decoding="async">'

    document = IMG_TAG.sub(defer_image, document)
    (ROOT / "index.html").write_text(document, encoding="utf-8", newline="")

    print(f"Wrote {ROOT / 'index.html'} ({len(document.encode('utf-8')):,} bytes)")
    print(f"Extracted {len(extracted)} unique assets, {sum(size for _, size in extracted.values()):,} bytes")
    print(f"Marked {image_number} images for eager/lazy loading")


if __name__ == "__main__":
    main()
