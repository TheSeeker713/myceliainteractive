# Mycelia Interactive site upgrade plan

**Date:** 2026-12-23
**Status:** Approved as a planning document only. No implementation step is authorized by this file.
**Owner:** Jeremy Robards, CTO and CAIO, Mycelia Interactive
**Repo baseline:** `main` at `6fa3b9a` (2026-09-06). Production Worker `myceliainteractive` version `ec592cb4`, deployed 2026-09-06.

This document authorizes nothing by itself. Every numbered implementation step requires Jeremy's separate approval before it begins. Approval of this plan, or of a phase, does not authorize every step inside it.

Governing rules: [`AGENTS.md`](../AGENTS.md). After each approved step: two full check-suite passes, dated devlog, commit and push to `main`, then deployment verification. At the end of each phase, stop for Jeremy's production test report and an explicit greenlight naming the next phase.

Do not edit `AGENTS.md`. Flagged drift: [`.cursor/rules/agents.mdc`](../.cursor/rules/agents.mdc) still says the theme toggle is unshipped. Live code already has System / Lightside / Darkside in [`app/components/ThemeToggle.tsx`](../app/components/ThemeToggle.tsx).

---

## 1. Purpose and scope

Repair reviewer-blocking content, contrast, onboarding, branding, and layout defects first. Then fix laptop trackpad multi-card skipping and remaining UX issues. Then close routing, SEO, and performance gaps. Visual upgrades stay staged until Phases 0–2 are deployed and greenlit.

This plan does not reopen the 2026-09-06 macOS atmosphere diagnosis unless Step 6 measurement shows that removing the Motion popup leaves Safari or macOS unable to start the atmosphere.

The repository does not include Playwright, axe-core, or Lighthouse. Do not treat those tools as part of the standard suite unless a separately approved step adds them.

---

## 2. Verified current state

Inspected from the cloned repository and from production on 2026-12-23 / 2026-12-24.

- [`app/ls/judges/page.tsx`](../app/ls/judges/page.tsx) is live at `https://www.myceliainteractive.com/ls/judges` and serves the insult page. [`README.md`](../README.md) still lists the route.
- [`app/atmosphere-preview/page.tsx`](../app/atmosphere-preview/page.tsx) is publicly reachable.
- Unknown URLs return HTTP 404 with an empty body. `/404` itself renders [`app/not-found.tsx`](../app/not-found.tsx). [`wrangler.jsonc`](../wrangler.jsonc) has no `assets.not_found_handling`.
- `http://www.myceliainteractive.com/` and `https://myceliainteractive.com/` return 200 HTML. [`workers/signup-api.ts`](../workers/signup-api.ts) redirects apex hosts to `www`, but static assets are served before the Worker, so that redirect never runs for HTML.
- HTML 200 responses omit the Worker security headers. Empty 404 responses include them, because those requests reach the Worker.
- `/_next/static/*` is served with `Cache-Control: public, max-age=0, must-revalidate`.
- Homepage initial HTML contains only the hero card. About, Mission, and project copy are not in the first response.
- Open Graph image is `/assets/images/Liminal_Sin_Title.jpg` at 1280×720, while [`app/layout.tsx`](../app/layout.tsx) claims 1200×630.
- Desktop nav labels in [`app/mobile/SiteMobileNav.tsx`](../app/mobile/SiteMobileNav.tsx) are `text-[0.65rem]` (~10.4px). Theme labels differ: mobile Auto/Light/Dark vs desktop System/Lightside/Darkside.
- First visit still opens the center-screen Motion popup on all browsers through [`app/mobile/OnboardingGate.tsx`](../app/mobile/OnboardingGate.tsx), mounted by [`app/components/motion/SiteMotionShell.tsx`](../app/components/motion/SiteMotionShell.tsx).
- [`app/components/studio/data.ts`](../app/components/studio/data.ts) still lists `Active · Jun–Jul 2026`, `Active · Jul 2026`, and `Scheduled · Sep 2026`.
- [`app/vision/VisionPage.tsx`](../app/vision/VisionPage.tsx) still says KAIA information will be available “this fall” and shows “Coming soon”.
- [`app/components/studio/sections/HeroSection.tsx`](../app/components/studio/sections/HeroSection.tsx) never states that The S33k3r is a Mycelia Interactive production. The secondary CTA is “Play test The S33k3r prototype” and points at `https://thes33k3r.com/bank`.
- Darkside glass fills in [`app/styles/theme-tokens.css`](../app/styles/theme-tokens.css) are `0.72 / 0.58 / 0.45`. `/team` inner cards already use `--theme-inner-card-bg: rgba(16, 22, 24, 0.92)`. There is no Darkside scrim over the WebGL canvas.
- Desktop header uses square [`/assets/images/mi_logo.webp`](../public/assets/images/mi_logo.webp). Mobile already uses the wide banner.
- Desktop card transitions in [`app/components/motion/cardScrollMachine.ts`](../app/components/motion/cardScrollMachine.ts) last 1450 ms. Wheel handling in [`app/components/motion/MyceliaCardStage.tsx`](../app/components/motion/MyceliaCardStage.tsx) can queue `pendingDirection` from a momentum tail.
- Full WebGL profile renders at 60 fps and uploads a video frame with `texSubImage2D` on every rendered frame. [`public/assets/atmosphere/mycelia-flow.mp4`](../public/assets/atmosphere/mycelia-flow.mp4) is 1280×720 H.264 at 24 fps and still contains AAC audio plus an MJPEG attached-pic stream.
- Favicon / apple icon in [`app/layout.tsx`](../app/layout.tsx) loads [`public/assets/images/Mycelia_Interactive_Logo.jpg`](../public/assets/images/Mycelia_Interactive_Logo.jpg) at 717,798 bytes.

