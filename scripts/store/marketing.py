"""Draws the listing's screenshots and feature graphics around the real screens of the app.

usage: marketing.py <raw-dir> [<store-dir>] [--langs pt,en,es]

<raw-dir>/<lang>/<screen>.png are the phone's shots, from
scripts/device/store_shots.py. Writes into <store-dir> (default store/):
  screenshots/<locale>/1-result.png … 8-offline.png   1080x1920
  feature-graphic-<locale>.png                        1024x500

RGB without alpha, as Play asks. No price, ranking or duration words (decision
D5; Play refuses "free", "best" and "#1" in images). The headline stays in the
top fifth of the picture, Play's limit for text over a screenshot. Fonts are
the app's, from node_modules. Needs Chrome or Edge and ImageMagick.
"""
import argparse
import concurrent.futures
import html
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import chrome  # noqa: E402
import fox  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))
FONTS = os.path.join(ROOT, "node_modules", "@expo-google-fonts")
LOCALES = {"pt": "pt-BR", "en": "en-US", "es": "es-419"}
WIDTH, HEIGHT = 1080, 1920

INK, ORANGE, VIOLET, WHITE = fox.INK, fox.FUR_LIGHT, fox.VIOLET, "#FFFFFF"
# background, headline, highlight block, text on the block, loose tiles, their shapes
THEMES = {
    "violet": ("linear-gradient(180deg,#6A5CF5,#4A3FD6)", WHITE, ORANGE, INK, "rgba(255,255,255,.16)", WHITE),
    "orange": ("linear-gradient(180deg,#FFB263,#FF9330)", INK, INK, WHITE, "rgba(255,255,255,.34)", INK),
    "light": ("linear-gradient(180deg,#F1EFFF,#DCD8FF)", INK, VIOLET, WHITE, "rgba(91,79,233,.14)", VIOLET),
    "dark": ("linear-gradient(180deg,#2B2070,#17103F)", WHITE, ORANGE, INK, "rgba(255,255,255,.12)", WHITE),
}

# file, screen, theme, headline per language: two lines, the *highlighted* words in a coloured block
SLIDES = [
    ("1-result", "result", "violet",
     {"pt": "Descubra\nseu *QI*", "en": "Discover\nyour *IQ*", "es": "Descubre\ntu *CI*"}),
    ("2-question", "question", "orange",
     {"pt": "Qual figura\n*está faltando?*", "en": "Which shape\n*is missing?*", "es": "¿Qué figura\n*falta aquí?*"}),
    ("3-answer", "answer", "light",
     {"pt": "Entenda\ncada *resposta*", "en": "Understand\nevery *answer*", "es": "Entiende\ncada *respuesta*"}),
    ("4-strengths", "profile", "violet",
     {"pt": "Veja seus\n*pontos fortes*", "en": "See where\nyou *shine*", "es": "Mira tus\n*puntos fuertes*"}),
    ("5-friends", "share", "orange",
     {"pt": "Desafie\nseus *amigos*", "en": "Challenge\nyour *friends*", "es": "Reta a\ntus *amigos*"}),
    ("6-progress", "history", "light",
     {"pt": "Acompanhe\nsua *evolução*", "en": "Track your\n*progress*", "es": "Sigue\ntu *evolución*"}),
    ("7-lengths", "home", "violet",
     {"pt": "Você escolhe\no *tamanho*", "en": "You choose\nthe *length*", "es": "Tú eliges\nel *tamaño*"}),
    ("8-offline", "first", "dark",
     {"pt": "Sem cadastro\ne *sem internet*", "en": "No sign-up,\n*works offline*", "es": "Sin registro\ny *sin internet*"}),
]

