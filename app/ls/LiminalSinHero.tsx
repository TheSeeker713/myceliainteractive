"use client";

import { Button } from "@/app/components/studio/Button";
import { LiminalSinPrototypeVideo } from "@/app/ls/LiminalSinPrototypeVideo";

export function LiminalSinHeroContent() {
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-6">
      <div className="space-y-3">
        <p data-lg-kicker className="liquid-glass-kicker text-studio-accent">
          Early 2026 prototype
        </p>
        <h1 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal">
          Liminal Sin
        </h1>
        <p className="liquid-glass-body text-studio-text-muted leading-relaxed">
          Liminal Sin started as a vertical-slice prototype for Google&apos;s
          Gemini Live Agent Challenge in February and March 2026. It&apos;s set
          in tunnels and an abandoned underground water-park chamber where you
          talk with Jason in real time by voice.
        </p>
        <LiminalSinPrototypeVideo />
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a
            href="https://devpost.com/software/liminal-sin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-medium text-studio-accent hover:underline"
            data-card-media=""
          >
            Devpost submission
          </a>
          <a
            href="https://github.com/TheSeeker713/liminal-sin-gemini"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-medium text-studio-accent hover:underline"
            data-card-media=""
          >
            Prototype code on GitHub
          </a>
        </div>
      </div>
      <div className="space-y-3">
        <p data-lg-kicker className="liquid-glass-kicker text-studio-accent">
          New version, Episode 1 in pre-production
        </p>
        <h2 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal">
          Liminal Sin, the interactive TV series
        </h2>
        <p className="liquid-glass-body text-studio-text-muted leading-relaxed">
          The new Liminal Sin is an interactive TV series with live agentic
          NPCs: Jason, Josh, and Audrey. Episode 1 is in pre-production. It
          opens in July 2007 at Bally&apos;s Avenue Shoppes in Las Vegas, and
          the three end up trapped in the underground below. You take part as
          one of the Watchers, the audience outside the story.
        </p>
        <p className="liquid-glass-body text-studio-text-muted leading-relaxed">
          The new version is planned for Unity Engine first. It may switch to
          Unreal Engine if proper funding, such as an Epic MegaGrant, is
          secured.
        </p>
        <p className="liquid-glass-body text-studio-text-muted leading-relaxed">
          You control it with your voice, a keyboard and mouse, or a video-game
          controller.
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
          <Button href="#prototype-video" className="w-full min-h-11 sm:w-auto">
            Watch the prototype
          </Button>
          <Button
            href="#experience"
            variant="secondary"
            className="w-full min-h-11 sm:w-auto"
          >
            About Episode 1
          </Button>
        </div>
      </div>
    </div>
  );
}