---

## 3. Shared completion rules for every implementation step

After Jeremy approves an exact step number:

1. Change only the files named in that step, plus tests required by that step.
2. Run twice, and record both results:
   - `npm run build`
   - `npm run lint`
   - `npx tsc --noEmit`
   - `npm test`
   - every step-specific check listed below
3. Both passes must be 100% green.
4. Write the day's [`docs/devlog/YYYY-MM-DD.md`](../docs/devlog/) entry.
5. Commit to `main`, push to `origin/main`, verify `git log origin/main`, and verify the Cloudflare deployment separately.
6. Do not start the next step until Jeremy approves that next step by number.

---

## Phase 0 — Critical / Reviewer Blockers

### Step 1 — Remove unauthorized `/ls/judges`

**Requires separate approval. No other Phase 0 work in this step.**

**Root cause:** [`app/ls/judges/page.tsx`](../app/ls/judges/page.tsx) is a public insult page shipped on 2026-07-25 and still served in production.

**Files:**
- Delete [`app/ls/judges/page.tsx`](../app/ls/judges/page.tsx) and the `app/ls/judges/` directory.
- Update [`README.md`](../README.md) to remove the `/ls/judges` route row.
- Do not change [`app/not-found.tsx`](../app/not-found.tsx) in this step. Empty 404 bodies are Step 12.

**Implementation spec:**
- Remove the route completely so the static export no longer emits `/ls/judges` HTML.
- Grep the application tree for remaining public insult copy and route references. Historical documents may keep archival mentions; public UI and README may not.

**Verification:**
- `out/` after `npm run build` contains no `ls/judges` page.
- Local or production request to `/ls/judges` no longer returns the insult copy.
- Full check suite twice.

**Production result:** deploy through the normal Cloudflare build. Until Step 12, a missing route may still return an empty 404 body. That is a known limitation of this step, not a reason to keep the insult page.

---

### Step 2 — Revise `ROADMAP_MILESTONES` to a phase-based roadmap

**Requires separate approval after Step 1 is deployed, or immediately if Jeremy approves Step 2 without waiting. Prefer sequential order.**

**Root cause:** [`app/components/studio/data.ts`](../app/components/studio/data.ts) still publishes stale calendar dates for work that does not have real progression: `Jun–Jul 2026`, `Jul 2026`, `Sep 2026`. [`app/components/studio/sections/RoadmapSection.tsx`](../app/components/studio/sections/RoadmapSection.tsx) and [`app/roadmap/page.tsx`](../app/roadmap/page.tsx) render those strings unchanged.

**Files:**
- [`app/components/studio/data.ts`](../app/components/studio/data.ts)
- [`app/components/studio/sections/RoadmapSection.tsx`](../app/components/studio/sections/RoadmapSection.tsx) if the milestone shape or priority treatment changes
- [`app/roadmap/page.tsx`](../app/roadmap/page.tsx) metadata if the description still implies dated scheduled work

**Implementation spec:**
- Keep the completed Liminal Sin vertical slice as `Completed · Jan 2026`. That date is historical and real.
- Remove every stale Jun–Jul 2026 / Jul 2026 / Sep 2026 date.
- Highlight **Liminal Sin** as the priority project with a **2027 implementation plan**. Do not invent month-level 2027 dates.
- List **The S33k3r Transmission** as an **ongoing series project**.
- Use phase labels for website work, KAIA, AIS, Studio 25 Films, and other items that lack real dated progression. Example labels, copy subject to Jeremy's edit at approval time:
  - Liminal Sin vertical slice — Completed · Jan 2026
  - Liminal Sin — Priority · 2027 implementation plan
  - The S33k3r Transmission — Ongoing series
  - Website / studio operations — Active
  - KAIA / AIS / Studio 25 Films — phase labels only
- If The S33k3r Transmission is not already a roadmap item, add it. Keep the Studio 25 Films external link if that work remains listed.

**Verification:**
- `/roadmap` HTML contains none of `Jun–Jul 2026`, `Jul 2026`, or `Sep 2026`.
- Liminal Sin is visually first or otherwise marked as the priority, with 2027 implementation language.
- The S33k3r Transmission is labeled as an ongoing series.
- Full check suite twice.

---

### Step 3 — Align `/vision` with the phase-based roadmap

**Requires separate approval. Do this with or immediately after Step 2 so the two pages do not disagree.**

**Root cause:** [`app/vision/VisionPage.tsx`](../app/vision/VisionPage.tsx) still says “More info on KAIA will be available this fall” and “Coming soon”.

