import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Lightside token values. Step 11 raised glass fills and darkened muted/accent
 * so link and muted text stay at WCAG AA on translucent glass.
 */
const EXPECTED_LIGHTSIDE = {
  "--lg-card-color": "#0a1214",
  "--lg-kicker": "#0f4f5f",
  "--lg-title": "#071014",
  "--lg-body": "#132428",
  "--lg-card-fill-0": "rgba(255, 255, 255, 0.88)",
  "--lg-card-fill-1": "rgba(255, 255, 255, 0.86)",
  "--lg-card-fill-2": "rgba(210, 236, 240, 0.85)",
  "--lg-card-border": "rgba(255, 255, 255, 0.65)",
  "--studio-text": "#171717",
  "--studio-accent": "#1a4856",
  "--studio-text-muted": "#3f3f3f",
  "--theme-body-wash-0": "#e8f4f8",
  "--theme-body-wash-1": "#fafaf8",
} as const;

describe("theme-tokens lightside (step 11 contrast)", () => {
  const css = readFileSync(
    join(process.cwd(), "app/styles/theme-tokens.css"),
    "utf8",
  );

  for (const [token, value] of Object.entries(EXPECTED_LIGHTSIDE)) {
    it(`defines ${token} as ${value}`, () => {
      const pattern = new RegExp(
        `${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*;`,
      );
      expect(css).toMatch(pattern);
    });
  }

  it("liquid-glass card color uses the token (not a hardcoded hex)", () => {
    const lg = readFileSync(
      join(process.cwd(), "app/components/motion/liquid-glass.css"),
      "utf8",
    );
    expect(lg).toContain("color: var(--lg-card-color)");
    expect(lg).toContain("color: var(--lg-kicker)");
    expect(lg).toContain("color: var(--lg-title)");
    expect(lg).toContain("color: var(--lg-body)");
    expect(lg).not.toMatch(/\.liquid-glass-title\s*\{[^}]*color:\s*#071014/);
  });
});

const EXPECTED_DARKSIDE = {
  "--lg-card-fill-0": "rgba(22, 32, 36, 0.88)",
  "--lg-card-fill-1": "rgba(18, 28, 32, 0.86)",
  "--lg-card-fill-2": "rgba(28, 52, 58, 0.85)",
  "--lg-studio-card-bg": "rgba(22, 32, 36, 0.88)",
  "--studio-text-muted": "#c5d2cf",
  "--studio-accent": "#8fd0de",
  "--studio-accent-fg": "#0c1214",
  "--lg-kicker": "#9ad4e0",
  "--lg-body": "#d7e2df",
  "--theme-atmosphere-scrim": "rgba(6, 10, 12, 0.5)",
} as const;

function extractBlock(css: string, selector: string): string {
  const start = css.indexOf(selector);
  expect(start).toBeGreaterThanOrEqual(0);
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  return css.slice(open, close + 1);
}

describe("theme-tokens darkside contrast (step 5)", () => {
  const css = readFileSync(
    join(process.cwd(), "app/styles/theme-tokens.css"),
    "utf8",
  );
  const dark = extractBlock(css, 'html[data-theme="dark"] {');
  const highDark = extractBlock(
    css,
    'html[data-theme="dark"][data-contrast="high"]',
  );

  for (const [token, value] of Object.entries(EXPECTED_DARKSIDE)) {
    it(`defines Darkside ${token} as ${value}`, () => {
      const pattern = new RegExp(
        `${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*;`,
      );
      expect(dark).toMatch(pattern);
    });
  }

  it("keeps Darkside glass fills at or above 0.85", () => {
    for (const token of [
      "--lg-card-fill-0",
      "--lg-card-fill-1",
      "--lg-card-fill-2",
      "--lg-studio-card-bg",
    ]) {
      const match = dark.match(
        new RegExp(`${token}\\s*:\\s*rgba\\([^)]+,\\s*([\\d.]+)\\)`),
      );
      expect(match?.[1]).toBeDefined();
      expect(Number(match?.[1])).toBeGreaterThanOrEqual(0.85);
    }
  });

  it("keeps high-contrast Darkside fill-2 at or above 0.85", () => {
    const match = highDark.match(
      /--lg-card-fill-2\s*:\s*rgba\([^)]+,\s*([\d.]+)\)/,
    );
    expect(Number(match?.[1])).toBeGreaterThanOrEqual(0.85);
  });

  it("keeps high-contrast Darkside hero secondary on a light fill", () => {
    expect(highDark).toMatch(
      /--theme-hero-secondary-bg\s*:\s*rgba\(255, 255, 255, 0\.88\)\s*;/,
    );
  });

  it("keeps Lightside scrim transparent and raises glass fills for contrast", () => {
    const light = extractBlock(css, ":root {");
    expect(light).toMatch(/--theme-atmosphere-scrim\s*:\s*transparent\s*;/);
    expect(light).toMatch(
      /--lg-card-fill-0\s*:\s*rgba\(255, 255, 255, 0\.88\)\s*;/,
    );
    expect(light).toMatch(/--studio-accent\s*:\s*#1a4856\s*;/);
    expect(light).toMatch(/--studio-text-muted\s*:\s*#3f3f3f\s*;/);
    expect(light).toMatch(/--studio-accent-fg\s*:\s*#ffffff\s*;/);
  });

  it("paints the Darkside atmosphere scrim from the token", () => {
    const lg = readFileSync(
      join(process.cwd(), "app/components/motion/liquid-glass.css"),
      "utf8",
    );
    expect(lg).toContain("background: var(--theme-atmosphere-scrim, transparent)");
  });
});
