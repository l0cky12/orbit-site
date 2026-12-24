export const site = {
  name: "Orbit",
  version: "1.0",
  title: "Orbit — Local agents, native desktop, zero Docker",
  description:
    "Orbit is a native desktop agent with a local agentd daemon. Multi-provider models, durable memory, reusable skills, routines, and an iPhone companion — all on your machine.",
  repo: "https://github.com/l0cky12/grok-bot-clone",
  releases: "https://github.com/l0cky12/grok-bot-clone/releases",
} as const;

export const nav = [
  { href: "/docs/install", label: "Install" },
  { href: "/docs/architecture", label: "Architecture" },
  { href: "/docs/skills", label: "Skills" },
  { href: "/docs/security", label: "Security" },
] as const;

export const docsNav = [
  {
    title: "Start",
    items: [
      { href: "/docs", label: "Overview" },
      { href: "/docs/install", label: "Install & Quickstart" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { href: "/docs/architecture", label: "Architecture" },
      { href: "/docs/skills", label: "Skills & memory" },
      { href: "/docs/security", label: "Security" },
    ],
  },
] as const;