**Files:**
- [`app/vision/VisionPage.tsx`](../app/vision/VisionPage.tsx)
- [`app/vision/page.tsx`](../app/vision/page.tsx) only if metadata still implies a near-term dated reveal

**Implementation spec:**
- Remove “this fall” and “Coming soon”.
- Align the near-term foundation copy with Step 2: Liminal Sin is the 2027 priority; The S33k3r Transmission is an ongoing Mycelia series.
- Keep the page clearly aspirational and distinct from the near-term roadmap.
- Do not invent a replacement 10-year plan. If the horizon is still under revision, say that without a “coming soon” kicker.

**Verification:**
- `/vision` HTML contains neither “coming soon” nor “this fall” (case-insensitive).
- Vision copy names Liminal Sin as the 2027 priority and The S33k3r Transmission as an ongoing series.
- Full check suite twice.

---

### Step 4 — Align hero CTAs and copy with the flagship narrative

**Requires separate approval.**

**Root cause:** [`app/components/studio/sections/HeroSection.tsx`](../app/components/studio/sections/HeroSection.tsx) presents Mycelia Interactive and two CTAs, but never states that The S33k3r is a Mycelia Interactive production. The secondary CTA currently sends visitors to `https://thes33k3r.com/bank` as a prototype play-test.

**Files:**
- [`app/components/studio/sections/HeroSection.tsx`](../app/components/studio/sections/HeroSection.tsx)
- [`app/components/studio/data.ts`](../app/components/studio/data.ts) only if the S33k3r project card must match the new hero language

**Implementation spec:**
- Keep Liminal Sin as the primary CTA to `/ls`.
- Rewrite hero body and secondary CTA so The S33k3r is clearly a Mycelia Interactive production and an ongoing series.
- Default secondary href: `https://www.thes33k3r.com`, unless Jeremy specifies that `/bank` must remain.
- Do not add a third competing flagship.

**Verification:**
- Hero HTML states that The S33k3r is a Mycelia Interactive production.
- Primary CTA still goes to `/ls`.
- Full check suite twice.

---

### Step 5 — Fix Darkside contrast across all pages

**Requires separate approval.**

**Root cause:** Darkside glass fills in [`app/styles/theme-tokens.css`](../app/styles/theme-tokens.css) are `--lg-card-fill-0: rgba(22, 32, 36, 0.72)`, `--lg-card-fill-1: rgba(18, 28, 32, 0.58)`, `--lg-card-fill-2: rgba(28, 52, 58, 0.45)`, and `--lg-studio-card-bg: rgba(22, 32, 36, 0.78)`. `/team` inner cards already use `--theme-inner-card-bg: rgba(16, 22, 24, 0.92)`. Computed Darkside accent `#5a9aab` over 0.72 glass with bright video bleed falls to about 2.1–2.7:1. There is no Darkside scrim over the atmosphere canvas. White text on Darkside accent buttons is about 3.16:1.

**Files:**
- [`app/styles/theme-tokens.css`](../app/styles/theme-tokens.css)
- [`app/components/motion/liquid-glass.css`](../app/components/motion/liquid-glass.css)
- [`app/components/motion/MyceliaFlowAtmosphere.tsx`](../app/components/motion/MyceliaFlowAtmosphere.tsx)
- [`app/components/studio/Button.tsx`](../app/components/studio/Button.tsx) if Darkside button colors must change
- [`app/styles/theme-tokens.test.ts`](../app/styles/theme-tokens.test.ts)
- [`app/components/accessibility/wcagContrast.ts`](../app/components/accessibility/wcagContrast.ts) and tests if new token assertions belong there

**Implementation spec:**
- Raise Darkside glass panel opacity to **≥ 0.85**, matching the `/team` readability target.
- Add a Darkside-only scrim over the background video / WebGL canvas so bright footage cannot wash through body text.
- Update Darkside link, button, muted, and kicker tokens to WCAG AA **≥ 4.5:1** against the new glass and scrim.
- Keep Lightside visually unchanged in this step. Lightside contrast work is Step 11.
- Honor existing high-contrast overrides.

**Verification:**
- Token tests cover the new Darkside opacity and color values.
- Computed contrast ≥ 4.5:1 for Darkside body, muted, kicker, links, and buttons on representative glass.
- Visual check on `/`, `/ls`, `/roadmap`, `/vision`, `/team`, and `/contact` in Darkside.
- Full check suite twice.

---

### Step 6 — Motion and accessibility controls stay in Settings

**Requires separate approval.**

**Root cause:** [`app/components/motion/SiteMotionShell.tsx`](../app/components/motion/SiteMotionShell.tsx) mounts [`app/mobile/OnboardingGate.tsx`](../app/mobile/OnboardingGate.tsx) on first visit for every browser. The popup covers the hero. Reduce Motion and Pause background already live in [`app/components/accessibility/AccessibilityPanelBody.tsx`](../app/components/accessibility/AccessibilityPanelBody.tsx). The atmosphere already calls `video.play()` on mount in [`app/components/motion/MyceliaFlowAtmosphere.tsx`](../app/components/motion/MyceliaFlowAtmosphere.tsx) and retries on pointer movement and scroll.

