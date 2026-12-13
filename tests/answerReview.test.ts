import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { Answer, TestMode } from "../types/index.ts";
import type { AnsweredRound, TestProgress } from "../types/storage.ts";
import {
  ROUNDS_KEPT,
  answeredRound,
  explanationsUnlocked,
  keepRound,
  reviewSections,
  unlockExplanations,
  type ReviewRow,
} from "../utils/answerReview.ts";
import { roundLength } from "../utils/scoring/blueprints.ts";
import { mulberry32 } from "../utils/scoring/random.ts";
import { buildRound, identityOrder, restoreRound, type Round } from "../utils/scoring/selection.ts";
import { FakeStorage, TODAY_BANK } from "./helpers.ts";

const DATE = "2026-12-12T12:00:00.000Z";

/** Answers a round by tapping the displayed position `tap(i)` on question i, the way the test screen records it. */
function answerRound(round: Round, tap: (index: number) => number): Answer[] {
  return round.items.map(({ question, optionOrder }, index) => ({
    questionId: question.id,
    isCorrect: optionOrder[tap(index)] === question.correctAnswer,
    timeSpent: 5,
    chosen: optionOrder[tap(index)],
  }));
}

/** An answer as the version without the review wrote it. */
const withoutChoice = ({ questionId, isCorrect, timeSpent }: Answer): Answer => ({ questionId, isCorrect, timeSpent });

const rowsInOrder = (rounds: AnsweredRound[] | null, date = DATE): ReviewRow[] =>
  reviewSections(rounds, date, TODAY_BANK)
    .flatMap((section) => section.data)
    .sort((a, b) => a.number - b.number);

describe("a finished round, reviewed", () => {
  for (const mode of ["rapido", "normal", "detalhado"] as TestMode[]) {
    test(`${mode}: every question comes back with the option that was tapped and the right one`, async () => {
      const storage = new FakeStorage();
      const round = buildRound(TODAY_BANK, mode, null, mulberry32(7));
      const tap = (index: number) => (index * 7 + 1) % 4;
      const answers = answerRound(round, tap);
      await storage.setItem("testAnswers", keepRound(null, answeredRound(DATE, answers, round.items)));

      const rows = rowsInOrder(await storage.getItem<AnsweredRound[]>("testAnswers"));
      assert.equal(rows.length, roundLength(mode));
      rows.forEach((row, index) => {
        const { question, optionOrder } = round.items[index];
        assert.equal(row.number, index + 1);
        assert.equal(row.question.id, question.id);
        assert.deepEqual(row.optionOrder, optionOrder);
        assert.equal(row.chosen, tap(index), `question ${index + 1}: the choice moved`);
        assert.equal(row.optionOrder[row.correct], question.correctAnswer, `question ${index + 1}: wrong key`);
        assert.equal(row.isCorrect, answers[index].isCorrect);
      });
      assert.ok(rows.some((row) => row.isCorrect) && rows.some((row) => !row.isCorrect), "the round needs both kinds");
    });
  }

  test("the sections follow the app's area order and hold every question once", () => {
    const round = buildRound(TODAY_BANK, "normal", null, mulberry32(3));
    const sections = reviewSections([answeredRound(DATE, answerRound(round, () => 0), round.items)], DATE, TODAY_BANK);
    assert.deepEqual(
      sections.map((section) => section.category),
      ["patterns", "matrix", "similarities", "vocabulary", "comprehension"]
    );
    for (const section of sections) {
      assert.ok(section.data.every((row) => row.question.category === section.category));
      const numbers = section.data.map((row) => row.number);
      assert.deepEqual(numbers, [...numbers].sort((a, b) => a - b));
    }
  });
});

