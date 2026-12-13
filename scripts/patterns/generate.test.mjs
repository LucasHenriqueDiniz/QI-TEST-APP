// node --test scripts/patterns/generate.test.mjs
//
// Regenerates every item of the bank from its spec and checks that the files
// on disk are what the generator produces, that exactly one option satisfies
// every rule (evaluated on the rule model, not on the SVG), that the options
// differ from each other, that the options carry no information about the
// answer (no majority-vote shortcut, no value foreign to the matrix) and
// that the viewBoxes match the hand-drawn items.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import {
  ITEMS,
  ATTRS,
  SCALAR_ATTRS,
  DEFAULT_OUT,
  PROMPT_VIEWBOX,
  OPTION_VIEWBOX,
  renderItem,
  satisfiesAllRules,
  cellKey,
  features,
  key,
} from "./generate.mjs";

const FILES = ["prompt.svg", "option_1.svg", "option_2.svg", "option_3.svg", "option_4.svg", "meta.json"];

const built = new Map(ITEMS.map((spec) => [spec.id, renderItem(spec)]));

const nonTrivial = (r) => (r.kind === "prog" && (r.attr === "rot" || r.attr === "pos")) || r.kind === "setop";

test("bank: 24 items, ids g01..g24, 16 medium + 8 hard", () => {
  assert.equal(ITEMS.length, 24);
  ITEMS.forEach((spec, i) => assert.equal(spec.id, `g${String(i + 1).padStart(2, "0")}`));
  assert.equal(ITEMS.filter((s) => s.difficulty === "medium").length, 16);
  assert.equal(ITEMS.filter((s) => s.difficulty === "hard").length, 8);
  assert.equal(new Set(ITEMS.map((s) => s.seed)).size, 24, "seeds are unique");
});

