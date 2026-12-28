"use client";

import { TEAM } from "@/app/components/studio/data";
import { SceneCard } from "@/app/components/studio/SceneCard";

export function TeamContent() {
  return (
    <SceneCard>
      <h1 className="text-2xl font-semibold text-studio-text mb-6">Team</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {TEAM.map((member) => (
          <div
            key={member.name}
            className="rounded-xl border border-[color:var(--theme-inner-card-border)] bg-[color:var(--theme-inner-card-bg)] p-5"
          >
            <h3 className="text-lg font-semibold text-studio-text">
              {member.name}
            </h3>
            <p className="text-sm text-studio-accent mt-1">{member.role}</p>
            <p className="text-sm text-studio-text-muted mt-3 leading-relaxed">
              {member.detail}
            </p>
            <a
              href={`mailto:${member.email}`}
              className="mt-2 inline-flex items-center min-h-11 text-sm text-studio-text-muted hover:text-studio-accent transition-colors"
            >
              {member.email}
            </a>
          </div>
        ))}
      </div>
    </SceneCard>
  );
}
