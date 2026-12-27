"use client";

import Image from "next/image";
import Link from "next/link";
import { SceneCard } from "@/app/components/studio/SceneCard";
import { MobileCardImage } from "@/app/mobile/MobileCardImage";

export function MissionContent() {
  return (
    <SceneCard className="text-studio-text-muted leading-relaxed space-y-4">
      <p
        data-lg-kicker
        className="liquid-glass-kicker text-studio-accent"
      >
        Direction
      </p>
      <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-[color:var(--theme-inner-card-border)] max-md:hidden">
        <Image
          src="/assets/images/Roadmap_Network.webp"
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>
      <MobileCardImage
        src="/assets/images/Roadmap_Network.webp"
        alt="Mission direction"
      />
      <h2 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal mb-0">
        Mission
      </h2>
      <p className="liquid-glass-body">
        We make original work people can watch, follow, and enjoy, across film
        and video, storytelling, music and series, daily AI video, and
        interactive experiences. Interactive AI, including Liminal Sin and
        KAIA, is one major part of that work, alongside Studio 25 Films, The
        Adventures of Lint, The S33k3r, Altered Imagination Studios, and
        DigiArtifact.{" "}
        <Link
          href="/vision"
          className="text-studio-accent hover:underline font-medium"
        >
          Explore our 10-Year Vision
        </Link>
      </p>
    </SceneCard>
  );
}