for (const spec of ITEMS) {
  const { item, files } = built.get(spec.id);
  const answer = item.options[item.correctIndex];

  test(`${spec.id}: files on disk are byte-identical to a regeneration from the seed`, () => {
    const dir = join(DEFAULT_OUT, spec.id);
    for (const name of FILES) {
      const path = join(dir, name);
      assert.ok(existsSync(path), `${path} missing, run node scripts/patterns/generate.mjs`);
      assert.ok(Buffer.from(files[name]).equals(readFileSync(path)), `${spec.id}/${name} differs from the generator output`);
    }
    // and the generator itself is deterministic in-process
    const again = renderItem(spec);
    for (const name of FILES) assert.equal(again.files[name], files[name], `${name} not deterministic`);
  });

  test(`${spec.id}: exactly one option satisfies every rule`, () => {
    const satisfying = item.options.map((o, k) => (satisfiesAllRules(item, o) ? k : -1)).filter((k) => k >= 0);
    assert.deepEqual(satisfying, [item.correctIndex], `options satisfying all rules: ${JSON.stringify(satisfying)}`);
    const meta = JSON.parse(files["meta.json"]);
    assert.equal(meta.correctAnswer, item.correctIndex);
    assert.equal(meta.weight, spec.difficulty === "hard" ? 3 : 2);
    assert.equal(meta.difficulty, spec.difficulty);
  });

  test(`${spec.id}: difficulty matches the rule mix`, () => {
    const n = spec.rules.length;
    if (spec.difficulty === "medium") {
      assert.ok(n === 2 || (n === 1 && nonTrivial(spec.rules[0])), "medium = one non-trivial rule or two simple rules");
    } else {
      assert.ok(n >= 2 && n <= 3 && spec.rules.some(nonTrivial), "hard = 2-3 rules with rotation/position or XOR/UNION");
    }
    assert.equal(JSON.parse(files["meta.json"]).rules.length, n);
  });

  test(`${spec.id}: each distractor changes exactly the attributes it declares`, () => {
    item.options.forEach((o, k) => {
      if (k === item.correctIndex) return;
      const changed = ATTRS.filter((a) => key(o[a]) !== key(answer[a]));
      assert.deepEqual(changed.sort(), [...o._breaks].sort(), `option ${k + 1} changes ${changed.join(",")}`);
      assert.ok(changed.length >= 1 && changed.length <= 3, `option ${k + 1} changes ${changed.length} attributes`);
    });
  });

  test(`${spec.id}: attribute-wise majority vote over the options does not single out the answer`, () => {
    const universe = [...new Set(item.cells.flatMap((c) => c.parts))];
    const feats = item.options.map((o) => features(o, universe));
    const names = Object.keys(feats[0]).filter((n) => new Set(feats.map((f) => f[n])).size > 1);
    assert.ok(names.length > 0, "options are identical");
    const freq = (n, v) => feats.filter((f) => f[n] === v).length;
    for (const n of names) {
      const answerFreq = freq(n, feats[item.correctIndex][n]);
      assert.ok(answerFreq <= 2, `${n}: the answer's value appears in ${answerFreq}/4 options`);
    }
    const score = feats.map((f) => names.filter((n) => freq(n, f[n]) === Math.max(...feats.map((g) => freq(n, g[n])))).length);
    const best = Math.max(...score);
    const winners = score.map((v, k) => (v === best ? k : -1)).filter((k) => k >= 0);
    assert.ok(!(winners.length === 1 && winners[0] === item.correctIndex), `majority vote picks the answer alone (scores ${score.join("/")})`);
  });

  test(`${spec.id}: every option is built from values that appear in the matrix`, () => {
    const cells = item.cells.slice(0, 8);
    for (const a of SCALAR_ATTRS) {
      const seen = new Set(cells.map((c) => key(c[a])));
      item.options.forEach((o, k) => assert.ok(seen.has(key(o[a])), `option ${k + 1}: ${a}=${key(o[a])} never appears in the matrix`));
    }
    const seenParts = new Set(cells.flatMap((c) => c.parts));
    item.options.forEach((o, k) => {
      for (const p of o.parts) assert.ok(seenParts.has(p), `option ${k + 1}: part ${p} never appears in the matrix`);
    });
  });

  test(`${spec.id}: no option is a superset of all other options, and the answer's element count is not the unique maximum or minimum`, () => {
    const sets = item.options.map((o) => new Set(o.parts));
    if (new Set(item.options.map((o) => key(o.parts))).size === 1) return; // parts do not vary in this item
    const contains = (a, b) => [...b].every((x) => a.has(x));
    sets.forEach((s, k) => {
      const others = sets.filter((_, j) => j !== k);
      assert.ok(!others.every((o) => contains(s, o)), `option ${k + 1} (${key(item.options[k].parts)}) is a superset of all other options`);
      assert.ok(!others.every((o) => contains(o, s)), `option ${k + 1} (${key(item.options[k].parts)}) is a subset of all other options`);
    });
    const counts = sets.map((s) => s.size);
    const mine = counts[item.correctIndex];
    const othersCounts = counts.filter((_, k) => k !== item.correctIndex);
    assert.ok(!othersCounts.every((c) => c < mine), `the answer has the most elements (${counts.join("/")})`);
    assert.ok(!othersCounts.every((c) => c > mine), `the answer has the fewest elements (${counts.join("/")})`);
  });

  test(`${spec.id}: the four options are pairwise different`, () => {
    const keys = item.options.map(cellKey);
    assert.equal(new Set(keys).size, 4, keys.join("\n"));
    const svgs = [1, 2, 3, 4].map((k) => files[`option_${k}.svg`]);
    assert.equal(new Set(svgs).size, 4, "two option SVGs are identical");
  });

  test(`${spec.id}: viewBoxes match the existing items`, () => {
    const vb = (svg) => svg.match(/viewBox="([^"]+)"/)[1];
    assert.equal(vb(files["prompt.svg"]), PROMPT_VIEWBOX);
    for (let k = 1; k <= 4; k++) assert.equal(vb(files[`option_${k}.svg`]), OPTION_VIEWBOX);
    for (const name of FILES.slice(0, 5)) {
      assert.ok(!/<image|<text|font|@import/.test(files[name]), `${name} embeds raster, text or fonts`);
      assert.ok(Buffer.byteLength(files[name]) < 12 * 1024, `${name} larger than 12 KB`);
    }
  });
}

test("index.json lists every item with its correct answer", () => {
  const index = JSON.parse(readFileSync(join(DEFAULT_OUT, "index.json"), "utf8"));
  assert.equal(index.length, 24);
  for (const entry of index) {
    const { item } = built.get(entry.id);
    assert.equal(entry.correctAnswer, item.correctIndex, entry.id);
    assert.equal(entry.difficulty, item.spec.difficulty, entry.id);
    assert.equal(entry.seed, item.spec.seed, entry.id);
  }
});

test("novelty cue: at most 4 items have the answer as the only option not copying a cell 1-8", () => {
  const flagged = [];
  for (const { item } of built.values()) {
    const seen = new Set(item.cells.slice(0, 8).map(cellKey));
    const novel = item.options.map((o) => !seen.has(cellKey(o)));
    if (novel[item.correctIndex] && novel.filter(Boolean).length === 1) flagged.push(item.spec.id);
  }
  assert.ok(flagged.length <= 4, `${flagged.length} items where the answer is the only novel option: ${flagged.join(" ")}`);
});

