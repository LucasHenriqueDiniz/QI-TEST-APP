---
name: question-bank
description: How to add, replace or fix items in the Teste de QI question bank (texts in pt/en/es, answer keys, generated pattern SVGs) and prove the keys are right. Use before editing data/questions.ts, questions.items in the translation files, assets/questions/patterns/ or scripts/patterns/generate.mjs.
---

# Question bank

The first 80 text items went in without anyone solving them blind: 4 to 6 keys per language were wrong, 21 items asked
something different per language, and in many the key was simply the longest option. The unit tests now catch part of
that. A wrong key or a second defensible answer is only caught by the blind solve below.

## How an item is stored

- `data/questions.ts`: `id`, `category`, `questionKey`, `difficulty`, `correctAnswer`, `weight` (1 easy, 2 medium, 3 hard),
  and `type: "image"` for patterns.
- Text: `questions.items.<category>.<questionKey>` in `assets/i18n/translations/{pt,en,es}.ts`, four options each.
- Explanation: an `explanation` next to the options, and for a pattern `questions.items.patterns.pN.explanation`. One or
  two sentences on why the key is right, never naming an option by position (they are shuffled). A new or replaced
  item needs one in all three languages: `tests/explanations.test.ts` fails without it.
- `correctAnswer` is one index for the three languages, so en and es are translations of pt with options in the same
  order. The app shuffles options when it draws them.
- Saved progress and the recency record refer to `id`. Replace an item in place, keeping `id`, `difficulty` and key
  position; do not renumber or reuse ids.
- Detalhado needs two full forms in every category × difficulty cell, and the bank has exactly that. Removing an item
  or changing its difficulty turns the mode off. Counts are pinned in `tests/` (start at `blueprints.test.ts`); growing the bank
  means updating them.

## What makes an item good

- One defensible answer. Distractors must be false, not just worse: not literally true of both things (similarities), not
  a real secondary reason (comprehension).
- No cue that works without reading the question: key longest, all distractors on the opposite side, exact antonyms, an
  absurd option.
- Numeric: the question does not state the operation, and no other item shows its last terms and answer.
- A word with no clean equivalent in another language needs another word, not a loose translation.

## Text items

For a batch, stage it in `data/staging/text-items.json` (format: `git show 830d101:data/staging/text-items.json`) and
merge after approval. `scripts/bank/count.py` checks the staged file, but its `STAGED_TARGET` and key-position limits are
those of the 54-item expansion; set them for the new batch. For a few items, edit in place.

## Pattern items

They come from specs in `scripts/patterns/generate.mjs`; change the spec and regenerate, since the generator test compares
the files on disk with its output. If a rule family gives ambiguous distractors, drop the family. To ship `gNN`:

1. Copy `data/staging/patterns/gNN/prompt.svg` and `option_K.svg` to `assets/questions/patterns/PP_q_01.svg` and
   `PP_a_0K.svg` (`PP` = 30 + NN for the current set).
2. Register the five files in `assets/questions/patterns/index.ts`.
3. Cover the new numbers in `FAMILIES` in `geometry.ts`, or the options are drawn larger than the matrix hole.
4. Add the metadata to `data/questions.ts`; difficulty, weight and key are in the item's `meta.json`.
5. Write the explanation from the item's rules (`described` in `buildItem`), and add them to `EXPLAINED` in
   `generate.test.mjs`. A spec change that alters the rules fails that test until the explanation is rewritten.

## Blind solve

Whoever wrote an item cannot check it, so this needs a fresh agent. Give it a copy of the items without keys, in a folder
outside the repository, and tell it not to open the repository: with the keys in reach the result means nothing. For
patterns, give it rendered images only. For each item and language it reports its answer and any other option it could
defend.

Every disagreement or second defensible option is fixed or the item replaced, and the edited items are solved again. Done
when it agrees on all of them in pt, en and es with no second answer defensible.

## Before calling it done

- `node --test "tests/**/*.test.ts"` passes (cues, parity, duplicates, geometry, cell counts, explanations; for
  numeric items, `tests/numericRules.test.ts` needs the rule the explanation states), and
  `node --test scripts/patterns/generate.test.mjs` if patterns changed.
- With a phone connected: `check_fit_round.py --longest-text` for text, `check_fit_round.py --only patterns` and
  `check_option_scale.py` for patterns (`scripts/device/README.md`). Without one, say the fit was not checked.
- An explanation is checked like a key: a fresh agent reads each one next to its item (the image, for patterns) and
  reports any claim that is false, does not lead to the key, or leads to another option too.
- The owner approves a batch before it is merged into the app files: a table of the items in pt, or a contact sheet for
  patterns.
