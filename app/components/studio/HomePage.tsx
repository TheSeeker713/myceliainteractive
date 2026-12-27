"use client";

import { useMemo } from "react";
import { MyceliaCardStage } from "@/app/components/motion/MyceliaCardStage";
import { useMyceliaReduceMotion } from "@/app/components/motion/useMyceliaReduceMotion";
import { AboutContent } from "@/app/components/studio/sections/AboutSection";
import { HeroContent } from "@/app/components/studio/sections/HeroSection";
import { MissionContent } from "@/app/components/studio/sections/MissionSection";
import { ProjectSceneContent } from "@/app/components/studio/sections/ProjectsSection";
import { PROJECTS } from "@/app/components/studio/data";

export function HomePage() {
  const { reduceMotion } = useMyceliaReduceMotion();

  const panes = useMemo(
    () => [
      { label: "Hero", content: <HeroContent /> },
      { label: "About", content: <AboutContent /> },
      { label: "Mission", content: <MissionContent /> },
      ...PROJECTS.map((project, index) => ({
        ...(index === 0 ? { id: "projects" } : {}),
        label: project.name,
        content: <ProjectSceneContent project={project} />,
      })),
    ],
    [],
  );

  return <MyceliaCardStage panes={panes} reduceMotion={reduceMotion} />;
}
