/**
 * Puts the listing kept in store/ on the Play Console, in one go.
 *
 *   node scripts/store/publish.mjs                       checks the files and lists what would go; sends nothing
 *   node scripts/store/publish.mjs --rehearse            asks Google whether it would take it all, then throws it away
 *   node scripts/store/publish.mjs --send                the page: texts, icon, images, English as default language
 *   node scripts/store/publish.mjs --send --release 13   the page and the draft release 13, with its notes
 *
 * `--rehearse` takes `--release` too. It does every step but the last one, so it finds a key without permission or a
 * picture Google refuses, and neither the store nor the Console changes.
 *
 * `--send` is public: Google reviews the change and then shows it on the store.
 * Run it only when the owner asks for that step (CLAUDE.md, "Releasing"), and
 * look at "Publishing overview" in the Console first: Google sends whatever is
 * waiting there along with it, and the API has no way to list that.
 *
 * Everything goes in one "edit" of the Play API, so a failure half way leaves
 * the store as it was. The key is the one `eas submit` uses; `--key <file>`
 * points to it from another worktree.
 */
import { sign } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const API = "https://androidpublisher.googleapis.com";
const SCOPE = "https://www.googleapis.com/auth/androidpublisher";
const PACKAGE = "com.lhdiniz.testeqi";

/** Play shows es-419 in Spain and pt-BR in Portugal by itself, and the default everywhere else. */
export const LOCALES = ["pt-BR", "en-US", "es-419"];
/** Why English: store/ASO.md §3. */
const DEFAULT_LANGUAGE = "en-US";

const BLOCK = /^## (.+?) \(máx\. (\d+)\)\n+```\n([\s\S]*?)\n```$/gm;
const SIZES = { icon: "512x512", featureGraphic: "1024x500", phoneScreenshots: "1080x1920" };
const SCREENSHOTS = 8;
const TABLETS = ["sevenInchScreenshots", "tenInchScreenshots"];

function texts(path) {
  const source = readFileSync(path, "utf8").replaceAll("\r\n", "\n");
  return Object.fromEntries(
    [...source.matchAll(BLOCK)].map(([, name, limit, text]) => {
      if (text.length > Number(limit)) throw new Error(`${path}: "${name}" has ${text.length} characters, the limit is ${limit}`);
      return [name, text];
    })
  );
}

function image(type, path) {
  const data = readFileSync(path);
  const size = `${data.readUInt32BE(16)}x${data.readUInt32BE(20)}`;
  if (data.toString("latin1", 1, 4) !== "PNG" || size !== SIZES[type]) throw new Error(`${path}: ${size}, expected a ${SIZES[type]} PNG`);
  // Colour types 4 and 6 carry an alpha channel, which Play refuses outside the icon.
  if (type !== "icon" && data[25] >= 4) throw new Error(`${path}: has an alpha channel`);
  return { type, path, data };
}

/** What each locale gets, read from store/ and checked. */
export function plan(root = ROOT) {
  const store = join(root, "store");
  const { version } = JSON.parse(readFileSync(join(root, "app.json"), "utf8")).expo;
  const notes = texts(join(store, `release-notes-${version}.md`));

  return LOCALES.map((language) => {
    const found = texts(join(store, `listing-${language}.md`));
    const listing = {
      language,
      title: found["Título"],
      shortDescription: found["Descrição curta"],
      fullDescription: found["Descrição completa"],
    };
    const folder = join(store, "screenshots", language);
    const shots = readdirSync(folder).filter((name) => name.endsWith(".png")).sort();
    if (shots.length !== SCREENSHOTS) throw new Error(`${folder}: ${shots.length} screenshots, expected ${SCREENSHOTS}`);
    for (const [what, text] of [...Object.entries(listing), ["release notes", notes[language]]]) {
      if (!text) throw new Error(`${language}: no ${what}`);
    }
    return {
      listing,
      notes: notes[language],
      images: [
        image("icon", join(store, "play-icon-512.png")),
        image("featureGraphic", join(store, `feature-graphic-${language}.png`)),
        ...shots.map((name) => image("phoneScreenshots", join(folder, name))),
      ],
    };
  });
}

