export const PROJECTS = [
  {
    name: "Liminal Sin",
    featured: true,
    image: "/assets/images/Liminal_Sin_Title.jpg",
    description:
      "An interactive TV series with live agentic NPCs, planned for Unity Engine first. Episode 1 is in pre-production. The page also has the early 2026 prototype from the Gemini Live Agent Challenge.",
    href: "/ls",
    external: false,
    linkLabel: "View Liminal Sin",
  },
  {
    name: "The S33k3r Transmission",
    image: "/assets/images/S33k3r_Card.webp",
    description:
      "An ongoing Mycelia Interactive series: a fully functional ARG and FMV interactive music video experience on a public platform.",
    href: "https://www.thes33k3r.com",
    external: true,
    linkLabel: "Visit The S33k3r",
  },
  {
    name: "KAIA",
    image: "/assets/images/KAIA_Card.webp",
    description:
      "Keep At It, Always: a gamified AI productivity SaaS for neurodivergent users. Persistent adaptive avatar companion, habit loops, and executive-function scaffolding. Pre-production; designed as a subscription-ready platform built on the same real-time agent architecture as Liminal Sin.",
    href: null,
    external: false,
  },
  {
    name: "Altered Imagination Studios",
    video: "/assets/video/ais_clip.webm",
    description:
      "A daily AI video content brand operating under the Mycelia Interactive umbrella: production output and live pipeline development for AI video generation.",
    href: "https://www.facebook.com/alteredimaginationstudios/",
    external: true,
    linkLabel: "Visit on Facebook",
  },
] as const;

export const CHANNELS = [
  {
    name: "Altered Imagination Studios",
    description: "Daily AI video and visual production branch.",
    href: "https://www.facebook.com/alteredimaginationstudios/",
    linkLabel: "Visit on Facebook",
    image: "/channels/altered-imagination-studios.webp",
  },
  {
    name: "Studio 25 Films",
    description: "Non-AI film and documentary production company.",
    href: "https://studio25films.com",
    linkLabel: "Visit Studio 25 Films",
    image: "/channels/studio-25-films.webp",
  },
  {
    name: "DigiArtifact",
    description:
      "Website and marketplace bringing together Mycelia Interactive's characters, stories, and products.",
    href: "https://www.digiartifact.com",
    linkLabel: "Visit DigiArtifact",
    image: "/channels/digiartifact.webp",
  },
  {
    name: "The S33k3r",
    description: "Ongoing ARG and FMV interactive series.",
    href: "https://www.thes33k3r.com",
    linkLabel: "Visit The S33k3r",
    image: "/channels/the-s33k3r.webp",
  },
] as const;

export const TEAM = [
  {
    name: "Adrianna Loya",
    role: "Founder · CEO, CCO, CFO",
    detail:
      "Leads Altered Imagination Studios, daily AI video production pipeline, and company operations and finance.",
    email: "adrianna@myceliainteractive.com",
  },
  {
    name: "Jeremy Robards",
    role: "Co-founder · CTO, CAIO, CCO",
    detail:
      "Leads product development, agentic AI workflows, AI engineering, and immersive, interactive entertainment experiences. Full-stack development.",
    email: "jeremy@myceliainteractive.com",
  },
] as const;

export const ROADMAP_MILESTONES = [
  {
    title: "Liminal Sin vertical slice",
    timeframe: "Completed · Jan 2026",
    detail:
      "Finished Act 1 vertical slice and submitted it to the Gemini Live Agent Challenge 2026.",
  },
  {
    title: "Liminal Sin",
    timeframe: "Priority · 2027 implementation plan",
    detail:
      "The new Liminal Sin is an interactive TV series with live agentic NPCs, and Episode 1 is in pre-production. It is planned for Unity Engine first, with a possible switch to Unreal Engine if proper funding, such as an Epic MegaGrant, is secured. You control it with your voice, a keyboard and mouse, or a video-game controller.",
    priority: true,
  },
  {
    title: "The S33k3r Transmission",
    timeframe: "Ongoing series",
    detail:
      "An ongoing Mycelia Interactive series: ARG and FMV interactive music video work on a public platform.",
    href: "https://www.thes33k3r.com",
    external: true,
    linkLabel: "Visit The S33k3r Transmission →",
  },
  {
    title: "Website / studio operations",
    timeframe: "Active",
    detail:
      "Company site, studio operations, and related production work.",
  },
  {
    title: "KAIA",
    timeframe: "Pre-production",
    detail:
      "Keep At It, Always remains in pre-production. No dated prototype schedule is published.",
  },
  {
    title: "Altered Imagination Studios",
    timeframe: "Active production",
    detail:
      "Daily AI video production under the Mycelia Interactive umbrella.",
    href: "https://www.facebook.com/alteredimaginationstudios/",
    external: true,
    linkLabel: "Visit on Facebook →",
  },
  {
    title: "Studio 25 Films",
    timeframe: "Active production",
    detail: "Active production work with Studio 25 Films.",
    href: "https://studio25films.com",
    external: true,
    linkLabel: "Visit Studio 25 Films →",
  },
  {
    title: "Agentic project work",
    timeframe: "Active",
    detail:
      "Ongoing development across agentic systems and related projects.",
  },
] as const;
