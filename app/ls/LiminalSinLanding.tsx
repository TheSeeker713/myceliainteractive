"use client";

import { useMemo } from "react";
import { MyceliaCardStage } from "@/app/components/motion/MyceliaCardStage";
import { useMyceliaReduceMotion } from "@/app/components/motion/useMyceliaReduceMotion";
import { LiminalSinBranchingContent } from "@/app/ls/LiminalSinBranching";
import { LiminalSinCharactersContent } from "@/app/ls/LiminalSinCharacters";
import { LiminalSinExperienceContent } from "@/app/ls/LiminalSinExperienceTeaser";
import { LiminalSinHeroContent } from "@/app/ls/LiminalSinHero";
import { LiminalSinPipelineContent } from "@/app/ls/LiminalSinPipeline";
import { LiminalSinWatchersContent } from "@/app/ls/LiminalSinWatchers";

function LsFooterNote() {
  return (
    <p className="text-sm text-studio-text-muted">
      LIMINAL SIN&trade; is a work of interactive fiction. All characters and
      events are fictional.
    </p>
  );
}

export function LiminalSinLanding() {
  const { reduceMotion } = useMyceliaReduceMotion();

  const panes = useMemo(
    () => [
      { label: "Liminal Sin hero", content: <LiminalSinHeroContent /> },
      {
        id: "experience",
        label: "Episode 1 story",
        content: <LiminalSinExperienceContent />,
      },
      { label: "Watchers and controls", content: <LiminalSinWatchersContent /> },
      { label: "Characters", content: <LiminalSinCharactersContent /> },
      {
        label: "Branching and checkpoints",
        content: <LiminalSinBranchingContent />,
      },
      {
        id: "pipeline",
        label: "Tech pipeline",
        content: (
          <div className="space-y-8">
            <LiminalSinPipelineContent />
            <div className="max-md:hidden">
              <LsFooterNote />
            </div>
          </div>
        ),
      },
    ],
    [],
  );

  return (
    <div className="ls-landing-stage">
      <MyceliaCardStage panes={panes} reduceMotion={reduceMotion} />
    </div>
  );
}
