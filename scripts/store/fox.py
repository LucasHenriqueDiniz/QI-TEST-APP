"""The Astuto fox as SVG: the store icon, the app's images and the store artwork.

Same drawing as components/Fox.tsx, on a 512x512 canvas with the axis at
x=256. Change one, change the other.
"""
FUR_LIGHT, FUR_DARK, INK = "#FF9A3C", "#F57C1F", "#231B57"
CHEEK_LIGHT, CHEEK_DARK, LENS = "#FFFFFF", "#EFEAFF", "#FFF6EE"
VIOLET = "#5B4FE9"

HEAD = [(256, 176), (206, 164), (104, 78), (84, 262), (256, 430)]
EAR = [(122, 118), (114, 214), (178, 170)]
CHEEK = "M84 262 Q170 250 214 300 Q240 340 256 430 Z"
CHEEK_MIRROR = "M428 262 Q342 250 298 300 Q272 340 256 430 Z"
NOSE = "M230 404 L282 404 Q286 404 283 410 L262 434 Q256 440 250 434 L229 410 Q226 404 230 404 Z"
LENSES = (177, 335)
LENS_Y = 256
BRIDGE = "M229 248 Q256 232 283 248"

# The head's box and the smallest circle around it, strokes included.
BOX = (73, 67, 366, 384)
CIRCLE = (256, 221, 220)


def _points(points, mirror=False):
    return " ".join(f"{512 - x if mirror else x},{y}" for x, y in points)


def _polygon(points, colour, width, mirror=False):
    return f'<polygon points="{_points(points, mirror)}" fill="{colour}" stroke="{colour}" stroke-width="{width}"/>'


def _eye(cx, closed):
    if closed:
        d = f"M{cx - 26} {LENS_Y + 9} Q{cx} {LENS_Y - 18} {cx + 26} {LENS_Y + 8}"
        return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="15" stroke-linecap="round"/>'
    return (f'<circle cx="{cx + 7}" cy="{LENS_Y + 4}" r="22" fill="{INK}"/>'
            f'<circle cx="{cx + 15}" cy="{LENS_Y - 4}" r="7" fill="{CHEEK_LIGHT}"/>')


def fox(mood="wink"):
    """The head in full colour. mood: wink (the icon's pose), open or happy."""
    left, right = {"wink": (False, True), "open": (False, False), "happy": (True, True)}[mood]
    glasses = "".join(f'<circle cx="{cx}" cy="{LENS_Y}" r="52" fill="{LENS}" stroke="{INK}" stroke-width="15"/>' for cx in LENSES)
    return ('<g stroke-linejoin="round">'
            + _polygon(HEAD, FUR_LIGHT, 22) + _polygon(HEAD, FUR_DARK, 22, mirror=True)
            + _polygon(EAR, INK, 10) + _polygon(EAR, INK, 10, mirror=True)
            + f'<path d="{CHEEK}" fill="{CHEEK_LIGHT}" stroke="{CHEEK_LIGHT}" stroke-width="22"/>'
            + f'<path d="{CHEEK_MIRROR}" fill="{CHEEK_DARK}" stroke="{CHEEK_DARK}" stroke-width="22"/>'
            + f'<path d="{NOSE}" fill="{INK}" stroke="{INK}" stroke-width="8"/>'
            + glasses + f'<path d="{BRIDGE}" fill="none" stroke="{INK}" stroke-width="15"/>'
            + _eye(LENSES[0], left) + _eye(LENSES[1], right) + "</g>")


def fox_mono():
    """One colour for Android's themed icons, which keep only the alpha: solid
    fur, half-tone cheeks, and holes where the drawing is dark."""
    white = "#FFFFFF"
    holes = (_polygon(EAR, "#000", 10) + _polygon(EAR, "#000", 10, mirror=True)
             + f'<path d="{NOSE}" fill="#000" stroke="#000" stroke-width="8"/>'
             + "".join(f'<circle cx="{cx}" cy="{LENS_Y}" r="52" fill="#fff" stroke="#000" stroke-width="15"/>' for cx in LENSES)
             + f'<path d="{BRIDGE}" fill="none" stroke="#000" stroke-width="15"/>'
             + _eye(LENSES[0], False).replace(INK, "#000") + _eye(LENSES[1], True).replace(INK, "#000"))
    return ('<defs><mask id="holes" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">'
            f'<rect width="512" height="512" fill="#fff"/><g stroke-linejoin="round">{holes}</g></mask>'
            '<mask id="cheeks" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">'
            '<rect width="512" height="512" fill="#fff"/><g stroke-linejoin="round" stroke-width="22">'
            f'<path d="{CHEEK}" fill="#777" stroke="#777"/><path d="{CHEEK_MIRROR}" fill="#777" stroke="#777"/></g></mask></defs>'
            '<g mask="url(#holes)"><g mask="url(#cheeks)" stroke-linejoin="round">'
            + _polygon(HEAD, white, 22) + _polygon(HEAD, white, 22, mirror=True) + "</g></g>")


def svg(size, drawing, scale, centre, background=None):
    """A square SVG with `drawing` at `scale` px per unit and its `centre` in the middle."""
    x, y = size / 2 - centre[0] * scale, size / 2 - centre[1] * scale
    rect = f'<rect width="{size}" height="{size}" fill="{background}"/>' if background else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">{rect}'
            f'<g transform="translate({x:.2f} {y:.2f}) scale({scale:.4f})">{drawing}</g></svg>')
