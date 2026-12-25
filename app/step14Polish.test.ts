import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("step 14 lightweight polish", () => {
  it("adds grade, vignette, heading glow, and contact shadows", () => {
    const glass = read("app/components/motion/liquid-glass.css");
    const tokens = read("app/styles/theme-tokens.css");
    const shader = read("app/components/motion/atmosphere/flowVideoShader.ts");
    const atmosphere = read("app/components/motion/MyceliaFlowAtmosphere.tsx");
    expect(glass).toContain(".mycelia-atmosphere-vignette");
    expect(glass).toContain(".mycelia-atmosphere-grade");
    expect(glass).toContain("--lg-heading-glow");
    expect(tokens).toContain("--lg-card-contact-shadow");
    expect(shader).toContain("filmic curve");
    expect(atmosphere).toContain("mycelia-atmosphere-vignette");
  });

  it("does not restore a first-visit Motion popup", () => {
    const gate = read("app/mobile/OnboardingGate.tsx");
    expect(gate).not.toContain("Show motion");
    expect(gate).not.toContain("first visit");
  });
});
