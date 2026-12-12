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
