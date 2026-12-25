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
      if (entry === "node_modules" || entry === ".next" || entry === "out") {
        continue;
      }
      walk(full, files);
      continue;
    }
    files.push(full);
  }
  return files;
}

describe("shared MI logo", () => {
  it("uses mi_logo.webp in the site header on every viewport", () => {
    const logo = read("app/components/SiteHomeLogo.tsx");
    expect(logo).toContain("/assets/images/mi_logo.webp");
    expect(logo).not.toContain("Mycelia Interactive Banner.png");
    expect(logo).not.toContain("lg:hidden");
    expect(existsSync(join(process.cwd(), "public/assets/images/mi_logo.webp"))).toBe(
      true,
    );
  });

  it("permanently removes the old mobile banner logo", () => {
    expect(
      existsSync(
        join(process.cwd(), "public/assets/images/Mycelia Interactive Banner.png"),
      ),
    ).toBe(false);

    const roots = ["app", "workers", "public"].map((rel) =>
      join(process.cwd(), rel),
    );
    for (const root of roots) {
      for (const file of walk(root)) {
        if (!/\.(ts|tsx|js|jsx|css|json|html|txt)$/.test(file)) continue;
        if (/\.test\.(ts|tsx)$/.test(file)) continue;
        const text = readFileSync(file, "utf8");
        expect(text, file).not.toContain("Mycelia Interactive Banner.png");
      }
    }
  });
});
