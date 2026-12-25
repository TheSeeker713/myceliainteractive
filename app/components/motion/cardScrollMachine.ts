import {
  getCardCycleState,
  getReducedMotionCardCycleState,
  type CardCycleState,
} from "./cardCycle";

export type ScrollMachineStatus =
  | "holding"
  | "playing-forward"
  | "playing-backward";

export type ScrollMachineState = {
  status: ScrollMachineStatus;
  cardIndex: number;
  /** 0–1 progress through the active transition; unused while holding. */
  transitionProgress: number;
  /** At most one queued direction after the in-flight transition finishes. */
  pendingDirection: 1 | -1 | null;
};

export const WHEEL_TRIGGER_THRESHOLD_PX = 72;
export const FORWARD_TRANSITION_MS = 800;
export const BACKWARD_TRANSITION_MS = 800;
export const REDUCED_FORWARD_TRANSITION_MS = 900;
export const REDUCED_BACKWARD_TRANSITION_MS = 900;

export function createScrollMachineState(
  cardIndex = 0,
): ScrollMachineState {
  return {
    status: "holding",
    cardIndex,
    transitionProgress: 0,
    pendingDirection: null,
  };
}

/** Wrap an index onto `[0, cardCount)`. */
export function wrapCardIndex(index: number, cardCount: number): number {
  const count = Math.max(cardCount, 1);
  return ((index % count) + count) % count;
}

function neighborCardIndex(
  cardIndex: number,
  direction: 1 | -1,
  cardCount: number,
  wrap: boolean,
): number | null {
  const nextIndex = cardIndex + direction;
  if (wrap) {
    if (cardCount <= 1) return null;
    return wrapCardIndex(nextIndex, cardCount);
  }
  if (nextIndex < 0 || nextIndex >= cardCount) return null;
  return nextIndex;
}

export function accumulateWheelDelta(
  accumulated: number,
  deltaY: number,
): number {
  // Reset accumulation when direction flips so a wiggle doesn't trip early.
  if (accumulated !== 0 && Math.sign(accumulated) !== Math.sign(deltaY)) {
    return deltaY;
  }
  return accumulated + deltaY;
}

/**
 * Apply a scroll-direction intent.
 * - While holding: start a transition if a neighbor exists.
 * - While playing: ignore same-direction spam; queue at most one opposite
 *   (or same) pending step to run after the current animation finishes.
 */
/**
 * Wheel-driven steps advance only while holding. Momentum tails must not
 * queue a second card through pendingDirection.
 */
export function applyWheelStep(
  state: ScrollMachineState,
  direction: 1 | -1,
  cardCount: number,
  wrap = false,
): ScrollMachineState {
  if (state.status !== "holding") {
    return state;
  }
  return applyScrollIntent(state, direction, cardCount, wrap);
}

export function applyScrollIntent(
  state: ScrollMachineState,
  direction: 1 | -1,
  cardCount: number,
  wrap = false,
): ScrollMachineState {
  if (state.status !== "holding") {
    return {
      ...state,
      pendingDirection: direction,
    };
  }

  if (neighborCardIndex(state.cardIndex, direction, cardCount, wrap) == null) {
    return state;
  }

  return {
    ...state,
    status: direction === 1 ? "playing-forward" : "playing-backward",
    transitionProgress: 0,
    pendingDirection: null,
  };
}

export function advanceScrollMachine(
  state: ScrollMachineState,
  elapsedMs: number,
  cardCount: number,
  reduceMotion: boolean,
  wrap = false,
): ScrollMachineState {
  if (state.status === "holding") return state;

  const duration =
    state.status === "playing-forward"
      ? reduceMotion
        ? REDUCED_FORWARD_TRANSITION_MS
        : FORWARD_TRANSITION_MS
      : reduceMotion
        ? REDUCED_BACKWARD_TRANSITION_MS
        : BACKWARD_TRANSITION_MS;

  const nextProgress = Math.min(
    1,
    state.transitionProgress + elapsedMs / Math.max(duration, 1),
  );

  if (nextProgress < 1) {
    return { ...state, transitionProgress: nextProgress };
  }

  const direction = state.status === "playing-forward" ? 1 : -1;
  const settledIndex =
    neighborCardIndex(state.cardIndex, direction, cardCount, wrap) ??
    Math.min(cardCount - 1, Math.max(0, state.cardIndex + direction));

  let settled: ScrollMachineState = {
    status: "holding",
    cardIndex: settledIndex,
    transitionProgress: 0,
    pendingDirection: null,
  };

  if (state.pendingDirection !== null) {
    settled = applyScrollIntent(
      settled,
      state.pendingDirection,
      cardCount,
      wrap,
    );
  }

  return settled;
}

/**
 * Map machine progress onto existing cardCycle localT curves.
 * Forward: dissolve current, then materialize next.
 * Backward: dissolve current, then materialize previous.
 */
export function getCycleForScrollMachine(
  state: ScrollMachineState,
  reduceMotion: boolean,
  cardCount = 1,
  wrap = false,
): { cardIndex: number; cycle: CardCycleState } {
  const resolve = (localT: number, startVisible: boolean) =>
    reduceMotion
      ? getReducedMotionCardCycleState(localT, { startVisible })
      : getCardCycleState(localT, { startVisible });

  if (state.status === "holding") {
    return {
      cardIndex: state.cardIndex,
      cycle: resolve(0.2, state.cardIndex === 0),
    };
  }

  const p = state.transitionProgress;
  const outgoingIndex = state.cardIndex;
  const direction = state.status === "playing-forward" ? 1 : -1;
  const incomingIndex = wrap
    ? (neighborCardIndex(outgoingIndex, direction, cardCount, true) ??
      outgoingIndex)
    : direction === 1
      ? outgoingIndex + 1
      : outgoingIndex - 1;

  // First half: outgoing dissolve from mid-hold toward empty buffer.
  if (p < 0.5) {
    const localP = p / 0.5;
    const localT = 0.3 + localP * 0.7;
    return {
      cardIndex: outgoingIndex,
      cycle: resolve(localT, outgoingIndex === 0),
    };
  }

  // Second half: incoming materialize into hold.
  const localP = (p - 0.5) / 0.5;
  const localT = 0.05 + localP * 0.25;
  return {
    cardIndex: wrap ? incomingIndex : Math.max(0, incomingIndex),
    cycle: resolve(localT, incomingIndex === 0),
  };
}
