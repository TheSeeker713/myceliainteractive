"use client";

import "@/app/styles/mobile/card-guide.css";

type MobileCardNavProps = {
  index: number;
  total: number;
  disabled?: boolean;
  onPrev: () => void;
  onNext: () => void;
};

/**
 * Persistent mobile card-stage controls. Sits below the card so the swipe
 * hint, pagination, and prev/next buttons never cover card copy.
 */
export function MobileCardNav({
  index,
  total,
  disabled = false,
  onPrev,
  onNext,
}: MobileCardNavProps) {
  const count = Math.max(total, 1);
  const current = Math.min(Math.max(index, 0), count - 1) + 1;

  return (
    <nav className="mycelia-card-nav" aria-label="Card navigation">
      <button
        type="button"
        className="mycelia-card-nav-btn"
        onClick={onPrev}
        disabled={disabled}
        aria-label="Previous card"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <div className="mycelia-card-nav-copy">
        <p className="mycelia-card-nav-hint">Swipe left or right</p>
        <p className="mycelia-card-nav-count">
          {current} of {count}
        </p>
      </div>
      <button
        type="button"
        className="mycelia-card-nav-btn"
        onClick={onNext}
        disabled={disabled}
        aria-label="Next card"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </nav>
  );
}
