# Astuto (Teste de QI)

IQ-test app for Android (Expo SDK 57, React Native 0.86, expo-router), in pt, en and es. No backend: everything stays
in AsyncStorage and the only external service is AdMob. Three modes (20 / 40 / 90 questions) drawn from a 188-item bank,
plus an optional 90 s speed task.

`docs/architecture/ARCHITECTURE.md` holds the product decisions (D1–D11: audience, ads, scoring, modes, name) with
their reasons. They are the owner's: if a task conflicts with one, say so instead of working around it.

House rules (architecture, naming, git, testing) are skills of the `hexagram` Claude Code plugin
(`imgabrieldev/hexagram`), installed per machine. Where they differ from this file, this file wins.

## Commands

Yarn 1 (`yarn.lock`).

```bash
yarn install
git config core.hooksPath .githooks         # once per clone: strips AI attribution from commit messages
npx expo start --dev-client --localhost     # Metro; needs the EAS `development` build, AdMob does not run in Expo Go
node --test "tests/**/*.test.ts"            # unit tests: bank, selection, scoring, progress
node --test scripts/patterns/generate.test.mjs   # pattern generator; not part of `yarn test`
npx tsc --noEmit
npx expo export --platform android          # the JS bundle closes
python3 -I scripts/device/check_contrast.py # colour tokens, no phone needed
python3 -I scripts/store/check_listings.py  # store texts against Play's limits
node --test scripts/store/publish.test.mjs  # the listing is complete, texts and images; reaches no network
```

CI (`.github/workflows/ci.yml`) runs all of these on every pull request. `test-apk.yml`, started by hand, builds a
release APK without spending EAS builds.

- Keep the double quotes around the glob, here and in `package.json`. In single quotes, cmd on Windows finds 0 tests and
  still exits 0.
- There is no linter. On Windows, `python3` may be `python`.
- Tests run on plain Node with no bundler. A module they reach must import by relative path with the `.ts` extension
  (`./scoring/score.ts`), not `@/`, and must not pull in React Native. That is why scoring and selection live in
  `utils/scoring/` and the hooks only wrap them.

## Where things are

- `app/`: one file per route. `test.tsx` → `speed.tsx` (not after the 20-question mode) → `finishing.tsx` → interstitial → `results.tsx`.
- `data/questions.ts`: item metadata and the key index. Texts are in `assets/i18n/translations/{pt,en,es}.ts`, pattern
  SVGs in `assets/questions/patterns/`. The category `matrix` is numeric logic; the visual matrices are `patterns`.
  Use the `question-bank` skill to add or change items.
- `constants/theme.ts`: colour tokens. `utils/haptics.ts`: the only place that vibrates.
- `components/Fox.tsx` and `scripts/store/fox.py`: the same fox, for the app and for the images. Change both.
- `scripts/device/`: checks that drive a phone or an emulator over adb; its README lists each one and the known pitfalls.
- `store/`: Play listings, art and publishing notes. `scripts/store/README.md` explains how to redo the icons and images.
- `docs/plans/ui-redesign/`: finished slices, kept as a record of what was measured.

## Conventions

- Colours through `useAppTheme()`, text through `ThemedText`, visible strings through `t()` with the key in all three
  translation files.
- At most one `AdSlot` per screen, outside scroll content, with its height reserved before the ad loads (D2).
- Never colour a score by tier or use clinical labels. The fox never reacts to the score either (D11).
- One orange button per screen: `Button`'s primary variant.
- Store docs and app comments are in Portuguese; new docs and commits are in English. Commit subject is
  `<area>: <what changed>`, and the body says what was measured.

## What `tsc` and the bundle cannot see

- **Native breakage.** Both pass with the Android build broken. After changing a native dependency, the Expo SDK or a
  config plugin, only an EAS build proves it.
- **`plugins/withKotlinMetadataCheck.js` is required.** Google ships `play-services-ads` compiled with a newer Kotlin than
  Expo's. Raising `kotlinVersion` was tried and only inverts the error; see the plugin header.
- **Ad unit IDs fail silently.** Without them the app serves test ads and earns nothing. They live in `.env.local`
  (ignored) and, for cloud builds, in the EAS `production` environment. `preview` lacks them on purpose, so testers never
  click real ads. `.env` is committed: no real IDs there. Metro does not notice env changes, so export with `--clear`.
- **Layout.** Clipped options and text cut at large font scales have only shown up on a phone. The screen checks in
  `scripts/device/` are the proof, on a phone or on an emulator with the Test APK; if neither ran, say so.
- **macOS-only scripts.** `shot.sh`, the `offline` gate of `release_gate.py`, `measure-holes.py` and
  `generate.mjs --render` call `sips`, `swift` or `qlmanage`.

## Releasing

Builds, submissions and anything in the Play Console happen only when the owner asks for that step.

1. `eas build --platform android --profile preview` gives an APK; install it and run
   `python3 -I scripts/device/release_gate.py <apk>`, which must print `PASS` for every gate.
2. `eas build --platform android --profile production` gives the AAB. EAS owns `versionCode` (`appVersionSource: remote`,
   `autoIncrement`), so it stays out of `app.json`. The version users see is `expo.version` there.
3. `eas submit --platform android --profile production` sends it to the production track as a draft, using the key in
   `secrets/` (ignored; never commit it). Publishing the draft is done by hand in the Play Console, or by step 4.
4. `node scripts/store/publish.mjs` lists what the store page would get from `store/` and sends nothing. `--rehearse`
   asks Google whether it would take it all and changes nothing. With `--send` the texts, icon and images go to
   Google's review and then to the public; `--release <versionCode>` publishes that draft with them, so a new name and
   the app that carries it arrive together.

Do not run `eas build:configure`: it overwrites `eas.json`. The package name `com.lhdiniz.testeqi` cannot change.
The live privacy page is a copy in the portfolio repository, so a change in `store/privacy-page/` must be copied there.
