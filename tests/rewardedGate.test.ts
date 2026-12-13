import assert from "node:assert/strict";
import { afterEach, describe, mock, test } from "node:test";
import { createRewardedGate, REWARDED_TIMING, type RewardedAdapter, type RewardedEvent } from "../utils/rewardedGate.ts";

const { waitMs, openMs, maxAgeMs } = REWARDED_TIMING;

/**
 * A rewarded ad driven by hand: the test says when it loads, pays out, opens,
 * closes or fails. `show()` resolves without opening, as on Android, unless the
 * test emits "opened"; `rejectShow` makes it reject, as on iOS without a screen.
 */
class FakeAd implements RewardedAdapter {
  loads = 0;
  shows = 0;
  disposed = false;
  rejectShow = false;
  private listeners = new Map<RewardedEvent, (() => void)[]>();

  load() {
    this.loads++;
  }

  show() {
    this.shows++;
    return this.rejectShow ? Promise.reject(new Error("no view controller")) : Promise.resolve();
  }

  on(event: RewardedEvent, listener: () => void) {
    this.listeners.set(event, [...(this.listeners.get(event) ?? []), listener]);
  }

  dispose() {
    this.disposed = true;
  }

  emit(...events: RewardedEvent[]) {
    for (const event of events) this.listeners.get(event)?.forEach((listener) => listener());
  }
}

/** A gate and every ad it created, newest last. */
function setup() {
  const ads: FakeAd[] = [];
  const gate = createRewardedGate(() => {
    const ad = new FakeAd();
    ads.push(ad);
    return ad;
  });
  return { gate, ads, ad: () => ads[ads.length - 1] };
}

function loaded() {
  const s = setup();
  s.gate.prepare();
  s.ad().emit("loaded");
  return s;
}

/** Lets the gate's awaits run, so a show() it is about to call has been called. */
const settle = async () => {
  for (let i = 0; i < 5; i++) await Promise.resolve();
};

