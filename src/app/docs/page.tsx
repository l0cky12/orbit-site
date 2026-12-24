import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Install Orbit, learn the local daemon, write skills, and review the security boundaries.",
};

const cards = [
  {
    href: "/docs/install",
    title: "Install & Quickstart",
    body: "Linux .deb and AppImage, macOS, Windows, and iPhone IPA sideload.",
  },
  {
    href: "/docs/architecture",
    title: "Architecture",
    body: "How the Tauri shell, agentd, providers, memory, and companions fit together.",
  },
  {
    href: "/docs/skills",
    title: "Skills & memory",
    body: "Reusable skills, durable memory, and how a Bot loads them.",
  },
  {
    href: "/docs/security",
    title: "Security",
    body: "Loopback daemon, OS keychain storage, approvals, and sandbox limits.",
  },
];

export default function DocsIndexPage() {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Docs</p>
      <h1 className="display mt-3 text-4xl tracking-tight">Orbit documentation</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
        Orbit is a native desktop app for personal agents. The shell is the window. <code>agentd</code> is the process
        that remembers, calls models, and waits for you.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="glass rounded-3xl p-6 transition hover:border-accent/40">
            <h2 className="text-lg font-medium">{card.title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{card.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
