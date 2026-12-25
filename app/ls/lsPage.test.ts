import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, files);
    } else {
      files.push(full);
    }
  }
  return files;
}

describe("Liminal Sin public access removal", () => {
  it("deletes the public signup and gate files", () => {
    expect(existsSync(join(process.cwd(), "app/ls/SignupForms.tsx"))).toBe(false);
    expect(existsSync(join(process.cwd(), "app/ls/game/page.tsx"))).toBe(false);
    expect(
      existsSync(join(process.cwd(), "app/ls/game/PrototypeAccessGate.tsx")),
    ).toBe(false);
  });

  it("keeps the private play client and token validation path", () => {
    expect(existsSync(join(process.cwd(), "app/ls/play/page.tsx"))).toBe(true);
    expect(existsSync(join(process.cwd(), "app/ls/game/GameClient.tsx"))).toBe(
      true,
    );
    const play = read("app/ls/play/PlayPageClient.tsx");
    expect(play).toContain("/api/access/validate");
    expect(play).not.toContain("/ls#access");
    expect(play).not.toContain("Request access");
  });

  it("removes public request copy from app, worker, and README", () => {
    const roots = ["app", "workers", "README.md"];
    const banned = [
      "#access",
      "/ls/game",
      "Request access",
      "Request Prototype Access",
      "Request Private Access",
      "invitation only",
      "SignupForms",
      "gated public demo",
      "private access to Liminal Sin",
    ];
    const files = [
      ...walk(join(process.cwd(), "app")),
      ...walk(join(process.cwd(), "workers")),
      join(process.cwd(), "README.md"),
    ].filter((file) => /\.(ts|tsx|md)$/.test(file) && !file.endsWith(".test.ts"));

    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const phrase of banned) {
        expect(text, `${file} still contains ${phrase}`).not.toContain(phrase);
      }
    }
    expect(roots.length).toBeGreaterThan(0);
  });

  it("rebuilds /ls around the prototype video and Episode 1 panes", () => {
    const landing = read("app/ls/LiminalSinLanding.tsx");
    const video = read("app/ls/LiminalSinPrototypeVideo.tsx");
    const hero = read("app/ls/LiminalSinHero.tsx");
    expect(landing).toContain('id: "experience"');
    expect(landing).toContain('id: "pipeline"');
    expect(landing).toContain("ls-landing-stage");
    expect(landing).not.toContain('id: "access"');
    expect(hero).toContain("Early 2026 prototype");
    expect(hero).toContain("New version, Episode 1 in pre-production");
    expect(hero).toContain("https://devpost.com/software/liminal-sin");
    expect(hero).toContain("https://github.com/TheSeeker713/liminal-sin-gemini");
    expect(video).toContain("loop");
    expect(video).toContain("muted");
    expect(video).toContain("playsInline");
    expect(video).toContain("liminal-sin-prototype-poster.webp");
    expect(video).toContain("liminal-sin-prototype-loop.webm");
    expect(video).toContain("liminal-sin-prototype-loop.mp4");
    expect(video).toContain("liminal-sin-prototype-full.webm");
    expect(video).toContain("useMyceliaReduceMotion");
    expect(video).toContain("usePrefersReducedMotion");
    expect(video).toContain("data-card-media");
    expect(video).toContain("[inert]");
    expect(video).toContain('key="liminal-sin-prototype-full"');
    expect(video).toContain('key="liminal-sin-prototype-loop"');
  });

  it("describes live NPCs without naming models, vendors, or a local stack", () => {
    const pipeline = read("app/ls/LiminalSinPipeline.tsx");
    expect(pipeline).toContain("How the live NPCs work");
    expect(pipeline).toContain(
      "Jason, Josh, and Audrey are live characters powered by real-time AI.",
    );
    expect(pipeline).toContain(
      "Each of them responds on their own. Their lines come from who they are",
    );
    expect(pipeline).toContain(
      "The new version is planned for Unity Engine first.",
    );
    expect(pipeline).toContain(
      "LIMINAL SIN&trade; is a work of interactive fiction.",
    );

    const banned = [
      "Whisper",
      "Qwen3",
      "Kokoro",
      "Pipecat",
      "LiteLLM",
      "open-weight",
      "local connection",
    ];
    const publicFiles = walk(join(process.cwd(), "app")).filter(
      (file) =>
        /\.(ts|tsx)$/.test(file) &&
        !file.endsWith(".test.ts") &&
        !file.includes(`${join("app", "ls", "game")}`),
    );
    for (const file of publicFiles) {
      const text = readFileSync(file, "utf8");
      for (const phrase of banned) {
        expect(text, `${file} still contains ${phrase}`).not.toContain(phrase);
      }
    }
  });

  it("closes POST /api/signup without removing token endpoints", () => {
    const worker = read("workers/signup-api.ts");
    expect(worker).toContain("status: 410");
    expect(worker).toContain("/api/access/validate");
    expect(worker).toContain("/api/access/grant");
  });
});
