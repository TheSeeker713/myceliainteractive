import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("motion onboarding gate (step 6)", () => {
  it("does not render a sitewide first-visit modal", () => {
    const gate = readFileSync(
      join(process.cwd(), "app/mobile/OnboardingGate.tsx"),
      "utf8",
    );
    expect(gate).not.toContain('role="dialog"');
    expect(gate).not.toContain("aria-modal");
    expect(gate).not.toContain("mycelia-onboarding-root");
    expect(gate).toContain("mycelia-tilt-prompt");
    expect(gate).toContain('state === "prompt"');
    const tilt = readFileSync(
      join(process.cwd(), "app/mobile/tiltInput.ts"),
      "utf8",
    );
    expect(tilt).toContain("isIosOrientationPermissionGate");
  });

  it("keeps Reduce Motion and Pause background in the accessibility panel", () => {
    const panel = readFileSync(
      join(process.cwd(), "app/components/accessibility/AccessibilityPanelBody.tsx"),
      "utf8",
    );
    expect(panel).toContain('title="Reduce motion"');
    expect(panel).toContain('title="Pause background"');
  });

  it("does not mount a first-visit accessibility opener from the motion shell", () => {
    const shell = readFileSync(
      join(process.cwd(), "app/components/motion/SiteMotionShell.tsx"),
      "utf8",
    );
    expect(shell).toContain("<MotionOnboardingGate onTiltPermission={onTiltPermission} />");
    expect(shell).not.toContain("onOpenAccessibility");
  });
});
