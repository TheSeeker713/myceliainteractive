import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

function read(rel: string) {
  return readFileSync(join(process.cwd(), rel), "utf8");
}

describe("step 12 routing, SEO, and headers", () => {
  it("removes the public atmosphere preview route", () => {
    expect(existsSync(join(process.cwd(), "app/atmosphere-preview"))).toBe(
      false,
    );
    expect(read("app/utils/motionRoutes.ts")).not.toContain(
      "/atmosphere-preview",
    );
    expect(read("app/robots.ts")).toContain("/atmosphere-preview");
    expect(read("app/robots.ts")).toContain("/ls/play");
  });

  it("serves the exported not-found page and runs the Worker first", () => {
    const wrangler = read("wrangler.jsonc");
    expect(wrangler).toContain('"not_found_handling": "404-page"');
    expect(wrangler).toContain('"run_worker_first": true');
  });

  it("documents HTTPS www canonicalization and security headers", () => {
    const worker = read("workers/signup-api.ts");
    const headers = read("public/_headers");
    expect(worker).toContain("https:");
    expect(worker).toContain("www.myceliainteractive.com");
    expect(worker).toContain("canonicalRedirect");
    expect(headers).toContain("X-Frame-Options: DENY");
    expect(headers).toContain("Strict-Transport-Security");
    expect(existsSync(join(process.cwd(), "public/_redirects"))).toBe(false);
  });

  it("uses a 1200x630 studio OG image and crawler homepage copy", () => {
    const layout = read("app/layout.tsx");
    const home = read("app/page.tsx");
    const crawler = read("app/components/studio/HomeCrawlerCopy.tsx");
    expect(layout).toContain("/assets/images/og-studio.jpg");
    expect(layout).toContain("width: 1200");
    expect(layout).toContain("height: 630");
    expect(layout).not.toContain("Mycelia_Interactive_Logo.jpg");
    expect(home).toContain("HomeCrawlerCopy");
    expect(crawler).toContain("About");
    expect(crawler).toContain("Mission");
    expect(crawler).toContain("PROJECTS");
  });
});