**Files:**
- [`app/components/motion/SiteMotionShell.tsx`](../app/components/motion/SiteMotionShell.tsx)
- [`app/mobile/OnboardingGate.tsx`](../app/mobile/OnboardingGate.tsx)
- [`app/mobile/onboardingStorage.ts`](../app/mobile/onboardingStorage.ts)
- [`app/styles/mobile/onboarding-gate.css`](../app/styles/mobile/onboarding-gate.css)
- [`app/components/SiteHomeLogo.tsx`](../app/components/SiteHomeLogo.tsx) if the onboarding tip depends on `data-mycelia-onboarding`
- [`app/components/accessibility/AccessibilityPanelBody.tsx`](../app/components/accessibility/AccessibilityPanelBody.tsx) only if Settings copy must mention that motion controls live there

**Implementation spec:**
- Do not let accessibility or reduced-motion prompts overtake the spotlight on first visit.
- Keep motion / reduced-motion controls manual inside the Settings / Accessibility menu.
- Remove the current center-screen first-visit Motion popup on desktop and on all browsers.
- Do not show that popup on Chrome, Firefox, or other browsers unless a measured technical failure makes a notice unavoidable.
- iOS tilt permission may remain a targeted mobile control. It must not be a sitewide overlay.
- Show a minimal Safari or macOS notice only if Step 6 measurement proves autoplay or WebGL cannot start without a gesture. If Chrome on the MacBook still needs a click, stop and report before adding any notice.
- Persist any remaining targeted notice so it does not repeat every visit.

**Verification:**
- Fresh Chrome and Firefox profiles land on the hero with no modal.
- Accessibility panel still toggles Reduce Motion and Pause background.
- Safari / macOS notice appears only if the measured failure requires it.
- Full check suite twice.

---

### Step 7 — Replace the desktop header square logo with the wide wordmark

**Requires separate approval.**

**Root cause:** [`app/components/SiteHomeLogo.tsx`](../app/components/SiteHomeLogo.tsx) uses square `/assets/images/mi_logo.webp` at `lg+`. Mobile already uses `/assets/images/Mycelia Interactive Banner.png`. Both images are preloaded because both `Image` components set `priority`.

**Files:**
- [`app/components/SiteHomeLogo.tsx`](../app/components/SiteHomeLogo.tsx)

**Implementation spec:**
- Replace the desktop square `mi_logo.webp` with the wide banner / wordmark.
- Keep the home link, accessible name, hover/focus tip, and minimum hit target.
- Leave the mobile banner unchanged.
- Stop preloading the unused square mark on desktop.

**Verification:**
- Desktop header shows the wide wordmark.
- Mobile / tablet banner is unchanged.
- Homepage HTML no longer preloads `mi_logo.webp` unless that file is still rendered.
- Full check suite twice.

---

### Step 8 — Sticky-footer clearance and mobile `/ls` key art

**Requires separate approval.**

**Root cause:** Desktop footer in [`app/components/SiteChrome.tsx`](../app/components/SiteChrome.tsx) is `sticky bottom-0`. Long fill pages such as [`app/roadmap/page.tsx`](../app/roadmap/page.tsx) and the `/ls` card stage can leave the last content under that footer. Mobile key art uses [`app/mobile/MobileCardImage.tsx`](../app/mobile/MobileCardImage.tsx) and [`app/styles/mobile/card-image.css`](../app/styles/mobile/card-image.css), which constrain thumbnails to `min(100%, 10rem)` by `9rem`. Guide chevrons in [`app/styles/mobile/card-guide.css`](../app/styles/mobile/card-guide.css) sit at `left/right: 0.35rem` over card content. [`app/ls/LiminalSinHero.tsx`](../app/ls/LiminalSinHero.tsx) already has a desktop 16:9 image and a mobile thumbnail.

**Files:**
- [`app/ls/LiminalSinLanding.tsx`](../app/ls/LiminalSinLanding.tsx)
- [`app/ls/LiminalSinHero.tsx`](../app/ls/LiminalSinHero.tsx)
- [`app/roadmap/page.tsx`](../app/roadmap/page.tsx)
- [`app/components/motion/liquid-glass.css`](../app/components/motion/liquid-glass.css)
- [`app/styles/mobile/liquid-glass.mobile.css`](../app/styles/mobile/liquid-glass.mobile.css)
- [`app/styles/mobile/card-image.css`](../app/styles/mobile/card-image.css)
- [`app/styles/mobile/card-guide.css`](../app/styles/mobile/card-guide.css)
- [`app/mobile/MobileCardGuide.tsx`](../app/mobile/MobileCardGuide.tsx)

**Implementation spec:**
- Add sticky-footer bottom clearance on `/ls` and `/roadmap` so the last content remains fully visible above the footer.
- On mobile `/ls`, stop using the compact card-stack thumbnail for key art. Display the key art at full-width 16:9.
- Move mobile chevrons off card text. Keep the first-visit guide usable.

**Verification:**
- Last `/ls` and `/roadmap` content is fully visible above the sticky footer on desktop.
- Mobile `/ls` hero art is 16:9 and full card width, with no chevron overlap.
- Full check suite twice.

