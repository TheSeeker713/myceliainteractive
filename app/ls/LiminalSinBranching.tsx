"use client";

import { FoldCard } from "@/app/components/motion/FoldCard";

const BRANCH_ITEMS = [
  {
    label: "Three CRT checkpoints",
    value:
      "Episode 1 has three CRT zones where the three meet the Seeker. They are the Service Monitor Closet, the Construction Trailer Set, and the Waterpark Kiosk CRT.",
  },
  {
    label: "Canon endings",
    value:
      "Canon endings cut on a cliffhanger, and the main one holds on the three in the labyrinthine waterpark. They are saved so a later episode can continue from that state.",
  },
  {
    label: "Non-canon endings",
    value:
      "When a non-canon path ends, the story jumps back to an earlier CRT checkpoint. The jump keeps them underground.",
  },
  {
    label: "Over 200 endings",
    value:
      "Episode 1 is planned for more than 200 ending variants, grouped into ranges.",
  },
  {
    label: "Runtime",
    value: "A full Episode 1 run is targeted at 30 to 40 minutes.",
  },
] as const;

export function LiminalSinBranchingContent() {
  return (
    <>
      <h2 className="text-2xl font-semibold text-studio-text mb-3">
        Every run of Episode 1 is different
      </h2>
      <p className="text-studio-text-muted max-w-2xl mb-8 max-md:mb-4 leading-relaxed">
        Episode 1 is built on procedural storytelling from the first frame to
        the end. The general flow is set in advance, and the path, dialogue, and
        outcome inside it change with character decisions, device states, and
        what the Watchers say and when.
      </p>
      <ul className="md:hidden space-y-3 list-none p-0 m-0">
        {BRANCH_ITEMS.map((item) => (
          <li
            key={item.label}
            className="border-b border-[color:var(--theme-inset-border)] pb-3 last:border-0"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-studio-accent">
              {item.label}
            </p>
            <p className="mt-1 text-sm text-studio-text-muted leading-relaxed">
              {item.value}
            </p>
          </li>
        ))}
      </ul>
      <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BRANCH_ITEMS.map((item, index) => (
          <FoldCard
            key={item.label}
            index={index}
            total={BRANCH_ITEMS.length}
            className="p-5"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-studio-accent">
              {item.label}
            </p>
            <p className="mt-2 text-sm text-studio-text-muted leading-relaxed">
              {item.value}
            </p>
          </FoldCard>
        ))}
      </div>
    </>
  );
}
