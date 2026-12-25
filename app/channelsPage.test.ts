import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  CHANNELS,
  PROJECTS,
  ROADMAP_MILESTONES,
} from "@/app/components/studio/data";
import {
  MOTION_SHELL_PAGES,
  shouldUseMotionShell,
} from "@/app/utils/motionRoutes";
import sitemap from "@/app/sitemap";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("channels page, project links, and header access", () => {
  it("gives every live project a public URL and keeps KAIA unpublished", () => {
    const byName = Object.fromEntries(
      PROJECTS.map((project) => [project.name, project]),
    );

    expect(byName["Liminal Sin"]?.href).toBe("/ls");
    expect(byName["Liminal Sin"]?.external).toBe(false);
    expect(byName["The S33k3r Transmission"]?.href).toBe(
      "https://www.thes33k3r.com",
    );
    expect(byName["The S33k3r Transmission"]?.external).toBe(true);
    expect(byName["Altered Imagination Studios"]?.href).toBe(
      "https://www.facebook.com/alteredimaginationstudios/",
    );
    expect(byName["Altered Imagination Studios"]?.external).toBe(true);
    expect(byName.KAIA?.href).toBeNull();
  });

  it("links Altered Imagination Studios from the roadmap", () => {
    const ais = ROADMAP_MILESTONES.find(
      (milestone) => milestone.title === "Altered Imagination Studios",
    );
    expect(ais && "href" in ais ? ais.href : null).toBe(
      "https://www.facebook.com/alteredimaginationstudios/",
    );
  });

  it("lists the four company branches with live external URLs", () => {
    expect(CHANNELS.map((channel) => channel.name)).toEqual([
      "Altered Imagination Studios",
      "Studio 25 Films",
      "DigiArtifact",
      "The S33k3r",
    ]);
    expect(CHANNELS.map((channel) => channel.href)).toEqual([
      "https://www.facebook.com/alteredimaginationstudios/",
      "https://studio25films.com",
      "https://www.digiartifact.com",
      "https://www.thes33k3r.com",
    ]);
    expect(CHANNELS.map((channel) => channel.linkLabel)).toEqual([
      "Visit on Facebook",
      "Visit Studio 25 Films",
      "Visit DigiArtifact",
      "Visit The S33k3r",
    ]);
    expect(CHANNELS.map((channel) => channel.image)).toEqual([
      "/channels/altered-imagination-studios.webp",
      "/channels/studio-25-films.webp",
      "/channels/digiartifact.webp",
      "/channels/the-s33k3r.webp",
    ]);
    for (const channel of CHANNELS) {
      expect(
        existsSync(join(process.cwd(), "public", channel.image.slice(1))),
      ).toBe(true);
    }
  });

  it("serves /channels with liquid-glass layout and sticky-footer clearance", () => {
    expect(existsSync(join(process.cwd(), "app/channels/page.tsx"))).toBe(true);
    const page = read("app/channels/page.tsx");
    const section = read("app/components/studio/sections/ChannelsSection.tsx");
    expect(page).toContain('canonical: "/channels"');
    expect(page).toContain("roadmap-footer-clearance");
    expect(page).toContain('variant="fill"');
    expect(section).toContain("CHANNELS");
    expect(section).toContain('target="_blank"');
    expect(section).toContain('rel="noopener noreferrer"');
    expect(section).toContain("object-contain");
    expect(section).toContain("aspect-video");
    expect(section).toContain("channel.image");
    expect(section).not.toContain("—");
  });

  it("puts Channels in the header, sitemap, and motion-shell pages", async () => {
    expect(read("app/mobile/SiteMobileNav.tsx")).toContain(
      '{ label: "Channels", href: "/channels" }',
    );
    expect(read("app/sitemap.ts")).toContain("/channels");
    expect(MOTION_SHELL_PAGES).toContain("/channels");
    expect(shouldUseMotionShell("/channels")).toBe(true);

    const entries = await sitemap();
    expect(entries.some((entry) => entry.url.endsWith("/channels"))).toBe(true);
  });

  it("keeps project CTAs as real links that mobile drag does not steal", () => {
    const projects = read("app/components/studio/sections/ProjectsSection.tsx");
    const mobileScroll = read(
      "app/components/motion/mobile/cardStageMobileScroll.ts",
    );
    const data = read("app/components/studio/data.ts");
    expect(projects).toContain('target="_blank"');
    expect(projects).toContain('rel="noopener noreferrer"');
    expect(data).toContain("Visit on Facebook");
    expect(data).toContain("Visit The S33k3r");
    expect(data).toContain("View Liminal Sin");
    expect(mobileScroll).toContain("a[href]");
    expect(existsSync(join(process.cwd(), "public/_redirects"))).toBe(false);
  });

  it("uses plain 10-Year Vision wording and lists the active branches", () => {
    const mission = read("app/components/studio/sections/MissionSection.tsx");
    const vision = read("app/vision/VisionPage.tsx");
    const meta = read("app/vision/page.tsx");
    expect(mission).toContain("Explore our 10-Year Vision");
    expect(mission).not.toContain("north star");
    expect(vision).toContain("Our 10-Year Vision");
    expect(vision).not.toContain("North Star");
    expect(vision).not.toContain("Important");
    expect(vision).not.toContain("near-term");
    expect(vision).toContain("Altered Imagination Studios");
    expect(vision).toContain("Studio 25 Films");
    expect(vision).toContain("The Adventures of Lint");
    expect(vision).toContain("DigiArtifact");
    expect(meta).not.toContain("north star");
    expect(`${mission}\n${vision}\n${meta}`).not.toContain("—");
  });
});
