// node --test scripts/store/publish.test.mjs
//
// The real store/ folder has to make a complete plan, and the calls that plan
// turns into are checked against a stand-in for Google: nothing here reaches
// the Play Console.

import { test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, verify } from "node:crypto";
import { LOCALES, plan, send } from "./publish.mjs";

const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const KEY = {
  client_email: "robot@example.com",
  token_uri: "https://oauth2.example.com/token",
  private_key: privateKey.export({ type: "pkcs8", format: "pem" }),
};
const EDITS = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.lhdiniz.testeqi/edits";
const UPLOADS = EDITS.replace(".com/", ".com/upload/");

/** Method and path of each call the tool may make, from Google's discovery document (v3, 20261216). */
const ALLOWED = [
  /^POST $/,
  /^PUT \/e1\/listings\/[\w-]+$/,
  /^(GET|DELETE|POST) \/e1\/listings\/[\w-]+\/(icon|featureGraphic|phoneScreenshots|sevenInchScreenshots|tenInchScreenshots)(\?uploadType=media)?$/,
  /^PATCH \/e1\/details$/,
  /^(GET|PUT) \/e1\/tracks\/production$/,
  /^POST \/e1:validate$/,
  /^POST \/e1:commit\?changesInReviewBehavior=ERROR_IF_IN_REVIEW$/,
  /^DELETE \/e1$/,
];

/** A Google that says yes to everything, except the call named in `refuse`. */
function google({ refuse, tablets = false, draft = ["13"] } = {}) {
  const calls = [];
  const reply = (body, status = 200) => new Response(JSON.stringify(body), { status });
  const request = async (url, { method, headers, body }) => {
    if (url === KEY.token_uri) {
      const [head, claims, signature] = body.get("assertion").split(".");
      assert.ok(verify("RSA-SHA256", Buffer.from(`${head}.${claims}`), publicKey, Buffer.from(signature, "base64url")));
      return reply({ access_token: "t1" });
    }
    assert.equal(headers.authorization, "Bearer t1");
    const upload = url.startsWith(UPLOADS);
    const name = `${method} ${url.slice((upload ? UPLOADS : EDITS).length)}`;
    assert.ok(ALLOWED.some((pattern) => pattern.test(name)), name);
    assert.equal(upload, name.includes("uploadType"), name);
    calls.push({ name, body });
    if (name === refuse) return reply({ error: "no" }, 403);
    if (name === "POST ") return reply({ id: "e1" });
    if (name === "GET /e1/tracks/production") {
      return reply({ track: "production", releases: [{ versionCodes: draft, status: "draft", name: "1.2.0" }, { versionCodes: ["12"], status: "completed" }] });
    }
    if (method === "GET" && tablets) return reply({ images: [{ id: "old" }] });
    return reply({});
  };
  return { calls, request, names: () => calls.map((call) => call.name), log: () => {} };
}

const locales = plan();

test("store/ has the texts and the pictures of every language", () => {
  assert.deepEqual(locales.map((item) => item.listing.language), LOCALES);
  for (const { listing, notes, images } of locales) {
    assert.match(listing.title, /^Astuto: /);
    assert.ok(listing.shortDescription && listing.fullDescription && notes);
    assert.equal(images.length, 10);
  }
});

test("the page goes in one edit, pictures in order, and no release is touched", async () => {
  const play = google();
  await send(locales, KEY, play);
  const names = play.names();
  assert.equal(names[0], "POST ");
  assert.match(names.at(-1), /:commit/);
  assert.equal(names.filter((name) => name.includes("uploadType")).length, 30);
  assert.ok(!names.some((name) => name.includes("tracks")));

  const shots = play.calls.filter((call) => call.name === "POST /e1/listings/pt-BR/phoneScreenshots?uploadType=media");
  const expected = locales[0].images.filter((item) => item.type === "phoneScreenshots");
  assert.deepEqual(shots.map((call) => call.body), expected.map((item) => item.data));
  // Emptied before the new ones arrive.
  assert.ok(names.indexOf("DELETE /e1/listings/pt-BR/phoneScreenshots") < names.indexOf(shots[0].name));
});

test("old tablet pictures are replaced, and only where they exist", async () => {
  const play = google({ tablets: true });
  await send(locales, KEY, play);
  assert.equal(play.names().filter((name) => /POST .*InchScreenshots/.test(name)).length, 48);
});

test("with a versionCode, that draft goes out with its notes", async () => {
  const play = google();
  await send(locales, KEY, { ...play, release: "13" });
  const sent = JSON.parse(play.calls.find((call) => call.name.startsWith("PUT /e1/tracks")).body);
  assert.equal(sent.releases.length, 1);
  assert.equal(sent.releases[0].status, "completed");
  assert.deepEqual(sent.releases[0].versionCodes, ["13"]);
  assert.deepEqual(sent.releases[0].releaseNotes.map((note) => note.language), LOCALES);
});

test("a rehearsal asks about all of it and sends nothing", async () => {
  const play = google();
  await send(locales, KEY, { ...play, release: "13", rehearse: true });
  const names = play.names();
  assert.equal(names.filter((name) => name.includes("uploadType")).length, 30);
  assert.ok(names.includes("PUT /e1/tracks/production"));
  assert.deepEqual(names.slice(-2), ["POST /e1:validate", "DELETE /e1"]);
  assert.ok(!names.some((name) => name.includes(":commit")));
});

for (const [why, options, answers] of [
  ["a refused picture", {}, { refuse: "POST /e1/listings/es-419/icon?uploadType=media" }],
  ["a release that is not a draft", { release: "12" }],
  ["a draft that carries another version too", { release: "13" }, { draft: ["13", "14"] }],
]) {
  test(`${why} leaves the store as it was`, async () => {
    const play = google(answers);
    await assert.rejects(send(locales, KEY, { ...play, ...options }));
    assert.equal(play.names().at(-1), "DELETE /e1");
    assert.ok(!play.names().some((name) => name.includes(":commit")));
  });
}
