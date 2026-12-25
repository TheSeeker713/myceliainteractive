"use client";

import Image from "next/image";
import { CHANNELS } from "@/app/components/studio/data";
import { Button } from "@/app/components/studio/Button";

export function ChannelsContent() {
  return (
    <div className="space-y-6">
      <div>
        <p data-lg-kicker className="liquid-glass-kicker text-studio-accent mb-3">
          Company branches
        </p>
        <h1 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal">
          Channels
        </h1>
        <p className="mt-3 liquid-glass-body text-studio-text-muted leading-relaxed">
          Mycelia Interactive LLC runs these production branches. Each one has a
          public page you can open from here.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CHANNELS.map((channel) => (
          <div
            key={channel.name}
            className="rounded-xl border border-[color:var(--theme-inner-card-border)] bg-[color:var(--theme-inner-card-bg)] p-4"
          >
            <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-lg border border-[color:var(--theme-inner-card-border)] bg-[color:var(--theme-inner-card-bg)]">
              <Image
                src={channel.image}
                alt={channel.name}
                fill
                className="object-contain object-center"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
            <h2 className="text-base font-semibold text-studio-text lg:text-lg">
              {channel.name}
            </h2>
            <p className="mt-2 text-sm text-studio-text-muted leading-relaxed lg:text-base">
              {channel.description}
            </p>
            <Button
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 mt-4 pointer-events-auto"
            >
              {channel.linkLabel}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
