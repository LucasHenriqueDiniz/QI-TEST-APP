import assert from "node:assert/strict";
import { beforeEach, describe, mock, test } from "node:test";
import { resolveConsent } from "../utils/adsConsent.ts";

const offline = async (): Promise<never> => {
  throw new Error("[googleMobileAds/consent-update-failed] no network");
};

describe("ads consent", () => {
  // The failures below are logged on purpose.
  beforeEach(() => void mock.method(console, "error", () => {}));

  test("the answer of this launch wins over the stored one", async () => {
    const info = await resolveConsent({
      gatherConsent: async () => ({ canRequestAds: false }),
      getConsentInfo: async () => ({ canRequestAds: true }),
    });
    assert.deepEqual(info, { canRequestAds: false });
  });

  test("offline, the consent stored by an earlier launch holds", async () => {
    const info = await resolveConsent({ gatherConsent: offline, getConsentInfo: async () => ({ canRequestAds: true }) });
    assert.deepEqual(info, { canRequestAds: true });
  });

  test("with nothing to read there is no consent", async () => {
    assert.equal(await resolveConsent({ gatherConsent: offline, getConsentInfo: offline }), null);
  });
});
