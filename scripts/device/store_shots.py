"""Takes the raw store screenshots, per language, from a release build on an emulator.

usage: store_shots.py <out-dir> [--langs pt,en,es]

Needs a release build (the `preview` profile or the Test APK workflow), so no
dev button shows, on an emulator after `adb root`: the script writes what the
app has saved (sample tests, a paused one, the language and the theme, from
scripts/store/showcase.py). What was there goes back at the end. Airplane mode
keeps the test banner away and Android's demo mode cleans the status bar.

Saves <out-dir>/<lang>/<screen>.png, for scripts/store/marketing.py:
  home      Home of someone who already took tests
  result    a Detalhado result
  share     the picture that "Compartilhar resultado" makes of it
  profile   the same result, scrolled to the profile
  answer    one question of that test, with its explanation open
  history   the history
  question  a figure question
  first     Home before the first test, in the dark theme
"""
import argparse
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.parse

os.environ["QI_RELEASE"] = "1"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(os.path.dirname(HERE), "store")]
import showcase  # noqa: E402
import ui  # noqa: E402

RADIO = "android.widget.RadioButton"
PROFILE = r"^(Seu perfil|Your profile|Tu perfil)$"
SHARE = r"(Compartilhar resultado|Share result|Compartir resultado)$"
WHY = r"^(Por que esta é a certa|Why this one is right|Por qué esta es la correcta)$"
# The fox winks 1.1 s after it comes in; past this every screen is still.
SETTLED_S = 3.0
# Where the profile's title stops, in px: the top of its card is then just below the status bar.
PROFILE_TOP = 200
# The first move of a drag, in px. Android only uses it to tell a drag from a tap, and scrolls from there on.
DRAG_STARTS = 60


def save(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as handle:
        handle.write(data)


def screen():
    return subprocess.run(["adb", "exec-out", "screencap", "-p"], capture_output=True).stdout


def demo(command, **extras):
    ui.adb("shell", "am", "broadcast", "-a", "com.android.systemui.demo", "-e", "command", command,
           *[word for key, value in extras.items() for word in ("-e", key, value)])


def quiet_phone(on):
    ui.adb("shell", "cmd", "connectivity", "airplane-mode", "enable" if on else "disable")
    if not on:
        demo("exit")
        return
    ui.adb("shell", "settings", "put", "global", "sysui_demo_allowed", "1")
    demo("enter")
    demo("clock", hhmm="1000")
    demo("battery", level="100", plugged="false")
    demo("network", airplane="hide", wifi="show", level="4", fully="true")
    demo("notifications", visible="false")


def start(backup, lang, theme, values):
    """Opens Home with `values` saved, and nothing else of what the showcase writes."""
    ui.adb("shell", "am", "force-stop", ui.PACKAGE)
    ui.write_storage(backup, values, [key for key in ("testHistory", "testAnswers", "testProgress") if key not in values],
                     {"userLanguage": lang, "themePreference": theme})
    ui.cold_start()
    button, _ = ui.wait_for(ui.start_button, timeout=60)
    if not button:
        sys.exit("Home did not appear")
    time.sleep(SETTLED_S)
    return button


def open_and_settle(url, ready):
    """Opens a route and waits for `ready(nodes)`: on a busy computer a screen once took over 3 s to fill."""
    ui.open_route(url)
    if not ui.wait_for(lambda nodes: ready(ui.ours(nodes)), timeout=20)[0]:
        sys.exit(f"{url.split('?')[0]} did not fill")
    time.sleep(SETTLED_S)


def drag_up(distance):
    """Scrolls the screen by `distance` px and lets go without a fling."""
    width, height = ui.screen_size()
    x, start = width // 2, height * 3 // 4
    y = start - DRAG_STARTS
    steps = [f"input motionevent DOWN {x} {start}", f"input motionevent MOVE {x} {y}"]
    steps += [f"input motionevent MOVE {x} {y - distance * step // 6}" for step in range(1, 7)]
    ui.adb("shell", " && ".join([*steps, "sleep 0.4", f"input motionevent MOVE {x} {y - distance}", f"input motionevent UP {x} {y - distance}"]))
    time.sleep(0.8)


def scroll_to_profile():
    for _ in range(4):
        title = ui.find(ui.ours(ui.dump()), pattern=PROFILE)
        distance = title[0].box[1] - PROFILE_TOP if title else 600
        if title and distance < 20:
            return
        drag_up(min(distance, 1200))
    sys.exit("could not bring the profile to the top")


def shared_picture():
    """Taps "Compartilhar resultado" and reads the PNG it wrote in the app's cache."""
    ui.adb("shell", f"rm -f $(find /data/data/{ui.PACKAGE}/cache -name '*.png')")
    ui.tap(ui.find(ui.ours(ui.dump()), pattern=SHARE)[0])
    for _ in range(20):
        time.sleep(0.5)
        found = ui.adb("shell", f"cd /data/data/{ui.PACKAGE} && find cache -name '*.png' -size +20k").split()
        if found:
            time.sleep(1.5)
            data = ui.read_app_file(found[0])
            ui.back()
            time.sleep(1.0)
            return data
    sys.exit("sharing wrote no picture")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("out")
    parser.add_argument("--langs", default="pt,en,es")
    args = parser.parse_args()
    ui.require_device()
    if not ui.rooted():
        sys.exit("run `adb root` first, on an emulator whose image has no Play Store")

    entry = showcase.history()[0]
    result = "testeqi://results?mode=history&entry=" + urllib.parse.quote(json.dumps(entry, ensure_ascii=False), safe="")
    answer = f"testeqi://answer?date={urllib.parse.quote(entry['date'], safe='')}&number={showcase.explained_number(entry)}"

    with tempfile.TemporaryDirectory(prefix="qi-storage-") as backup:
        ui.pull_storage(backup)
        if not os.path.exists(os.path.join(backup, "RKStorage")):
            sys.exit("open the app once first: it has no storage yet")
        quiet_phone(True)
        try:
            for lang in args.langs.split(","):
                def shot(name, data=None):
                    save(os.path.join(args.out, lang, f"{name}.png"), data or screen())

                start(backup, lang, "light", showcase.storage())
                shot("home")
                open_and_settle(result, lambda nodes: ui.find(nodes, pattern=SHARE))
                shot("result")
                shot("share", shared_picture())
                scroll_to_profile()
                shot("profile")
                open_and_settle(answer, lambda nodes: ui.find(nodes, pattern=WHY))
                shot("answer")
                open_and_settle("testeqi://history", ui.start_button)
                shot("history")

                ui.tap(start(backup, lang, "light", {**showcase.storage(), "testProgress": showcase.progress()}))
                ui.wait_for(lambda nodes: ui.find(ui.ours(nodes), cls=RADIO), timeout=15)
                time.sleep(SETTLED_S)
                shot("question")

                start(backup, lang, "dark", {})
                shot("first")
                print(f"{lang}: 8 shots in {os.path.join(args.out, lang)}", flush=True)
        finally:
            quiet_phone(False)
            ui.adb("shell", "am", "force-stop", ui.PACKAGE)
            ui.push_storage(backup)


if __name__ == "__main__":
    main()
