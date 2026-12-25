import { describe, expect, it } from "vitest";
import {
  accumulateWheelDelta,
  advanceScrollMachine,
  applyScrollIntent,
  applyWheelStep,
  createScrollMachineState,
  getCycleForScrollMachine,
  wrapCardIndex,
  BACKWARD_TRANSITION_MS,
  FORWARD_TRANSITION_MS,
  REDUCED_BACKWARD_TRANSITION_MS,
  REDUCED_FORWARD_TRANSITION_MS,
  WHEEL_TRIGGER_THRESHOLD_PX,
} from "./cardScrollMachine";

describe("accumulateWheelDelta", () => {
  it("sums deltas in the same direction", () => {
    expect(accumulateWheelDelta(40, 40)).toBe(80);
  });

  it("resets when the scroll direction flips", () => {
    expect(accumulateWheelDelta(40, -20)).toBe(-20);
  });
});

describe("applyScrollIntent", () => {
  it("starts a forward transition from hold when a next card exists", () => {
    const next = applyScrollIntent(createScrollMachineState(0), 1, 4);
    expect(next).toMatchObject({
      status: "playing-forward",
      cardIndex: 0,
      transitionProgress: 0,
      pendingDirection: null,
    });
  });

  it("ignores forward intent at the last card while holding", () => {
    const state = createScrollMachineState(3);
    expect(applyScrollIntent(state, 1, 4)).toEqual(state);
  });

  it("wraps forward from the last card to the first when wrap is on", () => {
    const next = applyScrollIntent(createScrollMachineState(3), 1, 4, true);
    expect(next).toMatchObject({
      status: "playing-forward",
      cardIndex: 3,
      pendingDirection: null,
    });
    const settled = advanceScrollMachine(next, 10_000, 4, true, true);
    expect(settled).toMatchObject({
      status: "holding",
      cardIndex: 0,
    });
  });

  it("wraps backward from the first card to the last when wrap is on", () => {
    const next = applyScrollIntent(createScrollMachineState(0), -1, 4, true);
    expect(next).toMatchObject({
      status: "playing-backward",
      cardIndex: 0,
    });
    const settled = advanceScrollMachine(next, 10_000, 4, true, true);
    expect(settled).toMatchObject({
      status: "holding",
      cardIndex: 3,
    });
  });

  it("still clamps the first and last cards when wrap is off", () => {
    expect(applyScrollIntent(createScrollMachineState(0), -1, 4)).toEqual(
      createScrollMachineState(0),
    );
    expect(applyScrollIntent(createScrollMachineState(3), 1, 4)).toEqual(
      createScrollMachineState(3),
    );
  });

  it("queues one pending direction while a transition is playing", () => {
    const playing = applyScrollIntent(createScrollMachineState(1), 1, 4);
    const queued = applyScrollIntent(playing, -1, 4);
    expect(queued.status).toBe("playing-forward");
    expect(queued.pendingDirection).toBe(-1);
  });

  it("replaces the pending direction instead of stacking", () => {
    const playing = applyScrollIntent(createScrollMachineState(1), 1, 4);
    const queuedUp = applyScrollIntent(playing, -1, 4);
    const replaced = applyScrollIntent(queuedUp, 1, 4);
    expect(replaced.pendingDirection).toBe(1);
  });
});

describe("applyWheelStep", () => {
  it("starts a transition while holding", () => {
    const next = applyWheelStep(createScrollMachineState(0), 1, 4);
    expect(next.status).toBe("playing-forward");
  });

  it("does not queue a second card while a transition is playing", () => {
    const playing = applyWheelStep(createScrollMachineState(1), 1, 4);
    const ignored = applyWheelStep(playing, 1, 4);
    expect(ignored).toEqual(playing);
    expect(ignored.pendingDirection).toBeNull();
  });
});

