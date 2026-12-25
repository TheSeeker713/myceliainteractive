import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("mobile card navigation", () => {
  it("shows a persistent swipe hint and wrap-around controls", () => {
    const stage = read("app/components/motion/MyceliaCardStage.tsx");
    const nav = read("app/mobile/MobileCardNav.tsx");
    expect(stage).toContain("wrapCards");
    expect(stage).toContain("MobileCardNav");
    expect(stage).toContain("onPrev={() => stepCard(-1)}");
    expect(stage).toContain("onNext={() => stepCard(1)}");
    expect(nav).toContain("Swipe left or right");
    expect(nav).toContain("Previous card");
    expect(nav).toContain("Next card");
    expect(nav).toContain("of {count}");
  });
});
