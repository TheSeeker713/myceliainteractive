import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("step 11 UI polish", () => {
  it("adds a bottom fade and scroll cue on overflowing stage cards", () => {
    const stage = read("app/components/motion/MyceliaCardStage.tsx");
    const glass = read("app/components/motion/liquid-glass.css");
    expect(stage).toContain("StageOverflowCue");
    expect(stage).toContain("holding={machine.status === \"holding\"}");
    expect(stage).toContain("Scroll for more");
    expect(glass).toContain(".mycelia-stage-overflow-fade");
    expect(glass).toContain(".mycelia-stage-overflow-cue");
  });

  it("shows full project artwork without cropping title cards", () => {
    const projects = read("app/components/studio/sections/ProjectsSection.tsx");
    expect(projects).toContain('className="object-contain"');
    expect(projects).toContain('objectFit="contain"');
    expect(projects).toContain('layout="artwork"');
    expect(projects).toContain("aspect-video");
    expect(projects).not.toContain('objectFit="cover"');
  });

  it("keeps homepage mobile swipe controls off card text", () => {
    const guide = read("app/styles/mobile/card-guide.css");
    const stage = read("app/components/motion/MyceliaCardStage.tsx");
    const nav = read("app/mobile/MobileCardNav.tsx");
    expect(guide).toContain(".mycelia-card-nav");
    expect(stage).toContain("MobileCardNav");
    expect(nav).toContain("Swipe left or right");
  });

  it("uses a compact panel layout on /contact", () => {
    const contact = read("app/contact/page.tsx");
    expect(contact).toContain('variant="panel"');
    expect(contact).not.toContain('variant="fill"');
  });

  it("unifies theme labels to System, Lightside, and Darkside", () => {
    const toggle = read("app/components/ThemeToggle.tsx");
    expect(toggle).toContain('label: "System"');
    expect(toggle).toContain('label: "Lightside"');
    expect(toggle).toContain('label: "Darkside"');
    expect(toggle).not.toContain("shortLabel");
    expect(toggle).not.toContain("Auto");
    const chrome = read("app/styles/mobile/site-chrome.mobile.css");
    expect(chrome).toContain("font-size: 0.75rem");
    expect(chrome).not.toContain("font-size: 0.55rem");
    expect(chrome).not.toContain("max-width: 7.25rem");
  });

  it("raises desktop nav labels to at least 12 px", () => {
    const nav = read("app/mobile/SiteMobileNav.tsx");
    expect(nav).toContain("text-xs font-medium leading-tight");
    expect(nav).not.toContain("text-[0.65rem]");
  });

  it("removes hero body opacity that dropped Lightside contrast", () => {
    const hero = read("app/components/studio/sections/HeroSection.tsx");
    expect(hero).toContain("text-[var(--color-studio-body-on-glass)]");
    expect(hero).not.toContain("studio-body-on-glass)]/78");
  });
});