describe("advanceScrollMachine", () => {
  it("settles onto the next card after a forward transition completes", () => {
    const playing = applyScrollIntent(createScrollMachineState(0), 1, 4);
    const settled = advanceScrollMachine(playing, 10_000, 4, false);
    expect(settled).toMatchObject({
      status: "holding",
      cardIndex: 1,
      pendingDirection: null,
    });
  });

  it("plays a queued reverse step after the current transition finishes", () => {
    const playing = applyScrollIntent(createScrollMachineState(1), 1, 4);
    const queued = applyScrollIntent(playing, -1, 4);
    const after = advanceScrollMachine(queued, 10_000, 4, false);
    expect(after.status).toBe("playing-backward");
    expect(after.cardIndex).toBe(2);
  });
});

describe("getCycleForScrollMachine", () => {
  it("holds a stable card with no glitch", () => {
    const { cycle } = getCycleForScrollMachine(
      createScrollMachineState(0),
      false,
    );
    expect(cycle.phase).toBe("hold");
    expect(cycle.glitch).toBe(0);
    expect(cycle.opacity).toBe(1);
  });

  it("dissolves the outgoing card in the first half of a forward transition", () => {
    const playing = {
      ...applyScrollIntent(createScrollMachineState(0), 1, 4),
      transitionProgress: 0.25,
    };
    const { cardIndex, cycle } = getCycleForScrollMachine(playing, false);
    expect(cardIndex).toBe(0);
    expect(cycle.phase).toBe("dissolve");
    expect(cycle.glitch).toBeGreaterThan(0);
  });

  it("materializes the incoming card in the second half", () => {
    const playing = {
      ...applyScrollIntent(createScrollMachineState(0), 1, 4),
      transitionProgress: 0.75,
    };
    const { cardIndex, cycle } = getCycleForScrollMachine(playing, false);
    expect(cardIndex).toBe(1);
    expect(cycle.phase).toBe("materialize");
  });

  it("shows the first card in the second half of a wrapped forward step", () => {
    const playing = {
      ...applyScrollIntent(createScrollMachineState(3), 1, 4, true),
      transitionProgress: 0.75,
    };
    const { cardIndex } = getCycleForScrollMachine(playing, true, 4, true);
    expect(cardIndex).toBe(0);
  });

  it("shows the last card in the second half of a wrapped backward step", () => {
    const playing = {
      ...applyScrollIntent(createScrollMachineState(0), -1, 4, true),
      transitionProgress: 0.75,
    };
    const { cardIndex } = getCycleForScrollMachine(playing, true, 4, true);
    expect(cardIndex).toBe(3);
  });
});

describe("wrapCardIndex", () => {
  it("loops past both ends of the deck", () => {
    expect(wrapCardIndex(4, 4)).toBe(0);
    expect(wrapCardIndex(-1, 4)).toBe(3);
  });
});

describe("WHEEL_TRIGGER_THRESHOLD_PX", () => {
  it("is a normal single-gesture magnitude", () => {
    expect(WHEEL_TRIGGER_THRESHOLD_PX).toBeGreaterThanOrEqual(40);
    expect(WHEEL_TRIGGER_THRESHOLD_PX).toBeLessThanOrEqual(120);
  });
});

describe("desktop transition duration", () => {
  it("keeps full-motion desktop transitions between 700 and 900 ms", () => {
    expect(FORWARD_TRANSITION_MS).toBeGreaterThanOrEqual(700);
    expect(FORWARD_TRANSITION_MS).toBeLessThanOrEqual(900);
    expect(BACKWARD_TRANSITION_MS).toBeGreaterThanOrEqual(700);
    expect(BACKWARD_TRANSITION_MS).toBeLessThanOrEqual(900);
  });

  it("leaves reduced-motion timings unchanged", () => {
    expect(REDUCED_FORWARD_TRANSITION_MS).toBe(900);
    expect(REDUCED_BACKWARD_TRANSITION_MS).toBe(900);
  });
});
