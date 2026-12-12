import assert from "node:assert/strict";
import { beforeEach, describe, mock, test } from "node:test";
import type { AnsweredRound, HistoryItem } from "../types/storage.ts";
import { createStorage, saveFinishedRound } from "../utils/storage.ts";

/** AsyncStorage as the app sees it, strings in and out, with keys that can be made to fail. */
class RawStore {
  readonly values = new Map<string, string>();
  failReads = new Set<string>();
  failWrites = new Set<string>();

  async getItem(key: string): Promise<string | null> {
    if (this.failReads.has(key)) throw new Error("Row too big to fit into CursorWindow");
    return this.values.get(key) ?? null;
  }

  async setItem(key: string, value: string): Promise<void> {
    if (this.failWrites.has(key)) throw new Error("database or disk is full");
    this.values.set(key, value);
  }

  async removeItem(key: string): Promise<void> {
    this.values.delete(key);
  }
}

const entry = (date: string): HistoryItem => ({ date, iqScore: 100, percentile: 50, correctAnswers: 10, totalQuestions: 20, categories: [] });
const round = (date: string): AnsweredRound => ({ date, answers: [{ questionId: "1", chosen: 2, order: [0, 1, 2, 3] }] });

const OLD = "2026-12-01T12:00:00.000Z";
const NEW = "2026-12-12T12:00:00.000Z";
const PROGRESS = JSON.stringify({ currentIndex: 19, savedAnswers: [], questionIds: [] });

describe("storage", () => {
  let raw: RawStore;

  beforeEach(() => {
    // The failures below are logged on purpose.
    mock.method(console, "error", () => {});
    raw = new RawStore();
    raw.values.set("testHistory", JSON.stringify([entry(OLD)]));
    raw.values.set("testAnswers", JSON.stringify([round(OLD)]));
    raw.values.set("testProgress", PROGRESS);
  });

  const datesIn = (key: string): string[] => JSON.parse(raw.values.get(key) ?? "[]").map((item: { date: string }) => item.date);

  test("a finished round goes in front of the earlier ones and clears the progress", async () => {
    await saveFinishedRound(createStorage(raw), entry(NEW), round(NEW));
    assert.deepEqual(datesIn("testHistory"), [NEW, OLD]);
    assert.deepEqual(datesIn("testAnswers"), [NEW, OLD]);
    assert.equal(raw.values.has("testProgress"), false);
  });

  test("the first round ever is saved on an empty storage", async () => {
    raw.values.clear();
    await saveFinishedRound(createStorage(raw), entry(NEW), round(NEW));
    assert.deepEqual(datesIn("testHistory"), [NEW]);
    assert.deepEqual(datesIn("testAnswers"), [NEW]);
  });

  test("a history that cannot be read is not replaced, and the test stays in progress", async () => {
    raw.failReads.add("testHistory");
    await saveFinishedRound(createStorage(raw), entry(NEW), round(NEW));
    assert.deepEqual(datesIn("testHistory"), [OLD]);
    assert.equal(raw.values.get("testProgress"), PROGRESS);
  });

  test("a history that is not valid JSON is not replaced", async () => {
    raw.values.set("testHistory", '[{"date":');
    await saveFinishedRound(createStorage(raw), entry(NEW), round(NEW));
    assert.equal(raw.values.get("testHistory"), '[{"date":');
    assert.equal(raw.values.get("testProgress"), PROGRESS);
  });

  test("a full disk keeps the test in progress", async () => {
    raw.failWrites.add("testHistory");
    await saveFinishedRound(createStorage(raw), entry(NEW), round(NEW));
    assert.deepEqual(datesIn("testHistory"), [OLD]);
    assert.equal(raw.values.get("testProgress"), PROGRESS);
  });

  test("failing to store the answers does not undo the saved result", async () => {
    raw.failReads.add("testAnswers");
    await saveFinishedRound(createStorage(raw), entry(NEW), round(NEW));
    assert.deepEqual(datesIn("testHistory"), [NEW, OLD]);
    assert.deepEqual(datesIn("testAnswers"), [OLD]);
    assert.equal(raw.values.has("testProgress"), false);
  });

  test("updateItem says whether it saved", async () => {
    const storage = createStorage(raw);
    assert.equal(await storage.updateItem("testHistory", (history) => history ?? []), true);
    raw.failReads.add("testHistory");
    assert.equal(await storage.updateItem("testHistory", (history) => history ?? []), false);
  });
});
