"use client";

import {
  LiquidGlassPage,
  LiquidGlassSurface,
} from "@/app/components/motion/LiquidGlassSurface";
import { Button } from "@/app/components/studio/Button";

export function VisionPage() {
  return (
    <LiquidGlassPage className="pb-8">
      <LiquidGlassSurface variant="cover" trackPointer>
        <p data-lg-kicker className="liquid-glass-kicker text-studio-accent mb-4">
          Long-term direction
        </p>
        <h1 className="font-semibold tracking-tight text-studio-text max-w-3xl">
          Our 10-Year Vision
        </h1>
        <p className="mt-6 liquid-glass-body text-studio-text-muted max-w-2xl leading-relaxed">
          Where Mycelia Interactive is headed over the next 10 years, grounded
          in the real-time AI systems we are building today.
        </p>
      </LiquidGlassSurface>

      <LiquidGlassSurface variant="cover">
        <h2 className="font-semibold text-studio-text mb-4">
          Today&apos;s Foundation
        </h2>
        <div className="space-y-4 liquid-glass-body text-studio-text-muted">
          <p>
            Mycelia Interactive is building live AI interactive narrative and
            agentic systems, where audience voice, vision, and behavior reshape
            story in real time. Liminal Sin is the 2027 priority. The S33k3r
            Transmission is an ongoing Mycelia Interactive series. KAIA remains
            in pre-production for a full-spectrum neurodivergent user base.
          </p>
          <p>
            Altered Imagination Studios produces daily AI video. Studio 25 Films
            makes non-AI films and documentaries. The Adventures of Lint is one
            of our story projects. DigiArtifact brings our characters, stories,
            and products together in one website and marketplace.
          </p>
          <p>
            Entertainment is where we put those systems to work: low-latency
            inference, generative media orchestration, and human-centered agent
            design in live, participatory experiences.
          </p>
        </div>
      </LiquidGlassSurface>

      <LiquidGlassSurface variant="cover">
        <h2 className="font-semibold text-studio-text mb-4">The Horizon</h2>
        <div className="rounded-xl border border-[color:var(--theme-inner-card-border)] bg-[color:var(--theme-inner-card-bg)] p-6 max-w-2xl">
          <p className="liquid-glass-body text-studio-text-muted leading-relaxed">
            The 10-year plan is being revised. This page describes where Mycelia
            Interactive is headed over the next 10 years.
          </p>
        </div>
      </LiquidGlassSurface>

      <LiquidGlassSurface variant="cover">
        <h2 className="font-semibold text-studio-text mb-4">Connect</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button href="/roadmap" variant="secondary">
            View Roadmap
          </Button>
          <Button href="mailto:contact@myceliainteractive.com">
            Contact Us
          </Button>
        </div>
      </LiquidGlassSurface>
    </LiquidGlassPage>
  );
}
