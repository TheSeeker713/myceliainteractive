import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  evaluateAa,
  flattenSrgbaOver,
  isLargeText,
  parseCssRgbColor,
  relativeLuminance,
} from "./wcagContrast";

describe("wcagContrast", () => {
  it("gives black/white the canonical 21:1 ratio", () => {
    const ratio = contrastRatio(
      { r: 0, g: 0, b: 0 },
      { r: 255, g: 255, b: 255 },
    );
    expect(ratio).toBeCloseTo(21, 5);
  });

  it("parses rgb/rgba and modern slash syntax", () => {
    expect(parseCssRgbColor("rgb(15, 15, 20)")).toEqual({
      r: 15,
      g: 15,
      b: 20,
      a: 1,
    });
    expect(parseCssRgbColor("rgba(15, 15, 20, 0.65)")).toEqual({
      r: 15,
      g: 15,
      b: 20,
      a: 0.65,
    });
    expect(parseCssRgbColor("rgb(15 15 20 / 0.65)")).toEqual({
      r: 15,
      g: 15,
      b: 20,
      a: 0.65,
    });
    expect(parseCssRgbColor("rgba(0,0,0,0)")).toBeNull();
  });

  it("flattens translucent foreground over background", () => {
    expect(
      flattenSrgbaOver(
        { r: 0, g: 0, b: 0, a: 0.5 },
        { r: 255, g: 255, b: 255 },
      ),
    ).toEqual({ r: 128, g: 128, b: 128 });
  });

  it("classifies large text thresholds", () => {
    expect(isLargeText(24, "400")).toBe(true);
    expect(isLargeText(23.9, "400")).toBe(false);
    expect(isLargeText(18.66, "700")).toBe(true);
    expect(isLargeText(18, "400")).toBe(false);
  });

  it("evaluates AA with the correct required ratio", () => {
    const normal = evaluateAa(4.4, false);
    expect(normal.passesAa).toBe(false);
    expect(normal.required).toBe(4.5);

    const large = evaluateAa(3.1, true);
    expect(large.passesAa).toBe(true);
    expect(large.required).toBe(3);
  });

  it("computes relative luminance in range", () => {
    expect(relativeLuminance({ r: 255, g: 255, b: 255 })).toBeCloseTo(1, 5);
    expect(relativeLuminance({ r: 0, g: 0, b: 0 })).toBeCloseTo(0, 5);
  });
});

function hex(value: string): { r: number; g: number; b: number } {
  const raw = value.replace("#", "");
  return {
    r: Number.parseInt(raw.slice(0, 2), 16),
    g: Number.parseInt(raw.slice(2, 4), 16),
    b: Number.parseInt(raw.slice(4, 6), 16),
  };
}

function flatten(
  fg: { r: number; g: number; b: number; a: number },
  bg: { r: number; g: number; b: number },
) {
  return flattenSrgbaOver(fg, bg);
}

describe("Darkside token contrast on worst-case white atmosphere", () => {
  const white = { r: 255, g: 255, b: 255 };
  const scrimmed = flatten({ r: 6, g: 10, b: 12, a: 0.5 }, white);
  const glass = flatten({ r: 28, g: 52, b: 58, a: 0.85 }, scrimmed);
  const studioCard = flatten({ r: 22, g: 32, b: 36, a: 0.88 }, scrimmed);

  const samples: Array<[string, { r: number; g: number; b: number }, typeof glass]> =
    [
      ["body", hex("#d7e2df"), glass],
      ["muted", hex("#c5d2cf"), glass],
      ["kicker", hex("#9ad4e0"), glass],
      ["link", hex("#8fd0de"), glass],
      ["studio body", hex("#e6ecea"), studioCard],
      ["hero body", flatten({ ...hex("#c8d4d1"), a: 0.78 }, glass), glass],
    ];

  for (const [name, fg, bg] of samples) {
    it(`keeps Darkside ${name} at WCAG AA 4.5:1`, () => {
      const verdict = evaluateAa(contrastRatio(fg, bg), false);
      expect(verdict.passesAa).toBe(true);
      expect(verdict.ratio).toBeGreaterThanOrEqual(4.5);
    });
  }

  it("keeps Darkside primary button text at WCAG AA 4.5:1", () => {
    const verdict = evaluateAa(
      contrastRatio(hex("#0c1214"), hex("#8fd0de")),
      false,
    );
    expect(verdict.passesAa).toBe(true);
  });

  it("keeps Darkside hero primary text readable on translucent accent", () => {
    const buttonFill = flatten({ ...hex("#8fd0de"), a: 0.85 }, glass);
    const verdict = evaluateAa(contrastRatio(hex("#0c1214"), buttonFill), false);
    expect(verdict.passesAa).toBe(true);
  });
});

describe("Lightside token contrast on worst-case black atmosphere", () => {
  const black = { r: 0, g: 0, b: 0 };
  const glass = flatten({ r: 255, g: 255, b: 255, a: 0.86 }, black);
  const fill2 = flatten({ r: 210, g: 236, b: 240, a: 0.85 }, black);
  const inner = flatten({ r: 255, g: 255, b: 255, a: 0.3 }, glass);

  const samples: Array<[string, { r: number; g: number; b: number }, typeof glass]> =
    [
      ["muted", hex("#3f3f3f"), glass],
      ["accent", hex("#1a4856"), glass],
      ["body", hex("#14141e"), glass],
      ["muted on fill-2", hex("#3f3f3f"), fill2],
      ["accent on fill-2", hex("#1a4856"), fill2],
      ["muted on inner card", hex("#3f3f3f"), inner],
      ["accent on inner card", hex("#1a4856"), inner],
      ["hero body", hex("#14141e"), glass],
    ];

  for (const [name, fg, bg] of samples) {
    it(`keeps Lightside ${name} at WCAG AA 4.5:1`, () => {
      const verdict = evaluateAa(contrastRatio(fg, bg), false);
      expect(verdict.passesAa).toBe(true);
      expect(verdict.ratio).toBeGreaterThanOrEqual(4.5);
    });
  }

  it("keeps Lightside primary button text at WCAG AA 4.5:1", () => {
    const verdict = evaluateAa(
      contrastRatio(hex("#ffffff"), hex("#1a4856")),
      false,
    );
    expect(verdict.passesAa).toBe(true);
  });
});
