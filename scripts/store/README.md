# Icons, store images and store texts

Everything the listing shows is drawn by code from the same fox
(`fox.py`, which mirrors `components/Fox.tsx`) and from real screens of the
app. Needs ImageMagick and Chrome or Edge (`chrome.py` finds it on macOS,
Windows and Linux; set `CHROME` otherwise).

| script | writes |
|---|---|
| `icons.py` | the app's icons in `assets/images/` and `store/play-icon-512.png` |
| `marketing.py <raw>` | `store/screenshots/<locale>/1…8.png` (1080×1920) and `store/feature-graphic-<locale>.png` (1024×500) |
| `check_listings.py` | nothing: checks the texts in `store/` against Play's limits (CI runs it) |
| `publish.mjs` | nothing here: `--rehearse` asks Google whether it would take the texts and images of `store/`, `--send` puts them on the Play Console. Only when the owner asks |

## The eight screenshots

The first three are what people see without scrolling the listing.

| file | screen | pt-BR headline |
|---|---|---|
| `1-result` | a Detalhado result | Descubra seu **QI** |
| `2-question` | a figure question anyone can solve at a glance | Qual figura **está faltando?** |
| `3-answer` | the review of a wrong answer, its explanation enlarged | Entenda cada **resposta** |
| `4-strengths` | the result's profile by area | Veja seus **pontos fortes** |
| `5-friends` | the picture the app shares, between two chat bubbles | Desafie seus **amigos** |
| `6-progress` | the history | Acompanhe sua **evolução** |
| `7-lengths` | Home, with the three lengths | Você escolhe o **tamanho** |
| `8-offline` | Home before the first test, dark theme | Sem cadastro e **sem internet** |

No price, ranking or duration words (decision D5; Play refuses "free",
"best" and "#1" in images). No store name or call to action either, which is
why `5-friends` cuts the shared picture before "Busque Astuto no Google Play":
Play leaves such screenshots out of its recommendations. The headline stays in the top fifth of the
picture, Play's limit for text over a screenshot. The phone always runs off
the bottom, so the banner's place is never in view.

## Redoing them after a change in the app

A release APK (the `preview` profile, or the free `Test APK` workflow) on an
emulator whose image has no Play Store, because the shots need `adb root`:

```bash
adb root && adb install -r app-release.apk      # open the app once
python3 scripts/device/store_shots.py <raw>     # 24 raw shots, about 4 minutes
python3 scripts/store/marketing.py <raw>        # writes into store/
```

The raw shots show sample data, not a real person's: `showcase.json` (eight
tests rising to 124) plus the answers and the paused test that `showcase.py`
adds. Use a 1080×2340 screen at 450 dpi, which is the phone the layout was
drawn for (384×832 dp).
