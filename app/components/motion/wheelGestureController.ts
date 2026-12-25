import { WHEEL_TRIGGER_THRESHOLD_PX } from "./cardScrollMachine";

export type WheelGestureStatus = "idle" | "tracking" | "consumed";

export type WheelGestureState = {
  status: WheelGestureStatus;
  accumulated: number;
  lastEventAt: number;
  lockedToCardScroll: boolean;
};

export type WheelGestureInput = {
  deltaX: number;
  deltaY: number;
  deltaMode: number;
  ctrlKey: boolean;
  metaKey: boolean;
  timeStamp: number;
  startedOverCard: boolean;
  overChrome: boolean;
  viewportHeight?: number;
};

export type WheelGestureResult = {
  state: WheelGestureState;
  preventDefault: boolean;
  feedAtmosphere: boolean;
  atmosphereDeltaY: number;
  step: 1 | -1 | null;
};

export const WHEEL_GESTURE_IDLE_MS = 160;
export const WHEEL_LINE_DELTA_PX = 16;
export const WHEEL_HORIZONTAL_RATIO = 1.15;

export function createWheelGestureState(): WheelGestureState {
  return {
    status: "idle",
    accumulated: 0,
    lastEventAt: 0,
    lockedToCardScroll: false,
  };
}

export function normalizeWheelDelta(
  deltaX: number,
  deltaY: number,
  deltaMode: number,
  viewportHeight = 800,
): { deltaX: number; deltaY: number } {
  if (deltaMode === 1) {
    return {
      deltaX: deltaX * WHEEL_LINE_DELTA_PX,
      deltaY: deltaY * WHEEL_LINE_DELTA_PX,
    };
  }
  if (deltaMode === 2) {
    const page = Math.max(viewportHeight, 1);
    return {
      deltaX: deltaX * page,
      deltaY: deltaY * page,
    };
  }
  return { deltaX, deltaY };
}

export function isPinchZoomWheel(input: {
  ctrlKey: boolean;
  metaKey: boolean;
}): boolean {
  return input.ctrlKey || input.metaKey;
}

export function isPredominantlyHorizontal(
  deltaX: number,
  deltaY: number,
  ratio = WHEEL_HORIZONTAL_RATIO,
): boolean {
  return Math.abs(deltaX) > Math.abs(deltaY) * ratio;
}

function accumulate(current: number, deltaY: number): number {
  if (current !== 0 && Math.sign(current) !== Math.sign(deltaY)) {
    return deltaY;
  }
  return current + deltaY;
}

function idleState(): WheelGestureState {
  return createWheelGestureState();
}

/**
 * Pure wheel-gesture state machine.
 * idle → tracking → consumed → idle.
 * One physical gesture can emit at most one card step.
 */
export function applyWheelGesture(
  state: WheelGestureState,
  input: WheelGestureInput,
  threshold = WHEEL_TRIGGER_THRESHOLD_PX,
): WheelGestureResult {
  const ignored = (
    next: WheelGestureState,
    extras?: Partial<WheelGestureResult>,
  ): WheelGestureResult => ({
    state: next,
    preventDefault: false,
    feedAtmosphere: false,
    atmosphereDeltaY: 0,
    step: null,
    ...extras,
  });

  if (isPinchZoomWheel(input) || input.overChrome) {
    return ignored(state);
  }

  const { deltaX, deltaY } = normalizeWheelDelta(
    input.deltaX,
    input.deltaY,
    input.deltaMode,
    input.viewportHeight,
  );

  if (isPredominantlyHorizontal(deltaX, deltaY)) {
    return ignored(state);
  }

  const gap =
    state.status === "idle" ? 0 : input.timeStamp - state.lastEventAt;
  const gestureEnded =
    state.status !== "idle" && gap > WHEEL_GESTURE_IDLE_MS;
  let current = gestureEnded ? idleState() : state;

  if (current.status === "idle") {
    current = {
      status: "tracking",
      accumulated: 0,
      lastEventAt: input.timeStamp,
      lockedToCardScroll: input.startedOverCard,
    };
  } else {
    current = { ...current, lastEventAt: input.timeStamp };
  }

  if (current.lockedToCardScroll) {
    return ignored(
      { ...current, status: "tracking", accumulated: 0 },
      {
        feedAtmosphere: true,
        atmosphereDeltaY: deltaY,
      },
    );
  }

  if (current.status === "consumed") {
    return {
      state: current,
      preventDefault: true,
      feedAtmosphere: true,
      atmosphereDeltaY: deltaY,
      step: null,
    };
  }

  const accumulated = accumulate(current.accumulated, deltaY);
  if (Math.abs(accumulated) < threshold) {
    return {
      state: { ...current, status: "tracking", accumulated },
      preventDefault: true,
      feedAtmosphere: true,
      atmosphereDeltaY: deltaY,
      step: null,
    };
  }

  return {
    state: {
      ...current,
      status: "consumed",
      accumulated: 0,
    },
    preventDefault: true,
    feedAtmosphere: true,
    atmosphereDeltaY: deltaY,
    step: accumulated > 0 ? 1 : -1,
  };
}