### Phase 0 production gate

After Step 8 is deployed, stop. Provide the production URL, deployed commit, changes included, both test-pass results, known limitations, and a focused manual checklist covering `/ls/judges`, roadmap/vision/hero copy, Darkside contrast, first-visit motion behavior, desktop wordmark, and `/ls` + `/roadmap` layout. Phase 1 stays blocked until Jeremy returns that report and explicitly greenlights Phase 1.

---

## Phase 1 — Trackpad Scroll Fix & Core UX

### Step 9 — One trackpad flick advances one card

**Requires separate approval after the Phase 0 gate.**

**Root cause:** [`app/components/motion/MyceliaCardStage.tsx`](../app/components/motion/MyceliaCardStage.tsx) accumulates raw `WheelEvent.deltaY` until 72 and calls `applyScrollIntent`. While a transition plays, [`applyScrollIntent`](../app/components/motion/cardScrollMachine.ts) stores one `pendingDirection`. Continued momentum from the same physical flick can therefore become a second card transition. Current wheel handling does not normalize `deltaMode`, reject pinch-zoom, or ignore predominantly horizontal swipes. Desktop touch resets `touchStartY` after each trigger, so one swipe can advance multiple cards. Keyboard navigation does not ignore `event.repeat`.

**Files:**
- Create [`app/components/motion/wheelGestureController.ts`](../app/components/motion/wheelGestureController.ts)
- Create [`app/components/motion/wheelGestureController.test.ts`](../app/components/motion/wheelGestureController.test.ts)
- [`app/components/motion/cardScrollMachine.ts`](../app/components/motion/cardScrollMachine.ts)
- [`app/components/motion/cardScrollMachine.test.ts`](../app/components/motion/cardScrollMachine.test.ts)
- [`app/components/motion/MyceliaCardStage.tsx`](../app/components/motion/MyceliaCardStage.tsx)
- [`app/components/motion/cardStagePointer.ts`](../app/components/motion/cardStagePointer.ts) if hit-testing helpers need to be shared

**Implementation spec:**
- Create a pure `idle → tracking → consumed → idle` state machine in `wheelGestureController.ts`.
- Add `applyWheelStep` in `cardScrollMachine.ts` that advances only when `status === "holding"` and never queues `pendingDirection` from wheel momentum tails.
- Preserve intentional queuing for keyboard or other non-wheel sources unless a later approved step changes that.
- Normalize `deltaMode` line and page values to pixels.
- Ignore `ctrlKey` / `metaKey` pinch-zoom and predominantly horizontal swipes. Do not call `preventDefault()` on ignored pinch-zoom.
- Exclude dialogs, header, and footer from card-stage wheel capture.
- If a gesture starts over a scrollable card, lock that gesture to native card scrolling, including at the top or bottom edge.
- Lock desktop touch to one card per touch sequence.
- Ignore `event.repeat` on Arrow / Page keyboard navigation.
- Continue feeding safe wheel energy to the atmosphere without letting it drive extra card transitions.
- Vitest coverage must simulate:
  - macOS trackpad momentum tails
  - Windows trackpad momentum tails
  - rapid deliberate flicks
  - mouse-wheel notches
  - Firefox `deltaMode = 1`
  - pinch-zoom
  - horizontal swipes

**Verification:**
- One physical gesture produces at most one card transition.
- Two separated deliberate flicks produce exactly two transitions.
- Momentum cannot queue a second card.
- Pinch-zoom remains available and does not change cards.
- Horizontal swipes do not change cards.
- In-card overflow scrolling still works, including at content edges.
- Keyboard, hash navigation, and first/last card bounds still work.
- Full check suite twice.

---

### Step 10 — Shorten desktop card transitions

**Requires separate approval after Step 9.**

**Root cause:** `FORWARD_TRANSITION_MS` and `BACKWARD_TRANSITION_MS` in [`app/components/motion/cardScrollMachine.ts`](../app/components/motion/cardScrollMachine.ts) are 1450. After Step 9, deliberate back-to-back flicks still wait through a long dissolve/materialize cycle.

**Files:**
- [`app/components/motion/cardScrollMachine.ts`](../app/components/motion/cardScrollMachine.ts)
- [`app/components/motion/cardScrollMachine.test.ts`](../app/components/motion/cardScrollMachine.test.ts)
- any test that asserts the 1450 ms constants

**Implementation spec:**
- Set desktop full-motion transition duration to 700–900 ms.
- Keep reduced-motion and mobile fade timings unless a regression appears.
- Do not change the Step 9 one-gesture rule.

**Verification:**
- Constants are in the 700–900 ms range.
- Reduced-motion path is unchanged.
- Full check suite twice.

---

### Step 11 — UI/UX polish

**Requires separate approval after Step 10.**

