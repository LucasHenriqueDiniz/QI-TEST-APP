import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { en } from "../assets/i18n/translations/en.ts";
import { es } from "../assets/i18n/translations/es.ts";
import { pt } from "../assets/i18n/translations/pt.ts";
import { questions } from "../data/questions.ts";
import type { Question } from "../types/index.ts";

/**
 * The explanation the review shows under a question: one or two sentences on
 * why the key is right, at `questions.items.<category>.<questionKey>.explanation`
 * (pattern items have only that field). It is written once per item, so a new
 * or replaced item needs one in every language before the bank tests pass.
 */
const LANGUAGES = { pt, en, es };
type Lang = keyof typeof LANGUAGES;
const LANGS = Object.keys(LANGUAGES) as Lang[];

type Entry = { question?: string; options?: string[]; explanation?: string };
const itemsOf = (lang: Lang) => LANGUAGES[lang].translation.questions.items as Record<string, Record<string, Entry>>;
const explanationOf = (lang: Lang, question: Question) => itemsOf(lang)[question.category]?.[question.questionKey]?.explanation;

/** The longest text question with its options runs to about 300 characters; an explanation stays within that. */
const MAX_LENGTH = 300;

const sentences = (text: string) => text.trim().split(/(?<=[.!?])\s+/);
const numbers = (text: string) => text.replace(/(\d)²/g, "$1").match(/\d+/g) ?? [];

describe("explanations", () => {
  test("every item in the bank has one in pt, en and es", () => {
    const missing = LANGS.flatMap((lang) =>
      questions.filter((question) => !explanationOf(lang, question)?.trim()).map((question) => `${lang} ${question.category}.${question.questionKey}`)
    );
    assert.deepEqual(missing, []);
  });

  test("none belongs to an item that left the bank", () => {
    const inBank = new Set(questions.map((question) => `${question.category}.${question.questionKey}`));
    const orphans = LANGS.flatMap((lang) =>
      Object.entries(itemsOf(lang)).flatMap(([category, entries]) =>
        Object.entries(entries)
          .filter(([key, entry]) => entry.explanation !== undefined && !inBank.has(`${category}.${key}`))
          .map(([key]) => `${lang} ${category}.${key}`)
      )
    );
    assert.deepEqual(orphans, []);
  });

  test(`each is one or two sentences and at most ${MAX_LENGTH} characters`, () => {
    const long = LANGS.flatMap((lang) =>
      questions
        .map((question) => [question, explanationOf(lang, question) ?? ""] as const)
        .filter(([, text]) => sentences(text).length > 2 || text.length > MAX_LENGTH)
        .map(([question, text]) => `${lang} ${question.category}.${question.questionKey}: ${sentences(text).length} sentences, ${text.length} chars`)
    );
    assert.deepEqual(long, []);
  });

  test("none points at an option by letter or number: the app shuffles the options", () => {
    const pointing = /\b(alternativa|opção|opcion|opción|option|letra|letter)\s+[A-D1-4]\b/i;
    const found = LANGS.flatMap((lang) =>
      questions.filter((question) => pointing.test(explanationOf(lang, question) ?? "")).map((question) => `${lang} ${question.questionKey}`)
    );
    assert.deepEqual(found, []);
  });

  test("numeric items end on the keyed answer, in every language", () => {
    const wrong = LANGS.flatMap((lang) =>
      questions
        .filter((question) => question.category === "matrix")
        .filter((question) => {
          const entry = itemsOf(lang).matrix[question.questionKey];
          return numbers(entry.explanation ?? "").at(-1) !== entry.options?.[question.correctAnswer];
        })
        .map((question) => `${lang} ${question.questionKey}`)
    );
    assert.deepEqual(wrong, []);
  });
});