describe("rewarded gate", () => {
  afterEach(() => mock.timers.reset());

  test("watching the ad to the reward unlocks the test", async () => {
    const { gate, ad } = loaded();
    const outcome = gate.request();
    await settle();
    assert.equal(ad().shows, 1);
    ad().emit("opened", "earned", "closed");
    assert.equal(await outcome, "rewarded");
  });

  test("closing the ad before the reward opens nothing, and the next tap gets a new ad", async () => {
    const { gate, ad } = loaded();
    const first = gate.request();
    await settle();
    ad().emit("opened", "closed");
    assert.equal(await first, "none");
    assert.equal(ad().loads, 2, "the next ad starts loading at once");

    const again = gate.request();
    ad().emit("loaded");
    await settle();
    assert.equal(ad().shows, 2);
    ad().emit("opened", "earned", "closed");
    assert.equal(await again, "rewarded");
  });

  test("an ad that failed to load opens the explanation, and the next tap tries again", async () => {
    const { gate, ad } = setup();
    gate.prepare();
    ad().emit("error");
    const outcome = gate.request();
    assert.equal(ad().loads, 2, "the tap asks for a new ad");
    ad().emit("error");
    assert.equal(await outcome, "free");
    assert.equal(ad().shows, 0);
  });

  test("an ad that fails on screen opens the explanation", async () => {
    const { gate, ad } = loaded();
    const outcome = gate.request();
    await settle();
    ad().emit("error");
    assert.equal(await outcome, "free");
  });

  test(`an ad that does not open within ${openMs / 1000} s, as on Android, opens the explanation and is replaced`, async () => {
    mock.timers.enable({ apis: ["setTimeout"] });
    const { gate, ads, ad } = loaded();
    const outcome = gate.request();
    await settle();
    assert.equal(ad().shows, 1);
    mock.timers.tick(openMs);
    assert.equal(await outcome, "free");
    assert.equal(ads[0].disposed, true);

    gate.prepare();
    assert.equal(ads.length, 2, "a new ad, since the old one cannot be loaded again");
    assert.equal(ads[1].loads, 1);
  });

  test("an ad that opens late, but before the limit, is waited for", async () => {
    mock.timers.enable({ apis: ["setTimeout"] });
    const { gate, ad } = loaded();
    const outcome = gate.request();
    await settle();
    mock.timers.tick(openMs - 1);
    ad().emit("opened");
    mock.timers.tick(openMs * 10);
    ad().emit("earned", "closed");
    assert.equal(await outcome, "rewarded");
  });

  test("an ad that cannot be shown at all opens the explanation and is replaced", async () => {
    const { gate, ads, ad } = loaded();
    ad().rejectShow = true;
    assert.equal(await gate.request(), "free");
    assert.equal(ads[0].disposed, true);
    gate.prepare();
    assert.equal(ads.length, 2);
  });

  test("an ad still loading is waited for, then shown", async () => {
    const { gate, ad } = setup();
    gate.prepare();
    const outcome = gate.request();
    ad().emit("loaded");
    await settle();
    assert.equal(ad().shows, 1);
    ad().emit("opened", "earned", "closed");
    assert.equal(await outcome, "rewarded");
  });

  test(`an ad that has not loaded after ${waitMs / 1000} s is given up on, but keeps loading for the next tap`, async () => {
    mock.timers.enable({ apis: ["setTimeout"] });
    const { gate, ad } = setup();
    gate.prepare();
    let outcome: string | undefined;
    const done = gate.request().then((value) => (outcome = value));

    mock.timers.tick(waitMs - 1);
    await settle();
    assert.equal(outcome, undefined, "still waiting a moment before the limit");
    mock.timers.tick(1);
    await done;
    assert.equal(outcome, "free");

    ad().emit("loaded");
    assert.equal(ad().shows, 0, "an ad that arrives late is not shown on its own");
    const next = gate.request();
    await settle();
    assert.equal(ad().shows, 1);
    ad().emit("opened", "earned", "closed");
    assert.equal(await next, "rewarded");
  });

  test("an ad loaded too long ago is replaced instead of shown", async () => {
    mock.timers.enable({ apis: ["setTimeout", "Date"], now: 0 });
    const { gate, ads } = loaded();
    mock.timers.tick(maxAgeMs + 1);
    const outcome = gate.request();
    assert.equal(ads[0].disposed, true);
    assert.equal(ads.length, 2);
    ads[1].emit("loaded");
    await settle();
    assert.deepEqual([ads[0].shows, ads[1].shows], [0, 1]);
    ads[1].emit("opened", "earned", "closed");
    assert.equal(await outcome, "rewarded");
  });

  test("leaving the screen during the wait shows no ad anywhere else", async () => {
    const { gate, ad } = setup();
    gate.prepare();
    let here = true;
    const outcome = gate.request(() => here);
    here = false;
    ad().emit("loaded");
    assert.equal(await outcome, "none");
    assert.equal(ad().shows, 0);
  });

  test("two quick taps show one ad", async () => {
    const { gate, ad } = loaded();
    const first = gate.request();
    const second = gate.request();
    await settle();
    assert.equal(ad().shows, 1);
    ad().emit("opened", "earned", "closed");
    assert.deepEqual(await Promise.all([first, second]), ["rewarded", "none"]);
  });

  test("prepare asks for one ad at a time", () => {
    const { gate, ads } = setup();
    gate.prepare();
    gate.prepare();
    ads[0].emit("loaded");
    gate.prepare();
    assert.deepEqual([ads.length, ads[0].loads], [1, 1]);
  });

  test("events from a replaced ad are ignored", async () => {
    const { gate, ads } = loaded();
    ads[0].rejectShow = true;
    assert.equal(await gate.request(), "free");
    gate.prepare();
    ads[0].emit("loaded");
    const outcome = gate.request();
    await settle();
    assert.equal(ads[1].shows, 0, "the old ad's late event did not count as the new one loading");
    ads[1].emit("loaded");
    await settle();
    assert.equal(ads[1].shows, 1);
    ads[1].emit("opened", "earned", "closed");
    assert.equal(await outcome, "rewarded");
  });
});