# What the app says about the question of 3-answer, title and text, enlarged: its own card is too small to read.
EXPLANATION = {
    "pt": ("Por que esta é a certa",
           "Do quarto número em diante, cada um é a soma dos três anteriores: 1 + 2 + 4 = 7, 2 + 4 + 7 = 13. Então 4 + 7 + 13 = 24."),
    "en": ("Why this one is right",
           "From the fourth number on, each is the sum of the three before it: 1 + 2 + 4 = 7, 2 + 4 + 7 = 13. So 4 + 7 + 13 = 24."),
    "es": ("Por qué esta es la correcta",
           "Desde el cuarto número, cada uno es la suma de los tres anteriores: 1 + 2 + 4 = 7, 2 + 4 + 7 = 13. Entonces 4 + 7 + 13 = 24."),
}
# The two chat bubbles around the shared picture in 5-friends.
CHAT = {
    "pt": ("Fiz 124. Consegue mais?", "Agora é a minha vez!"),
    "en": ("I got 124. Can you beat it?", "My turn now!"),
    "es": ("Saqué 124. ¿Puedes más?", "¡Ahora me toca a mí!"),
}
FEATURE = {
    "pt": ("Descubra\nseu *QI*", "Lógica, figuras, números e palavras"),
    "en": ("Discover\nyour *IQ*", "Logic, shapes, numbers and words"),
    "es": ("Descubre\ntu *CI*", "Lógica, figuras, números y palabras"),
}

# Where a surface's edge crosses the fox, just below the nose, and its paws: components/FoxSheet.tsx.
EDGE, PAWS, PAW_WIDTH, PAW_HEIGHT = 444, (146, 366), 86, 60


def css(width, height, theme):
    background, text, block, on_block, _, _ = THEMES[theme]
    fonts = "".join(f"@font-face{{font-family:{family};font-weight:{weight};src:url('{chrome.file_url(os.path.join(FONTS, path))}')}}"
                    for family, weight, path in [
                        ("Manrope", 800, "manrope/800ExtraBold/Manrope_800ExtraBold.ttf"),
                        ("Manrope", 700, "manrope/700Bold/Manrope_700Bold.ttf"),
                        ("Inter", 500, "inter/500Medium/Inter_500Medium.ttf")])
    return f"""{fonts}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{position:relative;width:{width}px;height:{height}px;overflow:hidden;background:{background};color:{text}}}
h1{{position:absolute;font:800 122px/1.2 Manrope;letter-spacing:-4px;white-space:pre}}
h1 em{{display:inline-block;font-style:normal;line-height:1;background:{block};color:{on_block};
  padding:.05em .17em .15em;margin-left:-.05em;border-radius:.2em}}
.phone{{position:absolute;background:#120D33;box-shadow:0 40px 90px rgba(18,13,51,.38)}}
.screen{{overflow:hidden;background:#fff}} .screen img{{display:block;width:100%}}
svg,.tile,.bubble,.card,.panel{{position:absolute}}
.tile{{display:flex;align-items:center;justify-content:center;border-radius:27%;font:800 60px/1 Manrope}}
.bubble{{font:700 47px/1.2 Manrope;letter-spacing:-1px;padding:30px 42px;border-radius:52px;box-shadow:0 24px 60px rgba(35,27,87,.28)}}
.card{{border-radius:52px;overflow:hidden;box-shadow:0 40px 90px rgba(35,27,87,.42)}} .card img{{display:block;width:100%}}
.panel{{background:#fff;color:{INK};border-radius:56px 56px 0 0;box-shadow:0 -30px 80px rgba(35,27,87,.22)}}"""


def headline(text, left=84, top=88, size=122):
    parts = html.escape(text).split("*")
    marked = "".join(f"<em>{part}</em>" if index % 2 else part for index, part in enumerate(parts))
    return f'<h1 style="left:{left}px;top:{top}px;font-size:{size}px">{marked}</h1>'


def drawing(content, x, y, width, height, box):
    return f'<svg style="left:{x:.1f}px;top:{y:.1f}px" width="{width:.1f}" height="{height:.1f}" viewBox="{box}">{content}</svg>'


