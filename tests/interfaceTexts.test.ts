import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { en } from "../assets/i18n/translations/en.ts";
import { es } from "../assets/i18n/translations/es.ts";
import { pt } from "../assets/i18n/translations/pt.ts";

/**
 * A key missing in one language shows the English text there, or the raw key,
 * and neither `tsc` nor the bundle notices. The bank's texts have their own
 * tests (bankParity).
 */
function flatten(node: unknown, path = ""): Record<string, string> {
  if (typeof node === "string") return { [path]: node };
  return Object.assign({}, ...Object.entries(node as Record<string, unknown>).map(([key, value]) => flatten(value, path ? `${path}.${key}` : key)));
}

function interfaceTexts(language: typeof pt): Record<string, string> {
  const { questions, ...rest } = language.translation;
  const { items: _items, ...questionScreen } = questions;
  return flatten({ ...rest, questions: questionScreen });
}

const placeholders = (text: string) => [...new Set(text.match(/\{\{\w+\}\}/g) ?? [])].sort();

const base = interfaceTexts(pt);
const others = { en: interfaceTexts(en as typeof pt), es: interfaceTexts(es as typeof pt) };

describe("interface texts", () => {
  test("the three languages have the same keys", () => {
    assert.ok(Object.keys(base).length > 100);
    for (const [name, texts] of Object.entries(others)) {
      assert.deepEqual(Object.keys(texts).sort(), Object.keys(base).sort(), name);
    }
  });

  test("each text takes the same values in the three languages", () => {
    for (const [name, texts] of Object.entries(others)) {
      const different = Object.keys(base).filter((key) => placeholders(texts[key]).join() !== placeholders(base[key]).join());
      assert.deepEqual(different, [], name);
    }
  });

  test("no text is empty", () => {
    for (const texts of [base, ...Object.values(others)]) {
      assert.deepEqual(Object.keys(texts).filter((key) => !texts[key].trim()), []);
    }
  });
});
