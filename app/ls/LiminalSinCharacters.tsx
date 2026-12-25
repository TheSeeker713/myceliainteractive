"use client";

import { FoldCard } from "@/app/components/motion/FoldCard";

const CHARACTER_CARDS = [
  {
    label: "Jason",
    desc: "UNLV student who studies film and production. He runs the camera and brings the ghost-hunting kit.",
  },
  {
    label: "Josh",
    desc: "UNLV student and sound technician. He is the skeptic about the paranormal and the one most likely to question what the ghost box plays back.",
  },
  {
    label: "Audrey",
    desc: "Works the kiosk at Bally's and set up the after-hours visit under the cover of a stock count. She is practical and the first to notice when something is wrong.",
  },
  {
    label: "The S33k3r (Seeker)",
    desc: "An intervening signal that appears through CRT TVs. It is the one presence that talks to the Watchers.",
  },
  {
    label: "The Null Spectre",
    desc: "The invisible main antagonist. It can control weak-minded NPCs and pushes the three toward the labyrinthine waterpark.",
  },
] as const;

export function LiminalSinCharactersContent() {
  return (
    <>
      <h2 className="text-2xl font-semibold text-studio-text mb-3">
        Jason, Josh, and Audrey
      </h2>
      <p className="text-studio-text-muted max-w-2xl mb-8 max-md:mb-4 leading-relaxed">
        Jason, Josh, and Audrey are the three live agentic NPCs. They are fully
        visible in the new version, and none of them talks to the audience.
      </p>
      <ul className="md:hidden space-y-3 list-none p-0 m-0">
        {CHARACTER_CARDS.map((card) => (
          <li
            key={card.label}
            className="border-b border-[color:var(--theme-inset-border)] pb-3 last:border-0"
          >
            <h3 className="text-sm font-semibold text-studio-text">{card.label}</h3>
            <p className="mt-1 text-sm text-studio-text-muted leading-relaxed">
              {card.desc}
            </p>
          </li>
        ))}
      </ul>
      <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CHARACTER_CARDS.map((card, index) => (
          <FoldCard
            key={card.label}
            index={index}
            total={CHARACTER_CARDS.length}
            className="p-5"
          >
            <h3 className="text-sm font-semibold text-studio-text">{card.label}</h3>
            <p className="mt-2 text-sm text-studio-text-muted leading-relaxed">
              {card.desc}
            </p>
          </FoldCard>
        ))}
      </div>
    </>
  );
}