**Root causes:**
- Overflowing Home About card: [`app/components/studio/sections/AboutSection.tsx`](../app/components/studio/sections/AboutSection.tsx) plus stage overflow in [`app/components/motion/liquid-glass.css`](../app/components/motion/liquid-glass.css). There is no bottom fade or scroll cue.
- The S33k3r card uses `object-contain` on `bg-black/15` in [`app/components/studio/sections/ProjectsSection.tsx`](../app/components/studio/sections/ProjectsSection.tsx), which leaves grey sidebars.
- Mobile chevrons still sit over card text in [`app/styles/mobile/card-guide.css`](../app/styles/mobile/card-guide.css) if Step 8 did not already finish that for homepage cards.
- [`app/contact/page.tsx`](../app/contact/page.tsx) uses `variant="fill"` with sparse [`ContactSection.tsx`](../app/components/studio/sections/ContactSection.tsx) content.
- [`app/components/ThemeToggle.tsx`](../app/components/ThemeToggle.tsx) shows Auto/Light/Dark below `md` and System/Lightside/Darkside at `md+`.
- Desktop nav labels are `text-[0.65rem]` in [`app/mobile/SiteMobileNav.tsx`](../app/mobile/SiteMobileNav.tsx).
- Lightside muted `#5c5c5c` and accent `#2d6a7e` pass on solid backgrounds, but hero body uses `/78` opacity and translucent glass can drop link/muted contrast below 4.5:1. [`app/styles/theme-tokens.test.ts`](../app/styles/theme-tokens.test.ts) currently freezes Lightside tokens as a visual no-op.

**Files:**
- [`app/components/studio/sections/AboutSection.tsx`](../app/components/studio/sections/AboutSection.tsx)
- [`app/components/studio/sections/ProjectsSection.tsx`](../app/components/studio/sections/ProjectsSection.tsx)
- [`app/components/studio/sections/HeroSection.tsx`](../app/components/studio/sections/HeroSection.tsx)
- [`app/components/studio/sections/ContactSection.tsx`](../app/components/studio/sections/ContactSection.tsx)
- [`app/contact/page.tsx`](../app/contact/page.tsx)
- [`app/components/ThemeToggle.tsx`](../app/components/ThemeToggle.tsx)
- [`app/mobile/SiteMobileNav.tsx`](../app/mobile/SiteMobileNav.tsx)
- [`app/components/motion/liquid-glass.css`](../app/components/motion/liquid-glass.css)
- [`app/styles/theme-tokens.css`](../app/styles/theme-tokens.css)
- [`app/styles/theme-tokens.test.ts`](../app/styles/theme-tokens.test.ts)
- [`app/styles/mobile/card-guide.css`](../app/styles/mobile/card-guide.css)

**Implementation spec:**
- Add a bottom fade and scroll cue on overflowing Home cards, starting with About.
- Clean up grey sidebars on The S33k3r card.
- Move mobile chevrons off card text on homepage cards if still overlapping.
- Tighten `/contact` layout so the fill card does not leave a large empty field.
- Unify desktop and mobile theme labels to System / Lightside / Darkside, or another single set Jeremy approves.
- Raise nav labels to ≥ 12–13 px.
- Fix borderline Lightside link and muted contrast to ≥ 4.5:1. Update the Lightside token tests intentionally if token values change.

**Verification:**
- About card overflow shows a fade and cue.
- S33k3r artwork no longer sits in grey sidebars.
- Contact page is compact on mobile and desktop.
- Theme labels match across breakpoints.
- Nav labels compute to at least 12 px.
- Lightside link and muted contrast ≥ 4.5:1.
- Full check suite twice.

### Phase 1 production gate

After Step 11 is deployed, stop. Jeremy tests production on MacBook and Windows laptop trackpads, plus keyboard and a phone: one flick / one card, two flicks / two cards, pinch-zoom, in-card scroll, transition speed, and the Step 11 polish list. Phase 2 stays blocked until that report and an explicit Phase 2 greenlight.

---

## Phase 2 — Routing, SEO & Performance

### Step 12 — Routing, 404, redirects, headers, OG, crawler HTML

**Requires separate approval after the Phase 1 gate.**

**Root causes:**
- [`app/atmosphere-preview/`](../app/atmosphere-preview/page.tsx) is a public study route.
- [`wrangler.jsonc`](../wrangler.jsonc) omits `assets.not_found_handling`, so unmatched URLs become empty 404s. Next export already produces a 404 page.
- Asset-first routing skips [`workers/signup-api.ts`](../workers/signup-api.ts) for matching HTML, so the apex redirect and security headers miss 200 responses. Zone HTTP also returns 200.
- [`app/layout.tsx`](../app/layout.tsx) advertises a 1200×630 OG image that is actually 1280×720 Liminal Sin art.
- [`app/page.tsx`](../app/page.tsx) and [`app/components/studio/HomePage.tsx`](../app/components/studio/HomePage.tsx) mount a client card stage that server-renders only the first pane.
- [`app/robots.ts`](../app/robots.ts) disallows `/ls/play` only.

