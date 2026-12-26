"""Renders a page to PNG in headless Chrome (or Edge). Used by icons.py and marketing.py."""
import os
import pathlib
import shutil
import subprocess
import tempfile

CANDIDATES = [
    os.environ.get("CHROME", ""),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "google-chrome",
    "chromium",
]


def browser():
    for path in CANDIDATES:
        if path and (os.path.exists(path) or shutil.which(path)):
            return path
    raise SystemExit("no Chrome or Edge found; set CHROME to its path")


def file_url(path):
    return pathlib.Path(path).absolute().as_uri()


def render(page, width, height, out, alpha=False):
    """`page` is a whole HTML document. Without `alpha` the PNG is RGB, as Play asks for screenshots."""
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        source = os.path.join(folder, "page.html")
        with open(source, "w", encoding="utf-8") as handle:
            handle.write(page)
        shot = os.path.join(folder, "shot.png")
        subprocess.run([browser(), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                        "--allow-file-access-from-files", "--virtual-time-budget=4000", "--no-first-run",
                        f"--user-data-dir={os.path.join(folder, 'profile')}",
                        *(["--default-background-color=00000000"] if alpha else []),
                        f"--window-size={width},{height}", f"--screenshot={shot}", file_url(source)],
                       capture_output=True, check=True)
        flatten = ["-define", "png:color-type=6"] if alpha else ["-alpha", "off", "-define", "png:color-type=2"]
        subprocess.run(["magick", shot, "-crop", f"{width}x{height}+0+0", "+repage", "-strip", *flatten, out], check=True)
