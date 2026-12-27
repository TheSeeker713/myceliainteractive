"use client";

import Image from "next/image";
import { PROJECTS } from "@/app/components/studio/data";
import { Button } from "@/app/components/studio/Button";
import { SceneCard } from "@/app/components/studio/SceneCard";
import {
  MobileCardImage,
  MobileCardVideoThumb,
} from "@/app/mobile/MobileCardImage";

type ProjectItem = (typeof PROJECTS)[number];

function ProjectMedia({ project }: { project: ProjectItem }) {
  if ("video" in project && project.video) {
    return (
      <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-[color:var(--theme-inner-card-border)] bg-black/20">
        <video
          src={project.video}
          className="absolute inset-0 h-full w-full object-contain"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label={project.name}
        />
      </div>
    );
  }

  if ("image" in project && project.image) {
    const portrait = project.image.includes("S33k3r");
    return (
      <div
        className={
          portrait
            ? "relative mx-auto aspect-[2/3] w-full max-w-sm rounded-lg overflow-hidden border border-[color:var(--theme-inner-card-border)] bg-black/10"
            : "relative aspect-video w-full rounded-lg overflow-hidden border border-[color:var(--theme-inner-card-border)] bg-black/10"
        }
      >
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>
    );
  }

  return null;
}

function ProjectMobileMedia({ project }: { project: ProjectItem }) {
  if ("video" in project && project.video) {
    return (
      <MobileCardVideoThumb
        src={project.video}
        label={project.name}
        layout="artwork"
      />
    );
  }
  if ("image" in project && project.image) {
    return (
      <MobileCardImage
        src={project.image}
        alt={project.name}
        objectFit="contain"
        layout="artwork"
      />
    );
  }
  return null;
}

function ProjectLink({ project }: { project: ProjectItem }) {
  if (!project.href) {
    if (project.name !== "KAIA") return null;
    return (
      <p
        data-lg-kicker
        className="mt-4 liquid-glass-kicker text-studio-text-muted"
      >
        Pre-production
      </p>
    );
  }

  const label =
    "linkLabel" in project ? project.linkLabel : "Visit project";

  if (project.external) {
    return (
      <Button
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 mt-4 pointer-events-auto"
      >
        {label}
      </Button>
    );
  }

  return (
    <Button href={project.href} className="relative z-10 mt-4 pointer-events-auto">
      {label}
    </Button>
  );
}

export function ProjectSceneContent({ project }: { project: ProjectItem }) {
  return (
    <SceneCard className="flex flex-col gap-5">
      <p data-lg-kicker className="liquid-glass-kicker text-studio-accent">
        Projects
      </p>
      <div className="max-md:hidden">
        <ProjectMedia project={project} />
      </div>
      <ProjectMobileMedia project={project} />
      <div>
        <h3 className="liquid-glass-title font-semibold text-studio-text normal-case tracking-normal">
          {project.name}
        </h3>
        <p className="mt-3 liquid-glass-body text-studio-text-muted leading-relaxed">
          {project.description}
        </p>
        <ProjectLink project={project} />
      </div>
    </SceneCard>
  );
}

/** Static fallback: all projects in one view */
export function ProjectsContent() {
  return (
    <div className="space-y-6">
      {PROJECTS.map((project) => (
        <ProjectSceneContent key={project.name} project={project} />
      ))}
    </div>
  );
}
