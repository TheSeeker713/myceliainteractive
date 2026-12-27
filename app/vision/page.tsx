import type { Metadata } from "next";
import { VisionPage } from "./VisionPage";

export const metadata: Metadata = {
  title: "10-Year Vision | Mycelia Interactive LLC",
  description:
    "Where Mycelia Interactive is headed over the next 10 years, building on today's films, stories, video production, interactive series, and AI-powered projects.",
  alternates: {
    canonical: "/vision",
  },
  openGraph: {
    title: "10-Year Vision | Mycelia Interactive LLC",
    description:
      "Where Mycelia Interactive is headed over the next 10 years.",
    url: "https://www.myceliainteractive.com/vision",
  },
};

export default function VisionRoute() {
  return <VisionPage />;
}
