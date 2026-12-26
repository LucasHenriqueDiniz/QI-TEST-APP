import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { en } from "../assets/i18n/translations/en.ts";
import { es } from "../assets/i18n/translations/es.ts";
import { pt } from "../assets/i18n/translations/pt.ts";
import { SHARE_URL, STORE_URL } from "../constants/app.ts";
import { PERCENTILE_LINE_MIN, shareMessage } from "../utils/shareMessage.ts";

/** i18next's lookup and `{{name}}` interpolation, enough for these keys. */
function translator(language: typeof pt) {
  return (key: string, values: Record<string, number> = {}) => {
    const text = key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], language.translation);
    assert.equal(typeof text, "string", `missing text: ${key}`);
    return (text as string).replace(/\{\{(\w+)\}\}/g, (_, name) => {
      assert.ok(name in values, `${key} needs {{${name}}}`);
      return String(values[name]);
    });
  };
}

const band = { lower: 110, upper: 125 };

describe("share message", () => {
  test("carries the score with its band, the percentile, the dare and the link on its own line", () => {
    assert.equal(
      shareMessage({ iqScore: 118, percentile: 88, band }, translator(pt), "LINK"),
      "Fiz 118 (faixa 110–125) no Astuto, o teste de QI. Melhor que 88% das pessoas. Consegue mais?\nLINK"
    );
  });

  test("leaves the percentile out below the minimum, and only there", () => {
    const withPercentile = (percentile: number) => shareMessage({ iqScore: 90, percentile, band }, translator(pt), "LINK").includes("%");
    assert.equal(withPercentile(PERCENTILE_LINE_MIN), true);
    assert.equal(withPercentile(PERCENTILE_LINE_MIN - 1), false);
  });

  test("an old result has no band", () => {
    const text = shareMessage({ iqScore: 104, percentile: 61 }, translator(pt), "LINK");
    assert.match(text, /^Fiz 104 no Astuto/);
  });

  test("says the app's name in every language, so a reader can search for it", () => {
    for (const language of [pt, en, es] as (typeof pt)[]) {
      const text = shareMessage({ iqScore: 118, percentile: 88, band }, translator(language), "LINK");
      assert.match(text, /Astuto/);
      assert.match(text, /118/);
    }
  });

  test("the link opens the store page and tells Play Console it came from a share", () => {
    const url = new URL(SHARE_URL);
    assert.ok(SHARE_URL.startsWith(STORE_URL));
    assert.equal(url.searchParams.get("id"), "com.lhdiniz.testeqi");
    assert.equal(url.searchParams.get("referrer"), "utm_source=app&utm_medium=share&utm_campaign=result");
  });
});
