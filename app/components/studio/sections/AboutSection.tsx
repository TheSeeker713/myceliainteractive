"use client";

import Image from "next/image";
import { SceneCard } from "@/app/components/studio/SceneCard";
import { MobileCardImage } from "@/app/mobile/MobileCardImage";

export function AboutContent() {
  return (
    <SceneCard className="space-y-4 text-studio-text-muted">
      <p
        data-lg-kicker
        className="liquid-glass-kicker text-studio-accent"
      >
        Company
      </p>
      <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-[color:var(--theme-inner-card-border)] max-md:hidden">
        <Image
          src="/assets/images/About_Network.webp"
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>
      <MobileCardImage src="/assets/images/About_Network.webp" alt="About Mycelia Interactive" />
      <h2 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal">
        About
      </h2>
      <p className="liquid-glass-body">
        Mycelia Interactive LLC is an independent creative and media studio.
        We make original films, video production, stories, interactive
        experiences, games, music, and AI-powered projects. That includes
        Studio 25 Films, The Adventures of Lint, The S33k3r Transmission,
        Altered Imagination Studios, DigiArtifact, Liminal Sin, and KAIA.
      </p>
      <p className="liquid-glass-body">
        Every project we build is original. Our own characters, our own worlds,
        no licensed IP or fan adaptations.
      </p>
    </SceneCard>
  );
}