def fox_head(mood, centre, edge, size):
    """The fox behind a horizontal edge at y=`edge`, `size` px wide. Draw it before the surface."""
    k = size / 380
    return drawing(fox.fox(mood), centre - size / 2, edge - (EDGE - 60) * k, size, 396 * k, "66 60 380 396")


def fox_paws(centre, edge, size):
    """The paws over that edge. Draw them after the surface."""
    k, top = size / 380, EDGE - 26
    paws = ""
    for index, x in enumerate(PAWS):
        paws += (f'<rect x="{x - PAW_WIDTH / 2}" y="{top}" width="{PAW_WIDTH}" height="{PAW_HEIGHT}" rx="29" '
                 f'fill="{fox.FUR_LIGHT if index == 0 else fox.FUR_DARK}"/>')
        paws += "".join(f'<path d="M{x + dx} {top + PAW_HEIGHT - 9} v-15" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>'
                        for dx in (-14, 14))
    return drawing(paws, centre - size / 2, edge - 28 * k, size, (PAW_HEIGHT + 4) * k, f"66 {top - 2} 380 {PAW_HEIGHT + 4}")


GLYPHS = {
    "circle": '<circle cx="50" cy="50" r="24"/>',
    "triangle": '<path d="M50 24 L78 72 L22 72 Z"/>',
    "diamond": '<path d="M50 20 L80 50 L50 80 L20 50 Z"/>',
    "square": '<rect x="28" y="28" width="44" height="44" rx="4"/>',
}


def tiles(theme, places):
    """Loose pieces of a figure matrix, one of them missing: components/PuzzleTiles.tsx. (x, y, side, turn, shape)"""
    out, (_, _, _, _, fill, shape) = "", THEMES[theme]
    accent = ORANGE if theme in ("violet", "dark") else shape
    for x, y, side, turn, glyph in places:
        place = f"left:{x}px;top:{y}px;width:{side}px;height:{side}px;transform:rotate({turn}deg)"
        if glyph == "?":
            out += f'<div class="tile" style="{place};border:{side * .045:.0f}px dashed {accent};color:{accent};font-size:{side * .56:.0f}px">?</div>'
        else:
            out += (f'<div class="tile" style="{place};background:{fill}"><svg style="position:static" width="{side}" height="{side}" '
                    f'viewBox="0 0 100 100" fill="{shape}">{GLYPHS[glyph]}</svg></div>')
    return out


def phone(shot, top, cut=0, width=940):
    """The shot in a phone whose bottom runs off the picture, so the banner's place is never in view.
    `cut` hides that much of the shot's top, in the shot's pixels."""
    pad, radius = width * .018, width * .1
    inner = width - 2 * pad
    return (f'<div class="phone" style="left:{(WIDTH - width) / 2}px;top:{top}px;width:{width}px;padding:{pad}px;border-radius:{radius}px">'
            f'<div class="screen" style="border-radius:{radius - pad}px">'
            f'<img src="{chrome.file_url(shot)}" style="margin-top:{-cut * inner / 1080:.0f}px"></div></div>')


# A headline is as long as its language makes it, so a tile it would touch goes away.
CLEAR_TILES = """<script>
document.fonts.ready.then(() => {
  const text = document.createRange();
  text.selectNodeContents(document.querySelector("h1"));
  const lines = [...text.getClientRects()];
  for (const tile of document.querySelectorAll(".tile")) {
    const box = tile.getBoundingClientRect();
    if (lines.some((line) => line.left < box.right + 36 && line.right > box.left - 36 && line.top < box.bottom && line.bottom > box.top)) tile.remove();
  }
});
</script>"""


def document(width, height, theme, body):
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{css(width, height, theme)}</style></head>'
            f'<body>{body}{CLEAR_TILES}</body></html>')