**Files:**
- [`app/atmosphere-preview/`](../app/atmosphere-preview/) and any remaining imports
- [`app/utils/motionRoutes.ts`](../app/utils/motionRoutes.ts)
- [`wrangler.jsonc`](../wrangler.jsonc)
- [`workers/signup-api.ts`](../workers/signup-api.ts)
- [`app/not-found.tsx`](../app/not-found.tsx)
- [`public/_headers`](../public/_headers) (create)
- [`public/_redirects`](../public/_redirects) if used
- [`app/layout.tsx`](../app/layout.tsx)
- [`app/page.tsx`](../app/page.tsx)
- [`app/components/studio/HomePage.tsx`](../app/components/studio/HomePage.tsx)
- [`app/robots.ts`](../app/robots.ts)
- [`app/sitemap.ts`](../app/sitemap.ts)
- [`README.md`](../README.md) deployment notes

**Implementation spec:**
- Remove public access to `/atmosphere-preview`. Prefer deleting the public route unless Jeremy still needs the study locally. If the route is kept, block it with Worker 404, `noindex`, and robots disallow.
- Set `assets.not_found_handling` to `"404-page"` so unknown URLs serve the exported not-found page from [`app/not-found.tsx`](../app/not-found.tsx).
- Make `http://` and apex hosts redirect to `https://www.myceliainteractive.com`. Document any Cloudflare dashboard “Always Use HTTPS” change separately. Do not change dashboard settings without Jeremy's approval.
- Apply the existing security headers to static HTML through `public/_headers` and/or `assets.run_worker_first`. Keep CSP deferred until game origins are enumerated, matching the current Worker comment.
- Fix OG image metadata to the actual image dimensions, and use a correct studio share image rather than a mismatched Liminal Sin still if a suitable asset exists or Jeremy supplies one.
- Render homepage card text in the initial HTML for crawlers, visually hidden or otherwise non-disruptive to the card stage.
- Disallow leftover private routes in robots.txt. Keep `/ls/play` disallowed.

**Verification:**
- `/atmosphere-preview` is gone or blocked.
- An unknown URL returns 404 **with** the not-found page body.
- `curl -I` shows HTTPS `www` canonicalization and security headers on HTML 200 responses.
- View-source homepage contains About, Mission, and project copy.
- OG tags match the actual image.
- Full check suite twice.
- `npm run deploy:dry-run` is allowed as validation and does not publish.

---

### Step 13 — Performance hygiene

**Requires separate approval after Step 12.**

**Root causes:**
- Hashed `/_next/static/*` files revalidate on every request.
- Full WebGL profile in [`app/components/motion/atmosphere/webglRenderer.ts`](../app/components/motion/atmosphere/webglRenderer.ts) renders at 60 fps and calls `texSubImage2D` every rendered frame while the source video is 24 fps.
- Unused rollback / legacy files remain in the tree: [`app/components/motion/VideoBackground.tsx`](../app/components/motion/VideoBackground.tsx), [`app/components/motion/ScrollStage.tsx`](../app/components/motion/ScrollStage.tsx), [`app/components/motion/ScrollStageContext.tsx`](../app/components/motion/ScrollStageContext.tsx), [`app/components/motion/ScrollFoldScene.tsx`](../app/components/motion/ScrollFoldScene.tsx), [`app/components/motion/WebGLAtmosphere.tsx`](../app/components/motion/WebGLAtmosphere.tsx), spritesheets under `public/assets/frames/`, duplicate `assets/mycelia_bg.*`, and `public/assets/video/mycelia_bg.*`.
- [`app/components/motion/FoldCard.tsx`](../app/components/motion/FoldCard.tsx) is still imported by `/ls` sections and must not be deleted as “legacy” without a replacement.
- Favicon / apple icon loads the 717,798-byte `Mycelia_Interactive_Logo.jpg`.
- Homepage preloads both logo images.
- `mycelia-flow.mp4` still contains unused AAC audio and an MJPEG attached-pic stream.

**Files:**
- [`public/_headers`](../public/_headers)
- [`app/components/motion/atmosphere/webglRenderer.ts`](../app/components/motion/atmosphere/webglRenderer.ts)
- [`app/components/motion/atmosphere/webglRenderer.test.ts`](../app/components/motion/atmosphere/webglRenderer.test.ts)
- unused legacy files listed above, only after an import grep in this clone
- [`app/layout.tsx`](../app/layout.tsx)
- [`app/components/SiteHomeLogo.tsx`](../app/components/SiteHomeLogo.tsx)
- [`public/assets/atmosphere/mycelia-flow.mp4`](../public/assets/atmosphere/mycelia-flow.mp4)
- [`.gitignore`](../.gitignore) only if a deleted asset path is listed there

**Implementation spec:**
- Add immutable cache headers for `/_next/static/*`.
- Throttle WebGL `texSubImage2D` uploads to match the 24 fps video. Shader time and input smoothing may continue at the display refresh rate if that stays cheaper than uploading duplicate frames.
- Remove unused legacy scroll-stage files, unused spritesheets, the unused 701 KB logo load, and unused CSS/image preloads. Propose the exact delete list again at approval time after a fresh grep. Do not delete `FoldCard.tsx` while `/ls` still imports it.
- Replace the 701 KB favicon / apple icon with a small icon asset.
- Strip unused audio and MJPEG streams from `mycelia-flow.mp4`. Keep 1280×720 H.264 at 24 fps unless a separately approved encode change is required.

