"""Writes every icon of the app and of the store from the fox drawing (fox.py).

usage: icons.py

  assets/images/icon.png                1024  the app icon, violet background
  assets/images/adaptive-icon.png       1024  Android foreground, transparent
  assets/images/adaptive-icon-mono.png  1024  Android 13+ themed icon
  assets/images/splash-icon.png          512  splash, transparent
  assets/images/favicon.png               48
  store/play-icon-512.png                512  the listing's icon

Android shows the middle 72 of the foreground's 108 dp and may crop to a
circle; only a 66 dp circle is always visible, so the fox's own circle fills
exactly that. Needs Chrome or Edge and ImageMagick.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import chrome  # noqa: E402
import fox  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))
IMAGES = os.path.join(ROOT, "assets", "images")
SAFE = 66 / 108


def page(drawing):
    return f'<!doctype html><meta charset="utf-8"><style>*{{margin:0}}svg{{display:block}}</style>{drawing}'


def full(size):
    """The whole square: the approved icon, the fox at 1.04 of a 512 canvas."""
    return fox.svg(size, fox.fox(), size / 512 * 1.04, (256, 254), fox.VIOLET)


def inside_circle(size, drawing, diameter):
    cx, cy, radius = fox.CIRCLE
    return fox.svg(size, drawing, diameter / (2 * radius), (cx, cy))


def main():
    jobs = [
        (os.path.join(IMAGES, "icon.png"), 1024, full(1024), False),
        (os.path.join(IMAGES, "adaptive-icon.png"), 1024, inside_circle(1024, fox.fox(), 1024 * SAFE), True),
        (os.path.join(IMAGES, "adaptive-icon-mono.png"), 1024, inside_circle(1024, fox.fox_mono(), 1024 * SAFE), True),
        (os.path.join(IMAGES, "splash-icon.png"), 512, inside_circle(512, fox.fox(), 500), True),
        (os.path.join(IMAGES, "favicon.png"), 48, full(48), False),
        (os.path.join(ROOT, "store", "play-icon-512.png"), 512, full(512), True),
    ]
    for out, size, drawing, alpha in jobs:
        chrome.render(page(drawing), size, size, out, alpha)
        print(os.path.relpath(out, ROOT))


if __name__ == "__main__":
    main()
