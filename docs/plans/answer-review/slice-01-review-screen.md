---
status: doing
---

# Slice 01 — Review the answers of a finished test

**Spec.** Research §5.7, with the differences listed under "Choices".

**Delivers.** "Revisar respostas" on Results, also when Results is opened from
a History row. It opens a list of the round's questions grouped by area; each
row says whether the person got it right ("Acertou") or offers "Ver resposta".
A row opens the question read-only, with the options in the order they were
shown, the person's choice outlined and the right one filled green. "Anterior"
and "Próxima" walk the list. Text in pt, en and es.

Only tests finished after this ships have it. Older results open as they do
today, without the button.

**Needs.** Nothing open. No native module, so no new dev build.

## Choices

- **Answers live in a new key, `testAnswers`, not inside `testHistory`** (the
  research put them in `HistoryItem`). Three reasons:
  - The history a user already has is never rewritten by this change.
  - Screens hand the whole `HistoryItem` to each other in the URL, and
    `speed.tsx` writes that copy back over the stored one. Ninety answers would
    travel through four screens.
  - Android reads an AsyncStorage value through a 2 MB cursor window. If
    `testHistory` outgrew it, the read would fail and the app would treat the
    history as empty. `testAnswers` keeps the last 100 rounds, about 0.5 MB in
    the worst case (all Detalhado).
- **What is stored is the option's position in the bank**, plus the order shown.
  The language can change between the test and the review.
- **No ad on the two new screens.** The slice was asked not to touch ads. One
  `AdSlot` per screen would be allowed by D2; that is the owner's call.
- **Clearing the history clears the answers too.**

## Updating with data from the current version

| saved data | what happens |
|---|---|
| history entries from any earlier version | untouched; they open as before, with no review button |
| a test in progress, saved by the current version | resumes at the same question. Its earlier answers have no stored choice: for a right answer the choice is the key itself; for a wrong one the review shows the right answer and says the choice was not stored |
| an id that has left the bank | that question is left out of the review; the others keep their number |

## Known risk: scores on a retake

Someone who reads the right answers and takes the test again can recognise a
question and score higher. The draw prefers the questions seen longest ago, but
two Detalhado rounds use almost the whole bank. The score rule does not change
in this slice. What would reduce the effect is a larger bank (D8 mentions 233
items).

Related: the `question-bank` skill replaces an item in place, keeping its id.
A review of an older round then shows the new text.

**Tests.**
- `tests/answerReview.test.ts`: the choice survives shuffling, all three modes, the
  100-round limit, and each row of the table above.
- The app on a seeded storage with data written by the current version: Home,
  History, an old result and the test in progress all open, and nothing in
  `testHistory` changes.
- `check_contrast.py` covers the new colour pairs, light and dark.
- On a phone: the list and both kinds of question at font scale 1.0 and 1.3,
  with TalkBack reading the choice and the right answer.

**Done when.** `node --test "tests/**/*.test.ts"` passes with the review tests,
and on a phone a finished round shows every question with the option that was
tapped.

**If stuck.** If the four figures and their captions do not fit the width at
font scale 1.3, let the caption wrap to two lines before shrinking the figures.

**Result (2026-12-12, web build in a 384×832 window; no phone connected).**

The slice stays `doing` until the phone rows are run.

| check | result |
|---|---|
| `node --test "tests/**/*.test.ts"` | 103 pass, 10 of them new. Five deliberate breaks in `utils/answerReview.ts` each fail at least one test |
| `npx tsc --noEmit`, `npx expo export --platform android` | both exit 0 |
| `check_contrast.py` | 0 failing pairs, with 7 new ones per theme. `success` gives 1.76:1 on the dark theme's `paper`, so the right figure uses a new token, `onPaperSuccess` |
| update with real data: a finished round and a test stopped at 8/20, both written by the build of `8679d36`, then the new build on the same storage | `testHistory` and `testProgress` byte-identical after opening; the test resumes at 9/20 and finishes; the old history entry is unchanged and its result has no review button |
| 12 questions answered after the update | the 12 stored choices are the options tapped |
| the 8 answered before it | the right one shows as chosen; the 7 wrong ones show the right answer and the "não foi guardada" line |
| clear history | removes `testAnswers` |
| a date with no stored round, by link | "As respostas deste teste não foram guardadas.", no crash |
| axe on the list and four questions, light and dark | no contrast, role or name failure on the new controls; touch targets ≥ 48. What remains is the page shell of the web build (`document-title`, `region`). `label-content-name-mismatch` showed on the rows with no check icon: axe joins the text of a row with nothing in between, so "Questão 1" and "Ver resposta" read as "1Ver", which is not in the label. A space after the name clears it (6 rows to 0 on the same data); the label TalkBack reads did not change |
| pt, en and es | read on screen; "Tu respuesta, correcta" fits one line under a figure |
| the app on a phone, font scale 1.3, TalkBack | not run: no `adb` or phone on this PC |

The web build replaces the ads SDK with an empty stand-in, outside the repo.

**Before this reaches users.** `store/privacy-page/index.html` now says the
chosen options are kept on the device. The live page is a copy in the portfolio
repository and has to be updated by hand.