/** Trades the service account's key for a one-hour token. */
async function token(key, request) {
  const now = Math.floor(Date.now() / 1000);
  const part = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const claims = `${part({ alg: "RS256", typ: "JWT" })}.${part({ iss: key.client_email, scope: SCOPE, aud: key.token_uri, iat: now, exp: now + 3600 })}`;
  const assertion = `${claims}.${sign("RSA-SHA256", Buffer.from(claims), key.private_key).toString("base64url")}`;
  const response = await request(key.token_uri, {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!response.ok) throw new Error(`Google refused the key: ${response.status} ${await response.text()}`);
  return (await response.json()).access_token;
}

/**
 * Sends the plan. With `release` (a versionCode), also publishes that draft of
 * the production track. With `rehearse`, Google only says whether it would take
 * it. `request` is `fetch`, replaced in the tests.
 */
export async function send(locales, key, { release, rehearse = false, request = fetch, log = console.log } = {}) {
  const authorization = `Bearer ${await token(key, request)}`;
  const call = async (method, path, { json, png, host = API } = {}) => {
    const response = await request(`${host}/androidpublisher/v3/applications/${PACKAGE}/edits${path}`, {
      method,
      headers: { authorization, ...(json && { "content-type": "application/json" }), ...(png && { "content-type": "image/png" }) },
      body: json ? JSON.stringify(json) : png,
    });
    const body = await response.text();
    if (!response.ok) throw new Error(`${method} ${path || "/"}: ${response.status} ${body}`);
    return body ? JSON.parse(body) : {};
  };

  const { id } = await call("POST", "", { json: {} });
  try {
    for (const { listing, images } of locales) {
      const base = `/${id}/listings/${listing.language}`;
      await call("PUT", base, { json: listing });
      // Tablet pictures only where the listing already has them: they would keep the old look.
      const tablets = [];
      for (const type of TABLETS) if ((await call("GET", `${base}/${type}`)).images?.length) tablets.push(type);

      const uploads = images.flatMap((item) =>
        item.type === "phoneScreenshots" ? [item, ...tablets.map((type) => ({ ...item, type }))] : [item]
      );
      for (const type of new Set(uploads.map((item) => item.type))) {
        await call("DELETE", `${base}/${type}`);
        for (const item of uploads.filter((upload) => upload.type === type)) {
          await call("POST", `${base}/${type}?uploadType=media`, { png: item.data, host: `${API}/upload` });
        }
      }
      log(`${listing.language}: "${listing.title}", ${uploads.length} images`);
    }
    await call("PATCH", `/${id}/details`, { json: { defaultLanguage: DEFAULT_LANGUAGE } });

    if (release) {
      const track = await call("GET", `/${id}/tracks/production`);
      const draft = track.releases?.find((item) => item.status === "draft" && item.versionCodes?.includes(String(release)));
      if (!draft) throw new Error(`no draft with versionCode ${release} in the production track`);
      if (draft.versionCodes.length > 1) throw new Error(`the draft has more than that version: ${draft.versionCodes.join(", ")}`);
      draft.status = "completed";
      draft.releaseNotes = locales.map(({ listing, notes }) => ({ language: listing.language, text: notes }));
      await call("PUT", `/${id}/tracks/production`, { json: { track: "production", releases: [draft] } });
      log(`release ${release}: from draft to everyone`);
    }

    await call("POST", `/${id}:validate`);
    if (rehearse) {
      await call("DELETE", `/${id}`);
      return;
    }
    // Without this, a change already in review would be cancelled.
    await call("POST", `/${id}:commit?changesInReviewBehavior=ERROR_IF_IN_REVIEW`);
  } catch (error) {
    await call("DELETE", `/${id}`).catch(() => {});
    throw error;
  }
}

async function main() {
  const { values } = parseArgs({
    options: { send: { type: "boolean" }, rehearse: { type: "boolean" }, release: { type: "string" }, key: { type: "string" } },
  });
  const locales = plan();
  for (const { listing, notes, images } of locales) {
    console.log(`\n${listing.language}\n  ${listing.title}\n  ${listing.shortDescription}`);
    console.log(`  description ${listing.fullDescription.length} characters, release notes ${notes.length}`);
    for (const item of images) console.log(`  ${item.type.padEnd(16)} ${relative(ROOT, item.path).replaceAll("\\", "/")}`);
  }
  console.log(`\ndefault language: ${DEFAULT_LANGUAGE}`);
  if (!values.send && !values.rehearse) {
    console.log("Nothing was sent. With --send this goes to Google's review and then to the store, and so does anything else");
    console.log('waiting in the Console: look at "Publishing overview" first.');
    return;
  }

  const keyPath = values.key ?? join(ROOT, "secrets", "google-play-service-account.json");
  if (!existsSync(keyPath)) throw new Error(`no key at ${keyPath}; point to it with --key`);
  // Asked for both, it rehearses: that is the one that can be undone.
  await send(locales, JSON.parse(readFileSync(keyPath, "utf8")), { release: values.release, rehearse: values.rehearse });
  console.log(values.rehearse ? "Google would take all of it. Thrown away: nothing changed." : "Sent. Google reviews it before it shows on the store.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`FAIL ${error.message}`);
    process.exitCode = 1;
  });
}
