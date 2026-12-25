"use client";

const EXPERIENCE_BULLETS = [
  "Audrey has seen people walk through the escalator bank every other night. She told security once, and they asked if she was tired.",
  "A couple shows up on the closed floor and walks through the escalators. Jason gets it on camera.",
  "The three follow them to the escalator bank. The floor gives way, and they drop into the underground.",
  "The underground has unfinished tunnels, backrooms-style corridors, and dreamcore spaces, with old casino carpet, signs, and dead slot machines mixed in.",
  "The goal stays the same in every branch: help Jason, Josh, and Audrey find a way home.",
] as const;

export function LiminalSinExperienceContent() {
  return (
    <>
      <h2 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal mb-3">
        Episode 1: Bally&apos;s Avenue Shoppes, July 2007
      </h2>
      <p className="liquid-glass-body text-studio-text-muted max-w-2xl mb-8 max-md:mb-4 leading-relaxed">
        It&apos;s night and the Shoppes are closed. Audrey is locking up her
        watch and phone-case kiosk. Josh is there with the sound gear, and Jason
        shows up with a camera and ghost-hunting equipment.
      </p>
      <ul className="grid grid-cols-1 gap-3 max-md:gap-2 max-w-4xl list-none p-0 m-0">
        {EXPERIENCE_BULLETS.map((bullet) => (
          <li
            key={bullet}
            className="flex gap-3 text-sm text-studio-text-muted leading-relaxed rounded-xl border border-[color:var(--theme-inner-card-border)] bg-[color:var(--theme-inner-card-bg)] p-4 max-md:p-3"
          >
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-studio-accent"
              aria-hidden
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