def slide(raw, lang, name, screen, theme, titles):
    shot = os.path.join(raw, lang, f"{screen}.png")
    title = headline(titles[lang])
    corner = tiles(theme, [(806, 84, 92, -10, "circle"), (920, 60, 110, 9, "triangle"), (906, 196, 120, -7, "?")])

    if name == "1-result":
        top, centre, size = 560, 806, 370
        body = (tiles(theme, [(470, 420, 92, 12, "?")]) + title
                + fox_head("happy", centre, top, size) + phone(shot, top) + fox_paws(centre, top, size))
    elif name == "3-answer":
        top, centre, size = 1478, 850, 232
        cut = 312  # the status bar and the header: without them the four options fit above the panel
        heading, text = EXPLANATION[lang]
        text = text.replace(" + ", "\u00a0+\u00a0").replace(" = ", "\u00a0=\u00a0")  # an equation stays on one line
        body = (corner + title + phone(shot, 470, cut) + fox_head("open", centre, top, size)
                + f'<div class="panel" style="left:0;right:0;top:{top}px;height:{HEIGHT - top}px;padding:74px 84px">'
                  f'<p style="font:700 40px/1.3 Manrope;opacity:.7">{html.escape(heading)}</p>'
                  f'<p style="font:500 48px/1.42 Inter;letter-spacing:-.5px;margin-top:14px">{html.escape(text)}</p></div>'
                + fox_paws(centre, top, size))
    elif name == "5-friends":
        mine, theirs = CHAT[lang]
        width, shown = 820, 1492  # cut before "Busque Astuto no Google Play": Play refuses store names and calls to action in pictures
        body = (corner + title
                + f'<div class="card" style="left:{(WIDTH - width) // 2}px;top:566px;width:{width}px;height:{shown * width / 1080:.0f}px;transform:rotate(-4deg)">'
                  f'<img src="{chrome.file_url(shot)}"></div>'
                + f'<div class="bubble" style="right:56px;top:470px;background:{VIOLET};color:{WHITE};border-bottom-right-radius:12px">{html.escape(mine)}</div>'
                + f'<div class="bubble" style="left:56px;top:1700px;background:{WHITE};color:{INK};border-bottom-left-radius:12px">{html.escape(theirs)}</div>')
    elif name == "6-progress":
        top, centre, size = 590, 868, 200
        body = title + fox_head("wink", centre, top, size) + phone(shot, top) + fox_paws(centre, top, size)
    else:
        body = corner + title + phone(shot, 470)
    return document(WIDTH, HEIGHT, theme, body)


def feature(lang):
    title, line = FEATURE[lang]
    edge, centre, size = 410, 770, 326
    body = (tiles("violet", [(512, 60, 74, -10, "circle"), (536, 262, 84, 9, "?"), (930, 54, 84, 10, "triangle"), (948, 262, 60, -10, "diamond")])
            + fox_head("wink", centre, edge, size)
            + f'<div style="position:absolute;left:0;top:{edge}px;width:1024px;height:120px;background:#fff;border-radius:40px 40px 0 0"></div>'
            + fox_paws(centre, edge, size)
            + headline(title, 72, 84, 98)
            + f'<p style="position:absolute;left:74px;top:437px;font:500 27px/1.3 Inter;color:{INK}">{html.escape(line)}</p>')
    return document(1024, 500, "violet", body)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("raw")
    parser.add_argument("out", nargs="?", default=os.path.join(ROOT, "store"))
    parser.add_argument("--langs", default="pt,en,es")
    args = parser.parse_args()
    jobs = []
    for lang in args.langs.split(","):
        folder = os.path.join(args.out, "screenshots", LOCALES[lang])
        os.makedirs(folder, exist_ok=True)
        jobs += [(slide(args.raw, lang, *row), WIDTH, HEIGHT, os.path.join(folder, f"{row[0]}.png")) for row in SLIDES]
        jobs.append((feature(lang), 1024, 500, os.path.join(args.out, f"feature-graphic-{LOCALES[lang]}.png")))
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        list(pool.map(lambda job: chrome.render(*job), jobs))
    print(f"{len(jobs)} images in {args.out}")


if __name__ == "__main__":
    main()
