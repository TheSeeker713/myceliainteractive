import type { Metadata } from "next";
import { LiminalSinLanding } from "@/app/ls/LiminalSinLanding";

export const metadata: Metadata = {
  title: "Liminal Sin | Mycelia Interactive LLC",
  description:
    "Liminal Sin from Mycelia Interactive LLC. Watch the early 2026 Gemini Live Agent Challenge prototype, and see Episode 1 of the new interactive TV series with live agentic NPCs, now in pre-production.",
  alternates: {
    canonical: "/ls",
  },
  openGraph: {
    title: "Liminal Sin | Mycelia Interactive LLC",
    description:
      "Watch the early 2026 Liminal Sin prototype from the Gemini Live Agent Challenge. The new Liminal Sin is an interactive TV series with live agentic NPCs, and Episode 1 is in pre-production.",
    url: "https://www.myceliainteractive.com/ls",
  },
};

export default function LiminalSinPage() {
  return <LiminalSinLanding />;
}