test("the correct option is spread across positions 1-4", () => {
  const counts = [0, 0, 0, 0];
  for (const { item } of built.values()) counts[item.correctIndex]++;
  assert.ok(counts.every((n) => n >= 4), `distribution ${counts.join("/")}`);
});

// The explanation of each item (questions.items.patterns.p31..p54 in the
// translation files, p = 30 + NN) was written from these rules, row 3 values
// included. A spec change that alters them makes the explanation wrong: rewrite
// it in pt, en and es, then update the entry here.
const EXPLAINED = {
  g01: ["rot: progression 90 deg across each row (row 3: 180, 270, 0)"],
  g02: ["rot: progression 45 deg across each row (row 3: 225, 270, 315)"],
  g03: ["count: each of {2, 1, 3} once per row and once per column (row 3 needs 1)", "rot: progression 90 deg across each row (row 3: 45, 135, 225)"],
  g04: ["pos: progression 90 deg around the frame across each row (row 3: 2, 4, 6)"],
  g05: ["pos: progression -90 deg around the frame across each row (row 3: 5, 3, 1)"],
  g06: ["shape: each of {triangle, cross, star} once per row and once per column (row 3 needs triangle)", "frame: each of {square, hexagon, circle} once per row and once per column (row 3 needs hexagon)"],
  g07: ["parts: row 3 = row 1 XOR row 2 (B+D1+D2 xor B+D2+L = D1+L)"],
  g08: ["parts: row 3 = row 1 UNION row 2 (D2+L+T union B+L+T = B+D2+L+T)"],
  g09: ["parts: row 3 = row 1 XOR row 2 (c+nw+se+sw xor ne+se+sw = c+ne+nw)"],
  g10: ["parts: row 3 = row 1 UNION row 2 (c+sw union c+ne = c+ne+sw)"],
  g11: ["shape: each of {circle, square, diamond} once per row and once per column (row 3 needs circle)", "count: progression +1 across each row (row 3: 2, 3, 4)"],
  g12: ["count: progression +1 down each column (row 3: 4, 4, 3)", "fill: each of {empty, dotted, solid} once per row and once per column (row 3 needs dotted)"],
  g13: ["shape: each of {hexagon, square, diamond} once per row and once per column (row 3 needs square)", "fill: each of {striped, empty, solid} once per row and once per column (row 3 needs striped)"],
  g14: ["count: progression +1 across each row (row 3: 1, 2, 3)", "rot: progression 90 deg down each column, constant within a row (row 3: 315, 315, 315)"],
  g15: ["count: progression +1 across each row (row 3: 2, 3, 4)", "fill: each of {solid, empty, dotted} once per row and once per column (row 3 needs empty)"],
  g16: ["shape: each of {diamond, square, triangle} once per row and once per column (row 3 needs diamond)", "fill: each of {dotted, empty, solid} once per row and once per column (row 3 needs empty)"],
  g17: ["fill: each of {striped, solid, empty} once per row and once per column (row 3 needs striped)", "rot: progression 90 deg across each row (row 3: 135, 225, 315)"],
  g18: ["rot: progression 90 deg across each row (row 3: 90, 180, 270)", "frame: each of {circle, hexagon, square} once per row and once per column (row 3 needs circle)"],
  g19: ["frame: each of {hexagon, square, circle} once per row and once per column (row 3 needs square)", "parts: row 3 = row 1 XOR row 2 (c+sw xor c+ne+se+sw = ne+se)"],
  g20: ["pos: progression 90 deg around the frame across each row (row 3: 6, 0, 2)", "frame: each of {circle, square, diamond} once per row and once per column (row 3 needs circle)"],
  g21: ["count: progression +1 across each row (row 3: 1, 2, 3)", "rot: progression -90 deg across each row (row 3: 90, 0, 270)"],
  g22: ["shape: each of {pointer, pacman, tee} once per row and once per column (row 3 needs pointer)", "fill: each of {striped, solid, empty} once per row and once per column (row 3 needs solid)", "rot: progression 90 deg across each row (row 3: 225, 315, 45)"],
  g23: ["frame: each of {hexagon, circle, square} once per row and once per column (row 3 needs circle)", "parts: row 3 = row 1 UNION row 2 (ne+sw union c+sw = c+ne+sw)"],
  g24: ["fill: each of {solid, empty, striped} once per row and once per column (row 3 needs empty)", "rot: progression 45 deg across each row (row 3: 270, 315, 0)"],
};

test("the rules each explanation was written for are still the generated rules", () => {
  for (const { item } of built.values()) assert.deepEqual(item.described, EXPLAINED[item.spec.id], `${item.spec.id}: rewrite p${30 + Number(item.spec.id.slice(1))}'s explanation`);
  assert.deepEqual(Object.keys(EXPLAINED), ITEMS.map((spec) => spec.id));
});
