import type { Metadata } from "next";
import Link from "next/link";
import {
  LiquidGlassPage,
  LiquidGlassSurface,
} from "@/app/components/motion/LiquidGlassSurface";
import { ChannelsContent } from "@/app/components/studio/sections/ChannelsSection";

export const metadata: Metadata = {
  title: "Channels | Mycelia Interactive LLC",
  description:
    "Company branches of Mycelia Interactive LLC, including Altered Imagination Studios, Studio 25 Films, DigiArtifact, and The S33k3r.",
  alternates: { canonical: "/channels" },
  openGraph: {
    title: "Channels | Mycelia Interactive LLC",
    description:
      "Company branches of Mycelia Interactive LLC, including Altered Imagination Studios, Studio 25 Films, DigiArtifact, and The S33k3r.",
    url: "https://www.myceliainteractive.com/channels",
  },
};

export default function ChannelsPage() {
  return (
    <LiquidGlassPage className="roadmap-footer-clearance">
      <LiquidGlassSurface variant="fill" trackPointer>
        <div className="mb-6 flex items-center justify-end">
          <Link
            href="/"
            className="text-sm text-studio-text-muted hover:text-studio-accent transition-colors min-h-11 inline-flex items-center"
          >
            ← Home
          </Link>
        </div>
        <ChannelsContent />
      </LiquidGlassSurface>
    </LiquidGlassPage>
  );
}
