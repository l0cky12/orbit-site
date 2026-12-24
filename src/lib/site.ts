const repo = "https://github.com/l0cky12/grok-bot-clone";

export const site = {
  name: "Orbit",
  version: "1.0",
  title: "Orbit · Local agents, native desktop, zero Docker",
  description:
    "A Linux desktop app for AI Bots that run on your own computer. The local agentd daemon calls your model and asks before it writes a file or runs a command.",
  repo,
  releases: `${repo}/releases`,
  troubleshooting: `${repo}/blob/main/docs/troubleshooting.md`,
  iphonePullRequest: `${repo}/pull/57`,
  security: `${repo}/security`,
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
      { href: "/docs/install", label: "Install and quickstart" },
    ],
  },
  {
    title: "Concepts",
    items: [
      { href: "/docs/architecture", label: "Architecture" },
      { href: "/docs/skills", label: "Skills and memory" },
      { href: "/docs/security", label: "Security" },
    ],
  },
] as const;
