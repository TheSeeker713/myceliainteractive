import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("step 13 performance hygiene", () => {
  it("sets immutable cache headers for hashed Next assets", () => {
    expect(read("public/_headers")).toContain(
      "Cache-Control: public, max-age=31536000, immutable",
    );
    expect(read("workers/signup-api.ts")).toContain(
      "public, max-age=31536000, immutable",
    );
  });

  it("removes unused legacy scroll-stage files and spritesheets", () => {
    for (const rel of [
      "app/components/motion/VideoBackground.tsx",
      "app/components/motion/ScrollStage.tsx",
      "app/components/motion/ScrollStageContext.tsx",
      "app/components/motion/ScrollFoldScene.tsx",
      "app/components/motion/WebGLAtmosphere.tsx",
      "public/assets/frames/spritesheet1.webp",
      "public/assets/video/mycelia_bg.webm",
      "public/assets/video/mycelia_bg.mp4",
      "assets/mycelia_bg.mp4",
    ]) {
      expect(existsSync(join(process.cwd(), rel)), rel).toBe(false);
    }
    expect(existsSync(join(process.cwd(), "app/components/motion/FoldCard.tsx"))).toBe(
      true,
    );
  });

  it("replaces the oversized favicon JPEG", () => {
    const layout = read("app/layout.tsx");
    expect(layout).toContain("/assets/images/favicon-32.png");
    expect(layout).toContain("/assets/images/apple-touch-icon.png");
    expect(existsSync(join(process.cwd(), "public/assets/images/favicon-32.png"))).toBe(
      true,
    );
  });
});
