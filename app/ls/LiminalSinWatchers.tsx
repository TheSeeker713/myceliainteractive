"use client";

import { FoldCard } from "@/app/components/motion/FoldCard";

const WATCHER_CARDS = [
  {
    label: "Your voice in the story",
    desc: "In the Shoppes your voice hits a barrier. The picture warps and fills with static, and nothing gets through. Underground the barrier is gone, and the three hear you as a voice in the air that is hard to place.",
  },
  {
    label: "Ghost box and EVP recorder",
    desc: "Jason brings a ghost box and an EVP recorder. Whether they are on at the start depends on the characters. When the ghost box is on, it can play your words back about two seconds late, rough and like radio.",
  },
  {
    label: "The S33k3r on CRT TVs",
    desc: 'The S33k3r, spoken as "Seeker," shows up on CRT televisions. It talks to the Watchers directly and tells them only the Watchers can help the three leave.',
  },
  {
    label: "The drone",
    desc: "In the construction trailer, Jason finds a small rover drone under a tarp. Once it wakes up, your voice can come out of the drone, and director commands like look, hold, and closer turn it without being said to the characters.",
  },
  {
    label: "Controls",
    desc: "Voice, keyboard and mouse, and video-game controller.",
  },
] as const;

export function LiminalSinWatchersContent() {
  return (
    <>
      <h2 className="text-2xl font-semibold text-studio-text mb-3">
        You are one of the Watchers
      </h2>
      <p className="text-studio-text-muted max-w-2xl mb-8 max-md:mb-4 leading-relaxed">
        The audience is outside the story, and the series calls them the
        Watchers. Your voice can reach into the story, and you can also use a
        keyboard and mouse or a video-game controller.
      </p>
      <ul className="md:hidden space-y-3 list-none p-0 m-0">
        {WATCHER_CARDS.map((card) => (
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
        {WATCHER_CARDS.map((card, index) => (
          <FoldCard
            key={card.label}
            index={index}
            total={WATCHER_CARDS.length}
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
