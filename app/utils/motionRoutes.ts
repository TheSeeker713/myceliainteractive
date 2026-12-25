const NO_MOTION_ROUTES = ["/ls/play"];

/** Public pages that keep the site-wide WebGL atmosphere and chrome. */
export const MOTION_SHELL_PAGES = [
  "/",
  "/ls",
  "/ls/privacy",
  "/vision",
  "/roadmap",
  "/channels",
  "/team",
  "/contact",
  "/privacy",
] as const;

export function shouldUseMotionShell(pathname: string): boolean {
  return !NO_MOTION_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}
