import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { pt } from "../assets/i18n/translations/pt.ts";
import { questions } from "../data/questions.ts";

/**
 * The rule each numeric item's explanation states, as code. A rule gives the
 * first `n` terms; it must reproduce every term the question shows and then
 * the keyed option. If an item's numbers or key change, this fails until the
 * rule, and the explanation that states it, are rewritten.
 */
type Rule = (n: number) => number[];

/** `first`, then each term from the previous one and its position (1-based). */
const recur =
  (first: number[], next: (terms: number[], index: number) => number): Rule =>
  (n) => {
    const terms = first.slice(0, n);
    while (terms.length < n) terms.push(next(terms, terms.length));
    return terms;
  };
const last = (terms: number[], k = 1) => terms[terms.length - k];
/** Adds `step(i)` to get term i (i ≥ 1). */
const byDifferences = (start: number, step: (index: number) => number) => recur([start], (terms, i) => last(terms) + step(i));
const times = (start: number, factor: number) => recur([start], (terms) => last(terms) * factor);
const plus = (start: number, step: number) => byDifferences(start, () => step);
/** Applies the operations in turn, starting with the first. */
const alternate = (start: number, ...ops: ((x: number) => number)[]) =>
  recur([start], (terms, i) => ops[(i - 1) % ops.length](last(terms)));
const fromIndex = (term: (index: number) => number): Rule => (n) => Array.from({ length: n }, (_, i) => term(i));

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

const RULES: Record<string, Rule> = {
  q1: byDifferences(1, (i) => PRIMES[i - 1]),
  q2: times(3, 2),
  q3: byDifferences(1, (i) => i + 1),
  q4: alternate(2, (x) => x * 3, (x) => x - 3),
  q5: byDifferences(2, (i) => 2 * i + 2),
  q6: recur([1], (terms) => last(terms) * 3 + 1),
  q7: byDifferences(5, (i) => 5 * i),
  q8: recur([1, 1, 2], (terms) => last(terms) + last(terms, 2) + last(terms, 3)),
  q9: fromIndex((i) => (i + 1) ** 3),
  q10: recur([13, 21], (terms) => last(terms) + last(terms, 2)),
  q11: byDifferences(3, (i) => i ** 2),
  q12: byDifferences(8, (i) => i + 2),
  q13: times(1, 4),
  q14: fromIndex((i) => (i + 1) ** 2 + 1),
  q15: plus(3, 3),
  q16: recur([1, 1], (terms) => last(terms) + last(terms, 2)),
  q17: times(2, 2),
  q18: plus(1, 1),
  q19: plus(4, 4),
  q20: plus(2, 3),
  q21: plus(30, -5),
  q22: times(80, 1 / 2),
  q23: times(1, 10),
  q24: plus(1, 2),
  q25: fromIndex((i) => (i % 2 === 0 ? 2 : 7)),
  q26: fromIndex((i) => Math.floor(i / 2) + 1),
  q27: plus(7, 7),
  q28: times(2, 3),
  q29: alternate(3, (x) => x + 2, (x) => x * 2),
  q30: fromIndex((i) => (i % 2 === 0 ? 2 + i : 50 - 5 * (i - 1))),
  q31: byDifferences(50, (i) => -i),
  q32: recur([1], (terms, i) => last(terms) * (i + 1)),
  q33: fromIndex((i) => PRIMES[i]),
  q34: recur([1], (terms) => last(terms) * 2 + 1),
  q35: alternate(5, (x) => x + 4, (x) => x - 1),
  q36: fromIndex((i) => PRIMES[i] ** 2),
};

type Item = { question: string; options: string[] };
const items = pt.translation.questions.items.matrix as Record<string, Item>;
const shown = (question: string) => (question.match(/\d+/g) ?? []).map(Number);

describe("numeric rules", () => {
  const numeric = questions.filter((question) => question.category === "matrix");

  test("every numeric item has a rule", () => {
    assert.deepEqual(
      numeric.map((question) => question.questionKey).filter((key) => !RULES[key]),
      []
    );
  });

  for (const question of numeric) {
    test(`${question.questionKey}: the rule gives the terms shown and then the key`, () => {
      const item = items[question.questionKey];
      const terms = shown(item.question);
      const rule = RULES[question.questionKey];
      assert.ok(rule, "no rule");
      const generated = rule(terms.length + 1);
      assert.deepEqual(generated.slice(0, terms.length), terms);
      assert.equal(String(generated[terms.length]), item.options[question.correctAnswer]);
    });
  }

  test("no other option follows the same rule", () => {
    // Guards against a rule loose enough to fit any option: each produces one next term.
    for (const question of numeric) {
      const item = items[question.questionKey];
      const next = String(RULES[question.questionKey](shown(item.question).length + 1).at(-1));
      assert.equal(item.options.filter((option) => option === next).length, 1, question.questionKey);
    }
  });
});
