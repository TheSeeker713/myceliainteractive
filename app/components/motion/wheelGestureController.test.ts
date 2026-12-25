import { describe, expect, it } from "vitest";
import { WHEEL_TRIGGER_THRESHOLD_PX } from "./cardScrollMachine";
import {
  applyWheelGesture,
  createWheelGestureState,
  isPinchZoomWheel,
  isPredominantlyHorizontal,
  normalizeWheelDelta,
  WHEEL_GESTURE_IDLE_MS,
  type WheelGestureInput,
  type WheelGestureState,
} from "./wheelGestureController";

function input(
  partial: Partial<WheelGestureInput> &
    Pick<WheelGestureInput, "deltaY" | "timeStamp">,
): WheelGestureInput {
  return {
    deltaX: 0,
    deltaMode: 0,
    ctrlKey: false,
    metaKey: false,
    startedOverCard: false,
    overChrome: false,
    viewportHeight: 800,
    ...partial,
  };
}

function play(
  events: Array<Partial<WheelGestureInput> & Pick<WheelGestureInput, "deltaY" | "timeStamp">>,
  start: WheelGestureState = createWheelGestureState(),
) {
  let state = start;
  const steps: Array<1 | -1> = [];
  const results = events.map((event) => {
    const result = applyWheelGesture(state, input(event));
    state = result.state;
    if (result.step) steps.push(result.step);
    return result;
  });
  return { state, steps, results };
}

describe("normalizeWheelDelta", () => {
  it("leaves pixel deltas unchanged", () => {
    expect(normalizeWheelDelta(4, 20, 0)).toEqual({ deltaX: 4, deltaY: 20 });
  });

  it("converts Firefox line mode to pixels", () => {
    expect(normalizeWheelDelta(0, 3, 1)).toEqual({ deltaX: 0, deltaY: 48 });
  });

  it("converts page mode using the viewport height", () => {
    expect(normalizeWheelDelta(0, 1, 2, 800)).toEqual({
      deltaX: 0,
      deltaY: 800,
    });
  });
});

describe("pinch and axis filters", () => {
  it("treats ctrl or meta wheel as pinch-zoom", () => {
    expect(isPinchZoomWheel({ ctrlKey: true, metaKey: false })).toBe(true);
    expect(isPinchZoomWheel({ ctrlKey: false, metaKey: true })).toBe(true);
    expect(isPinchZoomWheel({ ctrlKey: false, metaKey: false })).toBe(false);
  });

  it("detects predominantly horizontal swipes", () => {
    expect(isPredominantlyHorizontal(80, 10)).toBe(true);
    expect(isPredominantlyHorizontal(10, 80)).toBe(false);
  });
});

describe("applyWheelGesture", () => {
  it("turns a macOS trackpad flick plus momentum tail into one step", () => {
    const { steps, state } = play([
      { deltaY: 28, timeStamp: 0 },
      { deltaY: 36, timeStamp: 16 },
      { deltaY: 42, timeStamp: 32 },
      { deltaY: 30, timeStamp: 48 },
      { deltaY: 18, timeStamp: 64 },
      { deltaY: 10, timeStamp: 80 },
      { deltaY: 6, timeStamp: 96 },
      { deltaY: 3, timeStamp: 112 },
    ]);
    expect(steps).toEqual([1]);
    expect(state.status).toBe("consumed");
  });

  it("turns a Windows trackpad flick plus momentum tail into one step", () => {
    const { steps } = play([
      { deltaY: 20, timeStamp: 0 },
      { deltaY: 24, timeStamp: 12 },
      { deltaY: 30, timeStamp: 24 },
      { deltaY: 22, timeStamp: 36 },
      { deltaY: 14, timeStamp: 48 },
      { deltaY: 8, timeStamp: 60 },
      { deltaY: 4, timeStamp: 72 },
    ]);
    expect(steps).toEqual([1]);
  });

  it("lets two separated deliberate flicks produce two steps", () => {
    const first = play([
      { deltaY: 40, timeStamp: 0 },
      { deltaY: 40, timeStamp: 16 },
      { deltaY: 12, timeStamp: 32 },
    ]);
    expect(first.steps).toEqual([1]);

    const secondStart = first.state.lastEventAt + WHEEL_GESTURE_IDLE_MS + 1;
    const second = play(
      [
        { deltaY: 40, timeStamp: secondStart },
        { deltaY: 40, timeStamp: secondStart + 16 },
      ],
      first.state,
    );
    expect(second.steps).toEqual([1]);
  });

  it("advances once per mouse-wheel notch after the gesture goes idle", () => {
    const first = play([{ deltaY: 120, timeStamp: 0 }]);
    expect(first.steps).toEqual([1]);
    const second = play(
      [{ deltaY: 120, timeStamp: WHEEL_GESTURE_IDLE_MS + 20 }],
      first.state,
    );
    expect(second.steps).toEqual([1]);
  });

  it("normalizes Firefox deltaMode 1 before applying the threshold", () => {
    const below = play([{ deltaY: 3, deltaMode: 1, timeStamp: 0 }]);
    expect(below.steps).toEqual([]);
    expect(Math.abs(below.state.accumulated)).toBe(48);

    const crossed = play(
      [{ deltaY: 3, deltaMode: 1, timeStamp: 16 }],
      below.state,
    );
    expect(crossed.steps).toEqual([1]);
  });

  it("ignores pinch-zoom and does not request preventDefault", () => {
    const result = applyWheelGesture(
      createWheelGestureState(),
      input({ deltaY: 120, timeStamp: 0, ctrlKey: true }),
    );
    expect(result.step).toBeNull();
    expect(result.preventDefault).toBe(false);
    expect(result.state.status).toBe("idle");
  });

  it("ignores predominantly horizontal swipes", () => {
    const result = applyWheelGesture(
      createWheelGestureState(),
      input({ deltaX: 90, deltaY: 12, timeStamp: 0 }),
    );
    expect(result.step).toBeNull();
    expect(result.preventDefault).toBe(false);
  });

  it("locks a gesture that starts over the card to native scrolling", () => {
    const { steps, results } = play([
      { deltaY: 80, timeStamp: 0, startedOverCard: true },
      { deltaY: 80, timeStamp: 16, startedOverCard: false },
    ]);
    expect(steps).toEqual([]);
    expect(results.every((result) => result.preventDefault === false)).toBe(
      true,
    );
    expect(results[1]?.state.lockedToCardScroll).toBe(true);
  });

  it("does not capture wheel events that start over header, footer, or dialogs", () => {
    const result = applyWheelGesture(
      createWheelGestureState(),
      input({ deltaY: 120, timeStamp: 0, overChrome: true }),
    );
    expect(result.step).toBeNull();
    expect(result.preventDefault).toBe(false);
  });

  it("keeps the trigger threshold in the same range as the scroll machine", () => {
    expect(WHEEL_TRIGGER_THRESHOLD_PX).toBeGreaterThanOrEqual(40);
  });
});
