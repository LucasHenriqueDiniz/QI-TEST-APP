import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, mock, test } from "node:test";
import { createInterstitialGate, INTERSTITIAL_TIMING, type InterstitialAdapter, type InterstitialEvent } from "../utils/interstitialGate.ts";

const { openMs, maxAgeMs } = INTERSTITIAL_TIMING;

/** An ad driven by hand. `show()` resolves without opening, as on Android, unless the test emits "opened". */
class FakeAd implements InterstitialAdapter {
  loads = 0;
  shows = 0;
  rejectShow = false;
  private listeners = new Map<InterstitialEvent, () => void>();
  load() {
    this.loads++;
  }
  show() {
    this.shows++;
    return this.rejectShow ? Promise.reject(new Error("no activity")) : Promise.resolve();
  }
  on(event: InterstitialEvent, listener: () => void) {
    this.listeners.set(event, listener);
  }
  dispose() {}
  emit(event: InterstitialEvent) {
    this.listeners.get(event)?.();
  }
}

function loaded() {
  const ads: FakeAd[] = [];
  const gate = createInterstitialGate(() => {
    ads.push(new FakeAd());
    return ads[ads.length - 1];
  });
  gate.prepare();
  ads[0].emit("loaded");
  return { gate, ads };
}

const settle = async () => {
  for (let i = 0; i < 5; i++) await Promise.resolve();
};

describe("the interstitial never holds the finished test", () => {
  beforeEach(() => mock.timers.enable({ apis: ["setTimeout", "Date"], now: 1_000_000 }));
  afterEach(() => mock.timers.reset());

  test("shown and closed: the action runs once, on close, and the next ad loads", async () => {
    const { gate, ads } = loaded();
    const action = mock.fn();
    gate.show(action);
    await settle();
    ads[0].emit("opened");
    mock.timers.tick(openMs * 10);
    assert.equal(action.mock.callCount(), 0);
    ads[0].emit("closed");
    assert.equal(action.mock.callCount(), 1);
    assert.equal(ads[0].loads, 2);
    assert.equal(gate.lastOpenedAt(), 1_000_000);
  });

  test("show() resolves but the ad never opens: the action runs after openMs, and that ad is replaced", async () => {
    const { gate, ads } = loaded();
    const action = mock.fn();
    gate.show(action);
    await settle();
    mock.timers.tick(openMs - 1);
    assert.equal(action.mock.callCount(), 0);
    mock.timers.tick(1);
    assert.equal(action.mock.callCount(), 1);
    assert.equal(gate.lastOpenedAt(), 0);
    ads[0].emit("closed");
    assert.equal(action.mock.callCount(), 1);
    gate.prepare();
    assert.equal(ads.length, 2);
  });

  test("show() rejects: the action runs at once", async () => {
    const { gate, ads } = loaded();
    ads[0].rejectShow = true;
    const action = mock.fn();
    gate.show(action);
    await settle();
    assert.equal(action.mock.callCount(), 1);
  });

  test("no ad loaded: the action runs at once, with no show", () => {
    const { gate, ads } = loaded();
    ads[0].emit("error");
    const action = mock.fn();
    gate.show(action);
    assert.equal(action.mock.callCount(), 1);
    assert.equal(ads[0].shows, 0);
  });

  test("an ad past its age is not shown, and prepare() replaces it", () => {
    const { gate, ads } = loaded();
    mock.timers.tick(maxAgeMs + 1);
    assert.equal(gate.usable(), false);
    gate.prepare();
    assert.equal(ads.length, 2);
    assert.equal(ads[1].loads, 1);
  });
});