describe("data saved by the version without the review", () => {
  test("a history entry with no stored round has nothing to review", () => {
    const other = answeredRound("2026-12-13T12:00:00.000Z", [], []);
    assert.deepEqual(reviewSections(null, DATE, TODAY_BANK), []);
    assert.deepEqual(reviewSections([], DATE, TODAY_BANK), []);
    assert.deepEqual(reviewSections([other], DATE, TODAY_BANK), []);
  });

  test("a test in progress resumes and, once finished, only its earlier wrong answers lack the choice", () => {
    const drawn = buildRound(TODAY_BANK, "rapido", null, mulberry32(11));
    // Even questions right, odd ones wrong.
    const tap = (index: number) => {
      const right = drawn.items[index].optionOrder.indexOf(drawn.items[index].question.correctAnswer);
      return index % 2 === 0 ? right : (right + 1) % 4;
    };
    const all = answerRound(drawn, tap);
    const saved: TestProgress = {
      mode: "rapido",
      currentIndex: 8,
      savedAnswers: all.slice(0, 8).map(withoutChoice),
      questionIds: drawn.items.map((item) => item.question.id),
      optionOrders: drawn.items.map((item) => item.optionOrder),
    };

    const resumed = restoreRound(TODAY_BANK, JSON.parse(JSON.stringify(saved)));
    assert.ok(resumed, "the progress must still resume");
    const rows = rowsInOrder([answeredRound(DATE, [...saved.savedAnswers, ...all.slice(8)], resumed.items)]);

    assert.equal(rows.length, 20);
    rows.forEach((row, index) => {
      assert.equal(row.isCorrect, index % 2 === 0, `question ${index + 1}`);
      const lost = index < 8 && index % 2 === 1;
      assert.equal(row.chosen, lost ? null : tap(index), `question ${index + 1}`);
    });
  });
});

describe("what storage can hold", () => {
  test("a new round goes first and the oldest leaves past the limit", () => {
    const round = (n: number): AnsweredRound => ({ date: String(n), answers: [] });
    let rounds: AnsweredRound[] | null = null;
    for (let n = 0; n <= ROUNDS_KEPT; n++) rounds = keepRound(rounds, round(n));
    assert.equal(rounds?.length, ROUNDS_KEPT);
    assert.equal(rounds?.[0].date, String(ROUNDS_KEPT));
    assert.equal(rounds?.at(-1)?.date, "1");
  });

  test("the limit of Detalhado rounds stays under half of Android's 2 MB cursor window", () => {
    const round = buildRound(TODAY_BANK, "detalhado", null, mulberry32(5));
    const stored = answeredRound(DATE, answerRound(round, () => 2), round.items);
    const bytes = JSON.stringify(Array.from({ length: ROUNDS_KEPT }, () => stored)).length;
    assert.ok(bytes < 1024 * 1024, `${bytes} bytes`);
  });

  test("an item that left the bank is skipped and the others keep their number", () => {
    const round = buildRound(TODAY_BANK, "rapido", null, mulberry32(9));
    const stored = answeredRound(DATE, answerRound(round, () => 0), round.items);
    stored.answers[4] = { ...stored.answers[4], questionId: "gone" };
    const numbers = rowsInOrder([stored]).map((row) => row.number);
    assert.equal(numbers.length, 19);
    assert.ok(!numbers.includes(5) && numbers.includes(6));
  });

  test("a broken display order falls back to the bank's, for the choice and the key alike", () => {
    const round = buildRound(TODAY_BANK, "rapido", null, mulberry32(9));
    const stored = answeredRound(DATE, answerRound(round, () => 1), round.items);
    stored.answers[0].order = [0, 0, 1, 2];
    const [row] = rowsInOrder([stored]);
    assert.deepEqual(row.optionOrder, identityOrder());
    assert.equal(row.chosen, stored.answers[0].chosen);
    assert.equal(row.correct, row.question.correctAnswer);
  });
});

describe("explanations unlocked per test", () => {
  const OTHER = "2026-12-11T12:00:00.000Z";
  const stored = (date: string): AnsweredRound => ({ date, answers: [{ questionId: "1", chosen: 0, order: identityOrder() }] });

  test("unlocking one test leaves the others locked, and survives the next finished test", async () => {
    const storage = new FakeStorage();
    await storage.setItem("testAnswers", [stored(DATE), stored(OTHER)]);
    await storage.setItem("testAnswers", unlockExplanations(await storage.getItem<AnsweredRound[]>("testAnswers"), OTHER));

    const after = await storage.getItem<AnsweredRound[]>("testAnswers");
    assert.equal(explanationsUnlocked(after, OTHER), true);
    assert.equal(explanationsUnlocked(after, DATE), false);
    assert.deepEqual(after?.[0], stored(DATE), "the other round is written back unchanged");

    const next = keepRound(after, stored("2026-12-13T12:00:00.000Z"));
    assert.equal(explanationsUnlocked(next, OTHER), true);
    assert.equal(explanationsUnlocked(next, "2026-12-13T12:00:00.000Z"), false);
  });

  test("nothing stored, or a test that is not stored, stays locked and adds nothing", () => {
    assert.equal(explanationsUnlocked(null, DATE), false);
    assert.deepEqual(unlockExplanations(null, DATE), []);
    assert.deepEqual(unlockExplanations([stored(OTHER)], DATE), [stored(OTHER)]);
  });
});
