import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("step 8 layout", () => {
  it("shows /ls key art as full-width 16:9 on mobile and desktop", () => {
    const hero = read("app/ls/LiminalSinHero.tsx");
    const video = read("app/ls/LiminalSinPrototypeVideo.tsx");
    expect(hero).not.toContain("MobileCardImage");
    expect(hero).not.toContain("max-md:hidden");
    expect(video).toContain("aspect-video w-full");
    expect(`${hero}\n${video}`).toContain("aspect-video w-full");
  });

  it("adds sticky-footer clearance on /roadmap and the /ls stage", () => {
    const roadmap = read("app/roadmap/page.tsx");
    const landing = read("app/ls/LiminalSinLanding.tsx");
    const glass = read("app/components/motion/liquid-glass.css");
    expect(roadmap).toContain("roadmap-footer-clearance");
    expect(glass).toContain("roadmap-footer-clearance");
    expect(landing).toContain("ls-landing-stage");
    expect(glass).toContain("--footer-h");
    expect(glass).toContain("ls-landing-stage");
  });

  it("keeps mobile card navigation below the card instead of over the copy", () => {
    const guide = read("app/styles/mobile/card-guide.css");
    const nav = read("app/mobile/MobileCardNav.tsx");
    const mobileGlass = read("app/styles/mobile/liquid-glass.mobile.css");
    expect(nav).toContain("Swipe left or right");
    expect(guide).toContain(".mycelia-card-nav");
    expect(guide).not.toContain("left: -1.7rem");
    expect(mobileGlass).toContain("padding-inline: 1rem");
  });
});
