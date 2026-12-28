"use client";

import { SceneCard } from "@/app/components/studio/SceneCard";

export function ContactContent() {
  return (
    <SceneCard className="mx-auto max-w-2xl space-y-4 text-studio-text-muted">
      <h1 className="font-semibold text-studio-text">Contact</h1>
      <p className="liquid-glass-body">
        <span className="font-medium text-studio-text">General inquiries:</span>{" "}
        <a
          href="mailto:contact@myceliainteractive.com"
          className="inline-flex items-center min-h-11 text-studio-accent hover:underline"
        >
          contact@myceliainteractive.com
        </a>
      </p>
      <p className="liquid-glass-body">
        <span className="font-medium text-studio-text">Website:</span>{" "}
        <a
          href="https://www.myceliainteractive.com"
          className="inline-flex items-center min-h-11 text-studio-accent hover:underline"
        >
          www.myceliainteractive.com
        </a>
      </p>
      <p className="liquid-glass-body">
        <span className="font-medium text-studio-text">
          The S33k3r series:
        </span>{" "}
        <a
          href="https://www.thes33k3r.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-11 text-studio-accent hover:underline"
        >
          www.thes33k3r.com
        </a>
      </p>
      <p className="liquid-glass-body">New Mexico, United States</p>
    </SceneCard>
  );
}
