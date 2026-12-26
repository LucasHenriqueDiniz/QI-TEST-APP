"""Checks the texts in store/ against Play's rules before they are pasted there.

usage: check_listings.py

Each text of store/listing-*.md and of the release notes is a code block under
a heading that carries its limit, like "## Título (máx. 30)". Fails when a
text is over its limit or missing, when a title or a short description has a
price or ranking word (decision D5; Play refuses them in the title), or when
the version in app.json has no release notes.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STORE = os.path.join(ROOT, "store")
BLOCK = re.compile(r"^## (?P<name>[^\n]+?) \(máx\. (?P<limit>\d+)\)\n+```\n(?P<text>.*?)\n```$", re.S | re.M)
FIELDS = ["Título", "Descrição curta", "Descrição completa"]
LOCALES = ["pt-BR", "en-US", "es-419"]
BANNED = re.compile(r"\b(gr[aá]tis|gratuit[oa]s?|free|melhor|best|mejor|top|n[ºo°]\s*1|#1)\b", re.I)


def blocks(path):
    with open(path, encoding="utf-8") as handle:
        return {match["name"]: (match["text"], int(match["limit"])) for match in BLOCK.finditer(handle.read())}


def problems():
    listings = sorted(glob.glob(os.path.join(STORE, "listing-*.md")))
    if len(listings) != len(LOCALES):
        yield f"{len(listings)} listings, expected {len(LOCALES)}"
    with open(os.path.join(ROOT, "app.json"), encoding="utf-8") as handle:
        notes = os.path.join(STORE, f"release-notes-{json.load(handle)['expo']['version']}.md")
    for path, expected in [*((path, FIELDS) for path in listings), (notes, LOCALES)]:
        name = os.path.basename(path)
        if not os.path.exists(path):
            yield f"{name}: missing"
            continue
        found = blocks(path)
        yield from (f"{name}: no text for {field!r}" for field in expected if field not in found)
        for field, (text, limit) in found.items():
            print(f"{name}: {field} {len(text)}/{limit}")
            if len(text) > limit:
                yield f"{name}: {field!r} has {len(text)} characters, the limit is {limit}"
            banned = BANNED.search(text)
            if banned and field in FIELDS[:2]:
                yield f"{name}: {field!r} says {banned[0]!r}"


if __name__ == "__main__":
    failed = list(problems())
    print("\n".join(f"FAIL {line}" for line in failed) or "OK")
    sys.exit(1 if failed else 0)