**Verification:**
- `/_next/static/*` responses include long-lived immutable cache headers.
- Renderer tests cover 24 fps upload throttling.
- Deleted files are unused by the production app.
- Favicon request is no longer the 701 KB JPEG.
- `ffprobe` on the remuxed MP4 shows a single H.264 video stream.
- Atmosphere still plays on a full-capability desktop browser.
- Full check suite twice.

### Phase 2 production gate

After Step 13 is deployed, stop. Report 404 behavior, redirects, security headers, crawler HTML, cache headers, and atmosphere playback. Phase 3 stays blocked until Jeremy returns that report and explicitly greenlights Phase 3.

---

## Phase 3 — Visual & Rendering Upgrades

Staged after Phases 0–2. Do not start Phase 3 work during earlier phases.

### Step 14 — Lightweight CSS / shader polish

**Requires separate approval after the Phase 2 gate.**

**Root cause:** The current atmosphere and glass system is functional, but it has no shared grain, vignette, per-theme grade, heading glow, or contact-shadow pass beyond existing glass shadows.

**Files:**
- [`app/components/motion/liquid-glass.css`](../app/components/motion/liquid-glass.css)
- [`app/styles/theme-tokens.css`](../app/styles/theme-tokens.css)
- [`app/components/motion/atmosphere/flowVideoShader.ts`](../app/components/motion/atmosphere/flowVideoShader.ts)
- [`app/globals.css`](../app/globals.css)

**Implementation spec:**
- Add subtle grain, vignette, per-theme color grade, soft heading glow, and soft contact shadows.
- No new runtime dependency.
- Honor Reduce Motion and Pause background.
- Keep text contrast at WCAG AA after the polish.

**Verification:**
- Visual check on Lightside and Darkside.
- Reduce Motion disables non-essential polish motion.
- Contrast remains ≥ 4.5:1 for body, muted, links, and buttons.
- Full check suite twice.

---

### Step 15 — Optional desktop `full`-tier post pass and UE 5.8 loops

**Requires separate approval after Step 14. Skip if Jeremy declines the optional work.**

**Root cause:** Desktop `full` capability can support a heavier background treatment. Mobile and lite/static paths cannot.

**Files:**
- [`app/components/motion/MyceliaFlowAtmosphere.tsx`](../app/components/motion/MyceliaFlowAtmosphere.tsx)
- [`app/components/motion/atmosphere/webglRenderer.ts`](../app/components/motion/atmosphere/webglRenderer.ts)
- [`app/components/motion/atmosphere/myceliaFlowMode.ts`](../app/components/motion/atmosphere/myceliaFlowMode.ts)
- new background assets only after Jeremy provides or approves them

**Implementation spec:**
- Optional desktop-only `full`-tier WebGL post pass.
- Optional pre-rendered Unreal Engine 5.8 AAA background loops / stills.
- Capability-gated, with the current poster / lite / static fallbacks.
- Do not start until Jeremy provides or approves the Unreal stills and loops.
- Mobile stays on the current atmosphere path.

**Verification:**
- Desktop `full` path can enable the post pass.
- Lite, static, Reduce Motion, and mobile paths do not load the heavy assets.
- Full check suite twice.

### Phase 3 production gate

After the last approved Phase 3 step is deployed, stop and provide the production visual report. The initiative closes only after Jeremy's production test report, or after he explicitly accepts documented limitations.

---

## 4. Step completion record

Every completed step report includes:

1. Approved phase and exact step number.
2. Changed files and behavior, or an explicit no-code result.
3. First-pass and second-pass commands with complete results.
4. Relevant browser and device evidence.
5. Devlog path and timestamp.
6. Commit hash, message, branch, and verified `origin/main` relationship.
7. Cloudflare deployment status and verified production URL.
8. Known limitations and the next gated step.

---

## 5. Numbered approval checklist

Reply with the step number to approve. Plan approval is not step approval.

1. Approve writing this plan document only. Application code stays unchanged.
2. Step 1 — Remove `/ls/judges`.
3. Step 2 — Phase-based roadmap.
4. Step 3 — Vision page alignment.
5. Step 4 — Hero narrative and CTAs.
6. Step 5 — Darkside contrast, opacity, scrim, tokens.
7. Step 6 — Remove global Motion popup; Settings-only controls.
8. Step 7 — Desktop wide wordmark.
9. Step 8 — Footer clearance and mobile `/ls` 16:9 art.
10. Phase 0 production greenlight, with Jeremy's device/browser report.
11. Step 9 — Wheel gesture controller and tests.
12. Step 10 — 700–900 ms desktop transitions.
13. Step 11 — UI/UX polish and Lightside contrast.
14. Phase 1 production greenlight, with Jeremy's trackpad/keyboard/mobile report.
15. Step 12 — Routing, 404, redirects, headers, OG, crawler HTML.
16. Step 13 — Cache, 24 fps uploads, unused assets, MP4 remux.
17. Phase 2 production greenlight.
18. Step 14 — Lightweight visual polish.
19. Step 15 — Optional desktop post pass / UE loops.
20. Phase 3 production greenlight.

No website repair in this plan is approved merely because the plan exists, is committed, or is deployed.
