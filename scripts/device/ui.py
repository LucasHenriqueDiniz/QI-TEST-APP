"""Shared adb + uiautomator helpers for the device scripts.

Every script in this folder drives the dev build on a phone connected over
USB, or any build on an emulator (README, "On an emulator"). Nothing here
knows about a specific screen beyond the labels passed in.
"""
import contextlib
import json
import os
import re
import shlex
import shutil
import sqlite3
import subprocess
import tempfile
import time
import xml.etree.ElementTree as ET

PACKAGE = "com.lhdiniz.testeqi"
DEV_CLIENT_URL = "exp+teste-de-qi://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081"
BOUNDS = re.compile(r"\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]")
PROGRESS = re.compile(r"(\d+)\s*(?:de|/|of)\s*(\d+)")
# The counter's accessibility label ("Questão 37 de 40"): the visible text
# counts down ("faltam 3") on the last five questions since slice 06.
PROGRESS_DESC = re.compile(r"^\D*(\d+)\s*(?:de|/|of)\s*(\d+)\D*$")


def adb(*args, check=False):
    # Windows would decode the screen's text as cp1252 and no label with an accent would match.
    result = subprocess.run(["adb", *args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and result.returncode != 0:
        raise RuntimeError(f"adb {' '.join(args)} failed: {result.stderr.strip()}")
    return result.stdout


def require_device():
    lines = [l for l in adb("devices").splitlines()[1:] if l.strip()]
    ready = [l for l in lines if l.split()[-1] == "device"]
    if not ready:
        raise SystemExit("no authorised device on adb (plug the phone, accept USB debugging)")


def screen_size():
    # With `wm size <override>` the first line still carries the physical size.
    match = re.search(r"(\d+)x(\d+)", adb("shell", "wm", "size").splitlines()[-1])
    return int(match[1]), int(match[2])


def density():
    match = re.search(r"(\d+)", adb("shell", "wm", "density").splitlines()[-1])
    return int(match[1]) / 160


def cold_start():
    """Force-stops and opens the app: the dev client on Metro, or with
    QI_RELEASE=1 a release/preview build, which has no dev launcher."""
    adb("shell", "am", "force-stop", PACKAGE)
    if os.environ.get("QI_RELEASE") == "1":
        adb("shell", "am", "start", "-n", f"{PACKAGE}/.MainActivity")
        return
    adb("reverse", "tcp:8081", "tcp:8081")
    adb("shell", "am", "start", "-a", "android.intent.action.VIEW", "-d", DEV_CLIENT_URL, PACKAGE)


# The round of every pattern item in the bank, in order; the branch exists only
# in a dev bundle (`__DEV__` in app/test.tsx) and saves nothing.
DEV_ROUND_URL = "testeqi://test?only=patterns"


def open_route(url):
    """Deep-links a route of the running app. The app must already be running
    its JS bundle (e.g. on Home after cold_start): on a cold process the dev
    client shows its launcher instead of the route.

    `adb shell` hands the command to the phone's shell, where an unquoted `&`
    ends it: `/test?q=13&lang=en` arrived as `/test?q=13`, in pt. Quoted here.
    """
    adb("shell", "am", "start", "-a", "android.intent.action.VIEW", "-d", shlex.quote(url), PACKAGE)


def open_dev_round():
    """Deep-links the pattern-only round (see DEV_ROUND_URL)."""
    open_route(DEV_ROUND_URL)


def open_single_question(question_id, lang=None):
    """Deep-links one question by its bank id (`/test?q=<id>`, dev bundle only;
    nothing is saved). `lang` switches the app to that language while the
    question is open; the previous language comes back when it is left."""
    url = f"testeqi://test?q={question_id}" + (f"&lang={lang}" if lang else "")
    open_route(url)


def back():
    adb("shell", "input", "keyevent", "KEYCODE_BACK")


_radios_off = []


def airplane(on):
    """Takes the phone off every network, or back on. Before Android 11 adb cannot switch airplane mode, so the
    radios that were on go off one by one, and coming back waits for the phone to join a network again."""
    if int(adb("shell", "getprop", "ro.build.version.sdk") or 0) >= 30:
        adb("shell", "cmd", "connectivity", "airplane-mode", "enable" if on else "disable")
        time.sleep(2.5)
        return
    if on:
        settings = {"wifi": "wifi_on", "data": "mobile_data"}
        _radios_off[:] = [r for r, key in settings.items() if adb("shell", "settings", "get", "global", key).strip() == "1"]
    for radio in _radios_off:
        adb("shell", "svc", radio, "disable" if on else "enable")
    deadline = time.time() + 45
    while ("Active default network: none" in adb("shell", "dumpsys", "connectivity")) != on:
        if time.time() > deadline:
            raise RuntimeError("still online" if on else "no network yet: join the Wi-Fi in the phone's settings")
        time.sleep(1)


# Results has no stack header since slice 03; the hero's overline is the
# screen's first text, upper-cased in JS.
RESULTS_TITLE = r"(?i)^(Seu resultado|Your result|Tu resultado|Seu QI estimado|Your estimated IQ|Tu CI estimado)$"


# The speed test offered after a Normal or Detalhado round.
SPEED_SKIP = r"^(Pular|Skip|Omitir)$"


def reach_results(timeout=45):
    """Waits for Results after the last answer, skipping the speed test and closing the interstitial on the way.

    Recognises Results by its title, not the share button, which can be below
    the fold. The interstitial runs in the app's own package (AdActivity), so
    it cannot be told apart by package; its close button appears top-right
    after a few seconds, so it, or its spot when it has no label, is tapped
    between polls.
    """
    deadline = time.time() + timeout
    while time.time() < deadline:
        nodes = ours(dump())
        if find(nodes, pattern=RESULTS_TITLE):
            return True
        skip = find(nodes, pattern=SPEED_SKIP)
        if skip:
            tap(skip[0])
            time.sleep(1)
            continue
        time.sleep(6)
        width, _ = screen_size()
        close = find(dump(), cls="android.widget.Button", pattern=r"(?i)^(close|fechar|cerrar)$")
        tap(close[0] if close else (width - 68, 150))
        time.sleep(1)
    return False


class Node:
    def __init__(self, el):
        self.el = el
        self.cls = el.get("class") or ""
        self.text = el.get("text") or ""
        self.desc = el.get("content-desc") or ""
        self.label = self.desc or self.text
        self.clickable = el.get("clickable") == "true"
        self.enabled = el.get("enabled") != "false"
        self.scrollable = el.get("scrollable") == "true"
        x1, y1, x2, y2 = map(int, BOUNDS.match(el.get("bounds")).groups())
        self.box = (x1, y1, x2, y2)

    @property
    def center(self):
        x1, y1, x2, y2 = self.box
        return (x1 + x2) // 2, (y1 + y2) // 2

    @property
    def height(self):
        return self.box[3] - self.box[1]

    def __repr__(self):
        return f"<{self.cls.rsplit('.', 1)[-1]} {self.label[:40]!r} {self.box}>"


def dump(retries=6):
    """Current UI tree. Retries because uiautomator fails while the UI animates.

    A failed dump ("null root node", "could not get idle state") leaves the
    previous /sdcard/ui.xml in place, so reading the file without checking the
    command's output would return the tree of whatever was on screen before —
    for the first ~2 s after a cold start, that is the previous screen.
    """
    for attempt in range(retries):
        said = adb("shell", "uiautomator", "dump", "/sdcard/ui.xml")
        if "dumped to" in said:
            raw = adb("exec-out", "cat", "/sdcard/ui.xml")
            try:
                root = ET.fromstring(raw)
                return [Node(el) for el in root.iter("node") if el.get("bounds")]
            except ET.ParseError:
                pass
        time.sleep(0.4 * (attempt + 1))
    raise RuntimeError("uiautomator dump kept failing")


def ours(nodes):
    return [n for n in nodes if n.el.get("package") == PACKAGE]


def tap(node_or_xy):
    x, y = node_or_xy.center if isinstance(node_or_xy, Node) else node_or_xy
    adb("shell", "input", "tap", str(x), str(y))


def find(nodes, label=None, cls=None, pattern=None):
    out = []
    for n in nodes:
        if cls and n.cls != cls:
            continue
        if label is not None and n.label != label and n.text != label:
            continue
        if pattern is not None and not re.search(pattern, n.label or n.text):
            continue
        out.append(n)
    return out


def wait_for(predicate, timeout=15.0, interval=0.4):
    """Polls the UI until predicate(nodes) is truthy; returns (value, nodes)."""
    deadline = time.time() + timeout
    while True:
        nodes = dump()
        value = predicate(nodes)
        if value:
            return value, nodes
        if time.time() > deadline:
            return None, nodes
        time.sleep(interval)


def ad_node(nodes):
    """The banner: a WebView labelled as a test ad or any WebView in our window."""
    webviews = [n for n in nodes if n.cls == "android.webkit.WebView"]
    return min(webviews, key=lambda n: -n.box[1]) if webviews else None


def primary_button(nodes):
    """Bottom-most enabled Button of ours with a label: the screen's main action."""
    buttons = [n for n in ours(nodes) if n.cls == "android.widget.Button" and n.label]
    return max(buttons, key=lambda n: n.box[3]) if buttons else None


START_LABELS = r"\b(Começar|Comecar|Continuar|Fazer novo|Retomar|Start|Continue|Resume|Take|Empezar|Comenzar|Hacer)"


def start_button(nodes):
    """The button that starts or resumes a test on Home, by label in pt/en/es."""
    hits = [n for n in ours(nodes) if n.cls == "android.widget.Button" and re.search(START_LABELS, n.label)]
    return hits[0] if hits else None


RESTART_LABELS = r"(?i)^(recomeçar|start over|empezar de nuevo)$"


def restart_button(nodes):
    """Home's "Recomeçar" (a test in progress), or the same button on its confirm sheet; None otherwise.

    Since slice 08 there is no resume prompt: Home's "Continuar teste" resumes
    at once, and "Recomeçar" asks on a bottom sheet whose confirm button has
    the same label (the sheet is its own window, so a dump shows one or the
    other).
    """
    for n in ours(nodes):
        if n.cls == "android.widget.Button" and re.fullmatch(RESTART_LABELS, n.label.split(", ")[-1].strip()):
            return n
    return None


def discard_progress():
    """On Home with a test in progress: "Recomeçar", then confirm. Returns whether there was one."""
    restart = restart_button(dump())
    if not restart:
        return False
    tap(restart)
    confirm, _ = wait_for(lambda ns: restart_button(ns) if not find(ours(ns), pattern=r"(?i)^(Continuar teste|Continue test|Continuar test)$") else None, timeout=10)
    if confirm:
        tap(confirm)
    wait_for(lambda ns: not restart_button(ns), timeout=10)
    return True


def dismiss_logbox(nodes):
    for n in nodes:
        if n.desc.startswith("!,"):
            closers = [c for c in nodes if c is not n and c.clickable and _inside(c.box, n.box)]
            if closers:
                tap(closers[-1])
                return True
    return False


def progress(nodes):
    """(current, total) from the test's counter: its text ("7/40", "7 de 40"),
    or its accessibility label when the text is counting down."""
    for n in nodes:
        match = PROGRESS.fullmatch((n.text or "").strip())
        if match:
            return int(match[1]), int(match[2])
    for n in ours(nodes):
        match = PROGRESS_DESC.match((n.desc or "").strip())
        if match:
            return int(match[1]), int(match[2])
    return None


# --- writing the app's storage (the app stopped) -------------------------

STORAGE_FILES = ("RKStorage", "RKStorage-wal", "RKStorage-shm")
REMOTE_TMP = "/data/local/tmp/qi-rkstorage"


def rooted():
    """Whether adb's shell is root: an emulator image without the Play Store, after `adb root`.
    Root reaches the storage of a release build; elsewhere only `run-as` does, on the dev build."""
    return adb("shell", "id", "-u").strip() == "0"


def _in_app_folder(command):
    """The shell line that runs `command` in the app's data folder. One string, because `adb exec-out`
    quotes every argument after the first and `&&` would stop being an operator."""
    return f"cd /data/data/{PACKAGE} && {command}" if rooted() else f"run-as {PACKAGE} {command}"


def read_app_file(path):
    """A file of the app's data folder as bytes, or None when it is missing or out of reach."""
    raw = subprocess.run(["adb", "exec-out", _in_app_folder(f"cat {path}")], capture_output=True).stdout
    return None if not raw or raw.startswith((b"cat:", b"run-as:", b"/system/bin/sh:")) else raw


def pull_storage(folder):
    """Copies the app's AsyncStorage files (RKStorage and its -wal/-shm) into `folder`."""
    for name in STORAGE_FILES:
        raw = read_app_file(f"databases/{name}")
        if raw:
            with open(os.path.join(folder, name), "wb") as handle:
                handle.write(raw)


def push_storage(folder):
    """Puts the files in `folder` back as the app's storage; a missing -wal/-shm is removed on the phone."""
    for name in STORAGE_FILES:
        local, remote = os.path.join(folder, name), f"databases/{name}"
        if os.path.exists(local):
            adb("push", local, f"{REMOTE_TMP}-{name}")
            adb("shell", "chmod", "644", f"{REMOTE_TMP}-{name}")
            adb("shell", _in_app_folder(f"cp {REMOTE_TMP}-{name} {remote}"))
            if rooted():
                # A file root creates is root's, and the app could not open it.
                adb("shell", _in_app_folder(f"chown $(stat -c %u:%g .) {remote} && restorecon {remote}"))
            adb("shell", "rm", "-f", f"{REMOTE_TMP}-{name}")
        else:
            adb("shell", _in_app_folder(f"rm -f {remote}"))


def write_storage(original, values, remove, text=None):
    """A copy of `original` with `values` set (JSON) and `remove` deleted, folded into one file, on the phone.
    `text` holds the two keys the app saves as plain text: userLanguage and themePreference."""
    rows = {key: json.dumps(value) for key, value in values.items()} | (text or {})
    with tempfile.TemporaryDirectory() as folder:
        for name in STORAGE_FILES:
            if os.path.exists(os.path.join(original, name)):
                shutil.copy(os.path.join(original, name), folder)
        # sqlite3's own `with` commits and leaves the file open, and Windows cannot delete an open file.
        with contextlib.closing(sqlite3.connect(os.path.join(folder, "RKStorage"))) as db:
            for key in remove:
                db.execute("DELETE FROM catalystLocalStorage WHERE key = ?", (key,))
            for key, value in rows.items():
                db.execute("INSERT OR REPLACE INTO catalystLocalStorage (key, value) VALUES (?, ?)", (key, value))
            db.commit()
            db.execute("PRAGMA wal_checkpoint(TRUNCATE)")
        for name in STORAGE_FILES[1:]:
            path = os.path.join(folder, name)
            if os.path.exists(path):
                os.remove(path)
        push_storage(folder)


def read_storage(key):
    """The app's AsyncStorage value for `key`, parsed from JSON, or None.

    AsyncStorage 2.x on Android is the SQLite file `databases/RKStorage`. The
    WAL comes along because a write the app just made may live only there.
    """
    with tempfile.TemporaryDirectory(prefix="rkstorage-") as folder:
        pull_storage(folder)
        path = os.path.join(folder, "RKStorage")
        if not os.path.exists(path):
            raise RuntimeError("could not copy RKStorage out of the app (is the dev build installed?)")
        with contextlib.closing(sqlite3.connect(path)) as db:
            row = db.execute("SELECT value FROM catalystLocalStorage WHERE key = ?", (key,)).fetchone()
    return json.loads(row[0]) if row else None


def _inside(inner, outer):
    return inner[0] >= outer[0] and inner[1] >= outer[1] and inner[2] <= outer[2] and inner[3] <= outer[3]


def shots_dir():
    path = os.environ.get("SHOTS_DIR") or os.path.join(os.environ.get("TMPDIR", "/tmp"), "qi-shots")
    os.makedirs(path, exist_ok=True)
    return path
